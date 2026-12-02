/* ==========================================================================
   COMPORTAMIENTO  ·  src/behaviors.js
   --------------------------------------------------------------------------
   Conecta la interfaz ya renderizada: enlaces de WhatsApp, menú móvil,
   año del pie y formulario. La configuración se lee de window.SITE.
   ========================================================================== */

window.initSiteBehaviors = function () {
  const SITE = window.SITE ?? {};
  const whatsapp = SITE.whatsapp ?? {};
  const contact = SITE.contact ?? {};
  const formCopy = contact.form ?? {};
  const texts = formCopy.messages ?? {};

  const clinicWhatsApp = String(whatsapp.number ?? "").replace(/[^\d]/g, "");
  const professionalName = whatsapp.messageName ?? SITE.brand?.name ?? "";
  const messageKeys = whatsapp.messages ?? {};
  const defaultMessageKey = whatsapp.defaultMessageKey ?? "cita";

  if (!clinicWhatsApp) {
    console.warn("site.js: falta `whatsapp.number`. Los enlaces de WhatsApp quedarán sin número.");
  }

  const buildWhatsAppUrl = (message = "") =>
    `https://wa.me/${clinicWhatsApp}?text=${encodeURIComponent(message)}`;

  const getMessage = (key) =>
    messageKeys[key] ?? messageKeys[defaultMessageKey] ?? "";

  /* Enlaces y botones de WhatsApp: href, target y rel se configuran aquí.
     Sin JavaScript, el href de respaldo lleva a #contacto. */
  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = buildWhatsAppUrl(getMessage(link.dataset.wa));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll(".js-wa-number").forEach((element) => {
    element.textContent = whatsapp.display ?? "";
  });

  /* Menú móvil */
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const menuOpenLabel = menuToggle?.dataset.labelOpen ?? "Abrir menú";
  const menuCloseLabel = menuToggle?.dataset.labelClose ?? "Cerrar menú";

  const setMenuState = (isOpen, { focusToggle = false } = {}) => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    const label = menuToggle.querySelector(".sr-only");
    if (label) label.textContent = isOpen ? menuCloseLabel : menuOpenLabel;
    primaryNav.classList.toggle("is-open", isOpen);
    if (focusToggle) menuToggle.focus();
  };

  menuToggle?.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isExpanded);
  });

  primaryNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav?.classList.contains("is-open")) {
      setMenuState(false, { focusToggle: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav?.classList.contains("is-open")) return;
    if (primaryNav.contains(event.target) || menuToggle?.contains(event.target)) return;
    setMenuState(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) setMenuState(false);
  });

  const yearElement = document.querySelector("#year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  /* Botón flotante: se oculta cuando ya se ve el cierre, el pie o el formulario */
  const bookingForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const whatsappFloat = document.querySelector(".whatsapp-float");
  const hiddenZones = [
    document.querySelector(".closing"),
    document.querySelector(".site-footer"),
    bookingForm,
  ].filter(Boolean);
  const visibleZones = new Set();

  if (whatsappFloat && hiddenZones.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleZones.add(entry.target);
          else visibleZones.delete(entry.target);
        });
        whatsappFloat.classList.toggle("is-hidden", visibleZones.size > 0);
      },
      { threshold: 0.15 },
    );
    hiddenZones.forEach((zone) => observer.observe(zone));
  }

  const sendBooking = (event) => {
    event?.preventDefault();
    if (!bookingForm || !formStatus) return;

    formStatus.textContent = "";
    if (!bookingForm.reportValidity()) return;

    const formData = new FormData(bookingForm);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const area = String(formData.get("area") ?? "").trim();
    const schedule = String(formData.get("schedule") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const lines = [
      `${texts.greeting ?? "Hola, me gustaría agendar una cita con"} ${professionalName}.`,
      "",
      `${texts.name ?? "Nombre"}: ${name}`,
      `${texts.phone ?? "Teléfono"}: ${phone || texts.notProvided || "No indicado"}`,
    ];

    if (area) lines.push(`${texts.area ?? "Área de interés"}: ${area}`);
    if (schedule) lines.push(`${texts.schedule ?? "Preferencia de horario"}: ${schedule}`);
    if (message) lines.push(`${texts.comment ?? "Comentario"}: ${message}`);

    lines.push("", texts.footer ?? "Enviado desde la página web.");

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));

    const showBlockedMessage = () => {
      const fallbackLink = document.createElement("a");
      fallbackLink.href = whatsappUrl;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
      fallbackLink.textContent = texts.blockedLink ?? "Abrir WhatsApp manualmente";
      formStatus.textContent = texts.blocked ?? "No se pudo abrir WhatsApp. ";
      formStatus.append(fallbackLink, ".");
    };

    try {
      const newWindow = window.open(whatsappUrl, "_blank");
      if (!newWindow) {
        showBlockedMessage();
        return;
      }

      try {
        newWindow.opener = null;
      } catch {
        /* Algunos navegadores no permiten modificarlo; la pestaña ya está abierta. */
      }

      formStatus.textContent =
        texts.success ??
        "WhatsApp se abrió en una pestaña nueva con tu solicitud lista para enviar.";
    } catch {
      showBlockedMessage();
    }
  };

  bookingForm?.addEventListener("submit", sendBooking);
  document.querySelector("#send-booking")?.addEventListener("click", sendBooking);

  bookingForm?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches('input:not([type="checkbox"])')) {
      event.preventDefault();
      sendBooking();
    }
  });
};
