/* panel-feed / feed.js - compositor v1.2 (2027-01-01).
   Se carga DESPUES de briefings.js y projects.js.
   Une las dos partes en una sola variable global: window.MI_PANEL_FEED
   Este fichero es fijo: no lo cambian los pases diarios. */
(function () {
  var briefings = window.MI_PANEL_FEED_BRIEFINGS || null;
  var projects = window.MI_PANEL_FEED_PROJECTS || null;

  window.MI_PANEL_FEED = {
    schema: 1,
    generated_at:
      (briefings && briefings.actualizado) ||
      (projects && projects.updated_at) ||
      null,
    briefings: briefings,
    projects: projects,
    completo: !!(briefings && projects)
  };
})();
