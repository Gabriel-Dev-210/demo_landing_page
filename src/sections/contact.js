/* ==========================================================================
   SECCIÓN: CONTACTO Y FORMULARIO  ·  src/sections/contact.js
   Textos, datos y campos en src/content/site.js → contact
   ========================================================================== */

(function () {
  const { esc, icon } = window.UI;

  registerSection({
    name: "contact",
    zone: "main",
    render(site) {
      const { contact, whatsapp } = site;
      const { details, form } = contact;

      const options = (values) =>
        values.map((value) => `<option>${esc(value)}</option>`).join("");

      const lines = (values) => values.map(esc).join(" <br />");

      return `
        <section class="contact section" id="${esc(contact.id)}">
          <div class="container contact-grid">
            <div class="contact-copy">
              <p class="eyebrow">${esc(contact.eyebrow)}</p>
              <h2>${contact.title}</h2>
              <p class="body-copy">${esc(contact.body)}</p>
              <div class="contact-details">
                <a class="contact-detail contact-detail-link" data-wa="${esc(details.whatsapp.waKey)}" href="#contacto">
                  <span class="detail-icon detail-icon-wa" aria-hidden="true">
                    ${icon("whatsapp")}
                  </span>
                  <span>
                    <strong>${esc(details.whatsapp.title)}</strong>
                    <small><span class="js-wa-number">${esc(whatsapp.display)}</span> <br />${esc(details.whatsapp.hint)}</small>
                  </span>
                </a>
                <div class="contact-detail">
                  <span class="detail-icon" aria-hidden="true">${esc(details.location.icon)}</span>
                  <span>
                    <strong>${esc(details.location.title)}</strong>
                    <small>${lines(details.location.lines)}</small>
                  </span>
                </div>
                <div class="contact-detail">
                  <span class="detail-icon" aria-hidden="true">${esc(details.hours.icon)}</span>
                  <span>
                    <strong>${esc(details.hours.title)}</strong>
                    <small>${lines(details.hours.lines)}</small>
                  </span>
                </div>
              </div>
              <p class="demo-note">${esc(contact.demoNote)}</p>
            </div>

            <form
              class="contact-form"
              id="contact-form"
              method="post"
              aria-labelledby="booking-title"
              aria-describedby="form-disclaimer"
            >
              <div class="form-head">
                <span class="form-head-icon" aria-hidden="true">
                  ${icon("whatsapp")}
                </span>
                <div>
                  <h3 id="booking-title">${esc(form.title)}</h3>
                  <p>${esc(form.intro)}</p>
                </div>
              </div>
              <div class="form-row">
                <div class="field">
                  <label for="name">${esc(form.nameLabel)}</label>
                  <input id="name" name="name" type="text" autocomplete="name" required placeholder="${esc(form.namePlaceholder)}" />
                </div>
                <div class="field">
                  <label for="phone">${esc(form.phoneLabel)} <span>${esc(form.optional)}</span></label>
                  <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="${esc(form.phonePlaceholder)}" />
                </div>
              </div>
              <div class="form-row">
                <div class="field">
                  <label for="area">${esc(form.areaLabel)} <span>${esc(form.optional)}</span></label>
                  <select id="area" name="area">
                    <option value="">${esc(form.areaPlaceholder)}</option>
                    ${options(form.areaOptions)}
                  </select>
                </div>
                <div class="field">
                  <label for="schedule">${esc(form.scheduleLabel)}</label>
                  <select id="schedule" name="schedule">
                    <option value="">${esc(form.schedulePlaceholder)}</option>
                    ${options(form.scheduleOptions)}
                  </select>
                </div>
              </div>
              <label for="message">${esc(form.messageLabel)} <span>${esc(form.optional)}</span></label>
              <textarea id="message" name="message" rows="3" placeholder="${esc(form.messagePlaceholder)}"></textarea>
              <label class="consent"><input type="checkbox" name="consent" required /><span>${esc(form.consent)}</span></label>
              <button class="button button-whatsapp form-submit" type="button" id="send-booking">
                ${icon("whatsapp")}
                ${esc(form.submit)}
              </button>
              <p class="form-disclaimer" id="form-disclaimer">${esc(form.disclaimer)}</p>
              <p class="form-status" id="form-status" role="status"></p>
            </form>
          </div>
        </section>
      `;
    },
  });
})();
