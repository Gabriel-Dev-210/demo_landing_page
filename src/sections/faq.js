/* ==========================================================================
   SECCIÓN: PREGUNTAS FRECUENTES  ·  src/sections/faq.js
   Preguntas y respuestas en src/content/site.js → faq
   ========================================================================== */

(function () {
  const { esc } = window.UI;

  registerSection({
    name: "faq",
    zone: "main",
    render(site) {
      const { faq } = site;

      const items = faq.items
        .map(
          (item) => `
            <details>
              <summary>${esc(item.question)}</summary>
              <p>${esc(item.answer)}</p>
            </details>
          `,
        )
        .join("");

      return `
        <section class="faq section" id="${esc(faq.id)}">
          <div class="container faq-grid">
            <div class="faq-intro">
              <p class="eyebrow">${esc(faq.eyebrow)}</p>
              <h2>${faq.title}</h2>
              <p>${esc(faq.intro)}</p>
              <a class="text-link" data-wa="${esc(faq.link.waKey)}" href="${esc(faq.link.href)}">${esc(faq.link.label)} <span aria-hidden="true">↗</span></a>
            </div>
            <div class="faq-list">${items}</div>
          </div>
        </section>
      `;
    },
  });
})();
