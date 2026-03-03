# Angular – Mapbox + Animaciones + Directiva de Tracking + NgRx + Tests (Jasmine/Cypress) + CircleCI

Este proyecto cubre los 10 requisitos del módulo: paquetes de **Mapbox** (ngx-mapbox-gl y `@types/mapbox-gl@0.49.0`), **marker con popup**, **animaciones**, **directiva personalizada** que trackea clicks con **DI de ElementRef** y eventos del DOM, **Redux (NgRx)** para contadores reactivos, **tests unitarios** de reducers con **Jasmine**, **Cypress** con 3 pruebas E2E, e integración **CircleCI**.

## Ejecutar localmente
```bash
npm install
# AÑADE TU TOKEN: edita src/environments/environment.ts => mapboxToken
npm start
```

## Comandos útiles
```bash
npm run test:unit      # Karma + Jasmine (reducers)
npm run cy:open        # Abre Cypress UI
npm run cy:run         # Corre Cypress headless
```

## Verificaciones rápidas
- Paquetes: `npm ls ngx-mapbox-gl` y `npm ls @types/mapbox-gl` (debe mostrar 0.49.0)
- Marker + popup: abre Home y haz click en el marker.
- Animación: botón "Toggle anim" en la página.
- Directiva: haz click en botones con `[appClickTrack]` y mira los contadores.
- Redux: los contadores se **actualizan en vivo**.
- Jasmine: `src/app/state/tracking.reducer.spec.ts`.
- Cypress: `cypress/e2e/` (3 specs).
- CircleCI: `.circleci/config.yml`.
```
