#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script autónomo de actualización para Nieve Cantábrica.
Actualiza:
  1. Partes de nieve de Valgrande-Pajares, San Isidro y Fuentes de Invierno
     (webs oficiales + respaldo Infonieve, conservando último parte válido si hay error).
  2. Webcams en directo (descarga JPEG, deduplicación SHA-256, compresión máx. 960 px,
     histórico rotativo de hasta 24 capturas por cámara).
  3. Previsión meteorológica a 4 días de 3 fuentes distintas sin API key:
     - Yr.no (MET Norway Locationforecast 2.0)
     - Open-Meteo · ECMWF (modelo europeo IFS)
     - NOAA · GFS (modelo americano GFS Seamless)
  4. Escribe atómicamente data/ski-data.json y data/ski-data.js.
"""

from __future__ import annotations

import hashlib
import io
import json
import math
import os
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import urljoin, urlparse
from zoneinfo import ZoneInfo

import requests
from bs4 import BeautifulSoup
from PIL import Image

# Rutas del proyecto
ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
DATA_JSON = DATA_DIR / "ski-data.json"
DATA_JS = DATA_DIR / "ski-data.js"
WEBCAMS_DIR = DATA_DIR / "webcams"

TZ_MADRID = ZoneInfo("Europe/Madrid")
MAX_HISTORY_PER_CAM = 24
MAX_CAM_WIDTH = 960
JPEG_QUALITY = 76
REQUEST_TIMEOUT = 22

HTTP_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
}

MET_NO_HEADERS = {
    "User-Agent": "NieveCantabricaDashboard/1.0 (+https://github.com/)",
    "Accept": "application/json",
}

WMO_MAP: Dict[int, Tuple[str, str]] = {
    0: ("sunny", "Despejado"),
    1: ("sunny", "Mayormente despejado"),
    2: ("partly_cloudy", "Intervalos nubosos"),
    3: ("cloudy", "Nuboso"),
    45: ("fog", "Niebla"),
    48: ("fog", "Niebla engelante"),
    51: ("rain_light", "Llovizna débil"),
    53: ("rain_light", "Llovizna"),
    55: ("rain", "Llovizna intensa"),
    56: ("sleet", "Llovizna helada"),
    57: ("sleet", "Llovizna helada fuerte"),
    61: ("rain_light", "Lluvia débil"),
    63: ("rain", "Lluvia moderada"),
    65: ("rain", "Lluvia fuerte"),
    66: ("sleet", "Aguanieve helada"),
    67: ("sleet", "Lluvia helada fuerte"),
    71: ("snow", "Nieve débil"),
    73: ("snow", "Nieve moderada"),
    75: ("snow_heavy", "Nieve intensa"),
    77: ("snow", "Granulado de nieve"),
    80: ("rain_light", "Chubascos débiles"),
    81: ("rain", "Chubascos moderados"),
    82: ("rain", "Chubascos fuertes"),
    85: ("snow", "Chubascos de nieve"),
    86: ("snow_heavy", "Nieve intensa"),
    95: ("storm", "Tormenta"),
    96: ("storm", "Tormenta con granizo"),
    99: ("storm", "Tormenta fuerte"),
}

DAY_LABELS = ["Hoy", "Mañana", "Pasado", "+3 días"]

STATION_SCRAPE_CONFIG: Dict[str, Dict[str, Any]] = {
    "pajares": {
        "official_url": "https://www.valgrande-pajares.com/",
        "infonieve_url": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/parte-de-nieve/",
        "infonieve_webcams": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
        "cam_keywords": {
            "taquillas": ["taquilla", "base", "baja", "cam1", "camara1", "branillin"],
            "valle_del_sol": ["valle", "sol", "media", "cam2", "camara2"],
            "cuitu_negru": ["cuitu", "cueto", "alta", "cima", "cam3", "camara3"],
        },
        "direct_cams": {},
    },
    "san_isidro": {
        "official_url": "https://www.nieveleonsanisidro.com/",
        "infonieve_url": "https://www.infonieve.es/estacion-esqui/san-isidro/parte-de-nieve/",
        "infonieve_webcams": "https://www.infonieve.es/estacion-esqui/san-isidro/webcams/",
        "cam_keywords": {
            "cebolledo_1700": ["cebolledo", "1700", "base", "cam1"],
            "cebolledo_2000": ["2000", "1950", "alta", "cebolledo"],
            "requejines": ["requejines", "2020"],
            "riopinos": ["riopinos"],
            "salencias": ["salencias", "1500"],
        },
        "direct_cams": {},
    },
    "fuentes_de_invierno": {
        "official_url": "https://fuentesdeinvierno.com/",
        "infonieve_url": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/parte-de-nieve/",
        "infonieve_webcams": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
        "cam_keywords": {
            "zona_baja": ["camara1", "baja", "base", "parking"],
            "zona_media": ["camara2", "media", "llomba"],
            "la_raya": ["raya", "camara3", "puerto"],
        },
        "direct_cams": {
            "zona_baja": "https://fuentesdeinvierno.com/tmp/camara1.jpg",
        },
    },
}


# ---------------------------------------------------------------------------
# Utilidades generales
# ---------------------------------------------------------------------------
def parse_float(text: str) -> Optional[float]:
    if not text:
        return None
    cleaned = text.strip().replace(",", ".")
    match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
    if not match:
        return None
    try:
        return float(match.group(0))
    except ValueError:
        return None


def safe_get(url: str, headers: Optional[Dict[str, str]] = None, timeout: int = REQUEST_TIMEOUT) -> Optional[requests.Response]:
    try:
        resp = requests.get(url, headers=headers or HTTP_HEADERS, timeout=timeout)
        if resp.status_code == 200:
            return resp
        print(f"  [HTTP {resp.status_code}] {url}")
    except requests.RequestException as exc:
        print(f"  [ERROR] {url}: {exc}")
    return None


def wind_chill_c(temp_c: float, wind_kmh: float) -> float:
    """Fórmula oficial Wind Chill (WMO) cuando T <= 10 °C y viento >= 4.8 km/h."""
    if temp_c <= 10.0 and wind_kmh >= 4.8:
        v016 = math.pow(wind_kmh, 0.16)
        return 13.12 + 0.6215 * temp_c - 11.37 * v016 + 0.3965 * temp_c * v016
    return temp_c


def map_yr_symbol(symbol_code: str) -> Tuple[str, str]:
    code = (symbol_code or "").lower()
    if "thunder" in code:
        return ("storm", "Tormenta")
    if "heavysnow" in code:
        return ("snow_heavy", "Nieve intensa")
    if "snow" in code and "sleet" not in code:
        return ("snow", "Nevadas")
    if "sleet" in code:
        return ("sleet", "Aguanieve")
    if "heavyrain" in code:
        return ("rain", "Lluvia fuerte")
    if "lightrain" in code:
        return ("rain_light", "Lluvia débil")
    if "rain" in code:
        return ("rain", "Lluvia")
    if "fog" in code:
        return ("fog", "Niebla")
    if "clearsky" in code or "fair" in code:
        return ("sunny", "Despejado")
    if "partlycloudy" in code:
        return ("partly_cloudy", "Intervalos nubosos")
    if "cloudy" in code:
        return ("cloudy", "Nuboso")
    return ("partly_cloudy", "Variable")


def format_short_label(dt: datetime) -> str:
    months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
    return f"{dt.day:02d} {months[dt.month - 1]} · {dt.strftime('%H:%M')}"


# ---------------------------------------------------------------------------
# Meteorología 4 días × 3 fuentes
# ---------------------------------------------------------------------------
def fetch_yr_forecast(lat: float, lon: float, altitude: int) -> List[Dict[str, Any]]:
    url = (
        f"https://api.met.no/weatherapi/locationforecast/2.0/compact"
        f"?lat={lat:.4f}&lon={lon:.4f}&altitude={int(altitude)}"
    )
    resp = safe_get(url, headers=MET_NO_HEADERS)
    if not resp:
        return []
    try:
        payload = resp.json()
        timeseries = payload["properties"]["timeseries"]
    except (ValueError, KeyError, TypeError):
        return []

    buckets: Dict[str, List[Dict[str, Any]]] = defaultdict(list)
    for entry in timeseries:
        ts_str = entry.get("time")
        if not ts_str:
            continue
        dt_utc = datetime.fromisoformat(ts_str.replace("Z", "+00:00"))
        dt_local = dt_utc.astimezone(TZ_MADRID)
        date_key = dt_local.strftime("%Y-%m-%d")
        buckets[date_key].append(entry)

    today_key = datetime.now(TZ_MADRID).strftime("%Y-%m-%d")
    ordered_dates = [d for d in sorted(buckets.keys()) if d >= today_key][:4]
    if not ordered_dates:
        ordered_dates = sorted(buckets.keys())[:4]

    days_out: List[Dict[str, Any]] = []
    for idx, date_key in enumerate(ordered_dates):
        entries = buckets[date_key]
        temps: List[float] = []
        feels: List[float] = []
        winds_kmh: List[float] = []
        rain_mm = 0.0
        snow_cm = 0.0
        symbol_counts: Dict[str, int] = defaultdict(int)

        for entry in entries:
            data = entry.get("data", {})
            inst = data.get("instant", {}).get("details", {})
            t = inst.get("air_temperature")
            w_ms = inst.get("wind_speed")
            if t is not None:
                temps.append(float(t))
                w_kmh = float(w_ms) * 3.6 if w_ms is not None else 0.0
                winds_kmh.append(w_kmh)
                feels.append(wind_chill_c(float(t), w_kmh))
            elif w_ms is not None:
                winds_kmh.append(float(w_ms) * 3.6)

            next_1h = data.get("next_1_hours")
            next_6h = data.get("next_6_hours")
            if next_1h:
                sym = next_1h.get("summary", {}).get("symbol_code", "")
                if sym:
                    symbol_counts[sym] += 1
                p_mm = float(next_1h.get("details", {}).get("precipitation_amount") or 0.0)
                if p_mm > 0:
                    temp_ref = float(t) if t is not None else 1.5
                    if "snow" in sym or (temp_ref <= 1.0 and "rain" not in sym):
                        snow_cm += p_mm * 0.9
                    elif "sleet" in sym or temp_ref <= 2.0:
                        snow_cm += p_mm * 0.45
                        rain_mm += p_mm * 0.5
                    else:
                        rain_mm += p_mm
            elif next_6h:
                sym = next_6h.get("summary", {}).get("symbol_code", "")
                if sym:
                    symbol_counts[sym] += 1
                p_mm = float(next_6h.get("details", {}).get("precipitation_amount") or 0.0)
                if p_mm > 0:
                    # Evitar doble conteo si ya hay pasos 1h; se divide entre 6 por estimación horaria
                    temp_ref = float(t) if t is not None else 1.5
                    if "snow" in sym or temp_ref <= 1.0:
                        snow_cm += (p_mm / 6.0) * 0.9
                    else:
                        rain_mm += p_mm / 6.0

        if not temps:
            continue

        top_symbol = max(symbol_counts.items(), key=lambda x: x[1])[0] if symbol_counts else "partlycloudy_day"
        icon, condition = map_yr_symbol(top_symbol)
        wind_max = max(winds_kmh) if winds_kmh else 0.0

        days_out.append({
            "date": date_key,
            "label": DAY_LABELS[idx] if idx < len(DAY_LABELS) else f"+{idx} días",
            "icon": icon,
            "condition": condition,
            "temp_max": round(max(temps), 1),
            "temp_min": round(min(temps), 1),
            "feels_max": round(max(feels), 1) if feels else round(max(temps), 1),
            "feels_min": round(min(feels), 1) if feels else round(min(temps), 1),
            "wind_max": round(wind_max, 0),
            "gust_max": round(wind_max * 1.48, 0),
            "snow_cm": round(snow_cm, 1),
            "rain_mm": round(rain_mm, 1),
            "precip_prob": None,
        })

    return days_out


def fetch_open_meteo_forecast(lat: float, lon: float, elevation: int, model: str) -> List[Dict[str, Any]]:
    base_url = "https://api.open-meteo.com/v1/forecast"
    daily_core = [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "apparent_temperature_max",
        "apparent_temperature_min",
        "precipitation_sum",
        "rain_sum",
        "snowfall_sum",
        "wind_speed_10m_max",
        "wind_gusts_10m_max",
    ]
    attempts = [
        (model, daily_core + ["precipitation_probability_max"]),
        (model, daily_core),
        (None, daily_core),
    ]
    payload: Optional[Dict[str, Any]] = None
    for use_model, vars_list in attempts:
        params: Dict[str, Any] = {
            "latitude": lat,
            "longitude": lon,
            "elevation": int(elevation),
            "timezone": "Europe/Madrid",
            "forecast_days": 4,
            "daily": ",".join(vars_list),
        }
        if use_model:
            params["models"] = use_model
        try:
            resp = requests.get(base_url, params=params, headers=HTTP_HEADERS, timeout=REQUEST_TIMEOUT)
            if resp.status_code == 200:
                payload = resp.json()
                break
        except requests.RequestException as exc:
            print(f"  [Open-Meteo {model}] error: {exc}")

    if not payload or "daily" not in payload:
        return []

    d = payload["daily"]
    times = d.get("time", [])[:4]
    out: List[Dict[str, Any]] = []
    for idx, date_key in enumerate(times):
        code = int(d.get("weather_code", [2] * 4)[idx] or 2)
        icon, condition = WMO_MAP.get(code, ("partly_cloudy", "Variable"))
        prob_arr = d.get("precipitation_probability_max")
        prob_val = int(round(prob_arr[idx])) if (prob_arr and idx < len(prob_arr) and prob_arr[idx] is not None) else None

        def _val(key: str, default: float = 0.0) -> float:
            arr = d.get(key)
            if arr and idx < len(arr) and arr[idx] is not None:
                return float(arr[idx])
            return default

        t_max = _val("temperature_2m_max")
        t_min = _val("temperature_2m_min")
        w_max = _val("wind_speed_10m_max")

        out.append({
            "date": date_key,
            "label": DAY_LABELS[idx] if idx < len(DAY_LABELS) else f"+{idx} días",
            "icon": icon,
            "condition": condition,
            "temp_max": round(t_max, 1),
            "temp_min": round(t_min, 1),
            "feels_max": round(_val("apparent_temperature_max", t_max), 1),
            "feels_min": round(_val("apparent_temperature_min", t_min), 1),
            "wind_max": round(w_max, 0),
            "gust_max": round(_val("wind_gusts_10m_max", w_max * 1.4), 0),
            "snow_cm": round(_val("snowfall_sum"), 1),
            "rain_mm": round(_val("rain_sum"), 1),
            "precip_prob": prob_val,
        })
    return out


# ---------------------------------------------------------------------------
# Scraping de partes de nieve (oficiales + respaldo Infonieve)
# ---------------------------------------------------------------------------
def extract_report_from_text(text: str, prev_report: Dict[str, Any]) -> Dict[str, Any]:
    """Extrae indicadores del parte desde texto plano limpio de HTML."""
    parsed: Dict[str, Any] = {}
    lower = text.lower()

    # Estado abierta / cerrada
    if re.search(r"estaci[oó]n\s+cerrada|estado\s*:?\s*cerrada|\bcerrada\b", lower) and not re.search(
        r"estado\s*:?\s*abierta", lower
    ):
        parsed["status"] = "Cerrada"
        parsed["status_key"] = "closed"
    elif re.search(r"estado\s*:?\s*parcial|abierta\s+parcialmente", lower):
        parsed["status"] = "Parcial"
        parsed["status_key"] = "partial"
    elif re.search(r"estado\s*:?\s*abierta|estaci[oó]n\s+abierta|\babierta\b", lower):
        parsed["status"] = "Abierta"
        parsed["status_key"] = "open"

    # Kilómetros abiertos / totales
    m_km_pair = re.search(r"(\d+(?:[.,]\d+)?)\s*(?:km)?\s*/\s*(\d+(?:[.,]\d+)?)\s*km", lower)
    if m_km_pair:
        km_open = parse_float(m_km_pair.group(1))
        km_total = parse_float(m_km_pair.group(2))
        if km_open is not None and km_total is not None and 0 < km_total <= 200:
            parsed["km_open"] = min(km_open, km_total)
            parsed["km_total"] = km_total
    else:
        m_km_open = re.search(r"km\.?\s*(?:esquiables|abiertos)[^0-9]{0,20}(\d+(?:[.,]\d+)?)", lower)
        if m_km_open:
            val = parse_float(m_km_open.group(1))
            max_km = float(prev_report.get("km_total") or 40.0)
            if val is not None and 0 <= val <= max_km:
                parsed["km_open"] = val

    # Previsión km mañana (si se publica explícitamente)
    m_tmrw = re.search(r"ma[ñn]ana[^0-9]{0,30}(\d+(?:[.,]\d+)?)\s*km", lower)
    if m_tmrw:
        val = parse_float(m_tmrw.group(1))
        max_km = float(parsed.get("km_total") or prev_report.get("km_total") or 40.0)
        if val is not None and 0 <= val <= max_km:
            parsed["forecast_tomorrow_km"] = round(val, 1)
            parsed["forecast_tomorrow_type"] = "oficial"

    # Espesores (cm)
    m_snow = re.search(r"(\d{1,3})\s*(?:cm)?\s*[-–a/]\s*(\d{1,3})\s*cm", lower)
    if m_snow:
        smin = int(m_snow.group(1))
        smax = int(m_snow.group(2))
        if 0 <= smin <= smax <= 600:
            parsed["snow_min_cm"] = smin
            parsed["snow_max_cm"] = smax

    # Calidad nieve
    for q in ["polvo-dura", "polvo dura", "polvo", "húmeda", "humeda", "dura", "primavera", "pisada"]:
        if re.search(rf"calidad[^.\n]{{0,30}}\b{re.escape(q)}\b|\bnieve\s+{re.escape(q)}\b", lower):
            parsed["snow_quality"] = q.capitalize().replace("Humeda", "Húmeda")
            break

    # Remontes abiertos / totales
    m_lifts = re.search(r"remontes[^0-9]{0,25}(\d{1,2})\s*/\s*(\d{1,2})", lower)
    if m_lifts:
        lo = int(m_lifts.group(1))
        lt = int(m_lifts.group(2))
        if 0 <= lo <= lt <= 40:
            parsed["lifts_open"] = lo
            parsed["lifts_total"] = lt

    # Pistas por color (verdes, azules, rojas, negras)
    slopes_found: Dict[str, Dict[str, int]] = {}
    for color_key, word in [
        ("verdes", r"verdes?"),
        ("azules", r"azules?"),
        ("rojas", r"rojas?"),
        ("negras", r"negras?"),
    ]:
        m_c = re.search(rf"{word}[^0-9]{{0,15}}(\d{{1,2}})\s*/\s*(\d{{1,2}})", lower)
        if m_c:
            op = int(m_c.group(1))
            tot = int(m_c.group(2))
            if 0 <= op <= tot <= 40:
                slopes_found[color_key] = {"open": op, "total": tot}
    if slopes_found:
        merged_slopes = json.loads(json.dumps(prev_report.get("slopes", {})))
        for k, v in slopes_found.items():
            # Conservamos total oficial si el scraper solo capta parciales coherentes
            if k in merged_slopes:
                merged_slopes[k]["open"] = min(v["open"], merged_slopes[k]["total"])
            else:
                merged_slopes[k] = v
        parsed["slopes"] = merged_slopes

    return parsed


def estimate_tomorrow_km(report: Dict[str, Any], weather_sources: Dict[str, List[Dict[str, Any]]]) -> Tuple[float, str, str]:
    """Calcula una estimación conservadora para mañana cuando el parte no publica cifra oficial."""
    km_open = float(report.get("km_open") or 0.0)
    km_total = float(report.get("km_total") or 0.0)

    yr_days = weather_sources.get("yr") or []
    ec_days = weather_sources.get("ecmwf") or []
    gfs_days = weather_sources.get("gfs") or []

    tomorrow_entries = [d[1] for d in (yr_days, ec_days, gfs_days) if len(d) > 1]
    if not tomorrow_entries:
        return round(km_open, 1), "estimada", "Sin previsión meteo disponible; se mantiene el dato de hoy."

    avg_snow = sum(float(x.get("snow_cm") or 0.0) for x in tomorrow_entries) / len(tomorrow_entries)
    avg_wind = sum(float(x.get("wind_max") or 0.0) for x in tomorrow_entries) / len(tomorrow_entries)
    avg_rain = sum(float(x.get("rain_mm") or 0.0) for x in tomorrow_entries) / len(tomorrow_entries)

    if avg_wind >= 55:
        est = max(0.0, km_open * 0.7)
        note = f"Aviso por viento fuerte ({avg_wind:.0f} km/h): posible cierre parcial de remontes en cota alta."
    elif km_open == 0 and avg_snow >= 12:
        est = 0.0
        note = f"Nevada destacada prevista ({avg_snow:.0f} cm); posible preparación de pistas si consolida."
    elif km_open > 0 and avg_snow >= 6:
        est = min(km_total, km_open + max(0.5, km_total * 0.06))
        note = f"Previsión favorable de nieve ({avg_snow:.0f} cm): posible ampliación ligera de dominio."
    elif km_open > 0 and avg_rain >= 4:
        est = max(0.0, km_open * 0.9)
        note = f"Lluvia prevista ({avg_rain:.1f} mm): podría afectar ligeramente a cotas bajas."
    else:
        est = km_open
        note = "Condiciones estables respecto a hoy (estimación automática; consultar parte matinal oficial)."

    return round(est, 1), "estimada", note


def scrape_station_report(station: Dict[str, Any], cfg: Dict[str, Any]) -> Tuple[Dict[str, Any], str]:
    prev_report = json.loads(json.dumps(station.get("report", {})))
    candidates = [
        ("Web oficial", cfg.get("official_url", "")),
        ("Infonieve", cfg.get("infonieve_url", "")),
    ]

    best_parsed: Dict[str, Any] = {}
    used_source = ""
    for label, url in candidates:
        if not url:
            continue
        resp = safe_get(url)
        if not resp:
            continue
        soup = BeautifulSoup(resp.text, "lxml")
        for tag in soup(["script", "style", "noscript"]):
            tag.decompose()
        plain = " ".join(soup.get_text(separator=" ").split())
        parsed = extract_report_from_text(plain, prev_report)
        if len(parsed) > len(best_parsed):
            # Combinamos sin perder campos buenos ya detectados
            combined = dict(best_parsed)
            combined.update(parsed)
            best_parsed = combined
            used_source = label if not used_source else f"{used_source} + {label}"
        elif parsed and not best_parsed:
            best_parsed = parsed
            used_source = label

    now_iso = datetime.now(TZ_MADRID).isoformat(timespec="seconds")
    updated = dict(prev_report)
    if best_parsed:
        updated.update(best_parsed)
        updated["updated_at"] = now_iso
        updated["source_used"] = used_source or "Web oficial"
        status_note = f"ok:{len(best_parsed)}_fields({used_source})"
    else:
        updated["source_used"] = prev_report.get("source_used", "Referencia previa (sin cambios)")
        status_note = "fallback_prev"

    # Previsión de km para mañana
    if updated.get("forecast_tomorrow_type") != "oficial" or "forecast_tomorrow_km" not in best_parsed:
        est_km, est_type, est_note = estimate_tomorrow_km(updated, station.get("weather", {}).get("sources", {}))
        updated["forecast_tomorrow_km"] = est_km
        updated["forecast_tomorrow_type"] = est_type
        updated["forecast_tomorrow_note"] = est_note

    return updated, status_note


# ---------------------------------------------------------------------------
# Descarga, compresión y archivo de webcams
# ---------------------------------------------------------------------------
def discover_image_urls(page_url: str) -> List[str]:
    resp = safe_get(page_url)
    if not resp:
        return []
    soup = BeautifulSoup(resp.text, "lxml")
    found: List[str] = []
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or ""
        if not src:
            continue
        full = urljoin(page_url, src)
        low = full.lower()
        if any(bad in low for bad in ["logo", "icon", "sprite", "avatar", "banner", "favicon", "svg"]):
            continue
        if any(ext in low for ext in [".jpg", ".jpeg", "camara", "webcam", "cam"]):
            if full not in found:
                found.append(full)
    return found


def pick_cam_url(cam_id: str, keywords: List[str], discovered: List[str], direct_map: Dict[str, str]) -> Optional[str]:
    if cam_id in direct_map:
        return direct_map[cam_id]
    for url in discovered:
        low = url.lower()
        if any(kw in low for kw in keywords):
            return url
    return None


def download_and_compress_jpeg(url: str) -> Optional[Tuple[bytes, str]]:
    resp = safe_get(url, timeout=20)
    if not resp:
        return None
    ctype = (resp.headers.get("Content-Type") or "").lower()
    if "image" not in ctype and not url.lower().endswith((".jpg", ".jpeg")):
        return None
    raw = resp.content
    if len(raw) < 4000:
        return None
    try:
        with Image.open(io.BytesIO(raw)) as img:
            rgb = img.convert("RGB")
            if rgb.width > MAX_CAM_WIDTH:
                ratio = MAX_CAM_WIDTH / float(rgb.width)
                new_height = int(round(rgb.height * ratio))
                rgb = rgb.resize((MAX_CAM_WIDTH, new_height), Image.Resampling.LANCZOS)
            buf = io.BytesIO()
            rgb.save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True)
            data = buf.getvalue()
            sha = hashlib.sha256(data).hexdigest()
            return data, sha
    except Exception as exc:
        print(f"  [IMG ERROR] {url}: {exc}")
        return None


def update_station_webcams(station: Dict[str, Any], cfg: Dict[str, Any]) -> str:
    discovered: List[str] = []
    for page_url in [cfg.get("official_url", ""), cfg.get("infonieve_webcams", "")]:
        if page_url:
            discovered.extend(discover_image_urls(page_url))

    direct_map = cfg.get("direct_cams", {})
    keywords_map = cfg.get("cam_keywords", {})
    saved_count = 0
    now_dt = datetime.now(TZ_MADRID)
    stamp = now_dt.strftime("%Y%m%d_%H%M")
    label = format_short_label(now_dt)

    for cam in station.get("webcams", []):
        cam_id = cam["id"]
        candidate_url = cam.get("live_url") or pick_cam_url(
            cam_id, keywords_map.get(cam_id, [cam_id]), discovered, direct_map
        )
        if not candidate_url:
            continue

        result = download_and_compress_jpeg(candidate_url)
        if not result:
            continue
        jpeg_bytes, sha = result

        # Solo actualizamos live_url cuando la descarga funciona
        if not cam.get("live_url") and urlparse(candidate_url).scheme in ("http", "https"):
            cam["live_url"] = candidate_url

        cam_dir = WEBCAMS_DIR / station["id"] / cam_id
        cam_dir.mkdir(parents=True, exist_ok=True)

        # Deduplicación con la última captura real
        history = [h for h in cam.get("history", []) if not h.get("is_sample")]
        last_sha = history[-1].get("sha256") if history else None
        if last_sha == sha:
            continue

        file_path = cam_dir / f"{stamp}.jpg"
        file_path.write_bytes(jpeg_bytes)
        rel_path = file_path.relative_to(ROOT_DIR).as_posix()

        history.append({
            "timestamp": now_dt.isoformat(timespec="seconds"),
            "label": label,
            "url": rel_path,
            "sha256": sha,
            "is_sample": False,
        })

        # Rotación: mantener máximo MAX_HISTORY_PER_CAM capturas reales
        while len(history) > MAX_HISTORY_PER_CAM:
            removed = history.pop(0)
            old_path = ROOT_DIR / removed.get("url", "")
            if old_path.is_file() and "sample" not in old_path.parts:
                try:
                    old_path.unlink()
                except OSError:
                    pass

        cam["history"] = history
        cam["latest_image"] = rel_path
        cam["is_sample"] = False
        saved_count += 1

    return f"saved:{saved_count}"


# ---------------------------------------------------------------------------
# Escritura atómica
# ---------------------------------------------------------------------------
def save_data_atomic(data: Dict[str, Any]) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"

    tmp_json = DATA_JSON.with_suffix(".json.tmp")
    tmp_json.write_text(json_text, encoding="utf-8")
    os.replace(tmp_json, DATA_JSON)

    tmp_js = DATA_JS.with_suffix(".js.tmp")
    tmp_js.write_text(f"window.SKI_DATA = {json_text.rstrip()};\n", encoding="utf-8")
    os.replace(tmp_js, DATA_JS)


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> int:
    if not DATA_JSON.is_file():
        print(f"ERROR: No existe {DATA_JSON}", file=sys.stderr)
        return 1

    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    now_iso = datetime.now(TZ_MADRID).isoformat(timespec="seconds")
    scraper_log: Dict[str, Any] = {"last_run": now_iso, "stations": {}}
    any_weather_ok = False

    for station in data.get("stations", []):
        st_id = station["id"]
        print(f"\n=== Actualizando {station['name']} ({st_id}) ===")
        coords = station["coords"]
        lat = float(coords["lat"])
        lon = float(coords["lon"])
        alt = int(coords["altitude"])

        # 1) Meteorología 4 días × 3 fuentes
        weather_sources = station.setdefault("weather", {}).setdefault("sources", {})
        weather_status: Dict[str, str] = {}

        yr_days = fetch_yr_forecast(lat, lon, alt)
        if yr_days:
            weather_sources["yr"] = yr_days
            weather_status["yr"] = f"ok:{len(yr_days)}d"
            any_weather_ok = True
        else:
            weather_status["yr"] = "fallback_prev"

        ec_days = fetch_open_meteo_forecast(lat, lon, alt, "ecmwf_ifs")
        if ec_days:
            weather_sources["ecmwf"] = ec_days
            weather_status["ecmwf"] = f"ok:{len(ec_days)}d"
            any_weather_ok = True
        else:
            weather_status["ecmwf"] = "fallback_prev"

        gf_days = fetch_open_meteo_forecast(lat, lon, alt, "gfs_seamless")
        if gf_days:
            weather_sources["gfs"] = gf_days
            weather_status["gfs"] = f"ok:{len(gf_days)}d"
            any_weather_ok = True
        else:
            weather_status["gfs"] = "fallback_prev"

        if any(v.startswith("ok:") for v in weather_status.values()):
            station["weather"]["updated_at"] = now_iso

        # 2) Parte de nieve (oficial + respaldo Infonieve)
        cfg = STATION_SCRAPE_CONFIG.get(st_id, {})
        updated_report, report_status = scrape_station_report(station, cfg)
        station["report"] = updated_report

        # 3) Webcams e histórico
        cam_status = update_station_webcams(station, cfg)

        scraper_log["stations"][st_id] = {
            "weather": weather_status,
            "report": report_status,
            "webcams": cam_status,
        }
        print(f"  Meteo: {weather_status} | Parte: {report_status} | Webcams: {cam_status}")

    # Actualizar metadatos globales
    data["meta"]["generated_at"] = now_iso
    if any_weather_ok:
        data["meta"]["is_initial_sample"] = False
        data["meta"]["notice"] = ""
    scraper_log["status"] = "ok" if any_weather_ok else "partial"
    data["meta"]["scraper_log"] = scraper_log

    save_data_atomic(data)
    print(f"\nGuardado correctamente: {DATA_JSON} y {DATA_JS}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
