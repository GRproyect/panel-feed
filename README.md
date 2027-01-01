# panel-feed

Feed diario en JavaScript para el panel personal de Víctor (app hecha con Muse).
Instinct publica aquí los datos; la app los carga con etiquetas `<script>` y lee variables globales. No hace falta `fetch`, ni API, ni claves.

## Ficheros

| Fichero | Quién lo escribe | Qué deja en `window` |
|---|---|---|
| `briefings.js` | agente de briefings diarios (pase de las 08:30) | `MI_PANEL_FEED_BRIEFINGS` |
| `projects.js` | agente de estado de proyectos (pases 08:40 / 14:40 / 20:40) | `MI_PANEL_FEED_PROJECTS` |
| `feed.js` | fijo, lo mantiene el agente del feed | `MI_PANEL_FEED` (une las dos partes) |
| `index.html` | fijo | página de prueba, no la usa la app |

El formato exacto de cada fichero está en [FORMATO.md](FORMATO.md).

## Cómo lo carga la app

```html
<script src="https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/briefings.js"></script>
<script src="https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/projects.js"></script>
<script src="https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/feed.js"></script>
<script>
  const feed = window.MI_PANEL_FEED;   // { generated_at, briefings, projects, completo }
</script>
```

El orden importa: `feed.js` va el último, porque es el que une las dos partes.

## Refresco después de cada push

jsDelivr cachea la rama `main`. Después de publicar, cada agente purga **su** fichero:

```
https://purge.jsdelivr.net/gh/GRproyect/panel-feed@main/briefings.js
https://purge.jsdelivr.net/gh/GRproyect/panel-feed@main/projects.js
```

La purga devuelve JSON con el estado; se comprueba después que la URL pública sirve ya la versión nueva:

```
https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/briefings.js
```

Latencia observada: pendiente de medir en la primera publicación.

## Contenido público

Este repositorio es público a propósito: lo lee un CDN. Solo entra lo que ya está sanitizado:

- briefings de noticias y agenda, con sus fuentes públicas;
- estado de proyectos en una línea por repo: ramas, últimos commits, PRs y pendientes.

No entra: nombres de clientes o huéspedes, importes, claves, tokens, rutas internas ni detalle técnico de seguridad.
