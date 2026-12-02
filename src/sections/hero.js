/* ==========================================================================
   SECCIÓN: HERO / PORTADA  ·  src/sections/hero.js
   Textos e imágenes en src/content/site.js → hero y images.hero
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "hero",
    zone: "main",
    render(site) {
      const { hero, images } = site;
      const image = images.hero;
      const bottom = hero.bottom
        .map(
          (text, index) =>
            `${index > 0 ? '<span class="hero-bottom-line"></span>' : ""}<span>${esc(text)}</span>`,
        )
        .join("");

      return `
        <section class="hero section" id="${esc(hero.id)}">
          <div class="container hero-grid">
            <div class="hero-copy">
              <p class="eyebrow"><span class="eyebrow-dot"></span> ${esc(hero.eyebrow)}</p>
              <h1>${hero.title}</h1>
              <p class="hero-description">
                ${esc(hero.description)}
              </p>
              <div class="hero-actions">
                <a class="button button-whatsapp" data-wa="${esc(hero.primaryCta.waKey)}" href="${esc(hero.primaryCta.href)}">
                  ${esc(hero.primaryCta.label)}
                  ${icon("whatsapp")}
                </a>
                <a class="text-link" href="${esc(hero.secondaryCta.href)}">
                  ${esc(hero.secondaryCta.label)} <span aria-hidden="true">${esc(hero.secondaryCta.arrow)}</span>
                </a>
              </div>
              <div class="hero-note">
                <span class="note-icon note-icon-wa" aria-hidden="true">
                  ${icon("whatsapp")}
                </span>
                <span>${esc(hero.note)}</span>
              </div>
            </div>

            <div class="hero-visual">
              <div class="hero-image-wrap">
                <img
                  src="${esc(image.src)}"
                  alt="${esc(image.alt)}"
                  width="${esc(image.width)}"
                  height="${esc(image.height)}"
                  fetchpriority="high"
                  decoding="async"
                />
                <div class="image-wash" aria-hidden="true"></div>
                <div class="image-caption">
                  <span class="caption-icon" aria-hidden="true">${esc(hero.imageCaption.icon)}</span>
                  <span><strong>${esc(hero.imageCaption.title)}</strong><small>${esc(hero.imageCaption.subtitle)}</small></span>
                </div>
              </div>
              <div class="orbit orbit-one" aria-hidden="true"></div>
              <div class="orbit orbit-two" aria-hidden="true"></div>
              <div class="hero-stamp" aria-hidden="true">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <defs><path id="circlePath" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" /></defs>
                  <text><textPath href="#circlePath">${esc(hero.stamp.text)}</textPath></text>
                </svg>
                <span aria-hidden="true">${esc(hero.stamp.symbol)}</span>
              </div>
              <span class="hero-decoration decoration-a" aria-hidden="true">${esc(hero.decorations.a)}</span>
              <span class="hero-decoration decoration-b" aria-hidden="true">${esc(hero.decorations.b)}</span>
            </div>
          </div>
          <div class="hero-bottom container">${bottom}</div>
        </section>
      `;
    },
  });
})();
