window.SKI_DATA = {
  "meta": {
    "title": "Parte de Nieve · Cordillera Cantábrica",
    "generated_at": "2026-12-29T22:00:00+01:00",
    "timezone": "Europe/Madrid",
    "is_initial_sample": true,
    "notice": "Datos iniciales de referencia con totales oficiales verificados. Al activar GitHub Actions en tu repositorio, la web se actualiza automáticamente cada hora con partes reales, capturas de webcam y meteorología en directo.",
    "weather_sources": [
      {
        "id": "yr",
        "name": "Yr.no · MET Norway",
        "short_name": "Yr.no",
        "model": "Instituto Meteorológico de Noruega",
        "badge_color": "#38bdf8",
        "description": "API oficial Locationforecast 2.0 (alta precisión en montaña)"
      },
      {
        "id": "ecmwf",
        "name": "Open-Meteo · ECMWF",
        "short_name": "ECMWF (Windy)",
        "model": "Modelo Europeo IFS",
        "badge_color": "#34d399",
        "description": "Modelo europeo de referencia utilizado en Windy"
      },
      {
        "id": "gfs",
        "name": "NOAA · GFS",
        "short_name": "GFS (Snow-Forecast)",
        "model": "Modelo Americano Global",
        "badge_color": "#fbbf24",
        "description": "Modelo global americano GFS Seamless"
      }
    ],
    "scraper_log": {
      "status": "initial_sample",
      "last_run": "2026-12-29T22:00:00+01:00",
      "notes": "Ejecución inicial de plantilla. Se actualizará automáticamente en GitHub Actions."
    }
  },
  "stations": [
    {
      "id": "pajares",
      "name": "Valgrande-Pajares",
      "short_name": "Pajares",
      "region": "Asturias / León",
      "municipality": "Lena (Asturias)",
      "coords": {
        "lat": 42.9803,
        "lon": -5.7758,
        "altitude": 1700
      },
      "elevation": {
        "min": 1400,
        "max": 1950
      },
      "links": {
        "official": "https://www.valgrande-pajares.com/",
        "infonieve": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/parte-de-nieve/",
        "webcams_page": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
        "yr": "https://www.yr.no/en/forecast/daily-table/42.9803,-5.7758",
        "windy": "https://www.windy.com/42.980/-5.776?snow,42.980,-5.776,11",
        "snow_forecast": "https://www.snow-forecast.com/resorts/Valgrande-Pajares/6day/mid",
        "aemet": "https://www.aemet.es/es/eltiempo/prediccion/municipios/lena-id33033",
        "eltiempo": "https://www.eltiempo.es/valgrande-pajares.html"
      },
      "report": {
        "status": "Cerrada",
        "status_key": "closed",
        "updated_at": "2026-12-29T09:00:00+01:00",
        "km_open": 0.0,
        "km_total": 22.58,
        "forecast_tomorrow_km": 0.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Pendiente de nuevas precipitaciones en cotas medias/altas. Telecabina turística operativa fines de semana según viento.",
        "snow_min_cm": 0,
        "snow_max_cm": 15,
        "snow_quality": "Sin nieve suficiente",
        "lifts_open": 0,
        "lifts_total": 7,
        "slopes": {
          "verdes": { "open": 0, "total": 8 },
          "azules": { "open": 0, "total": 12 },
          "rojas": { "open": 0, "total": 15 },
          "negras": { "open": 0, "total": 3 }
        },
        "observations": "Parte de referencia inicial basado en el último estado público consultado (cerrada para esquí a la espera de nevadas). Al activar GitHub Actions se sincronizará con el parte diario oficial.",
        "source_used": "Referencia inicial"
      },
      "webcams": [
        {
          "id": "taquillas",
          "name": "Base · Taquillas",
          "elevation": "1.400 m",
          "live_url": "",
          "external_page": "https://www.valgrande-pajares.com/",
          "latest_image": "data/webcams/sample/pajares_1500.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/pajares_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/pajares_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/pajares_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/pajares_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "valle_del_sol",
          "name": "Valle del Sol",
          "elevation": "1.700 m",
          "live_url": "",
          "external_page": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
          "latest_image": "data/webcams/sample/pajares_1300.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/pajares_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/pajares_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/pajares_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/pajares_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "cuitu_negru",
          "name": "Cuitu Negru",
          "elevation": "1.890 m",
          "live_url": "",
          "external_page": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
          "latest_image": "data/webcams/sample/pajares_1100.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/pajares_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/pajares_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/pajares_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/pajares_1500.svg", "is_sample": true }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-29T22:00:00+01:00",
        "sources": {
          "yr": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Intervalos nubosos", "temp_max": 3, "temp_min": -2, "feels_max": 0, "feels_min": -6, "wind_max": 24, "gust_max": 38, "snow_cm": 0.0, "rain_mm": 0.2, "precip_prob": 20 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve débil", "temp_max": 0, "temp_min": -5, "feels_max": -4, "feels_min": -11, "wind_max": 34, "gust_max": 52, "snow_cm": 6.5, "rain_mm": 0.0, "precip_prob": 75 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Nevadas moderadas", "temp_max": -1, "temp_min": -6, "feels_max": -6, "feels_min": -13, "wind_max": 42, "gust_max": 64, "snow_cm": 14.0, "rain_mm": 0.0, "precip_prob": 90 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Despejado y frío", "temp_max": 2, "temp_min": -7, "feels_max": -1, "feels_min": -11, "wind_max": 18, "gust_max": 28, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 10 }
          ],
          "ecmwf": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Nubes y claros", "temp_max": 3.5, "temp_min": -1.8, "feels_max": 0.4, "feels_min": -5.6, "wind_max": 26, "gust_max": 41, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 15 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Chubascos de nieve", "temp_max": 0.4, "temp_min": -4.6, "feels_max": -3.8, "feels_min": -10.4, "wind_max": 36, "gust_max": 55, "snow_cm": 5.2, "rain_mm": 0.3, "precip_prob": 70 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Nevada continua", "temp_max": -0.8, "temp_min": -5.9, "feels_max": -5.9, "feels_min": -12.6, "wind_max": 40, "gust_max": 60, "snow_cm": 16.5, "rain_mm": 0.0, "precip_prob": 88 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "partly_cloudy", "condition": "Poco nuboso", "temp_max": 1.6, "temp_min": -6.5, "feels_max": -1.5, "feels_min": -10.8, "wind_max": 16, "gust_max": 25, "snow_cm": 0.5, "rain_mm": 0.0, "precip_prob": 15 }
          ],
          "gfs": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "cloudy", "condition": "Nuboso", "temp_max": 2.8, "temp_min": -2.2, "feels_max": -0.5, "feels_min": -6.2, "wind_max": 22, "gust_max": 36, "snow_cm": 0.4, "rain_mm": 0.0, "precip_prob": 25 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve intermitente", "temp_max": -0.2, "temp_min": -5.1, "feels_max": -4.5, "feels_min": -11.2, "wind_max": 31, "gust_max": 49, "snow_cm": 8.1, "rain_mm": 0.0, "precip_prob": 80 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow", "condition": "Nieve moderada", "temp_max": -1.2, "temp_min": -6.4, "feels_max": -6.2, "feels_min": -13.1, "wind_max": 44, "gust_max": 68, "snow_cm": 11.8, "rain_mm": 0.0, "precip_prob": 85 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Soleado", "temp_max": 2.4, "temp_min": -6.8, "feels_max": -0.8, "feels_min": -10.5, "wind_max": 19, "gust_max": 30, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 10 }
          ]
        }
      }
    },
    {
      "id": "san_isidro",
      "name": "San Isidro",
      "short_name": "San Isidro",
      "region": "León",
      "municipality": "Puebla de Lillo (León)",
      "coords": {
        "lat": 43.0631,
        "lon": -5.3742,
        "altitude": 1800
      },
      "elevation": {
        "min": 1500,
        "max": 2100
      },
      "links": {
        "official": "https://www.nieveleonsanisidro.com/",
        "infonieve": "https://www.infonieve.es/estacion-esqui/san-isidro/parte-de-nieve/",
        "webcams_page": "https://www.nieveleonsanisidro.com/",
        "yr": "https://www.yr.no/en/forecast/daily-table/43.0631,-5.3742",
        "windy": "https://www.windy.com/43.063/-5.374?snow,43.063,-5.374,11",
        "snow_forecast": "https://www.snow-forecast.com/resorts/San-Isidro/6day/mid",
        "aemet": "https://www.aemet.es/es/eltiempo/prediccion/municipios/puebla-de-lillo-id24121",
        "eltiempo": "https://www.eltiempo.es/san-isidro.html"
      },
      "report": {
        "status": "Abierta",
        "status_key": "open",
        "updated_at": "2026-12-29T09:00:00+01:00",
        "km_open": 10.0,
        "km_total": 34.0,
        "forecast_tomorrow_km": 11.2,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Si entran las nevadas previstas esta noche podrían habilitarse sectores de enlace en Cebolledo y Requejines.",
        "snow_min_cm": 15,
        "snow_max_cm": 45,
        "snow_quality": "Húmeda / Polvo en cota alta",
        "lifts_open": 7,
        "lifts_total": 15,
        "slopes": {
          "verdes": { "open": 3, "total": 6 },
          "azules": { "open": 3, "total": 8 },
          "rojas": { "open": 4, "total": 13 },
          "negras": { "open": 0, "total": 4 }
        },
        "observations": "Parte de referencia inicial basado en el último estado público consultado (teléfono oficial NieveLeón: 987 731 115). Al activar GitHub Actions se actualizará automáticamente.",
        "source_used": "Referencia inicial"
      },
      "webcams": [
        {
          "id": "cebolledo_1700",
          "name": "Cebolledo",
          "elevation": "1.700 m",
          "live_url": "",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/sample/sanisidro_1500.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/sanisidro_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/sanisidro_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/sanisidro_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/sanisidro_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "cebolledo_2000",
          "name": "Cebolledo Alto",
          "elevation": "2.000 m",
          "live_url": "",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/sample/sanisidro_1100.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/sanisidro_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/sanisidro_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/sanisidro_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/sanisidro_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "requejines",
          "name": "Requejines",
          "elevation": "2.020 m",
          "live_url": "",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/sample/sanisidro_1300.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/sanisidro_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/sanisidro_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/sanisidro_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/sanisidro_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "riopinos",
          "name": "Riopinos",
          "elevation": "1.950 m",
          "live_url": "",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/sample/sanisidro_0900.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/sanisidro_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/sanisidro_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/sanisidro_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/sanisidro_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "salencias",
          "name": "Salencias",
          "elevation": "1.500 m",
          "live_url": "",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/sample/sanisidro_1500.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/sanisidro_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/sanisidro_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/sanisidro_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/sanisidro_1500.svg", "is_sample": true }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-29T22:00:00+01:00",
        "sources": {
          "yr": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Nubes altas", "temp_max": 2, "temp_min": -3, "feels_max": -1, "feels_min": -7, "wind_max": 22, "gust_max": 35, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 15 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve en cotas", "temp_max": -1, "temp_min": -6, "feels_max": -5, "feels_min": -12, "wind_max": 32, "gust_max": 48, "snow_cm": 9.0, "rain_mm": 0.0, "precip_prob": 80 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Fuerte nevada", "temp_max": -2, "temp_min": -7, "feels_max": -7, "feels_min": -14, "wind_max": 38, "gust_max": 58, "snow_cm": 18.0, "rain_mm": 0.0, "precip_prob": 92 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Sol y heladas", "temp_max": 1, "temp_min": -8, "feels_max": -2, "feels_min": -13, "wind_max": 15, "gust_max": 24, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 5 }
          ],
          "ecmwf": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "sunny", "condition": "Poco nuboso", "temp_max": 2.6, "temp_min": -2.7, "feels_max": -0.6, "feels_min": -6.8, "wind_max": 24, "gust_max": 38, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 10 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nevadas débiles", "temp_max": -0.5, "temp_min": -5.4, "feels_max": -4.6, "feels_min": -11.3, "wind_max": 33, "gust_max": 51, "snow_cm": 7.4, "rain_mm": 0.0, "precip_prob": 75 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Nevadas intensas", "temp_max": -1.7, "temp_min": -6.9, "feels_max": -6.8, "feels_min": -13.9, "wind_max": 41, "gust_max": 63, "snow_cm": 21.0, "rain_mm": 0.0, "precip_prob": 90 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "partly_cloudy", "condition": "Despejando", "temp_max": 0.8, "temp_min": -7.6, "feels_max": -2.4, "feels_min": -12.1, "wind_max": 17, "gust_max": 27, "snow_cm": 0.8, "rain_mm": 0.0, "precip_prob": 15 }
          ],
          "gfs": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Intervalos nubosos", "temp_max": 1.9, "temp_min": -3.1, "feels_max": -1.4, "feels_min": -7.3, "wind_max": 20, "gust_max": 32, "snow_cm": 0.2, "rain_mm": 0.0, "precip_prob": 20 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve moderada", "temp_max": -1.2, "temp_min": -6.2, "feels_max": -5.5, "feels_min": -12.5, "wind_max": 29, "gust_max": 46, "snow_cm": 11.2, "rain_mm": 0.0, "precip_prob": 82 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow", "condition": "Nieve persistente", "temp_max": -2.1, "temp_min": -7.3, "feels_max": -7.2, "feels_min": -14.2, "wind_max": 39, "gust_max": 60, "snow_cm": 15.6, "rain_mm": 0.0, "precip_prob": 86 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Cielo raso", "temp_max": 1.5, "temp_min": -8.1, "feels_max": -1.6, "feels_min": -12.8, "wind_max": 14, "gust_max": 23, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 10 }
          ]
        }
      }
    },
    {
      "id": "fuentes_de_invierno",
      "name": "Fuentes de Invierno",
      "short_name": "Fuentes",
      "region": "Asturias",
      "municipality": "Aller (Asturias)",
      "coords": {
        "lat": 43.0596,
        "lon": -5.3944,
        "altitude": 1720
      },
      "elevation": {
        "min": 1487,
        "max": 1950
      },
      "links": {
        "official": "https://fuentesdeinvierno.com/",
        "infonieve": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/parte-de-nieve/",
        "webcams_page": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
        "yr": "https://www.yr.no/en/forecast/daily-table/43.0596,-5.3944",
        "windy": "https://www.windy.com/43.060/-5.394?snow,43.060,-5.394,11",
        "snow_forecast": "https://www.snow-forecast.com/resorts/Fuentes-de-Invierno/6day/mid",
        "aemet": "https://www.aemet.es/es/eltiempo/prediccion/municipios/aller-id33002",
        "eltiempo": "https://www.eltiempo.es/fuentes-de-invierno.html"
      },
      "report": {
        "status": "Cerrada",
        "status_key": "closed",
        "updated_at": "2026-12-29T09:00:00+01:00",
        "km_open": 0.0,
        "km_total": 8.76,
        "forecast_tomorrow_km": 0.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "A la espera de acumulación suficiente tras las nevadas previstas entre mañana y pasado.",
        "snow_min_cm": 5,
        "snow_max_cm": 20,
        "snow_quality": "En espera de nevada",
        "lifts_open": 0,
        "lifts_total": 5,
        "slopes": {
          "verdes": { "open": 0, "total": 3 },
          "azules": { "open": 0, "total": 3 },
          "rojas": { "open": 0, "total": 6 },
          "negras": { "open": 0, "total": 3 }
        },
        "observations": "Parte de referencia inicial con los totales oficiales de la estación (15 pistas / 8,76 km). Al activar GitHub Actions se actualizará automáticamente con el parte y las cámaras en directo.",
        "source_used": "Referencia inicial"
      },
      "webcams": [
        {
          "id": "zona_baja",
          "name": "Zona Baja",
          "elevation": "1.487 m",
          "live_url": "https://fuentesdeinvierno.com/tmp/camara1.jpg",
          "external_page": "https://fuentesdeinvierno.com/",
          "latest_image": "data/webcams/sample/fuentes_1500.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/fuentes_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/fuentes_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/fuentes_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/fuentes_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "zona_media",
          "name": "Zona Media",
          "elevation": "1.700 m",
          "live_url": "",
          "external_page": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
          "latest_image": "data/webcams/sample/fuentes_1300.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/fuentes_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/fuentes_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/fuentes_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/fuentes_1500.svg", "is_sample": true }
          ]
        },
        {
          "id": "la_raya",
          "name": "La Raya",
          "elevation": "1.520 m",
          "live_url": "",
          "external_page": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
          "latest_image": "data/webcams/sample/fuentes_1100.svg",
          "is_sample": true,
          "history": [
            { "timestamp": "2026-12-29T09:00:00+01:00", "label": "29 dic · 09:00", "url": "data/webcams/sample/fuentes_0900.svg", "is_sample": true },
            { "timestamp": "2026-12-29T11:00:00+01:00", "label": "29 dic · 11:00", "url": "data/webcams/sample/fuentes_1100.svg", "is_sample": true },
            { "timestamp": "2026-12-29T13:00:00+01:00", "label": "29 dic · 13:00", "url": "data/webcams/sample/fuentes_1300.svg", "is_sample": true },
            { "timestamp": "2026-12-29T15:00:00+01:00", "label": "29 dic · 15:00", "url": "data/webcams/sample/fuentes_1500.svg", "is_sample": true }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-29T22:00:00+01:00",
        "sources": {
          "yr": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Intervalos nubosos", "temp_max": 2.5, "temp_min": -2.5, "feels_max": -0.5, "feels_min": -6.5, "wind_max": 23, "gust_max": 36, "snow_cm": 0.0, "rain_mm": 0.1, "precip_prob": 20 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve débil", "temp_max": -0.5, "temp_min": -5.5, "feels_max": -4.6, "feels_min": -11.6, "wind_max": 32, "gust_max": 50, "snow_cm": 8.0, "rain_mm": 0.0, "precip_prob": 78 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Nevada intensa", "temp_max": -1.5, "temp_min": -6.5, "feels_max": -6.5, "feels_min": -13.5, "wind_max": 40, "gust_max": 60, "snow_cm": 16.5, "rain_mm": 0.0, "precip_prob": 90 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Despejado", "temp_max": 1.5, "temp_min": -7.5, "feels_max": -1.5, "feels_min": -12.0, "wind_max": 16, "gust_max": 26, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 10 }
          ],
          "ecmwf": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "partly_cloudy", "condition": "Nubes dispersas", "temp_max": 3.0, "temp_min": -2.1, "feels_max": 0.0, "feels_min": -6.0, "wind_max": 25, "gust_max": 39, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 15 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Chubascos nieve", "temp_max": 0.0, "temp_min": -4.9, "feels_max": -4.2, "feels_min": -10.8, "wind_max": 34, "gust_max": 52, "snow_cm": 6.8, "rain_mm": 0.2, "precip_prob": 72 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow_heavy", "condition": "Nieve persistente", "temp_max": -1.3, "temp_min": -6.4, "feels_max": -6.3, "feels_min": -13.2, "wind_max": 42, "gust_max": 64, "snow_cm": 19.0, "rain_mm": 0.0, "precip_prob": 89 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "partly_cloudy", "condition": "Sol y nubes", "temp_max": 1.2, "temp_min": -7.1, "feels_max": -2.0, "feels_min": -11.4, "wind_max": 17, "gust_max": 27, "snow_cm": 0.4, "rain_mm": 0.0, "precip_prob": 12 }
          ],
          "gfs": [
            { "date": "2026-12-29", "label": "Hoy", "icon": "cloudy", "condition": "Cielos cubiertos", "temp_max": 2.2, "temp_min": -2.8, "feels_max": -1.1, "feels_min": -7.0, "wind_max": 21, "gust_max": 34, "snow_cm": 0.3, "rain_mm": 0.0, "precip_prob": 22 },
            { "date": "2026-12-30", "label": "Mañana", "icon": "snow", "condition": "Nieve moderada", "temp_max": -0.9, "temp_min": -5.8, "feels_max": -5.2, "feels_min": -12.0, "wind_max": 30, "gust_max": 47, "snow_cm": 10.4, "rain_mm": 0.0, "precip_prob": 81 },
            { "date": "2026-12-31", "label": "Pasado", "icon": "snow", "condition": "Nieve continua", "temp_max": -1.8, "temp_min": -6.9, "feels_max": -6.8, "feels_min": -13.9, "wind_max": 40, "gust_max": 61, "snow_cm": 14.5, "rain_mm": 0.0, "precip_prob": 84 },
            { "date": "2027-01-01", "label": "+3 días", "icon": "sunny", "condition": "Soleado", "temp_max": 1.8, "temp_min": -7.6, "feels_max": -1.3, "feels_min": -12.1, "wind_max": 15, "gust_max": 24, "snow_cm": 0.0, "rain_mm": 0.0, "precip_prob": 8 }
          ]
        }
      }
    }
  ]
};
