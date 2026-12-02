/* ==========================================================================
   UTILIDADES DE RENDER  ·  src/core/ui.js
   --------------------------------------------------------------------------
   Helpers compartidos por todas las secciones. No necesitas editar este
   archivo para cambiar el contenido: eso se hace en src/content/site.js.
   ========================================================================== */

(function () {
  const ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  /* Escapa texto plano antes de insertarlo en una plantilla HTML. */
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => ESCAPES[character]);

  /* Icono normal (por defecto, iconos de WhatsApp). */
  const icon = (name, className = "wa-icon") => {
    const definition = window.SITE_ICONS?.[name];
    if (!definition) {
      console.warn(`icons.js: no existe el icono "${name}".`);
      return "";
    }
    const classAttribute = className ? ` class="${className}"` : "";
    return `<svg${classAttribute} aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
  };

  /* Icono de trazo (áreas de atención). Hereda el color desde el CSS. */
  const glyph = (name) => {
    const definition = window.SITE_ICONS?.[name];
    if (!definition) {
      console.warn(`icons.js: no existe el icono "${name}".`);
      return "";
    }
    return `<svg viewBox="${definition.viewBox}" fill="none" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
  };

  /* Sprite SVG que se inserta una sola vez al inicio del documento. */
  const sprite = () => {
    const symbols = Object.entries(window.SITE_ICONS ?? {})
      .map(
        ([name, definition]) =>
          `<symbol id="icon-${name}" viewBox="${definition.viewBox}">${definition.body}</symbol>`,
      )
      .join("");
    return `<svg class="svg-sprite" aria-hidden="true" focusable="false">${symbols}</svg>`;
  };

  window.UI = { esc, icon, glyph, sprite };

  /* Registro de secciones. Cada archivo de /src/sections se registra solo y
     src/app.js las monta en el orden en que index.html carga los scripts. */
  window.SITE_SECTIONS = [];
  window.registerSection = (section) => {
    window.SITE_SECTIONS.push(section);
  };
})();
