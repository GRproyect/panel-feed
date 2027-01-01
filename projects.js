/* panel-feed / projects.js - generado por Instinct - 2027-01-01T20:50:20+01:00 - no editar a mano */
window.MI_PANEL_FEED_PROJECTS = {
 "schema": 1,
 "updated_at": "2027-01-01T14:55:00+01:00",
 "titulo": "Proyectos de Victor · panel para Muse",
 "ciclo": "08:40, 14:40 y 20:40",
 "intro": [
  "Qué es esto: estado de GitHub consultado en solo lectura y, aparte, los próximos pasos registrados por Instinct. GitHub refleja la hora de esta lectura; los pendientes salen de los workstreams y pueden ir unos días por detrás. Ventana de commits: 25 dic 14:55–1 ene 14:55 (Europe/Madrid).",
  "Qué no lleva: datos de clientes o huéspedes, claves, secretos ni importes. Los mensajes se resumen en una línea y los PRs de seguridad se describen en genérico."
 ],
 "resumen": [
  "VesperMind (guest-relations-app): sin commits en main ni develop en 7 días; 4 PR abiertas, 3 de seguridad agrupadas en genérico.",
  "VesperBook (vespershift-app): sin actividad reciente; sin PR abiertas.",
  "Atrium (vespermind-atrium): sin actividad reciente; sin PR abiertas.",
  "Coliving (coliving): sin actividad reciente; sin PR abiertas.",
  "Web de VesperMind (vespermind-web): sin actividad reciente; sin PR abiertas.",
  "Agrestis (parque-epocas): 35+ commits en main en los últimos 7 días; sin PR abiertas.",
  "Imperio de Épocas (imperio-de-epocas): 35+ commits recientes en movil y 20 ramas de trabajo en la vista activa; sin PR abiertas."
 ],
 "proyectos": [
  {
   "nombre": "VesperMind",
   "repo": "guest-relations-app",
   "descripcion": "App de guest relations para hoteles.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "19 dic",
     "titulo": "enlaces desde el correo de salida a las fichas de clientes."
    },
    {
     "rama": "develop",
     "fecha": "19 dic",
     "titulo": "cierre de cambios y mejora del guardado de fichas."
    }
   ],
   "commits_7d": "0 en main y develop.",
   "ramas_activas": "10 en la vista activa de GitHub, con trabajo de perfil, seguimiento, mantenimiento y correcciones.",
   "pr_abiertas": "4, una de mantenimiento y tres de seguridad, descritas en genérico.",
   "pr_abiertas_numero": 4,
   "pendientes": [
    "No hay hotel piloto confirmado.",
    "Cerrar la revisión de seguridad y confirmar qué cambios quedan aplicados.",
    "Retomar la validación de lo que falta para mostrar la app."
   ]
  },
  {
   "nombre": "VesperBook",
   "repo": "vespershift-app",
   "descripcion": "Agenda de turno para recepción de hotel.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "13 oct",
     "titulo": "mantenimiento del entorno de desarrollo."
    },
    {
     "rama": "develop",
     "fecha": "13 oct",
     "titulo": "mismo último commit que main."
    }
   ],
   "commits_7d": "0.",
   "ramas_activas": "develop.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Confirmar si se aplicó la simplificación del rediseño y qué resultado tuvo la prueba en los turnos.",
    "Revisar los puntos abiertos de seguridad cuando llegue el informe pendiente."
   ]
  },
  {
   "nombre": "Atrium",
   "repo": "vespermind-atrium",
   "descripcion": "VesperMind para conserjes de villas y clientes VIP.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "27 nov",
     "titulo": "ajuste de mantenimiento automático."
    },
    {
     "rama": "develop",
     "fecha": "no existe; la rama principal es main.",
     "titulo": "no existe; la rama principal es main."
    }
   ],
   "commits_7d": "0.",
   "ramas_activas": "solo main.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Repetir la auditoría después de los cambios.",
    "Probar el enlace del huésped en un móvil real.",
    "Decidir el siguiente paso cuando el re-test esté cerrado."
   ]
  },
  {
   "nombre": "Coliving",
   "repo": "coliving",
   "descripcion": "App para organizar una casa compartida.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "23 sep",
     "titulo": "lectura asistida de fotos de recetas."
    },
    {
     "rama": "develop",
     "fecha": "23 sep",
     "titulo": "mismo último commit que main."
    }
   ],
   "commits_7d": "0.",
   "ramas_activas": "ninguna en la vista activa; develop existe.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Añadir política de privacidad y opción de borrar la cuenta antes de publicar.",
    "Probar dos cuentas compartiendo una casa.",
    "Validar recuperación de contraseña y la app en un teléfono Android real."
   ]
  },
  {
   "nombre": "Web de VesperMind",
   "repo": "vespermind-web",
   "descripcion": "Web de VesperMind, React y Vite.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "31 oct",
     "titulo": "documentación del dossier actualizada."
    },
    {
     "rama": "develop",
     "fecha": "27 sep",
     "titulo": "ajustes de páginas de producto y documentación."
    }
   ],
   "commits_7d": "0.",
   "ramas_activas": "ninguna en la vista activa; develop existe.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Ajustar los textos para que presenten el proyecto de forma correcta y revisar el aviso legal y la privacidad.",
    "Asegurar que la información de reseñas refleje la importación manual.",
    "Revisar el panel de edición cuando esté listo y verificar las promesas públicas del producto."
   ]
  },
  {
   "nombre": "Agrestis",
   "repo": "parque-epocas",
   "descripcion": "Juego móvil de zoo y safari; Agrestis es el nombre provisional.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "30 dic",
     "titulo": "etiquetas del recinto también en inglés."
    },
    {
     "rama": "develop",
     "fecha": "no existe; la rama principal es main.",
     "titulo": "no existe; la rama principal es main."
    }
   ],
   "commits_7d": "35+; destacan cambios de interfaz, animales, construcción y rendimiento móvil.",
   "ramas_activas": "solo main.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Medir el rendimiento en un móvil con las variantes gráficas.",
    "Confirmar el total actual de la prueba cerrada. Último dato registrado: 8/12 el 20 dic.",
    "Resolver el problema de acceso a la invitación reportado el 26 dic.",
    "Revisar la marca antes de fijar el nombre."
   ]
  },
  {
   "nombre": "Imperio de Épocas",
   "repo": "imperio-de-epocas",
   "descripcion": "Juego de estrategia.",
   "ultimos_commits": [
    {
     "rama": "main",
     "fecha": "19 dic",
     "titulo": "base del proyecto y comprobaciones iniciales."
    },
    {
     "rama": "develop",
     "fecha": "22 dic",
     "titulo": "integración del catálogo de tropas."
    },
    {
     "rama": "movil (principal)",
     "fecha": "31 dic",
     "titulo": "correcciones de estabilidad de partida y de edificios; diario de desarrollo al día."
    }
   ],
   "commits_7d": "35+ en movil; 0 en main y develop.",
   "ramas_activas": "20 de trabajo en la vista activa de GitHub; se omiten sus identificadores.",
   "pr_abiertas": "ninguna.",
   "pr_abiertas_numero": 0,
   "pendientes": [
    "Verificar una batalla jugable y el rendimiento en Android.",
    "Comprobar recursos del servidor para el trabajo con modelos.",
    "Decidir la herramienta para los modelos y la vía de publicación."
   ]
  }
 ],
 "otros_repos": [
  "Vespershift: repo anterior; la app de VesperBook está en vespershift-app.",
  "orquestador-pruebas: herramienta auxiliar, fuera de los siete proyectos.",
  "Vesper---update-visual-: repo independiente, fuera de los siete proyectos."
 ],
 "mantenimiento": [
  "GitHub se consulta en solo lectura y se actualiza tres veces al día.",
  "Los pendientes se mantienen a mano desde los workstreams; revisión: 2027-01-01.",
  "Los mensajes de commit se resumen en una línea; rutas, identificadores sensibles y detalles técnicos de seguridad se omiten."
 ]
};
