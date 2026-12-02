/* ==========================================================================
   SECCIÓN: CIERRE  ·  src/sections/closing.js
   Textos y botón en src/content/site.js → closing
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "closing",
    zone: "main",
    render(site) {
      const { closing } = site;

      return `
        <div class="closing section">
          <div class="container closing-inner">
            <span class="closing-symbol" aria-hidden="true">${esc(closing.symbol)}</span>
            <p>${closing.text}</p>
            <a class="button button-light" data-wa="${esc(closing.cta.waKey)}" href="${esc(closing.cta.href)}">
              ${esc(closing.cta.label)}
              ${icon("whatsapp")}
            </a>
          </div>
        </div>
      `;
    },
  });
})();
