/* ==========================================================================
   BOTÓN FLOTANTE DE WHATSAPP  ·  src/sections/float.js
   Textos en src/content/site.js → float
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "float",
    zone: "overlays",
    render(site) {
      const { float } = site;

      return `
        <a
          class="whatsapp-float"
          data-wa="${esc(float.waKey)}"
          href="#contacto"
          aria-label="${esc(float.ariaLabel)}"
        >
          ${icon("whatsapp")}
          <span>${esc(float.label)}</span>
        </a>
      `;
    },
  });
})();
