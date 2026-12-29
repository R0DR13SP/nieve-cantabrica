# Nieve Cantábrica — Valgrande-Pajares, San Isidro y Fuentes de Invierno

Web estática **100 % autónoma** lista para publicar gratis en **GitHub Pages** y actualizarse sola con **GitHub Actions**.

## Qué incluye
- **Comparativa global** de las tres estaciones en una sola vista.
- **Parte de nieve detallado** por estación: estado, kilómetros abiertos hoy / totales, previsión de km para mañana (oficial o estimada), espesores, calidad de nieve, remontes operativos y observaciones.
- **Desglose de pistas abiertas vs. máximo**: verdes, azules, rojas y negras con barras de progreso y totales.
- **Webcams en directo e histórico**: selector de cámara por estación, botón *En directo* con fallback automático, selector de capturas **anteriores**, modo **timelapse** y pantalla completa (lightbox).
- **Comparativa del tiempo a 4 días × 3 webs**: hoy, mañana, pasado y +3 días comparando **Yr.no (MET Norway)**, **Open-Meteo · ECMWF (Windy)** y **NOAA · GFS (Snow-Forecast)** con temperatura máx/mín, sensación térmica, viento y rachas, nieve (cm), lluvia (mm), banda de media de las 3 webs y botón de actualización directa desde el navegador.
- **Modo oscuro / claro** responsive para ordenador, tablet y móvil.

## Estructura
```text
├── index.html                           # Web principal
├── css/styles.css                       # Estilos (oscuro / claro y responsive)
├── js/app.js                            # Lógica de interfaz y refresco meteo en vivo
├── data/
│   ├── ski-data.json                    # Datos cargados vía HTTP/HTTPS
│   ├── ski-data.js                      # Respaldo automático para abrir index.html local
│   └── webcams/                         # Histórico rotativo (máx. 24 capturas/cámara)
├── scripts/
│   ├── update_data.py                   # Scraper autónomo (partes, webcams y 3 APIs meteo)
│   └── requirements.txt                 # Dependencias Python para GitHub Actions
├── .github/workflows/update-data.yml    # Automatización programada (cron)
├── .nojekyll                            # Desactiva Jekyll en GitHub Pages
└── INSTRUCCIONES_GITHUB_PAGES.pdf       # Manual paso a paso en español
```

## Puesta en marcha rápida en GitHub
Consulta el archivo **[INSTRUCCIONES_GITHUB_PAGES.pdf](INSTRUCCIONES_GITHUB_PAGES.pdf)** para seguir todos los pasos con capturas explicativas:
1. Crear un repositorio **público** en GitHub.
2. Subir todo el contenido de esta carpeta (incluyendo la carpeta oculta `.github/` — recomendado **GitHub Desktop**).
3. En `Settings → Actions → General → Workflow permissions`, activar **Read and write permissions**.
4. En `Settings → Pages`, elegir **Deploy from a branch → `main` → `/ (root)`**.
5. Ir a la pestaña **Actions**, elegir *Actualizar partes, webcams y meteo* y pulsar **Run workflow**.

> **Nota sobre la carpeta `.github`:** si subes los archivos arrastrándolos desde el navegador, muchos sistemas omiten las carpetas que empiezan por punto. Usa **GitHub Desktop** o crea el archivo `.github/workflows/update-data.yml` manualmente desde la interfaz de GitHub (*Add file → Create new file*).
