/* ==========================================================================
   SECCIÓN: ÁREAS DE ATENCIÓN  ·  src/sections/areas.js
   Textos y tarjetas en src/content/site.js → areas
   ========================================================================== */

(function () {
  const { esc, glyph } = window.UI;

  registerSection({
    name: "areas",
    zone: "main",
    render(site) {
      const { areas } = site;

      const cards = areas.items
        .map(
          (item) => `
            <article class="area-card${item.featured ? " area-featured" : ""}">
              <span class="card-number">${esc(item.number)}</span>
              <div class="area-icon ${esc(item.iconClass)}" aria-hidden="true">
                ${glyph(item.icon)}
              </div>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.text)}</p>
              <a class="card-link" data-wa="${esc(item.waKey)}" href="#contacto" aria-label="${esc(item.aria)}">${esc(areas.linkLabel)} <span aria-hidden="true">↗</span></a>
            </article>
          `,
        )
        .join("");

      return `
        <section class="areas section" id="${esc(areas.id)}">
          <div class="container">
            <div class="section-heading heading-row">
              <div>
                <p class="eyebrow">${esc(areas.eyebrow)}</p>
                <h2>${areas.title}</h2>
              </div>
              <p class="section-intro">
                ${esc(areas.intro)}
              </p>
            </div>

            <div class="area-grid">${cards}</div>
            <p class="section-footnote">${esc(areas.footnote)}</p>
          </div>
        </section>
      `;
    },
  });
})();
