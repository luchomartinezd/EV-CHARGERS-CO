# EV Chargers CO

Mapa interactivo de puntos de carga para vehículos eléctricos (VE) en Colombia.
Disponible como Progressive Web App (PWA) — instálala desde el navegador.

**Demo:** https://luchomartinezd.github.io/EV-CHARGERS-CO/

---

## Funcionalidades

- Mapa en tiempo real con todas las estaciones de carga del país
- Filtros por tipo de conector (CCS2, Tipo 2, Tipo 1, CHAdeMO, etc.)
- Filtro por disponibilidad OCPI (Disponibles / En uso / Fuera de servicio)
- Información de cada punto: operador, tarifa, potencia máxima, estado
- Integración con Google Maps y Waze para navegación directa
- Funciona offline (Service Worker con cache inteligente)
- Compatible con iOS y Android como app instalable (PWA)

---

## Fuente de datos

Los datos se sincronizan automáticamente cada día desde:

- **OpenStreetMap** vía [Overpass API](https://overpass-api.de/) — cobertura nacional
- **SIEM UPME** (Sistema de Información Energético Minero) — estaciones registradas oficialmente

El archivo `stations.json` sigue el estándar **OCPI 2.2.1**.

---

## Estructura del proyecto

```
EV-CHARGERS-CO/
├── index.html          # App principal (mapa Leaflet + lógica JS)
├── stations.json       # Datos de estaciones (actualizado automáticamente)
├── manifest.json       # Configuración PWA
├── sw.js               # Service Worker (soporte offline)
├── icon.png            # Ícono de la app (512×512)
└── .github/
    └── workflows/
        └── sync-upme.yml   # GitHub Action de sincronización diaria
```

---

## Desarrollo local

```bash
# Clonar el repositorio
git clone https://github.com/luchomartinezd/EV-CHARGERS-CO.git
cd EV-CHARGERS-CO

# Levantar servidor local (cualquiera sirve)
npx serve .
# o:
python -m http.server 8080
```

Luego abre `http://localhost:8080/EV-CHARGERS-CO/` en tu navegador.

---

## Contribuir

¿Conoces una estación que falta o tiene datos incorrectos?

1. Agrégala o corrígela directamente en [OpenStreetMap](https://www.openstreetmap.org/) con la etiqueta `amenity=charging_station`
2. El sincronizador diario la incorporará automáticamente en las próximas 24 horas

---

## Licencia

Código: MIT  
Datos de estaciones: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL)
