# Formato de los ficheros del feed

Tres ficheros, tres variables globales. Cada uno se escribe entero en cada pase: nunca se añade a lo que ya había.

Reglas comunes:

- Una sola asignación por fichero: `window.ALGO = { ... };` y nada más.
- JavaScript válido: el objeto es JSON puro (comillas dobles, sin comentarios dentro del objeto).
- Texto en UTF-8. Acentos y `ñ` van tal cual.
- Fechas en ISO 8601 con zona de Madrid: `"2027-01-01T08:32:00+01:00"`.
- Nada de secretos, nombres de clientes ni importes.

---

## 1. `briefings.js` — lo escribe el agente de briefings diarios

```js
window.MI_PANEL_FEED_BRIEFINGS = {
  schema: 1,
  fecha: "2027-01-01",                     // día del briefing
  actualizado: "2027-01-01T08:32:00+01:00",// hora real de generación
  titulo: "Briefings de Victor · viernes 1 de enero de 2027",
  intro: "Cuatro briefings diarios: …",    // opcional, una o dos frases
  secciones: [
    {
      id: "actualidad-mundial",            // slug estable, sin acentos
      titulo: "Actualidad mundial",
      intro: "",                           // opcional
      piezas: [
        {
          titular: "Al menos 60 muertos por una avalancha …",
          cuerpo: "Una gran avalancha ha matado …",   // párrafos separados por \n\n
          fuente_url: "https://www.bbc.com/news/articles/cw0778394981o",
          fuentes: ["https://www.bbc.com/news/articles/cw0778394981o"]
        }
      ]
    }
  ]
};
```

Campos obligatorios: `schema`, `fecha`, `actualizado`, `secciones[].id`, `secciones[].titulo`, `secciones[].piezas[].titular`, `piezas[].cuerpo`.
Opcionales: `titulo`, `intro` (de sección y global), `fuente_url`, `fuentes`.

Notas de contenido:

- Una pieza = una noticia o bloque con su fuente. Los subtítulos internos de una pieza (EJEMPLO, EJERCICIO, FALLOS COMUNES, FUENTES…) van dentro de `cuerpo` como `**SUBTÍTULO**` seguido de su texto, no como pieza aparte.
- `id` de sección: minúsculas, guiones, sin acentos. Se mantiene entre días para que la app no pierda el orden.

---

## 2. `projects.js` — lo escribe el agente de estado de proyectos

```js
window.MI_PANEL_FEED_PROJECTS = {
  schema: 1,
  updated_at: "2027-01-01T14:55:00+01:00",
  titulo: "Proyectos de Victor · panel para Muse",
  ciclo: "08:40, 14:40 y 20:40",
  intro: ["Qué es esto: …", "Qué no lleva: …"],
  resumen: [
    "VesperMind (guest-relations-app): sin commits en main ni develop en 7 días; 4 PR abiertas."
  ],
  proyectos: [
    {
      nombre: "VesperMind",
      repo: "guest-relations-app",
      descripcion: "App de guest relations para hoteles.",
      ultimos_commits: [
        { rama: "main", fecha: "19 dic", titulo: "enlaces desde el correo de salida a las fichas de clientes" }
      ],
      commits_7d: "0 en main y develop",
      ramas_activas: "10 en la vista activa de GitHub",
      pr_abiertas: "4, una de mantenimiento y tres de seguridad",
      pr_abiertas_numero: 4,
      pendientes: ["No hay hotel piloto confirmado."]
    }
  ],
  otros_repos: ["Vespershift: repo anterior…"],
  mantenimiento: ["GitHub se consulta en solo lectura…"]
};
```

Campos obligatorios: `schema`, `updated_at`, `proyectos[]` con `nombre`, `ultimos_commits` (array, puede ir vacío), `pendientes` (array, puede ir vacío) y `pr_abiertas`.
Opcionales: `titulo`, `ciclo`, `intro`, `resumen`, `repo`, `descripcion`, `commits_7d`, `ramas_activas`, `pr_abiertas_numero`, `otros_repos`, `mantenimiento`.

`pr_abiertas` es texto legible; `pr_abiertas_numero` es el número, para que la app pueda ordenar o contar.

---

## 3. `feed.js` — fijo, no lo tocan los pases diarios

```js
window.MI_PANEL_FEED = {
  schema: 1,
  generated_at: "2027-01-01T08:32:00+01:00", // el más reciente de los dos
  briefings: { … },   // copia de MI_PANEL_FEED_BRIEFINGS, o null
  projects: { … },    // copia de MI_PANEL_FEED_PROJECTS, o null
  completo: true      // true cuando las dos partes están cargadas
};
```

La app solo necesita `window.MI_PANEL_FEED`. Si prefiere ir pieza a pieza, también puede leer `window.MI_PANEL_FEED_BRIEFINGS` y `window.MI_PANEL_FEED_PROJECTS` directamente.

---

## Quién publica y cómo

Cada agente es dueño de su fichero y no toca el del otro:

1. Regenera su fichero entero con el formato de arriba.
2. Hace commit en `main` solo de ese fichero.
3. Purga su URL de jsDelivr: `https://purge.jsdelivr.net/gh/GRproyect/panel-feed@main/<fichero>.js` (con GitHub Pages no hace falta purga: reconstruye solo).
4. Comprueba que la URL pública devuelve la versión nueva (`generated_at`/`actualizado` al día). La purga de jsDelivr tarda en propagarse: puede hacer falta purgar dos veces y esperar un par de minutos.

Así no hay pisadas: `briefings.js` y `projects.js` se publican por separado y `feed.js` no cambia nunca.
