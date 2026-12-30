window.SKI_DATA = {
  "meta": {
    "title": "Parte de Nieve · Cordillera Cantábrica",
    "generated_at": "2026-12-30T03:22:59+01:00",
    "timezone": "Europe/Madrid",
    "is_initial_sample": false,
    "notice": "",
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
      "last_run": "2026-12-30T03:22:59+01:00",
      "stations": {
        "pajares": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:4_fields(Web oficial)",
          "webcams": "saved:3"
        },
        "san_isidro": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:6_fields(Infonieve)",
          "webcams": "saved:0"
        },
        "fuentes_de_invierno": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:8_fields(Web oficial + Infonieve)",
          "webcams": "saved:3"
        }
      },
      "status": "ok"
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
        "updated_at": "2026-12-30T03:23:02+01:00",
        "km_open": 0.0,
        "km_total": 38.0,
        "forecast_tomorrow_km": 0.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Condiciones estables respecto a hoy (estimación automática; consultar parte matinal oficial).",
        "snow_min_cm": 0,
        "snow_max_cm": 15,
        "snow_quality": "Sin nieve suficiente",
        "lifts_open": 0,
        "lifts_total": 7,
        "slopes": {
          "verdes": {
            "open": 0,
            "total": 8
          },
          "azules": {
            "open": 0,
            "total": 12
          },
          "rojas": {
            "open": 0,
            "total": 15
          },
          "negras": {
            "open": 0,
            "total": 3
          }
        },
        "observations": "Parte de referencia inicial basado en el último estado público consultado (cerrada para esquí a la espera de nevadas). Al activar GitHub Actions se sincronizará con el parte diario oficial.",
        "source_used": "Web oficial"
      },
      "webcams": [
        {
          "id": "taquillas",
          "name": "Base · Taquillas",
          "elevation": "1.400 m",
          "live_url": "https://www.infonieve.es/webcams/pajares-taquillas_2026-12-30-03-01-707.jpg",
          "external_page": "https://www.valgrande-pajares.com/",
          "latest_image": "data/webcams/pajares/taquillas/20261230_0323.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:23:04+01:00",
              "label": "30 dic · 03:23",
              "url": "data/webcams/pajares/taquillas/20261230_0323.jpg",
              "sha256": "e69991a902664008b86fa71cd9e8ebe1fec403d857cc440afd0a32c9c574cdc9",
              "is_sample": false
            }
          ]
        },
        {
          "id": "valle_del_sol",
          "name": "Valle del Sol",
          "elevation": "1.700 m",
          "live_url": "https://www.infonieve.es/webcams/pajares-tsvalledelsol_2026-12-30-03-01-603.jpg",
          "external_page": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
          "latest_image": "data/webcams/pajares/valle_del_sol/20261230_0323.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:23:04+01:00",
              "label": "30 dic · 03:23",
              "url": "data/webcams/pajares/valle_del_sol/20261230_0323.jpg",
              "sha256": "375811b671aa495f079d1419fdf8920b1331bd76afcba51abe472c1be23cb32b",
              "is_sample": false
            }
          ]
        },
        {
          "id": "cuitu_negru",
          "name": "Cuitu Negru",
          "elevation": "1.890 m",
          "live_url": "https://www.infonieve.es/webcams/pajares-cuitu_2026-12-30-03-01-356.jpg",
          "external_page": "https://www.infonieve.es/estacion-esqui/valgrande-pajares/webcams/",
          "latest_image": "data/webcams/pajares/cuitu_negru/20261230_0323.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:23:04+01:00",
              "label": "30 dic · 03:23",
              "url": "data/webcams/pajares/cuitu_negru/20261230_0323.jpg",
              "sha256": "9ef6065e0a4b0be2619fcf6d0f7ab34ee5a08fdcf3e5d61dcdba97806b901f3b",
              "is_sample": false
            }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-30T03:22:59+01:00",
        "sources": {
          "yr": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 4.6,
              "temp_min": -2.4,
              "feels_max": 3.0,
              "feels_min": -5.8,
              "wind_max": 12.0,
              "gust_max": 17.0,
              "snow_cm": 0.5,
              "rain_mm": 0.3,
              "precip_prob": null
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": -0.7,
              "temp_min": -3.6,
              "feels_max": -5.1,
              "feels_min": -8.4,
              "wind_max": 24.0,
              "gust_max": 36.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 1.7,
              "temp_min": -3.0,
              "feels_max": -2.6,
              "feels_min": -7.0,
              "wind_max": 17.0,
              "gust_max": 26.0,
              "snow_cm": 0.0,
              "rain_mm": 0.1,
              "precip_prob": null
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "sleet",
              "condition": "Aguanieve",
              "temp_max": 3.4,
              "temp_min": -0.5,
              "feels_max": -0.6,
              "feels_min": -4.2,
              "wind_max": 17.0,
              "gust_max": 26.0,
              "snow_cm": 2.0,
              "rain_mm": 1.4,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "rain_light",
              "condition": "Llovizna débil",
              "temp_max": 4.8,
              "temp_min": -2.9,
              "feels_max": 1.4,
              "feels_min": -6.2,
              "wind_max": 8.0,
              "gust_max": 31.0,
              "snow_cm": 0.0,
              "rain_mm": 0.6,
              "precip_prob": 86
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": -0.8,
              "temp_min": -4.0,
              "feels_max": -5.1,
              "feels_min": -7.7,
              "wind_max": 20.0,
              "gust_max": 59.0,
              "snow_cm": 0.7,
              "rain_mm": 0.0,
              "precip_prob": 42
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "rain_light",
              "condition": "Llovizna débil",
              "temp_max": 1.6,
              "temp_min": -3.3,
              "feels_max": -2.7,
              "feels_min": -6.8,
              "wind_max": 17.0,
              "gust_max": 55.0,
              "snow_cm": 0.0,
              "rain_mm": 0.4,
              "precip_prob": 34
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 3.4,
              "temp_min": -3.1,
              "feels_max": -1.5,
              "feels_min": -7.7,
              "wind_max": 22.0,
              "gust_max": 73.0,
              "snow_cm": 2.2,
              "rain_mm": 16.1,
              "precip_prob": 99
            }
          ],
          "gfs": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "rain_light",
              "condition": "Llovizna débil",
              "temp_max": 5.4,
              "temp_min": -2.4,
              "feels_max": 2.3,
              "feels_min": -5.5,
              "wind_max": 9.0,
              "gust_max": 13.0,
              "snow_cm": 0.0,
              "rain_mm": 0.6,
              "precip_prob": 100
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": -1.5,
              "temp_min": -6.3,
              "feels_max": -6.0,
              "feels_min": -9.6,
              "wind_max": 13.0,
              "gust_max": 44.0,
              "snow_cm": 2.3,
              "rain_mm": 0.0,
              "precip_prob": 90
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 1.1,
              "temp_min": -6.3,
              "feels_max": -2.7,
              "feels_min": -10.1,
              "wind_max": 12.0,
              "gust_max": 20.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 19
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "rain_light",
              "condition": "Lluvia débil",
              "temp_max": 3.7,
              "temp_min": -1.1,
              "feels_max": 1.3,
              "feels_min": -5.3,
              "wind_max": 16.0,
              "gust_max": 68.0,
              "snow_cm": 0.0,
              "rain_mm": 10.0,
              "precip_prob": 99
            }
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
        "updated_at": "2026-12-30T03:23:59+01:00",
        "km_open": 10.0,
        "km_total": 34.0,
        "forecast_tomorrow_km": 12.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Previsión favorable de nieve (7 cm): posible ampliación ligera de dominio.",
        "snow_min_cm": 15,
        "snow_max_cm": 45,
        "snow_quality": "Húmeda",
        "lifts_open": 7,
        "lifts_total": 15,
        "slopes": {
          "verdes": {
            "open": 3,
            "total": 6
          },
          "azules": {
            "open": 3,
            "total": 8
          },
          "rojas": {
            "open": 4,
            "total": 13
          },
          "negras": {
            "open": 0,
            "total": 4
          }
        },
        "observations": "Parte de referencia inicial basado en el último estado público consultado (teléfono oficial NieveLeón: 987 731 115). Al activar GitHub Actions se actualizará automáticamente.",
        "source_used": "Infonieve"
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
            {
              "timestamp": "2026-12-29T09:00:00+01:00",
              "label": "29 dic · 09:00",
              "url": "data/webcams/sample/sanisidro_0900.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T11:00:00+01:00",
              "label": "29 dic · 11:00",
              "url": "data/webcams/sample/sanisidro_1100.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T13:00:00+01:00",
              "label": "29 dic · 13:00",
              "url": "data/webcams/sample/sanisidro_1300.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T15:00:00+01:00",
              "label": "29 dic · 15:00",
              "url": "data/webcams/sample/sanisidro_1500.svg",
              "is_sample": true
            }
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
            {
              "timestamp": "2026-12-29T09:00:00+01:00",
              "label": "29 dic · 09:00",
              "url": "data/webcams/sample/sanisidro_0900.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T11:00:00+01:00",
              "label": "29 dic · 11:00",
              "url": "data/webcams/sample/sanisidro_1100.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T13:00:00+01:00",
              "label": "29 dic · 13:00",
              "url": "data/webcams/sample/sanisidro_1300.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T15:00:00+01:00",
              "label": "29 dic · 15:00",
              "url": "data/webcams/sample/sanisidro_1500.svg",
              "is_sample": true
            }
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
            {
              "timestamp": "2026-12-29T09:00:00+01:00",
              "label": "29 dic · 09:00",
              "url": "data/webcams/sample/sanisidro_0900.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T11:00:00+01:00",
              "label": "29 dic · 11:00",
              "url": "data/webcams/sample/sanisidro_1100.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T13:00:00+01:00",
              "label": "29 dic · 13:00",
              "url": "data/webcams/sample/sanisidro_1300.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T15:00:00+01:00",
              "label": "29 dic · 15:00",
              "url": "data/webcams/sample/sanisidro_1500.svg",
              "is_sample": true
            }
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
            {
              "timestamp": "2026-12-29T09:00:00+01:00",
              "label": "29 dic · 09:00",
              "url": "data/webcams/sample/sanisidro_0900.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T11:00:00+01:00",
              "label": "29 dic · 11:00",
              "url": "data/webcams/sample/sanisidro_1100.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T13:00:00+01:00",
              "label": "29 dic · 13:00",
              "url": "data/webcams/sample/sanisidro_1300.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T15:00:00+01:00",
              "label": "29 dic · 15:00",
              "url": "data/webcams/sample/sanisidro_1500.svg",
              "is_sample": true
            }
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
            {
              "timestamp": "2026-12-29T09:00:00+01:00",
              "label": "29 dic · 09:00",
              "url": "data/webcams/sample/sanisidro_0900.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T11:00:00+01:00",
              "label": "29 dic · 11:00",
              "url": "data/webcams/sample/sanisidro_1100.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T13:00:00+01:00",
              "label": "29 dic · 13:00",
              "url": "data/webcams/sample/sanisidro_1300.svg",
              "is_sample": true
            },
            {
              "timestamp": "2026-12-29T15:00:00+01:00",
              "label": "29 dic · 15:00",
              "url": "data/webcams/sample/sanisidro_1500.svg",
              "is_sample": true
            }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-30T03:22:59+01:00",
        "sources": {
          "yr": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 4.5,
              "temp_min": -2.7,
              "feels_max": 3.7,
              "feels_min": -5.8,
              "wind_max": 11.0,
              "gust_max": 16.0,
              "snow_cm": 2.5,
              "rain_mm": 1.0,
              "precip_prob": null
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": -2.1,
              "temp_min": -4.2,
              "feels_max": -6.2,
              "feels_min": -10.0,
              "wind_max": 23.0,
              "gust_max": 35.0,
              "snow_cm": 2.2,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 2.8,
              "temp_min": -4.0,
              "feels_max": -1.1,
              "feels_min": -8.8,
              "wind_max": 19.0,
              "gust_max": 29.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "sleet",
              "condition": "Aguanieve",
              "temp_max": 1.9,
              "temp_min": -1.5,
              "feels_max": -2.8,
              "feels_min": -6.3,
              "wind_max": 19.0,
              "gust_max": 29.0,
              "snow_cm": 4.9,
              "rain_mm": 0.0,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Nieve moderada",
              "temp_max": 2.7,
              "temp_min": -2.6,
              "feels_max": -0.8,
              "feels_min": -6.3,
              "wind_max": 13.0,
              "gust_max": 31.0,
              "snow_cm": 0.2,
              "rain_mm": 5.5,
              "precip_prob": null
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -2.4,
              "temp_min": -4.7,
              "feels_max": -6.8,
              "feels_min": -10.8,
              "wind_max": 29.0,
              "gust_max": 70.0,
              "snow_cm": 9.5,
              "rain_mm": 1.9,
              "precip_prob": null
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "rain",
              "condition": "Llovizna intensa",
              "temp_max": 4.8,
              "temp_min": -4.6,
              "feels_max": 0.6,
              "feels_min": -9.1,
              "wind_max": 16.0,
              "gust_max": 58.0,
              "snow_cm": 0.0,
              "rain_mm": 3.2,
              "precip_prob": null
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "snow",
              "condition": "Nieve moderada",
              "temp_max": 3.7,
              "temp_min": -0.2,
              "feels_max": -0.5,
              "feels_min": -4.3,
              "wind_max": 20.0,
              "gust_max": 70.0,
              "snow_cm": 1.3,
              "rain_mm": 58.7,
              "precip_prob": null
            }
          ],
          "gfs": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "rain_light",
              "condition": "Llovizna",
              "temp_max": 5.1,
              "temp_min": -2.7,
              "feels_max": 2.1,
              "feels_min": -5.6,
              "wind_max": 10.0,
              "gust_max": 13.0,
              "snow_cm": 0.0,
              "rain_mm": 1.2,
              "precip_prob": 100
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -2.5,
              "temp_min": -7.4,
              "feels_max": -6.0,
              "feels_min": -10.9,
              "wind_max": 20.0,
              "gust_max": 37.0,
              "snow_cm": 9.2,
              "rain_mm": 0.0,
              "precip_prob": 92
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Nieve débil",
              "temp_max": -0.6,
              "temp_min": -8.2,
              "feels_max": -4.3,
              "feels_min": -12.2,
              "wind_max": 16.0,
              "gust_max": 20.0,
              "snow_cm": 0.1,
              "rain_mm": 0.0,
              "precip_prob": 16
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "rain_light",
              "condition": "Lluvia débil",
              "temp_max": 3.0,
              "temp_min": -2.0,
              "feels_max": 0.3,
              "feels_min": -6.7,
              "wind_max": 16.0,
              "gust_max": 41.0,
              "snow_cm": 0.0,
              "rain_mm": 9.3,
              "precip_prob": 91
            }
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
        "status": "Abierta",
        "status_key": "open",
        "updated_at": "2026-12-30T03:25:28+01:00",
        "km_open": 7.0,
        "km_total": 15.0,
        "forecast_tomorrow_km": 7.9,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Previsión favorable de nieve (7 cm): posible ampliación ligera de dominio.",
        "snow_min_cm": 5,
        "snow_max_cm": 20,
        "snow_quality": "Polvo",
        "lifts_open": 5,
        "lifts_total": 5,
        "slopes": {
          "verdes": {
            "open": 3,
            "total": 3
          },
          "azules": {
            "open": 3,
            "total": 3
          },
          "rojas": {
            "open": 1,
            "total": 6
          },
          "negras": {
            "open": 0,
            "total": 3
          }
        },
        "observations": "Parte de referencia inicial con los totales oficiales de la estación (15 pistas / 8,76 km). Al activar GitHub Actions se actualizará automáticamente con el parte y las cámaras en directo.",
        "source_used": "Web oficial + Infonieve"
      },
      "webcams": [
        {
          "id": "zona_baja",
          "name": "Zona Baja",
          "elevation": "1.487 m",
          "live_url": "https://fuentesdeinvierno.com/tmp/camara1.jpg",
          "external_page": "https://fuentesdeinvierno.com/",
          "latest_image": "data/webcams/fuentes_de_invierno/zona_baja/20261230_0325.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:25:30+01:00",
              "label": "30 dic · 03:25",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261230_0325.jpg",
              "sha256": "93adb3ff822d5dec9655ade678bf14ce89cedf6018aae6bd709c576b28751e94",
              "is_sample": false
            }
          ]
        },
        {
          "id": "zona_media",
          "name": "Zona Media",
          "elevation": "1.700 m",
          "live_url": "https://fuentesdeinvierno.com/tmp/camara2.jpg",
          "external_page": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
          "latest_image": "data/webcams/fuentes_de_invierno/zona_media/20261230_0325.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:25:30+01:00",
              "label": "30 dic · 03:25",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261230_0325.jpg",
              "sha256": "65ec479cde05717e3600c28d925aea5fdfc61f97993b694d73592a26f8101ee1",
              "is_sample": false
            }
          ]
        },
        {
          "id": "la_raya",
          "name": "La Raya",
          "elevation": "1.520 m",
          "live_url": "https://www.infonieve.es/webcams/fuentesdeinvierno-laraya_2026-12-30-03-00-872.jpg",
          "external_page": "https://www.infonieve.es/estacion-esqui/fuentes-de-invierno/webcams/",
          "latest_image": "data/webcams/fuentes_de_invierno/la_raya/20261230_0325.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:25:30+01:00",
              "label": "30 dic · 03:25",
              "url": "data/webcams/fuentes_de_invierno/la_raya/20261230_0325.jpg",
              "sha256": "962cadffa32ebe6c1c5ebd7bd919292862005a43e483d920717f9d69b7e713b9",
              "is_sample": false
            }
          ]
        }
      ],
      "weather": {
        "updated_at": "2026-12-30T03:22:59+01:00",
        "sources": {
          "yr": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 5.0,
              "temp_min": -2.2,
              "feels_max": 4.2,
              "feels_min": -5.2,
              "wind_max": 11.0,
              "gust_max": 16.0,
              "snow_cm": 2.5,
              "rain_mm": 1.0,
              "precip_prob": null
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": -1.6,
              "temp_min": -3.7,
              "feels_max": -5.6,
              "feels_min": -9.4,
              "wind_max": 23.0,
              "gust_max": 35.0,
              "snow_cm": 2.2,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 3.3,
              "temp_min": -3.5,
              "feels_max": -0.5,
              "feels_min": -8.2,
              "wind_max": 19.0,
              "gust_max": 29.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "sleet",
              "condition": "Aguanieve",
              "temp_max": 2.4,
              "temp_min": -1.0,
              "feels_max": -2.1,
              "feels_min": -5.7,
              "wind_max": 19.0,
              "gust_max": 29.0,
              "snow_cm": 1.7,
              "rain_mm": 3.6,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Nieve moderada",
              "temp_max": 3.5,
              "temp_min": -1.8,
              "feels_max": -0.1,
              "feels_min": -5.5,
              "wind_max": 17.0,
              "gust_max": 38.0,
              "snow_cm": 0.2,
              "rain_mm": 5.5,
              "precip_prob": null
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -1.8,
              "temp_min": -4.1,
              "feels_max": -6.5,
              "feels_min": -10.4,
              "wind_max": 30.0,
              "gust_max": 72.0,
              "snow_cm": 9.5,
              "rain_mm": 1.9,
              "precip_prob": null
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "rain",
              "condition": "Llovizna intensa",
              "temp_max": 5.3,
              "temp_min": -3.8,
              "feels_max": 1.2,
              "feels_min": -8.3,
              "wind_max": 16.0,
              "gust_max": 58.0,
              "snow_cm": 0.0,
              "rain_mm": 3.2,
              "precip_prob": null
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "rain",
              "condition": "Lluvia moderada",
              "temp_max": 4.2,
              "temp_min": 0.3,
              "feels_max": 0.1,
              "feels_min": -3.7,
              "wind_max": 20.0,
              "gust_max": 70.0,
              "snow_cm": 0.0,
              "rain_mm": 60.5,
              "precip_prob": null
            }
          ],
          "gfs": [
            {
              "date": "2026-12-30",
              "label": "Hoy",
              "icon": "rain_light",
              "condition": "Llovizna",
              "temp_max": 5.6,
              "temp_min": -2.2,
              "feels_max": 2.7,
              "feels_min": -5.1,
              "wind_max": 10.0,
              "gust_max": 14.0,
              "snow_cm": 0.0,
              "rain_mm": 1.2,
              "precip_prob": 100
            },
            {
              "date": "2026-12-31",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -2.0,
              "temp_min": -6.8,
              "feels_max": -5.4,
              "feels_min": -10.4,
              "wind_max": 20.0,
              "gust_max": 43.0,
              "snow_cm": 9.2,
              "rain_mm": 0.0,
              "precip_prob": 85
            },
            {
              "date": "2027-01-01",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Nieve débil",
              "temp_max": -0.1,
              "temp_min": -7.7,
              "feels_max": -3.7,
              "feels_min": -11.7,
              "wind_max": 16.0,
              "gust_max": 16.0,
              "snow_cm": 0.1,
              "rain_mm": 0.0,
              "precip_prob": 13
            },
            {
              "date": "2027-01-02",
              "label": "+3 días",
              "icon": "rain_light",
              "condition": "Lluvia débil",
              "temp_max": 3.5,
              "temp_min": -1.5,
              "feels_max": 0.9,
              "feels_min": -6.1,
              "wind_max": 16.0,
              "gust_max": 48.0,
              "snow_cm": 0.0,
              "rain_mm": 9.3,
              "precip_prob": 95
            }
          ]
        }
      }
    }
  ]
};
