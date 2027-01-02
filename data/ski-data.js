window.SKI_DATA = {
  "meta": {
    "title": "Parte de Nieve · Cordillera Cantábrica",
    "generated_at": "2027-01-02T13:51:06+01:00",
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
      "last_run": "2027-01-02T13:51:06+01:00",
      "stations": {
        "pajares": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:2_fields(Infonieve)",
          "webcams": "saved:0"
        },
        "san_isidro": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:4_fields(Web oficial)",
          "webcams": "saved:0"
        },
        "fuentes_de_invierno": {
          "weather": {
            "yr": "ok:4d",
            "ecmwf": "ok:4d",
            "gfs": "ok:4d"
          },
          "report": "ok:6_fields(Web oficial)",
          "webcams": "saved:2"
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
        "updated_at": "2027-01-02T13:51:30+01:00",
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
        "source_used": "Infonieve"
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
        "updated_at": "2027-01-02T13:51:06+01:00",
        "sources": {
          "yr": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Nevadas",
              "temp_max": 1.1,
              "temp_min": -2.4,
              "feels_max": -2.9,
              "feels_min": -8.0,
              "wind_max": 20.0,
              "gust_max": 29.0,
              "snow_cm": 2.6,
              "rain_mm": 0.3,
              "precip_prob": null
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 3.9,
              "temp_min": -3.2,
              "feels_max": -0.4,
              "feels_min": -7.7,
              "wind_max": 30.0,
              "gust_max": 45.0,
              "snow_cm": 9.6,
              "rain_mm": 10.4,
              "precip_prob": null
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Nevadas",
              "temp_max": 1.1,
              "temp_min": -2.0,
              "feels_max": -1.9,
              "feels_min": -6.6,
              "wind_max": 31.0,
              "gust_max": 46.0,
              "snow_cm": 5.5,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 6.2,
              "temp_min": -0.2,
              "feels_max": 6.2,
              "feels_min": -2.9,
              "wind_max": 8.0,
              "gust_max": 12.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "rain",
              "condition": "Chubascos moderados",
              "temp_max": 2.5,
              "temp_min": -2.7,
              "feels_max": -0.8,
              "feels_min": -7.7,
              "wind_max": 19.0,
              "gust_max": 73.0,
              "snow_cm": 1.5,
              "rain_mm": 28.7,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "rain_light",
              "condition": "Chubascos débiles",
              "temp_max": 3.7,
              "temp_min": -3.3,
              "feels_max": -0.0,
              "feels_min": -7.4,
              "wind_max": 21.0,
              "gust_max": 65.0,
              "snow_cm": 3.5,
              "rain_mm": 14.0,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "rain_light",
              "condition": "Chubascos débiles",
              "temp_max": 1.2,
              "temp_min": -2.0,
              "feels_max": -2.7,
              "feels_min": -6.8,
              "wind_max": 25.0,
              "gust_max": 69.0,
              "snow_cm": 1.2,
              "rain_mm": 6.6,
              "precip_prob": 100
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 7.6,
              "temp_min": -2.5,
              "feels_max": 5.6,
              "feels_min": -5.4,
              "wind_max": 6.0,
              "gust_max": 18.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 3
            }
          ],
          "gfs": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 3.7,
              "temp_min": -3.3,
              "feels_max": 0.6,
              "feels_min": -7.6,
              "wind_max": 17.0,
              "gust_max": 70.0,
              "snow_cm": 0.4,
              "rain_mm": 36.4,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": 2.0,
              "temp_min": -4.5,
              "feels_max": -1.8,
              "feels_min": -8.5,
              "wind_max": 16.0,
              "gust_max": 23.0,
              "snow_cm": 8.0,
              "rain_mm": 35.3,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "rain",
              "condition": "Lluvia moderada",
              "temp_max": 2.3,
              "temp_min": -2.4,
              "feels_max": -1.5,
              "feels_min": -6.5,
              "wind_max": 24.0,
              "gust_max": 44.0,
              "snow_cm": 0.0,
              "rain_mm": 7.8,
              "precip_prob": 99
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 5.4,
              "temp_min": -1.5,
              "feels_max": 2.8,
              "feels_min": -5.5,
              "wind_max": 10.0,
              "gust_max": 9.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 10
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
        "updated_at": "2027-01-02T13:51:56+01:00",
        "km_open": 0.0,
        "km_total": 34.0,
        "forecast_tomorrow_km": 0.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Nevada destacada prevista (12 cm); posible preparación de pistas si consolida.",
        "snow_min_cm": 15,
        "snow_max_cm": 45,
        "snow_quality": "Primavera",
        "lifts_open": 0,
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
        "source_used": "Web oficial"
      },
      "webcams": [
        {
          "id": "cebolledo_1700",
          "name": "Cebolledo",
          "elevation": "1.700 m",
          "live_url": "http://www.nieveleonsanisidro.com/img/sanisidro/webcam/CebolledoI.jpg",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/san_isidro/cebolledo_1700/20261231_2146.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T12:30:45+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/san_isidro/cebolledo_1700/20261230_1230.jpg",
              "sha256": "cb6e42c4bc78c9a0850017753b7372a0961f316fb5c140105d0812ffe154bfae",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:42+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/san_isidro/cebolledo_1700/20261230_1428.jpg",
              "sha256": "dc4c7bfba0c5591473d097ec8d39088bfb6f44a214587054ecf01b339cd417c6",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:38+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/san_isidro/cebolledo_1700/20261230_2131.jpg",
              "sha256": "b58de7565a524db5eb686f0a71a97ebdfdf61e763d1a64b691a3312253126c79",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:39+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/san_isidro/cebolledo_1700/20261231_2146.jpg",
              "sha256": "b320097364fbac876b64fa0fa04a2963ba2ba1c2f6232677f3fd5aff09dfaac8",
              "is_sample": false
            }
          ]
        },
        {
          "id": "cebolledo_2000",
          "name": "Cebolledo Alto",
          "elevation": "2.000 m",
          "live_url": "http://www.nieveleonsanisidro.com/img/sanisidro/webcam/CebolledoI.jpg",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/san_isidro/cebolledo_2000/20261231_2146.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T12:30:45+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/san_isidro/cebolledo_2000/20261230_1230.jpg",
              "sha256": "cb6e42c4bc78c9a0850017753b7372a0961f316fb5c140105d0812ffe154bfae",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:42+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/san_isidro/cebolledo_2000/20261230_1428.jpg",
              "sha256": "dc4c7bfba0c5591473d097ec8d39088bfb6f44a214587054ecf01b339cd417c6",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:38+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/san_isidro/cebolledo_2000/20261230_2131.jpg",
              "sha256": "b58de7565a524db5eb686f0a71a97ebdfdf61e763d1a64b691a3312253126c79",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:39+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/san_isidro/cebolledo_2000/20261231_2146.jpg",
              "sha256": "b320097364fbac876b64fa0fa04a2963ba2ba1c2f6232677f3fd5aff09dfaac8",
              "is_sample": false
            }
          ]
        },
        {
          "id": "requejines",
          "name": "Requejines",
          "elevation": "2.020 m",
          "live_url": "https://www.nieveleonsanisidro.com/img/sanisidro/webcam/Requejines.jpg?intmp=1798630245",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/san_isidro/requejines/20261231_2146.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T12:30:45+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/san_isidro/requejines/20261230_1230.jpg",
              "sha256": "22ad16654853436dfb8a002942d03fce1cc890ae1c06131d71af6d879ed60637",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:42+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/san_isidro/requejines/20261230_1428.jpg",
              "sha256": "5247548cc7adce77571c546858a57ca81f2a86e9ae6a7f30879f19a4f688b364",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:38+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/san_isidro/requejines/20261230_2131.jpg",
              "sha256": "543300cf889d01f34ef025b462b07db7c38fd2a33555512505abc22c373a76ee",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:39+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/san_isidro/requejines/20261231_2146.jpg",
              "sha256": "82c8d9f7e6393b887f926d2abfc738d48198743154184788352142b901883a19",
              "is_sample": false
            }
          ]
        },
        {
          "id": "riopinos",
          "name": "Riopinos",
          "elevation": "1.950 m",
          "live_url": "https://www.nieveleonsanisidro.com/img/sanisidro/webcam/Riopinos.jpg?intmp=1798630245",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/san_isidro/riopinos/20261231_2146.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T12:30:45+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/san_isidro/riopinos/20261230_1230.jpg",
              "sha256": "da8c326bb55c997a3da1821aa6cca6f1d1c678a80fdf68c41b3aa7e05dd96d09",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:42+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/san_isidro/riopinos/20261230_1428.jpg",
              "sha256": "676ea6fdd08edd5442e9db8e88658403470708e7436b4f491e25e2973e84bdce",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:38+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/san_isidro/riopinos/20261230_2131.jpg",
              "sha256": "94cfb2ae8442b37d8e12684a75470011e5b4c2404c6b2a1118a91a2b48f12dc8",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:39+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/san_isidro/riopinos/20261231_2146.jpg",
              "sha256": "81b68c7af445e2630e8cd3cb033f6cdd95427e51477a73c5f7ac3904dbcd0f10",
              "is_sample": false
            }
          ]
        },
        {
          "id": "salencias",
          "name": "Salencias",
          "elevation": "1.500 m",
          "live_url": "https://www.nieveleonsanisidro.com/img/sanisidro/webcam/Salencias.jpg?intmp=1798630245",
          "external_page": "https://www.nieveleonsanisidro.com/",
          "latest_image": "data/webcams/san_isidro/salencias/20261231_2146.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T12:30:45+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/san_isidro/salencias/20261230_1230.jpg",
              "sha256": "41080e5aeb2e0a93732b8b254c23b12342ec1270d4fe39e8c7cec562a402cd18",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:42+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/san_isidro/salencias/20261230_1428.jpg",
              "sha256": "18819cd4bfb0ff1859b5f568296e4dc876f7dc4d94cfafb39250a9c795ffd8e1",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:38+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/san_isidro/salencias/20261230_2131.jpg",
              "sha256": "a1fbf967c121541b0f6386585dddaec697516d3f8ac829d085e68ef840ad8c80",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:39+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/san_isidro/salencias/20261231_2146.jpg",
              "sha256": "c5d08be0a45944dfb11a73c7578fb86a5e13d87d44e5112712302b0beb06f128",
              "is_sample": false
            }
          ]
        }
      ],
      "weather": {
        "updated_at": "2027-01-02T13:51:06+01:00",
        "sources": {
          "yr": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -1.0,
              "temp_min": -3.5,
              "feels_max": -6.1,
              "feels_min": -9.4,
              "wind_max": 22.0,
              "gust_max": 33.0,
              "snow_cm": 9.7,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 3.2,
              "temp_min": -5.2,
              "feels_max": -1.4,
              "feels_min": -9.5,
              "wind_max": 32.0,
              "gust_max": 47.0,
              "snow_cm": 20.8,
              "rain_mm": 20.7,
              "precip_prob": null
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Nevadas",
              "temp_max": -0.3,
              "temp_min": -2.4,
              "feels_max": -1.2,
              "feels_min": -7.7,
              "wind_max": 31.0,
              "gust_max": 45.0,
              "snow_cm": 7.6,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "partly_cloudy",
              "condition": "Intervalos nubosos",
              "temp_max": 5.8,
              "temp_min": -1.7,
              "feels_max": 5.8,
              "feels_min": -3.9,
              "wind_max": 6.0,
              "gust_max": 10.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "storm",
              "condition": "Tormenta",
              "temp_max": 1.6,
              "temp_min": -4.2,
              "feels_max": -1.9,
              "feels_min": -9.3,
              "wind_max": 21.0,
              "gust_max": 76.0,
              "snow_cm": 12.0,
              "rain_mm": 19.9,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": 2.6,
              "temp_min": -5.7,
              "feels_max": -1.4,
              "feels_min": -9.4,
              "wind_max": 28.0,
              "gust_max": 82.0,
              "snow_cm": 6.2,
              "rain_mm": 36.0,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": -0.2,
              "temp_min": -4.1,
              "feels_max": -4.6,
              "feels_min": -8.1,
              "wind_max": 28.0,
              "gust_max": 82.0,
              "snow_cm": 1.9,
              "rain_mm": 6.4,
              "precip_prob": 100
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 4.8,
              "temp_min": -5.4,
              "feels_max": 2.6,
              "feels_min": -9.1,
              "wind_max": 6.0,
              "gust_max": 22.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 8
            }
          ],
          "gfs": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 2.9,
              "temp_min": -3.4,
              "feels_max": -1.2,
              "feels_min": -8.4,
              "wind_max": 20.0,
              "gust_max": 68.0,
              "snow_cm": 2.6,
              "rain_mm": 42.8,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 1.6,
              "temp_min": -5.4,
              "feels_max": -3.3,
              "feels_min": -9.4,
              "wind_max": 19.0,
              "gust_max": 23.0,
              "snow_cm": 10.3,
              "rain_mm": 45.7,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 1.5,
              "temp_min": -4.4,
              "feels_max": -3.0,
              "feels_min": -7.3,
              "wind_max": 21.0,
              "gust_max": 45.0,
              "snow_cm": 0.6,
              "rain_mm": 12.4,
              "precip_prob": 97
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 3.9,
              "temp_min": -4.3,
              "feels_max": 1.2,
              "feels_min": -7.6,
              "wind_max": 8.0,
              "gust_max": 10.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 7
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
        "status": "Cerrada",
        "status_key": "closed",
        "updated_at": "2027-01-02T13:52:06+01:00",
        "km_open": 0.0,
        "km_total": 15.0,
        "forecast_tomorrow_km": 0.0,
        "forecast_tomorrow_type": "estimada",
        "forecast_tomorrow_note": "Nevada destacada prevista (12 cm); posible preparación de pistas si consolida.",
        "snow_min_cm": 5,
        "snow_max_cm": 20,
        "snow_quality": "Polvo",
        "lifts_open": 0,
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
            "open": 4,
            "total": 6
          },
          "negras": {
            "open": 0,
            "total": 3
          }
        },
        "observations": "Parte de referencia inicial con los totales oficiales de la estación (15 pistas / 8,76 km). Al activar GitHub Actions se actualizará automáticamente con el parte y las cámaras en directo.",
        "source_used": "Web oficial"
      },
      "webcams": [
        {
          "id": "zona_baja",
          "name": "Zona Baja",
          "elevation": "1.487 m",
          "live_url": "https://fuentesdeinvierno.com/tmp/camara1.jpg",
          "external_page": "https://fuentesdeinvierno.com/",
          "latest_image": "data/webcams/fuentes_de_invierno/zona_baja/20270102_1352.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:25:30+01:00",
              "label": "30 dic · 03:25",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261230_0325.jpg",
              "sha256": "93adb3ff822d5dec9655ade678bf14ce89cedf6018aae6bd709c576b28751e94",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T12:30:55+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261230_1230.jpg",
              "sha256": "9e284b9e052a590a2ca17b57fc10258d8f754020d8a753deaf170b4f13ae52cb",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:50+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261230_1428.jpg",
              "sha256": "67ce601adca195aa4c1153b9fbf07f11cc714a4c4331a7d285e1335397af5899",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:47+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261230_2131.jpg",
              "sha256": "bab194a28ede8c85fde5d27549809db62dce41957853720795e71f9f3a32b943",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T03:08:42+01:00",
              "label": "31 dic · 03:08",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261231_0308.jpg",
              "sha256": "910a87b52ba7be8cb210b8e0bb8d1496a74d92f6f26c0e2a68b6eb6342b25d46",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T12:52:58+01:00",
              "label": "31 dic · 12:52",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261231_1252.jpg",
              "sha256": "d31a26aa0926b91c6f6de41bc5ad85400ea57fbefcaf8b230b957db2ad3365b3",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T14:44:05+01:00",
              "label": "31 dic · 14:44",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261231_1444.jpg",
              "sha256": "af3ba4f3dd0b1404f6f0e18fd75e165acaa522f69c54bb36b2376eaddf18bff1",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:45+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20261231_2146.jpg",
              "sha256": "72e98cfa6f8566868d807c412b4eb162d7c5f4090d4e7b6590c7b496f73e549e",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T03:23:53+01:00",
              "label": "01 ene · 03:23",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270101_0323.jpg",
              "sha256": "90c9c23db93744767fbe5256b8bed70c9b7d6c6aeaf9ac6fff9dd8aa938145fe",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T13:05:50+01:00",
              "label": "01 ene · 13:05",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270101_1305.jpg",
              "sha256": "8fb3dec24b46f15664294e4324c8b46261b5bba794befd334ce205a56bf13333",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T15:17:21+01:00",
              "label": "01 ene · 15:17",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270101_1517.jpg",
              "sha256": "8451e03cab1339f4c96f1561d86b3309f5275b38e13b3ba895f01118e75aabfa",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T22:32:55+01:00",
              "label": "01 ene · 22:32",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270101_2232.jpg",
              "sha256": "f5fd752ec966b86e96b65236fdb1291509135f9c28d59004a45e1383ebf8d592",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T03:24:42+01:00",
              "label": "02 ene · 03:24",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270102_0324.jpg",
              "sha256": "bd37306b22e1ab28e809b14b0b90881b52f89c41727dd8a611c257ad4f735d11",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T12:04:20+01:00",
              "label": "02 ene · 12:04",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270102_1204.jpg",
              "sha256": "aea684ce1ddfcd7d2e5709cc3056853fde42ed41477281a81cae86745da21380",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T13:52:07+01:00",
              "label": "02 ene · 13:52",
              "url": "data/webcams/fuentes_de_invierno/zona_baja/20270102_1352.jpg",
              "sha256": "d20e05eb3c920d2f8b7a20a59b81f39c3a175e3deeb0711e69233099c8d424bb",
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
          "latest_image": "data/webcams/fuentes_de_invierno/zona_media/20270102_1352.jpg",
          "is_sample": false,
          "history": [
            {
              "timestamp": "2026-12-30T03:25:30+01:00",
              "label": "30 dic · 03:25",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261230_0325.jpg",
              "sha256": "65ec479cde05717e3600c28d925aea5fdfc61f97993b694d73592a26f8101ee1",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T12:30:55+01:00",
              "label": "30 dic · 12:30",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261230_1230.jpg",
              "sha256": "ddd5e9e493ef1dea84c74d6e1cf43883b450e0c2b4a95b69fe1785a8412182f0",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T14:28:50+01:00",
              "label": "30 dic · 14:28",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261230_1428.jpg",
              "sha256": "34b2adeac01b719cde20133f7df99bc06211bd008d5d9fc78be564f1f7430618",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-30T21:31:47+01:00",
              "label": "30 dic · 21:31",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261230_2131.jpg",
              "sha256": "21cc67360a4753b816d680c98f6460f99370f67fe41414c6a7c63f2a9d59871a",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T03:08:42+01:00",
              "label": "31 dic · 03:08",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261231_0308.jpg",
              "sha256": "f82a412bb89ae10c19dc73edffdd1d03ef1600288a11a5e7e202b0b06c9e0773",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T12:52:58+01:00",
              "label": "31 dic · 12:52",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261231_1252.jpg",
              "sha256": "a3004931255b98d4f2019126993af518e6a85d20dc470e4b60ecf6f595f71e66",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T14:44:05+01:00",
              "label": "31 dic · 14:44",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261231_1444.jpg",
              "sha256": "ed44a27cd1fecc2b7e519efd02b9c3b377589ab9f8bc09989065c1fffbe6c68d",
              "is_sample": false
            },
            {
              "timestamp": "2026-12-31T21:46:45+01:00",
              "label": "31 dic · 21:46",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20261231_2146.jpg",
              "sha256": "af71ca657b43461036c61fff5aae8714399b41e85c3419845d2ca6ad32205415",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T03:23:53+01:00",
              "label": "01 ene · 03:23",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270101_0323.jpg",
              "sha256": "a3de58d006e2bf8986f3f64bd30094b598b3c8ba8ca357fd5bad9673487d33d9",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T13:05:50+01:00",
              "label": "01 ene · 13:05",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270101_1305.jpg",
              "sha256": "837b56453a3520cb108af98e9965d90838f1cbbd3e88264b28b92e386644fcbf",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T15:17:21+01:00",
              "label": "01 ene · 15:17",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270101_1517.jpg",
              "sha256": "a06912e66c27f6cd13d44face2605b631c67d55489e2944d2dcc3a419bc15929",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-01T22:32:55+01:00",
              "label": "01 ene · 22:32",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270101_2232.jpg",
              "sha256": "1c161667f1c61fec0418790e8a94bea0b3c43b6ef7d1f8e95b28f40994ff7347",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T03:24:42+01:00",
              "label": "02 ene · 03:24",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270102_0324.jpg",
              "sha256": "f3f1e5b15328809cc62560fae75332793a70457557fc5020fe493efb1c6ddb5a",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T12:04:20+01:00",
              "label": "02 ene · 12:04",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270102_1204.jpg",
              "sha256": "7b7523b55384a57d1c7f8a3d625c5170634a2185acfe68e6816f6f533980cb14",
              "is_sample": false
            },
            {
              "timestamp": "2027-01-02T13:52:07+01:00",
              "label": "02 ene · 13:52",
              "url": "data/webcams/fuentes_de_invierno/zona_media/20270102_1352.jpg",
              "sha256": "4e7329ff4502535814361896b155b34ec803547cb91b4fa748696341de20a9aa",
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
        "updated_at": "2027-01-02T13:51:06+01:00",
        "sources": {
          "yr": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": -0.5,
              "temp_min": -3.0,
              "feels_max": -5.4,
              "feels_min": -8.7,
              "wind_max": 22.0,
              "gust_max": 33.0,
              "snow_cm": 9.7,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 3.7,
              "temp_min": -4.7,
              "feels_max": -0.8,
              "feels_min": -8.9,
              "wind_max": 32.0,
              "gust_max": 47.0,
              "snow_cm": 20.8,
              "rain_mm": 20.7,
              "precip_prob": null
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Nevadas",
              "temp_max": 0.2,
              "temp_min": -1.9,
              "feels_max": -0.7,
              "feels_min": -7.1,
              "wind_max": 31.0,
              "gust_max": 45.0,
              "snow_cm": 7.6,
              "rain_mm": 0.0,
              "precip_prob": null
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "partly_cloudy",
              "condition": "Intervalos nubosos",
              "temp_max": 6.3,
              "temp_min": -1.2,
              "feels_max": 6.3,
              "feels_min": -3.3,
              "wind_max": 6.0,
              "gust_max": 10.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": null
            }
          ],
          "ecmwf": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "storm",
              "condition": "Tormenta",
              "temp_max": 2.1,
              "temp_min": -3.6,
              "feels_max": -1.3,
              "feels_min": -8.7,
              "wind_max": 21.0,
              "gust_max": 76.0,
              "snow_cm": 9.4,
              "rain_mm": 23.6,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "snow_heavy",
              "condition": "Nieve intensa",
              "temp_max": 3.1,
              "temp_min": -5.1,
              "feels_max": -0.8,
              "feels_min": -8.9,
              "wind_max": 28.0,
              "gust_max": 82.0,
              "snow_cm": 6.2,
              "rain_mm": 36.0,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 0.4,
              "temp_min": -3.5,
              "feels_max": -4.1,
              "feels_min": -7.5,
              "wind_max": 28.0,
              "gust_max": 82.0,
              "snow_cm": 1.9,
              "rain_mm": 6.4,
              "precip_prob": 100
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "fog",
              "condition": "Niebla",
              "temp_max": 5.3,
              "temp_min": -4.9,
              "feels_max": 3.2,
              "feels_min": -8.6,
              "wind_max": 6.0,
              "gust_max": 22.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 9
            }
          ],
          "gfs": [
            {
              "date": "2027-01-02",
              "label": "Hoy",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 3.4,
              "temp_min": -2.9,
              "feels_max": -0.6,
              "feels_min": -7.8,
              "wind_max": 20.0,
              "gust_max": 68.0,
              "snow_cm": 2.4,
              "rain_mm": 43.1,
              "precip_prob": 100
            },
            {
              "date": "2027-01-03",
              "label": "Mañana",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 2.1,
              "temp_min": -4.9,
              "feels_max": -2.7,
              "feels_min": -8.8,
              "wind_max": 19.0,
              "gust_max": 30.0,
              "snow_cm": 10.3,
              "rain_mm": 45.7,
              "precip_prob": 100
            },
            {
              "date": "2027-01-04",
              "label": "Pasado",
              "icon": "snow",
              "condition": "Chubascos de nieve",
              "temp_max": 2.0,
              "temp_min": -3.9,
              "feels_max": -2.4,
              "feels_min": -6.7,
              "wind_max": 21.0,
              "gust_max": 45.0,
              "snow_cm": 0.6,
              "rain_mm": 12.4,
              "precip_prob": 97
            },
            {
              "date": "2027-01-05",
              "label": "+3 días",
              "icon": "cloudy",
              "condition": "Nuboso",
              "temp_max": 4.5,
              "temp_min": -3.8,
              "feels_max": 1.8,
              "feels_min": -7.0,
              "wind_max": 8.0,
              "gust_max": 10.0,
              "snow_cm": 0.0,
              "rain_mm": 0.0,
              "precip_prob": 10
            }
          ]
        }
      }
    }
  ]
};
