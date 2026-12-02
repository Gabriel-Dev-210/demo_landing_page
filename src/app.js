/* ==========================================================================
   MONTAJE DE LA PÁGINA  ·  src/app.js
   --------------------------------------------------------------------------
   index.html solo carga los archivos en orden. Este script recoge las
   secciones registradas y las coloca en su zona:

     header   → cabecera
     main     → contenido (se envuelve en <main>)
     footer   → pie de página
     overlays → elementos flotantes

   Para reordenar secciones, cambia el orden de los <script> en index.html.
   ========================================================================== */

(function () {
  const root = document.querySelector("[data-site]");
  if (!root) {
    console.error("app.js: no se encontró el contenedor [data-site].");
    return;
  }

  const site = window.SITE;
  if (!site) {
    console.error("app.js: falta src/content/site.js (window.SITE).");
    return;
  }

  const zones = { header: [], main: [], footer: [], overlays: [] };

  (window.SITE_SECTIONS ?? []).forEach((section) => {
    if (!zones[section.zone]) {
      console.warn(`app.js: zona desconocida "${section.zone}" en la sección "${section.name}".`);
      return;
    }
    try {
      zones[section.zone].push(section.render(site));
    } catch (error) {
      console.error(`app.js: no se pudo renderizar la sección "${section.name}".`, error);
    }
  });

  root.innerHTML = [
    UI.sprite(),
    zones.header.join("\n"),
    `<main id="contenido" tabindex="-1">\n${zones.main.join("\n")}\n</main>`,
    zones.footer.join("\n"),
    zones.overlays.join("\n"),
  ].join("\n");

  if (typeof window.initSiteBehaviors === "function") {
    window.initSiteBehaviors();
  }
})();
