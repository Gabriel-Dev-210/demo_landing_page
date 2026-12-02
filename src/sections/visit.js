/* ==========================================================================
   SECCIÓN: PRIMERA CONSULTA  ·  src/sections/visit.js
   Textos y pasos en src/content/site.js → visit
   ========================================================================== */

(function () {
  const { esc } = window.UI;

  registerSection({
    name: "visit",
    zone: "main",
    render(site) {
      const { visit } = site;

      const steps = visit.steps
        .map(
          (step) => `
            <article class="visit-step">
              <span class="step-number">${esc(step.number)}</span>
              <div>
                <h3>${esc(step.title)}</h3>
                <p>${esc(step.text)}</p>
              </div>
            </article>
          `,
        )
        .join("");

      return `
        <section class="visit section" id="${esc(visit.id)}">
          <div class="container">
            <div class="section-heading centered-heading">
              <p class="eyebrow">${esc(visit.eyebrow)}</p>
              <h2>${visit.title}</h2>
              <p class="section-intro">${esc(visit.intro)}</p>
            </div>
            <div class="visit-steps">${steps}</div>
            <p class="privacy-reminder"><span aria-hidden="true">ⓘ</span> ${esc(visit.privacy)}</p>
            <p class="visit-cta">
              <a class="text-link" data-wa="${esc(visit.cta.waKey)}" href="${esc(visit.cta.href)}">${esc(visit.cta.label)} <span aria-hidden="true">↗</span></a>
            </p>
          </div>
        </section>
      `;
    },
  });
})();
