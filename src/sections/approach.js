/* ==========================================================================
   SECCIÓN: ENFOQUE  ·  src/sections/approach.js
   Textos e imagen en src/content/site.js → approach y images.approach
   ========================================================================== */

(function () {
  const { esc } = window.UI;

  registerSection({
    name: "approach",
    zone: "main",
    render(site) {
      const { approach, images } = site;
      const image = images.approach;

      const checklist = approach.checklist
        .map(
          (item) =>
            `<li><span aria-hidden="true">✓</span> ${esc(item)}</li>`,
        )
        .join("");

      return `
        <section class="approach section">
          <div class="container approach-grid">
            <div class="approach-visual">
              <div class="approach-photo">
                <img
                  src="${esc(image.src)}"
                  alt="${esc(image.alt)}"
                  width="${esc(image.width)}"
                  height="${esc(image.height)}"
                  decoding="async"
                />
              </div>
              <div class="approach-quote">
                <span class="quote-mark" aria-hidden="true">“</span>
                <p>${esc(approach.quote)}</p>
              </div>
            </div>
            <div class="approach-copy">
              <p class="eyebrow">${esc(approach.eyebrow)}</p>
              <h2>${approach.title}</h2>
              <p class="body-copy">
                ${esc(approach.body)}
              </p>
              <ul class="check-list">
                ${checklist}
              </ul>
              <a class="text-link" href="${esc(approach.link.href)}">${esc(approach.link.label)} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      `;
    },
  });
})();
