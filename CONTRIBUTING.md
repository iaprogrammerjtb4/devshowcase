# Contribuir (Git Flow)

Este repositorio sigue **Git Flow**:

- **`main`**: rama estable (release). Solo llega código vía PR desde `develop` o hotfix.
- **`develop`**: integración continua. Aquí se juntan features antes de pasar a `main`.
- **`feature/*`**: nuevas funcionalidades (desde `develop` → PR a `develop`).
- **`release/*`**: preparación de release (desde `develop` → PR a `main` y vuelta a `develop` si aplica).
- **`hotfix/*`**: arreglos urgentes en producción (desde `main` → PR a `main` y `develop`).

## Convención de PRs

- PRs pequeñas y enfocadas.
- Incluye **qué cambia** y **cómo probarlo**.
- CI debe pasar (backend + frontend).

## Releases

- Crea tags `vX.Y.Z` en `main`.
- El pipeline de CD publicará imágenes Docker en GHCR en pushes a `main` y tags `v*`.

