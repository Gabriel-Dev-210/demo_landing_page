/* ==========================================================================
   SECCIÓN: SOBRE LA ESPECIALISTA  ·  src/sections/doctor.js
   Textos e imagen en src/content/site.js → doctor y images.doctor
   ========================================================================== */

(function () {
  const { esc } = window.UI;

  registerSection({
    name: "doctor",
    zone: "main",
    render(site) {
      const { doctor, images } = site;
      const image = images.doctor;

      const credentials = doctor.credentials
        .map(
          (credential) => `
            <div class="credential">
              <span class="credential-icon" aria-hidden="true">${esc(credential.icon)}</span>
              <span>
                <strong>${esc(credential.title)}</strong>
                <small>${esc(credential.text)}</small>
              </span>
            </div>
          `,
        )
        .join("");

      return `
        <section class="doctor section" id="${esc(doctor.id)}">
          <div class="container doctor-grid">
            <div class="doctor-copy">
              <p class="eyebrow">${esc(doctor.eyebrow)}</p>
              <h2>${doctor.title}</h2>
              <p class="body-copy">
                ${esc(doctor.body)}
              </p>
              <div class="credentials">${credentials}</div>
              <p class="demo-note">${esc(doctor.demoNote)}</p>
            </div>
            <div class="doctor-photo-wrap">
              <img
                src="${esc(image.src)}"
                alt="${esc(image.alt)}"
                width="${esc(image.width)}"
                height="${esc(image.height)}"
                decoding="async"
              />
              <span class="photo-label">${esc(doctor.photoLabel)}</span>
              <span class="doctor-spark" aria-hidden="true">${esc(doctor.spark)}</span>
            </div>
          </div>
        </section>
      `;
    },
  });
})();
