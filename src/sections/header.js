/* ==========================================================================
   SECCIÓN: ENCABEZADO  ·  src/sections/header.js
   Textos y enlaces en src/content/site.js → header
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "header",
    zone: "header",
    render(site) {
      const { brand, header } = site;
      const links = header.links
        .map((link) => `<a href="${esc(link.href)}">${esc(link.label)}</a>`)
        .join("");

      return `
        <header class="site-header">
          <div class="container header-inner">
            <a class="brand" href="${esc(brand.homeHref)}" aria-label="${esc(brand.name)}, inicio">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 40 40" fill="none"><use href="#icon-brand"></use></svg>
              </span>
              <span class="brand-copy">
                <strong>${esc(brand.name)}</strong>
                <span>${esc(brand.tagline)}</span>
              </span>
            </a>

            <button
              class="menu-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="primary-nav"
              data-label-open="${esc(header.menuOpenLabel)}"
              data-label-close="${esc(header.menuCloseLabel)}"
            >
              <span class="sr-only">${esc(header.menuOpenLabel)}</span>
              <span></span>
              <span></span>
            </button>

            <nav class="primary-nav" id="primary-nav" aria-label="${esc(header.navLabel)}">
              ${links}
              <a class="button button-small nav-cta" data-wa="${esc(header.cta.waKey)}" href="${esc(header.cta.href)}">
                ${esc(header.cta.label)}
                ${icon("whatsapp")}
              </a>
            </nav>
          </div>
        </header>
      `;
    },
  });
})();
