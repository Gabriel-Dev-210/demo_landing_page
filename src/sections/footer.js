/* ==========================================================================
   PIE DE PÁGINA  ·  src/sections/footer.js
   Textos en src/content/site.js → footer y brand
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "footer",
    zone: "footer",
    render(site) {
      const { brand, footer } = site;

      return `
        <footer class="site-footer">
          <div class="container footer-main">
            <a class="brand footer-brand" href="${esc(brand.homeHref)}">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 40 40" fill="none"><use href="#icon-brand"></use></svg>
              </span>
              <span class="brand-copy">
                <strong>${esc(brand.name)}</strong>
                <span>${esc(brand.tagline)}</span>
              </span>
            </a>
            <p>${esc(footer.description)}</p>
            <a class="footer-wa" data-wa="${esc(footer.waKey)}" href="#contacto">
              ${icon("whatsapp")}
              ${esc(footer.waLabel)}
            </a>
            <a class="back-top" href="${esc(brand.homeHref)}">${esc(footer.backTop)} <span aria-hidden="true">↑</span></a>
          </div>
          <div class="container footer-legal">
            <span>© <span id="year">2026</span> ${esc(footer.copyright)}</span>
            <span>${esc(footer.disclaimer)}</span>
          </div>
        </footer>
      `;
    },
  });
})();
