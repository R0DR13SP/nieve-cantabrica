/* ============================================================
   Nieve Cantábrica · Lógica de interfaz (sin dependencias externas)
   ============================================================ */
(function () {
  'use strict';

  const WEATHER_ICONS = {
    sunny: '☀️',
    partly_cloudy: '⛅',
    cloudy: '☁️',
    fog: '🌫️',
    rain_light: '🌦️',
    rain: '🌧️',
    sleet: '🌨️',
    snow: '❄️',
    snow_heavy: '🌨️',
    storm: '⛈️',
  };

  const WMO_MAP = {
    0: ['sunny', 'Despejado'],
    1: ['sunny', 'Mayormente despejado'],
    2: ['partly_cloudy', 'Intervalos nubosos'],
    3: ['cloudy', 'Nuboso'],
    45: ['fog', 'Niebla'],
    48: ['fog', 'Niebla engelante'],
    51: ['rain_light', 'Llovizna débil'],
    53: ['rain_light', 'Llovizna'],
    55: ['rain', 'Llovizna intensa'],
    56: ['sleet', 'Llovizna helada'],
    57: ['sleet', 'Llovizna helada fuerte'],
    61: ['rain_light', 'Lluvia débil'],
    63: ['rain', 'Lluvia moderada'],
    65: ['rain', 'Lluvia fuerte'],
    66: ['sleet', 'Aguanieve helada'],
    67: ['sleet', 'Lluvia helada fuerte'],
    71: ['snow', 'Nieve débil'],
    73: ['snow', 'Nieve moderada'],
    75: ['snow_heavy', 'Nieve intensa'],
    77: ['snow', 'Granulado de nieve'],
    80: ['rain_light', 'Chubascos débiles'],
    81: ['rain', 'Chubascos moderados'],
    82: ['rain', 'Chubascos fuertes'],
    85: ['snow', 'Chubascos de nieve'],
    86: ['snow_heavy', 'Nieve intensa'],
    95: ['storm', 'Tormenta'],
    96: ['storm', 'Tormenta con granizo'],
    99: ['storm', 'Tormenta fuerte'],
  };

  const SLOPE_META = [
    { key: 'verdes', label: 'Verdes', level: 'Muy fácil' },
    { key: 'azules', label: 'Azules', level: 'Fácil' },
    { key: 'rojas', label: 'Rojas', level: 'Difícil' },
    { key: 'negras', label: 'Negras', level: 'Muy difícil' },
  ];

  const state = {
    data: null,
    activeView: 'overview', // 'overview' | station.id
    selectedCamByStation: {},
    camModeByStation: {}, // 'live' | 'history'
    camHistoryIdxByStation: {},
    selectedDayFilter: 'all', // 'all' | '0' | '1' | '2' | '3'
    timelapseTimer: null,
    liveWeatherLoaded: false,
  };

  /* ---------------- Utilidades ---------------- */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNum(value, decimals = 1) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    return num.toLocaleString('es-ES', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function formatInt(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    return Math.round(num).toLocaleString('es-ES');
  }

  function formatTemp(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    return `${Math.round(num)}°`;
  }

  function formatDateTime(iso) {
    if (!iso) return 'Sin fecha';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatDayPretty(isoDate) {
    if (!isoDate) return '';
    const d = new Date(`${isoDate}T12:00:00`);
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    });
  }

  function sumSlopes(slopes) {
    let open = 0;
    let total = 0;
    SLOPE_META.forEach(({ key }) => {
      const s = slopes?.[key] || { open: 0, total: 0 };
      open += Number(s.open) || 0;
      total += Number(s.total) || 0;
    });
    return { open, total };
  }

  function showToast(message) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = message;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.remove(), 3800);
  }

  function stopTimelapse() {
    if (state.timelapseTimer) {
      clearInterval(state.timelapseTimer);
      state.timelapseTimer = null;
    }
  }

  /* ---------------- Tema Oscuro / Claro ---------------- */
  function initTheme() {
    const saved = localStorage.getItem('nieve_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('nieve_theme', next);
        updateThemeIcon(next);
      });
    }
  }

  function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  /* ---------------- Carga de datos ---------------- */
  async function loadInitialData() {
    // En HTTP/HTTPS intentamos fetch con cache-busting para recibir los commits de GitHub Actions al momento.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const res = await fetch(`data/ski-data.json?v=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          state.data = await res.json();
          return;
        }
      } catch (_err) {
        // Respaldo automático a window.SKI_DATA
      }
    }
    if (window.SKI_DATA) {
      state.data = JSON.parse(JSON.stringify(window.SKI_DATA));
      return;
    }
    throw new Error('No se pudo cargar data/ski-data.json ni data/ski-data.js.');
  }

  /* ---------------- Actualización meteo en vivo (Open-Meteo CORS abierto) ---------------- */
  async function fetchOpenMeteoModel(lat, lon, elevation, model) {
    const base = 'https://api.open-meteo.com/v1/forecast';
    const dailyVars = [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'precipitation_sum',
      'rain_sum',
      'snowfall_sum',
      'wind_speed_10m_max',
      'wind_gusts_10m_max',
    ];
    const varsWithProb = [...dailyVars, 'precipitation_probability_max'];

    const tryUrl = async (useModel, vars) => {
      const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        elevation: String(elevation),
        timezone: 'Europe/Madrid',
        forecast_days: '4',
        daily: vars.join(','),
      });
      if (useModel) params.set('models', useModel);
      const res = await fetch(`${base}?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    };

    try {
      return await tryUrl(model, varsWithProb);
    } catch (_e1) {
      try {
        return await tryUrl(model, dailyVars);
      } catch (_e2) {
        return await tryUrl(null, dailyVars);
      }
    }
  }

  function mapOpenMeteoDaily(payload) {
    const d = payload?.daily;
    if (!d || !Array.isArray(d.time)) return [];
    const labels = ['Hoy', 'Mañana', 'Pasado', '+3 días'];
    return d.time.slice(0, 4).map((dateStr, idx) => {
      const code = Number(d.weather_code?.[idx] ?? 2);
      const [icon, condition] = WMO_MAP[code] || ['partly_cloudy', 'Variable'];
      const snow = Number(d.snowfall_sum?.[idx] ?? 0);
      const rain = Number(d.rain_sum?.[idx] ?? 0);
      const precipProb = d.precipitation_probability_max?.[idx];
      return {
        date: dateStr,
        label: labels[idx] || `+${idx} días`,
        icon,
        condition,
        temp_max: Number(d.temperature_2m_max?.[idx] ?? 0),
        temp_min: Number(d.temperature_2m_min?.[idx] ?? 0),
        feels_max: Number(d.apparent_temperature_max?.[idx] ?? d.temperature_2m_max?.[idx] ?? 0),
        feels_min: Number(d.apparent_temperature_min?.[idx] ?? d.temperature_2m_min?.[idx] ?? 0),
        wind_max: Number(d.wind_speed_10m_max?.[idx] ?? 0),
        gust_max: Number(d.wind_gusts_10m_max?.[idx] ?? d.wind_speed_10m_max?.[idx] ?? 0),
        snow_cm: Number(snow.toFixed(1)),
        rain_mm: Number(rain.toFixed(1)),
        precip_prob: precipProb != null ? Math.round(Number(precipProb)) : null,
      };
    });
  }

  async function refreshLiveWeather(buttonEl) {
    if (!state.data?.stations?.length) return;
    if (buttonEl) {
      buttonEl.disabled = true;
      buttonEl.textContent = 'Actualizando...';
    }
    let updatedCount = 0;
    try {
      await Promise.all(
        state.data.stations.map(async (st) => {
          const { lat, lon, altitude } = st.coords;
          const [ecmwfJson, gfsJson] = await Promise.all([
            fetchOpenMeteoModel(lat, lon, altitude, 'ecmwf_ifs'),
            fetchOpenMeteoModel(lat, lon, altitude, 'gfs_seamless'),
          ]);
          const ecmwfDays = mapOpenMeteoDaily(ecmwfJson);
          const gfsDays = mapOpenMeteoDaily(gfsJson);
          if (ecmwfDays.length) st.weather.sources.ecmwf = ecmwfDays;
          if (gfsDays.length) st.weather.sources.gfs = gfsDays;
          st.weather.updated_at = new Date().toISOString();
          updatedCount += 1;
        })
      );
      state.liveWeatherLoaded = true;
      state.data.meta.generated_at = new Date().toISOString();
      updateHeaderMeta();
      render();
      showToast(`Meteo ECMWF y GFS actualizada en directo (${updatedCount} estaciones).`);
    } catch (_err) {
      showToast('No se pudo conectar con Open-Meteo ahora. Se mantienen los últimos datos guardados.');
    } finally {
      if (buttonEl) {
        buttonEl.disabled = false;
        buttonEl.textContent = 'Actualizar meteo en directo';
      }
    }
  }

  /* ---------------- Cabecera y Pestañas ---------------- */
  function updateHeaderMeta() {
    const textEl = document.getElementById('last-update-text');
    if (textEl) {
      const label = state.liveWeatherLoaded
        ? 'Meteo en directo · '
        : state.data?.meta?.is_initial_sample
          ? 'Plantilla · '
          : 'Actualizado · ';
      textEl.textContent = label + formatDateTime(state.data?.meta?.generated_at);
    }

    const banner = document.getElementById('sample-banner');
    const bannerText = document.getElementById('sample-banner-text');
    if (banner && bannerText) {
      const show = Boolean(state.data?.meta?.is_initial_sample);
      banner.hidden = !show;
      bannerText.textContent = state.data?.meta?.notice || '';
    }
  }

  function renderTabs() {
    const tabsEl = document.getElementById('station-tabs');
    if (!tabsEl || !state.data) return;

    const overviewBtn = `
      <button type="button" role="tab" aria-selected="${state.activeView === 'overview'}"
        class="station-tab ${state.activeView === 'overview' ? 'is-active' : ''}"
        data-view="overview">
        🏔️ Comparativa (3 estaciones)
      </button>
    `;

    const stationBtns = state.data.stations
      .map((st) => {
        const key = st.report?.status_key || 'closed';
        const isActive = state.activeView === st.id;
        return `
          <button type="button" role="tab" aria-selected="${isActive}"
            class="station-tab ${isActive ? 'is-active' : ''}"
            data-view="${escapeHtml(st.id)}">
            <span class="tab-dot ${escapeHtml(key)}"></span>
            ${escapeHtml(st.name)}
          </button>
        `;
      })
      .join('');

    tabsEl.innerHTML = overviewBtn + stationBtns;
    tabsEl.querySelectorAll('.station-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimelapse();
        state.activeView = btn.dataset.view;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ---------------- Vista Comparativa Global ---------------- */
  function renderOverview() {
    const stations = state.data.stations;
    const totalKmOpen = stations.reduce((acc, s) => acc + (Number(s.report?.km_open) || 0), 0);
    const totalKmMax = stations.reduce((acc, s) => acc + (Number(s.report?.km_total) || 0), 0);
    const totalTomorrow = stations.reduce((acc, s) => acc + (Number(s.report?.forecast_tomorrow_km) || 0), 0);
    const openStations = stations.filter((s) => s.report?.status_key === 'open' || s.report?.status_key === 'partial').length;
    const totalSlopes = stations.reduce(
      (acc, s) => {
        const sum = sumSlopes(s.report?.slopes);
        return { open: acc.open + sum.open, total: acc.total + sum.total };
      },
      { open: 0, total: 0 }
    );

    const summaryHtml = `
      <div class="summary-strip">
        <div class="summary-tile">
          <div class="summary-tile-label">Estaciones abiertas</div>
          <div class="summary-tile-value">${openStations} / ${stations.length}</div>
          <div class="summary-tile-sub">Cordillera Cantábrica</div>
        </div>
        <div class="summary-tile">
          <div class="summary-tile-label">Km esquiables hoy</div>
          <div class="summary-tile-value">${formatNum(totalKmOpen, 1)} km</div>
          <div class="summary-tile-sub">de ${formatNum(totalKmMax, 1)} km totales</div>
        </div>
        <div class="summary-tile">
          <div class="summary-tile-label">Previsión mañana</div>
          <div class="summary-tile-value">${formatNum(totalTomorrow, 1)} km</div>
          <div class="summary-tile-sub">Suma de las 3 estaciones</div>
        </div>
        <div class="summary-tile">
          <div class="summary-tile-label">Pistas abiertas</div>
          <div class="summary-tile-value">${totalSlopes.open} / ${totalSlopes.total}</div>
          <div class="summary-tile-sub">Verdes, azules, rojas y negras</div>
        </div>
      </div>
    `;

    const cardsHtml = stations
      .map((st) => {
        const r = st.report;
        const firstCam = st.webcams?.[0];
        const previewImg = firstCam?.latest_image || firstCam?.history?.at(-1)?.url || '';
        const yrDays = st.weather?.sources?.yr || [];
        const slopeSummary = SLOPE_META.map(({ key, label }) => {
          const s = r.slopes?.[key] || { open: 0, total: 0 };
          return `
            <div class="slope-pill" title="${label}: ${s.open} abiertas de ${s.total}">
              <span class="slope-pill-dot ${key}"></span>
              <span class="slope-pill-value">${s.open}/${s.total}</span>
              <span class="slope-pill-name">${label}</span>
            </div>
          `;
        }).join('');

        const miniWeather = yrDays
          .slice(0, 4)
          .map((day) => {
            const icon = WEATHER_ICONS[day.icon] || '⛅';
            return `
              <div class="ow-day">
                <div class="ow-day-label">${escapeHtml(day.label)}</div>
                <div class="ow-day-icon">${icon}</div>
                <div class="ow-day-temp">${formatTemp(day.temp_max)}/${formatTemp(day.temp_min)}</div>
                <div class="ow-day-snow">${day.snow_cm > 0 ? `❄ ${formatNum(day.snow_cm, 0)}cm` : `${formatInt(day.wind_max)} km/h`}</div>
              </div>
            `;
          })
          .join('');

        return `
          <article class="station-card">
            <div class="station-card-media">
              ${previewImg ? `<img src="${escapeHtml(previewImg)}" alt="Vista de ${escapeHtml(st.name)}">` : ''}
              <div class="station-card-media-overlay">
                <div class="station-card-top">
                  <span class="status-pill ${escapeHtml(r.status_key)}">${escapeHtml(r.status)}</span>
                  <span class="elevation-chip">${formatInt(st.elevation.min)}–${formatInt(st.elevation.max)} m</span>
                </div>
                <div>
                  <h2 class="station-card-name">${escapeHtml(st.name)}</h2>
                  <p class="station-card-region">${escapeHtml(st.region)} · ${escapeHtml(st.municipality)}</p>
                </div>
              </div>
            </div>

            <div class="station-card-body">
              <div class="mini-stats">
                <div class="mini-stat">
                  <span class="mini-stat-label">Km hoy</span>
                  <span class="mini-stat-value">${formatNum(r.km_open, 1)} <small style="font-weight:500;color:var(--text-soft)">/ ${formatNum(r.km_total, 1)}</small></span>
                  <span class="mini-stat-sub">Mañana: ${formatNum(r.forecast_tomorrow_km, 1)} km (${escapeHtml(r.forecast_tomorrow_type)})</span>
                </div>
                <div class="mini-stat">
                  <span class="mini-stat-label">Espesor / Remontes</span>
                  <span class="mini-stat-value">${formatInt(r.snow_min_cm)}–${formatInt(r.snow_max_cm)} cm</span>
                  <span class="mini-stat-sub">Remontes: ${formatInt(r.lifts_open)} / ${formatInt(r.lifts_total)}</span>
                </div>
              </div>

              <div>
                <div class="overview-weather-title">Pistas abiertas / máximo</div>
                <div class="slopes-pills">${slopeSummary}</div>
              </div>

              <div class="overview-weather">
                <div class="overview-weather-title">Previsión 4 días (resumen Yr.no)</div>
                <div class="overview-weather-grid">${miniWeather}</div>
              </div>

              <button type="button" class="btn btn-accent" data-open-station="${escapeHtml(st.id)}">
                Ver webcams, pistas y comparativa meteo →
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    return `
      ${summaryHtml}
      <div class="overview-grid">${cardsHtml}</div>
    `;
  }

  /* ---------------- Vista Detalle de Estación ---------------- */
  function renderStationDetail(st) {
    const r = st.report;
    const kmPct = r.km_total > 0 ? Math.min(100, Math.round((r.km_open / r.km_total) * 100)) : 0;
    const diffKm = Number(r.forecast_tomorrow_km) - Number(r.km_open);
    const trendClass = diffKm > 0.05 ? 'trend-up' : diffKm < -0.05 ? 'trend-down' : 'trend-flat';
    const trendLabel =
      diffKm > 0.05
        ? `▲ +${formatNum(diffKm, 1)} km vs hoy`
        : diffKm < -0.05
          ? `▼ ${formatNum(diffKm, 1)} km vs hoy`
          : '● Estable respecto a hoy';

    const slopeTotals = sumSlopes(r.slopes);

    // Tarjeta 1: Cabecera y KPIs de parte de nieve
    const heroHtml = `
      <div class="section-card">
        <div class="station-hero">
          <div>
            <div class="hero-title-row">
              <h2 class="hero-title">${escapeHtml(st.name)}</h2>
              <span class="status-pill ${escapeHtml(r.status_key)}">${escapeHtml(r.status)}</span>
            </div>
            <p class="hero-meta">
              ${escapeHtml(st.municipality)} · Cotas ${formatInt(st.elevation.min)}–${formatInt(st.elevation.max)} m ·
              Fuente parte: <strong>${escapeHtml(r.source_used)}</strong> (${formatDateTime(r.updated_at)})
            </p>
          </div>
          <div class="hero-links">
            <a class="btn btn-sm" href="${escapeHtml(st.links.official)}" target="_blank" rel="noopener">Web oficial ↗</a>
            <a class="btn btn-sm" href="${escapeHtml(st.links.infonieve)}" target="_blank" rel="noopener">Infonieve ↗</a>
            <a class="btn btn-sm" href="${escapeHtml(st.links.webcams_page)}" target="_blank" rel="noopener">Webcams ext. ↗</a>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-label">Kilómetros abiertos hoy</span>
            <span class="kpi-value">${formatNum(r.km_open, 1)} km</span>
            <span class="kpi-sub">de ${formatNum(r.km_total, 2)} km totales (${kmPct}%)</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${kmPct}%"></div></div>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">Previsión km mañana</span>
            <span class="kpi-value">${formatNum(r.forecast_tomorrow_km, 1)} km</span>
            <span class="trend-badge ${trendClass}">${trendLabel}</span>
            <span class="kpi-sub">Tipo: ${escapeHtml(r.forecast_tomorrow_type)}</span>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">Espesor de nieve</span>
            <span class="kpi-value">${formatInt(r.snow_min_cm)}–${formatInt(r.snow_max_cm)} cm</span>
            <span class="kpi-sub">Mínimo base / Máximo cota alta</span>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">Calidad de la nieve</span>
            <span class="kpi-value" style="font-size:1.18rem;line-height:1.25">${escapeHtml(r.snow_quality)}</span>
            <span class="kpi-sub">Según último parte</span>
          </div>

          <div class="kpi-card">
            <span class="kpi-label">Remontes abiertos</span>
            <span class="kpi-value">${formatInt(r.lifts_open)} / ${formatInt(r.lifts_total)}</span>
            <span class="kpi-sub">Telesillas, telecabina y cintas</span>
          </div>
        </div>

        <div class="observations-box">
          <strong>Observaciones del parte:</strong> ${escapeHtml(r.observations)}
          ${r.forecast_tomorrow_note ? `<br><strong>Previsión mañana:</strong> ${escapeHtml(r.forecast_tomorrow_note)}` : ''}
        </div>
      </div>
    `;

    // Tarjeta 2: Desglose de pistas abiertas vs máximo
    const slopesCards = SLOPE_META.map(({ key, label, level }) => {
      const s = r.slopes?.[key] || { open: 0, total: 0 };
      const pct = s.total > 0 ? Math.min(100, Math.round((s.open / s.total) * 100)) : 0;
      return `
        <div class="slope-card">
          <div class="slope-card-head">
            <span class="slope-badge">
              <span class="slope-badge-circle ${key}"></span>
              ${label}
            </span>
            <span style="font-size:0.74rem;color:var(--text-soft)">${level}</span>
          </div>
          <div class="slope-card-numbers">${s.open} <span>/ ${s.total} máx.</span></div>
          <div class="slope-card-caption">${pct}% abiertas</div>
          <div class="progress-bar"><div class="progress-fill slope-fill ${key}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    const slopesHtml = `
      <div class="section-card">
        <div class="section-header">
          <div>
            <h3 class="section-title">⛷️ Pistas abiertas vs. máximo</h3>
            <p class="section-subtitle">Desglose oficial por dificultad (verdes, azules, rojas y negras)</p>
          </div>
          <span class="status-pill ${slopeTotals.open > 0 ? 'open' : 'closed'}">
            ${slopeTotals.open} de ${slopeTotals.total} pistas
          </span>
        </div>
        <div class="slopes-grid">${slopesCards}</div>
        <div class="slopes-total-bar">
          <span>Resumen rápido: <strong>${r.slopes.verdes.open}V</strong> / ${r.slopes.verdes.total}V · <strong>${r.slopes.azules.open}A</strong> / ${r.slopes.azules.total}A · <strong>${r.slopes.rojas.open}R</strong> / ${r.slopes.rojas.total}R · <strong>${r.slopes.negras.open}N</strong> / ${r.slopes.negras.total}N</span>
          <span>Total alpino: <strong>${slopeTotals.open} abiertas</strong> de un máximo de <strong>${slopeTotals.total}</strong></span>
        </div>
      </div>
    `;

    // Tarjeta 3: Webcams en directo e histórico
    const cams = st.webcams || [];
    const selectedCamId = state.selectedCamByStation[st.id] || cams[0]?.id;
    const cam = cams.find((c) => c.id === selectedCamId) || cams[0];
    const mode = state.camModeByStation[st.id] || (cam?.live_url ? 'live' : 'history');
    const history = cam?.history || [];
    let histIdx = state.camHistoryIdxByStation[st.id];
    if (histIdx == null || histIdx < 0 || histIdx >= history.length) {
      histIdx = Math.max(0, history.length - 1);
      state.camHistoryIdxByStation[st.id] = histIdx;
    }
    const activeFrame = history[histIdx] || { url: cam?.latest_image || '', label: 'Última captura' };
    const isLiveDisplay = mode === 'live' && Boolean(cam?.live_url);
    const viewerSrc = isLiveDisplay
      ? `${cam.live_url}${cam.live_url.includes('?') ? '&' : '?'}t=${Date.now()}`
      : activeFrame.url;

    const camButtonsHtml = cams
      .map(
        (c) => `
          <button type="button" class="btn btn-sm ${c.id === cam?.id ? 'btn-active' : ''}" data-cam-id="${escapeHtml(c.id)}">
            📷 ${escapeHtml(c.name)} <span style="opacity:0.7">(${escapeHtml(c.elevation)})</span>
          </button>
        `
      )
      .join('');

    const historyOptionsHtml = history
      .map(
        (item, idx) =>
          `<option value="${idx}" ${idx === histIdx ? 'selected' : ''}>${escapeHtml(item.label)}</option>`
      )
      .join('');

    const thumbsHtml = history
      .map(
        (item, idx) => `
          <button type="button" class="cam-thumb ${!isLiveDisplay && idx === histIdx ? 'is-active' : ''}" data-hist-idx="${idx}">
            <img src="${escapeHtml(item.url)}" alt="${escapeHtml(cam.name)} ${escapeHtml(item.label)}" loading="lazy">
            <span class="cam-thumb-label">${escapeHtml(item.label)}</span>
          </button>
        `
      )
      .join('');

    const webcamHtml = `
      <div class="section-card">
        <div class="section-header">
          <div>
            <h3 class="section-title">📹 Webcams en directo e histórico</h3>
            <p class="section-subtitle">Elige cámara, mira la señal actual o navega por capturas anteriores / timelapse</p>
          </div>
          ${
            cam?.external_page
              ? `<a class="btn btn-sm" href="${escapeHtml(cam.external_page)}" target="_blank" rel="noopener">Abrir webcam en web oficial ↗</a>`
              : ''
          }
        </div>

        <div class="cam-selector">${camButtonsHtml}</div>

        <div class="webcam-viewer">
          <img id="main-cam-img"
               src="${escapeHtml(viewerSrc)}"
               data-fallback="${escapeHtml(activeFrame.url)}"
               alt="Webcam ${escapeHtml(cam?.name || '')} de ${escapeHtml(st.name)}"
               title="Pulsa para ampliar a pantalla completa">
          <div class="webcam-overlay-top">
            <span class="cam-live-badge">
              <span class="live-dot ${isLiveDisplay ? '' : 'archive'}"></span>
              ${isLiveDisplay ? 'EN DIRECTO' : `HISTÓRICO · ${escapeHtml(activeFrame.label)}`}
            </span>
            <span class="cam-live-badge">${escapeHtml(cam?.name || '')} · ${escapeHtml(cam?.elevation || '')}</span>
          </div>
        </div>

        <div class="webcam-controls">
          <div class="webcam-controls-group">
            <button type="button" class="btn btn-sm ${isLiveDisplay ? 'btn-active' : ''}" id="btn-cam-live" ${cam?.live_url ? '' : 'title="Esta cámara no tiene URL JPG directa configurada; usa la última captura guardada"'}>
              ● En directo
            </button>
            <button type="button" class="btn btn-sm ${!isLiveDisplay ? 'btn-active' : ''}" id="btn-cam-history">
              ⏪ Anteriores (${history.length})
            </button>
            <button type="button" class="btn btn-sm" id="btn-cam-prev" ${histIdx <= 0 ? 'disabled' : ''}>◀ Anterior</button>
            <select class="webcam-select" id="cam-history-select" aria-label="Seleccionar captura anterior">
              ${historyOptionsHtml}
            </select>
            <button type="button" class="btn btn-sm" id="btn-cam-next" ${histIdx >= history.length - 1 ? 'disabled' : ''}>Siguiente ▶</button>
          </div>
          <div class="webcam-controls-group">
            <button type="button" class="btn btn-sm btn-accent" id="btn-cam-timelapse">
              ${state.timelapseTimer ? '⏸ Pausar timelapse' : '▶ Reproducir timelapse'}
            </button>
            <button type="button" class="btn btn-sm" id="btn-cam-fullscreen">⛶ Ampliar</button>
          </div>
        </div>

        <p class="webcam-note">
          ${
            cam?.is_sample
              ? 'Actualmente se muestran imágenes de referencia iniciales. En cuanto GitHub Actions se ejecute en tu repositorio, guardará automáticamente capturas .jpg reales de las cámaras de la estación (máx. 24 por cámara).'
              : 'Si la estación bloquea la recarga externa (hotlink), la vista pasa automáticamente a la última captura real guardada en el repositorio.'
          }
        </p>

        <div class="webcam-thumbs">${thumbsHtml}</div>
      </div>
    `;

    // Tarjeta 4: Comparativa meteorológica 4 días × 3 webs
    const weatherHtml = renderWeatherComparison(st);

    return heroHtml + slopesHtml + webcamHtml + weatherHtml;
  }

  function computeDayConsensus(yr, ecmwf, gfs) {
    const arr = [yr, ecmwf, gfs].filter(Boolean);
    if (!arr.length) return null;
    const avg = (fn) => arr.reduce((a, b) => a + Number(fn(b) || 0), 0) / arr.length;
    return {
      temp_max: avg((x) => x.temp_max),
      temp_min: avg((x) => x.temp_min),
      wind_max: avg((x) => x.wind_max),
      snow_cm: avg((x) => x.snow_cm),
      rain_mm: avg((x) => x.rain_mm),
    };
  }

  function renderWeatherComparison(st) {
    const sourcesMeta = state.data.meta.weather_sources || [];
    const yr = st.weather?.sources?.yr || [];
    const ecmwf = st.weather?.sources?.ecmwf || [];
    const gfs = st.weather?.sources?.gfs || [];
    const dayCount = Math.max(yr.length, ecmwf.length, gfs.length, 4);
    const dayLabels = ['Hoy', 'Mañana', 'Pasado', '+3 días'];

    const sourceLinks = {
      yr: st.links.yr,
      ecmwf: st.links.windy,
      gfs: st.links.snow_forecast,
    };

    const legendHtml = sourcesMeta
      .map(
        (s) => `
          <span class="source-chip">
            <span class="source-chip-dot" style="background:${escapeHtml(s.badge_color)}"></span>
            <strong>${escapeHtml(s.name)}</strong> — ${escapeHtml(s.model)}
          </span>
        `
      )
      .join('');

    const dayFilterBtns = [
      `<button type="button" class="btn btn-sm ${state.selectedDayFilter === 'all' ? 'btn-active' : ''}" data-day-filter="all">Ver los 4 días</button>`,
      ...Array.from({ length: Math.min(4, dayCount) }, (_, i) => {
        const lbl = yr[i]?.label || ecmwf[i]?.label || gfs[i]?.label || dayLabels[i];
        return `<button type="button" class="btn btn-sm ${state.selectedDayFilter === String(i) ? 'btn-active' : ''}" data-day-filter="${i}">${escapeHtml(lbl)}</button>`;
      }),
    ].join('');

    const indices =
      state.selectedDayFilter === 'all'
        ? [0, 1, 2, 3].filter((i) => i < dayCount)
        : [Number(state.selectedDayFilter)];

    const daysHtml = indices
      .map((i) => {
        const dYr = yr[i];
        const dEc = ecmwf[i];
        const dGf = gfs[i];
        const ref = dYr || dEc || dGf || {};
        const cons = computeDayConsensus(dYr, dEc, dGf);

        const cards = [
          { meta: sourcesMeta[0], data: dYr, key: 'yr' },
          { meta: sourcesMeta[1], data: dEc, key: 'ecmwf' },
          { meta: sourcesMeta[2], data: dGf, key: 'gfs' },
        ]
          .map(({ meta, data, key }) => {
            if (!data) {
              return `
                <div class="weather-source-card" data-source="${key}">
                  <div class="wsc-head"><div class="wsc-name">${escapeHtml(meta?.name || key)}</div></div>
                  <p class="wsc-desc">Sin datos disponibles para este día.</p>
                </div>
              `;
            }
            const icon = WEATHER_ICONS[data.icon] || '⛅';
            return `
              <div class="weather-source-card" data-source="${key}">
                <div class="wsc-head">
                  <div>
                    <div class="wsc-name">${escapeHtml(meta?.name || key)}</div>
                    <div class="wsc-model">${escapeHtml(meta?.model || '')}</div>
                  </div>
                  <a class="wsc-link" href="${escapeHtml(sourceLinks[key])}" target="_blank" rel="noopener">Abrir web ↗</a>
                </div>

                <div class="wsc-condition">
                  <span class="wsc-icon" aria-hidden="true">${icon}</span>
                  <div>
                    <div class="wsc-temps">${formatTemp(data.temp_max)} <span class="t-min">/ ${formatTemp(data.temp_min)}</span></div>
                    <div class="wsc-desc">${escapeHtml(data.condition)}</div>
                  </div>
                </div>

                <div class="wsc-metrics">
                  <div class="wsc-metric">
                    <span class="wsc-metric-label">Sensación máx / mín</span>
                    <span class="wsc-metric-value">${formatTemp(data.feels_max)} / ${formatTemp(data.feels_min)}</span>
                  </div>
                  <div class="wsc-metric">
                    <span class="wsc-metric-label">Viento / rachas</span>
                    <span class="wsc-metric-value">${formatInt(data.wind_max)} km/h <small style="color:var(--text-soft)">(${formatInt(data.gust_max)})</small></span>
                  </div>
                  <div class="wsc-metric">
                    <span class="wsc-metric-label">Nieve prevista</span>
                    <span class="wsc-metric-value snow">${data.snow_cm > 0 ? `❄ ${formatNum(data.snow_cm, 1)} cm` : '0 cm'}</span>
                  </div>
                  <div class="wsc-metric">
                    <span class="wsc-metric-label">Lluvia ${data.precip_prob != null ? `· Prob.` : ''}</span>
                    <span class="wsc-metric-value">${formatNum(data.rain_mm, 1)} mm${data.precip_prob != null ? ` (${formatInt(data.precip_prob)}%)` : ''}</span>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="weather-day-block">
            <div class="weather-day-head">
              <h4 class="weather-day-title">
                ${escapeHtml(ref.label || dayLabels[i])}
                <span class="weather-day-date">${escapeHtml(formatDayPretty(ref.date))}</span>
              </h4>
              ${
                cons
                  ? `<div class="consensus-pill">
                      <span>Media 3 webs:</span>
                      <strong>${formatTemp(cons.temp_max)} / ${formatTemp(cons.temp_min)}</strong>
                      <span>·</span>
                      <span>🌬 ${formatInt(cons.wind_max)} km/h</span>
                      <span>·</span>
                      <span style="color:var(--accent)"><strong>❄ ${formatNum(cons.snow_cm, 1)} cm</strong></span>
                      <span>·</span>
                      <span>🌧 ${formatNum(cons.rain_mm, 1)} mm</span>
                    </div>`
                  : ''
              }
            </div>
            <div class="weather-sources-grid">${cards}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="section-card">
        <div class="section-header">
          <div>
            <h3 class="section-title">🌦️ Comparativa del tiempo (4 días × 3 webs)</h3>
            <p class="section-subtitle">
              Hoy, mañana, pasado y +3 días a cota media (${formatInt(st.coords.altitude)} m) comparando temperatura, sensación, viento, nieve y lluvia
            </p>
          </div>
          <button type="button" class="btn btn-sm btn-accent" id="btn-refresh-weather">Actualizar meteo en directo</button>
        </div>

        <div class="weather-toolbar">
          <div class="day-filter-tabs">${dayFilterBtns}</div>
          <span style="font-size:0.78rem;color:var(--text-soft)">Actualizado: ${formatDateTime(st.weather?.updated_at)}</span>
        </div>

        <div class="sources-legend">${legendHtml}</div>
        <div class="weather-days-list">${daysHtml}</div>

        <div class="weather-extra-links">
          <span>Otras consultas oficiales para contrastar:</span>
          <a class="btn btn-sm" href="${escapeHtml(st.links.aemet)}" target="_blank" rel="noopener">AEMET municipio ↗</a>
          <a class="btn btn-sm" href="${escapeHtml(st.links.eltiempo)}" target="_blank" rel="noopener">ElTiempo.es ↗</a>
          <a class="btn btn-sm" href="${escapeHtml(st.links.windy)}" target="_blank" rel="noopener">Windy mapa nieve ↗</a>
          <a class="btn btn-sm" href="${escapeHtml(st.links.snow_forecast)}" target="_blank" rel="noopener">Snow-Forecast ↗</a>
        </div>
      </div>
    `;
  }

  /* ---------------- Enlace de eventos ---------------- */
  function bindOverviewEvents() {
    document.querySelectorAll('[data-open-station]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeView = btn.dataset.openStation;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function bindStationEvents(st) {
    // Selector de cámaras
    document.querySelectorAll('[data-cam-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimelapse();
        state.selectedCamByStation[st.id] = btn.dataset.camId;
        const cam = st.webcams.find((c) => c.id === btn.dataset.camId);
        state.camHistoryIdxByStation[st.id] = Math.max(0, (cam?.history?.length || 1) - 1);
        state.camModeByStation[st.id] = cam?.live_url ? 'live' : 'history';
        render();
      });
    });

    const cam = st.webcams.find((c) => c.id === (state.selectedCamByStation[st.id] || st.webcams[0]?.id)) || st.webcams[0];
    const history = cam?.history || [];

    // Fallback automático si falla imagen en directo (bloqueo hotlink)
    const mainImg = document.getElementById('main-cam-img');
    if (mainImg) {
      mainImg.addEventListener('error', () => {
        const fb = mainImg.getAttribute('data-fallback');
        if (fb && mainImg.getAttribute('src') !== fb) {
          mainImg.setAttribute('src', fb);
          state.camModeByStation[st.id] = 'history';
          showToast('La cámara directa bloqueó la carga externa. Mostrando última captura guardada.');
        }
      });
      mainImg.addEventListener('click', () => openLightbox(mainImg.src, `${st.name} · ${cam?.name || ''}`));
    }

    document.getElementById('btn-cam-fullscreen')?.addEventListener('click', () => {
      if (mainImg) openLightbox(mainImg.src, `${st.name} · ${cam?.name || ''}`);
    });

    document.getElementById('btn-cam-live')?.addEventListener('click', () => {
      stopTimelapse();
      if (cam?.live_url) {
        state.camModeByStation[st.id] = 'live';
        render();
      } else {
        showToast('Sin URL JPG directa para esta cámara. Usa el enlace externo o el histórico.');
      }
    });

    document.getElementById('btn-cam-history')?.addEventListener('click', () => {
      stopTimelapse();
      state.camModeByStation[st.id] = 'history';
      render();
    });

    document.getElementById('btn-cam-prev')?.addEventListener('click', () => {
      stopTimelapse();
      const idx = state.camHistoryIdxByStation[st.id] ?? 0;
      if (idx > 0) {
        state.camHistoryIdxByStation[st.id] = idx - 1;
        state.camModeByStation[st.id] = 'history';
        render();
      }
    });

    document.getElementById('btn-cam-next')?.addEventListener('click', () => {
      stopTimelapse();
      const idx = state.camHistoryIdxByStation[st.id] ?? 0;
      if (idx < history.length - 1) {
        state.camHistoryIdxByStation[st.id] = idx + 1;
        state.camModeByStation[st.id] = 'history';
        render();
      }
    });

    document.getElementById('cam-history-select')?.addEventListener('change', (e) => {
      stopTimelapse();
      state.camHistoryIdxByStation[st.id] = Number(e.target.value);
      state.camModeByStation[st.id] = 'history';
      render();
    });

    document.querySelectorAll('[data-hist-idx]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        stopTimelapse();
        state.camHistoryIdxByStation[st.id] = Number(thumb.dataset.histIdx);
        state.camModeByStation[st.id] = 'history';
        render();
      });
    });

    document.getElementById('btn-cam-timelapse')?.addEventListener('click', () => {
      if (state.timelapseTimer) {
        stopTimelapse();
        render();
        return;
      }
      if (history.length < 2) {
        showToast('Se necesitan al menos 2 capturas para reproducir el timelapse.');
        return;
      }
      state.camModeByStation[st.id] = 'history';
      state.camHistoryIdxByStation[st.id] = 0;
      state.timelapseTimer = setInterval(() => {
        const current = state.camHistoryIdxByStation[st.id] ?? 0;
        state.camHistoryIdxByStation[st.id] = (current + 1) % history.length;
        render();
      }, 1100);
      render();
    });

    // Filtro de días meteo
    document.querySelectorAll('[data-day-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDayFilter = btn.dataset.dayFilter;
        render();
      });
    });

    // Botón refrescar meteo
    document.getElementById('btn-refresh-weather')?.addEventListener('click', (e) => {
      refreshLiveWeather(e.currentTarget);
    });
  }

  /* ---------------- Lightbox ---------------- */
  function openLightbox(src, caption) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!lb || !img || !cap) return;
    img.src = src;
    cap.textContent = caption || '';
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) lb.hidden = true;
  }

  function initLightbox() {
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ---------------- Render principal ---------------- */
  function render() {
    const root = document.getElementById('app-root');
    if (!root || !state.data) return;

    renderTabs();

    if (state.activeView === 'overview') {
      root.innerHTML = renderOverview();
      bindOverviewEvents();
      return;
    }

    const st = state.data.stations.find((s) => s.id === state.activeView);
    if (!st) {
      state.activeView = 'overview';
      root.innerHTML = renderOverview();
      bindOverviewEvents();
      return;
    }

    root.innerHTML = renderStationDetail(st);
    bindStationEvents(st);
  }

  /* ---------------- Inicio ---------------- */
  async function init() {
    initTheme();
    initLightbox();
    document.getElementById('btn-live-weather-banner')?.addEventListener('click', (e) => {
      refreshLiveWeather(e.currentTarget);
    });

    try {
      await loadInitialData();
      updateHeaderMeta();
      render();
    } catch (err) {
      const root = document.getElementById('app-root');
      if (root) {
        root.innerHTML = `<div class="loading-card">Error cargando los datos: ${escapeHtml(err.message)}</div>`;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
