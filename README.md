# LocalIA — Landing estática (IA local)

Web de una sola página, sin dependencias ni bundler: HTML + CSS + módulos ES nativos.
Desplegada en **GitHub Pages** mediante los workflows de [`.github/workflows/`](.github/workflows).

## Estructura

```
LocalIA/
├── index.html              # Landing
├── styles.css              # Tema light/dark (CSS custom properties)
├── maintenance.html         # Página "en mantenimiento"
├── unpublish.html           # Página "sin publicar" (soft take-down)
├── 404.html                # Página de error para GitHub Pages
├── js/
│   ├── main.js             # Composition root
│   ├── core/               # EventBus (pub/sub) y utilidades DOM
│   └── modules/            # theme, nav, menu, reveal, counters,
│                           # scrollspy, toast, form (SRP)
└── .github/workflows/
    ├── deploy.yml           # push a main / manual -> Pages
    ├── maintenance.yml      # modo mantenimiento on/off + weekly link-check
    └── unpublish.yml        # manual (confirmación OFFLINE) -> sitio offline
```

## Workflows

| Workflow | Trigger | Qué hace |
|---|---|---|
| `deploy.yml` | push a `main` / manual | Valida sintaxis de los módulos JS, prepara `_site/` y publica en Pages |
| `maintenance.yml` | manual `on`/`off` + cron semanal | Página *En mantenimiento*; el cron comprueba las imágenes externas de Unsplash y abre un issue si alguna falla |
| `unpublish.yml` | manual (escribir `OFFLINE`) | Sustituye el sitio por la página *No disponible* (soft take-down) |

## Desarrollo local

No hay build: sirve la carpeta con cualquier servidor estático.

```shell
python3 -m http.server 8123
# -> http://localhost:8123
```

> Los módulos ES requieren servirse por HTTP (no `file://`).

## Publicar

1. Crea el repositorio en GitHub y haz push de `main`.
2. En **Settings → Pages**, el primer despliegue se habilita solo (`enablement: true` en `configure-pages`).
3. La URL queda en **Settings → Pages** tras el primer run de `deploy.yml`.