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

Hay dos formas de servir el mismo repo. Las dos sirven los ficheros con `content-type: application/javascript` y `access-control-allow-origin: *`, así que valen como `<script src>` desde la app.

### Opción A · GitHub Pages (recomendada para el panel)

```
https://grproyect.github.io/panel-feed/briefings.js
https://grproyect.github.io/panel-feed/projects.js
https://grproyect.github.io/panel-feed/feed.js
```

Pages reconstruye el sitio tras cada push, sin purgas. Latencia observada el 1 de enero de 2027: entre 1 y 4 minutos desde el commit hasta que la URL sirve la versión nueva. `cache-control: max-age=600`, así que el navegador puede guardar el fichero hasta 10 minutos.

### Opción B · jsDelivr

```
https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/briefings.js
https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/projects.js
https://cdn.jsdelivr.net/gh/GRproyect/panel-feed@main/feed.js
```

La primera publicación es inmediata (probado: HTTP 200 en menos de 2 s). Las actualizaciones no: jsDelivr cachea la rama (`s-maxage=43200`, 12 horas) y hay que purgar.

```
https://purge.jsdelivr.net/gh/GRproyect/panel-feed@main/briefings.js
```

La purga responde con JSON `status: finished` y `providers: {CF: true, FY: true}`, pero la propagación entre nodos no es instantánea. Medición del 1 de enero de 2027: tras el commit y la purga, la URL siguió sirviendo la versión anterior más de 5 minutos, y una segunda purga llegó a devolver durante un rato una copia aún más antigua. Hay que purgar, esperar y volver a comprobar la URL hasta que el contenido coincida.

Regla práctica: purgar, esperar 1-2 minutos, comprobar; si sigue viejo, purgar otra vez. El campo `actualizado` / `updated_at` dentro del fichero dice qué versión está sirviendo de verdad.

## Contenido público

Este repositorio es público a propósito: lo lee un CDN. Solo entra lo que ya está sanitizado:

- briefings de noticias y agenda, con sus fuentes públicas;
- estado de proyectos en una línea por repo: ramas, últimos commits, PRs y pendientes.

No entra: nombres de clientes o huéspedes, importes, claves, tokens, rutas internas ni detalle técnico de seguridad.
