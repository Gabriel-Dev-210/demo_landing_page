/* ==========================================================================
   CONTENIDO DEL SITIO  ·  src/content/site.js
   --------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR PARA CAMBIAR TEXTOS, DATOS,
   ENLACES E IMÁGENES DE LA LANDING.

   · Cada sección de la página tiene su propio bloque aquí abajo.
   · Los campos llamados `title` aceptan HTML, por eso pueden llevar <em>,
     <br /> o <span>. El resto de textos se insertan de forma segura.
   · Las imágenes viven en /assets/images. Cambia solo la ruta y el texto
     alternativo (alt).
   · Los enlaces de WhatsApp usan una clave de `whatsapp.messages`.
     Ejemplo: data-wa="cita" busca whatsapp.messages.cita.
   ========================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------------
     MARCA
     --------------------------------------------------------------------- */
  brand: {
    name: "Dra. Elena Martínez",
    tagline: "Endocrinología",
    homeHref: "#inicio",
  },

  /* ---------------------------------------------------------------------
     WHATSAPP
     · number: formato internacional, sin +, espacios ni guiones.
     · display: el número tal como se muestra en pantalla.
     · messages: mensajes precargados según la clave usada en los botones.
     --------------------------------------------------------------------- */
  whatsapp: {
    number: "5215512345678",
    display: "+52 1 55 1234 5678",
    // Cómo se nombra al profesional en el mensaje del formulario (con artículo).
    messageName: "la Dra. Elena Martínez",
    defaultMessageKey: "cita",
    messages: {
      cita: "Hola, me gustaría agendar una cita.",
      primeraCita: "Hola, me gustaría agendar mi primera consulta.",
      pregunta: "Hola, tengo una pregunta sobre el consultorio.",
      diabetes: "Hola, me gustaría consultar sobre diabetes y metabolismo.",
      tiroides: "Hola, me gustaría consultar sobre tiroides.",
      hormonal: "Hola, me gustaría consultar sobre salud hormonal.",
    },
  },

  /* ---------------------------------------------------------------------
     IMÁGENES
     · Guarda tus fotos en /assets/images con los mismos nombres o cambia
       las rutas de abajo.
     · `width` y `height` son las medidas reales del archivo (en píxeles);
       ayudan a evitar saltos de diseño mientras carga la imagen.
     --------------------------------------------------------------------- */
  images: {
    hero: {
      src: "assets/images/hero.jpg",
      alt: "Estetoscopio sobre una superficie clara",
      width: 1600,
      height: 1064,
    },
    approach: {
      src: "assets/images/approach.jpg",
      alt: "Manos acompañando a una persona durante una conversación de cuidado",
      width: 1400,
      height: 933,
    },
    doctor: {
      src: "assets/images/doctor.jpg",
      alt: "Retrato ilustrativo de una médica con bata blanca",
      width: 1400,
      height: 933,
    },
    /* Imagen para compartir en redes sociales (1200 × 630 recomendado). */
    social: "assets/images/og-cover.jpg",
  },

  /* ---------------------------------------------------------------------
     ENCABEZADO Y MENÚ
     --------------------------------------------------------------------- */
  header: {
    navLabel: "Navegación principal",
    menuOpenLabel: "Abrir menú",
    menuCloseLabel: "Cerrar menú",
    links: [
      { label: "Atención", href: "#especialidades" },
      { label: "Sobre mí", href: "#sobre-mi" },
      { label: "Tu consulta", href: "#consulta" },
      { label: "Preguntas", href: "#preguntas" },
    ],
    cta: {
      label: "Agendar cita",
      href: "#contacto",
      waKey: "cita",
    },
  },

  /* ---------------------------------------------------------------------
     HERO / PORTADA
     --------------------------------------------------------------------- */
  hero: {
    id: "inicio",
    eyebrow: "Endocrinología · Atención personalizada",
    title:
      "Entender tu salud es el primer paso para <em>cuidarla.</em>",
    description:
      "Acompañamiento endocrinológico cercano para ayudarte a tomar decisiones informadas sobre tu salud, a tu ritmo y en equipo.",
    primaryCta: {
      label: "Agendar por WhatsApp",
      href: "#contacto",
      waKey: "cita",
    },
    secondaryCta: {
      label: "Conoce las áreas de atención",
      href: "#especialidades",
      arrow: "↓",
    },
    note:
      "Agenda por WhatsApp: te confirmamos disponibilidad y los datos para tu cita.",
    imageCaption: {
      icon: "+",
      title: "Atención con escucha",
      subtitle: "Información clara, sin prisas",
    },
    stamp: {
      text: "CUIDADO EN EQUIPO · CUIDADO EN EQUIPO · ",
      symbol: "✳",
    },
    decorations: {
      a: "✳",
      b: "·",
    },
    bottom: ["Un enfoque integral", "Para cada etapa de tu vida"],
  },

  /* ---------------------------------------------------------------------
     ÁREAS DE ATENCIÓN
     · icon: sun | leaf | wave (definidos en src/core/icons.js).
     · featured: true resalta la primera tarjeta.
     --------------------------------------------------------------------- */
  areas: {
    id: "especialidades",
    eyebrow: "Áreas de atención",
    title: "Tu salud hormonal, <br /><em>vista en conjunto.</em>",
    intro:
      "La endocrinología aborda distintas etapas y necesidades. Estas son algunas de las áreas que podemos conversar en consulta.",
    linkLabel: "Consultar por WhatsApp",
    items: [
      {
        number: "01 / METABOLISMO",
        icon: "sun",
        iconClass: "icon-sun",
        title: "Diabetes y metabolismo",
        text: "Orientación y seguimiento individual para conversar sobre el cuidado metabólico y tus objetivos de salud.",
        waKey: "diabetes",
        aria: "Consultar por WhatsApp sobre diabetes y metabolismo",
        featured: true,
      },
      {
        number: "02 / TIROIDES",
        icon: "leaf",
        iconClass: "icon-leaf",
        title: "Tiroides",
        text: "Evaluación de la función tiroidea, revisión de estudios y acompañamiento en el seguimiento.",
        waKey: "tiroides",
        aria: "Consultar por WhatsApp sobre tiroides",
      },
      {
        number: "03 / HORMONAS",
        icon: "wave",
        iconClass: "icon-wave",
        title: "Salud hormonal",
        text: "Consulta sobre cambios hormonales y su relación con el bienestar en distintas etapas de la vida.",
        waKey: "hormonal",
        aria: "Consultar por WhatsApp sobre salud hormonal",
      },
    ],
    footnote:
      "La disponibilidad de cada servicio debe confirmarse directamente con el consultorio.",
  },

  /* ---------------------------------------------------------------------
     ENFOQUE / ACOMPAÑAMIENTO
     --------------------------------------------------------------------- */
  approach: {
    eyebrow: "Una forma de acompañarte",
    title: "Medicina con ciencia, <br /><em>y con escucha.</em>",
    body:
      "Cada persona llega con una historia distinta. Mi objetivo es ofrecerte información comprensible, revisar tus dudas y acordar contigo los siguientes pasos.",
    quote:
      "La consulta también es un espacio para que tus preguntas tengan lugar.",
    checklist: [
      "Conversación clara y sin juicios",
      "Decisiones construidas en conjunto",
      "Seguimiento acorde a tus necesidades",
    ],
    link: {
      label: "Conoce a la doctora",
      href: "#sobre-mi",
    },
  },

  /* ---------------------------------------------------------------------
     SOBRE LA ESPECIALISTA
     --------------------------------------------------------------------- */
  doctor: {
    id: "sobre-mi",
    eyebrow: "Sobre la especialista",
    title: "Hola, soy la <br /><em>Dra. Elena Martínez.</em>",
    body:
      "Soy médica endocrinóloga y creo en una atención donde la evidencia médica y la escucha activa van de la mano. Me interesa que salgas de cada consulta con más claridad sobre tu proceso y tus opciones.",
    credentials: [
      {
        icon: "✳",
        title: "Formación",
        text: "Especialidad en Endocrinología",
      },
      {
        icon: "✳",
        title: "Atención",
        text: "Adultos · Consulta presencial",
      },
    ],
    demoNote:
      "Perfil y credenciales de ejemplo: reemplazar por información verificada y autorizada antes de publicar.",
    photoLabel: "Endocrinología · Consulta con cita previa",
    spark: "✳",
  },

  /* ---------------------------------------------------------------------
     TU PRIMERA CONSULTA
     --------------------------------------------------------------------- */
  visit: {
    id: "consulta",
    eyebrow: "Tu primera consulta",
    title: "Un espacio para empezar <br /><em>con calma.</em>",
    intro:
      "Ven tal como eres. La consulta comienza por escucharte y entender qué necesitas.",
    steps: [
      {
        number: "01",
        title: "Cuéntame qué te trae",
        text: "Conversaremos sobre tus inquietudes, antecedentes y objetivos. No necesitas tener todo resuelto antes de venir.",
      },
      {
        number: "02",
        title: "Revisamos la información",
        text: "Si tienes estudios recientes o una lista de medicamentos, puedes traerlos para revisarlos durante la consulta.",
      },
      {
        number: "03",
        title: "Acordamos los siguientes pasos",
        text: "Resolveremos tus dudas y conversaremos sobre opciones de seguimiento adecuadas para ti.",
      },
    ],
    privacy:
      "No envíes estudios, diagnósticos ni información médica detallada por WhatsApp. El consultorio te indicará cómo compartir lo necesario de forma segura.",
    cta: {
      label: "Agendar mi primera consulta",
      href: "#contacto",
      waKey: "primeraCita",
    },
  },

  /* ---------------------------------------------------------------------
     PREGUNTAS FRECUENTES
     --------------------------------------------------------------------- */
  faq: {
    id: "preguntas",
    eyebrow: "Dudas frecuentes",
    title: "Antes de <br /><em>tu visita.</em>",
    intro:
      "¿Tienes otra pregunta? Escríbenos por WhatsApp y te ayudaremos con información sobre el consultorio.",
    link: {
      label: "Escribir por WhatsApp",
      href: "#contacto",
      waKey: "pregunta",
    },
    items: [
      {
        question: "¿Cómo puedo agendar una cita?",
        answer:
          "Escríbenos por WhatsApp desde los botones de la página. El equipo te confirmará disponibilidad, modalidad y los datos para tu cita.",
      },
      {
        question: "¿Qué debo llevar a mi primera consulta?",
        answer:
          "Si cuentas con estudios recientes, una lista de medicamentos o preguntas que quieras conversar, puedes traerlos. No es necesario realizar estudios por tu cuenta antes de la cita.",
      },
      {
        question: "¿La consulta puede ser en línea?",
        answer:
          "La modalidad disponible depende del consultorio y de las normas locales. Consulta disponibilidad al solicitar tu cita.",
      },
      {
        question: "¿Atienden urgencias médicas?",
        answer:
          "Este consultorio no sustituye los servicios de urgencias. Ante una emergencia, contacta los servicios de emergencia de tu localidad.",
      },
    ],
  },

  /* ---------------------------------------------------------------------
     CONTACTO Y FORMULARIO
     --------------------------------------------------------------------- */
  contact: {
    id: "contacto",
    eyebrow: "Agenda tu cita",
    title: "Tu próxima cita, <br /><em>a un mensaje.</em>",
    body:
      "Escríbenos por WhatsApp y el consultorio te confirmará disponibilidad, modalidad y los datos para tu cita.",
    details: {
      whatsapp: {
        title: "WhatsApp del consultorio",
        hint: "Escríbenos directamente",
        waKey: "cita",
      },
      location: {
        icon: "⌖",
        title: "Consultorio",
        lines: ["Av. Ejemplo 123, Centro", "Ciudad de México"],
      },
      hours: {
        icon: "◷",
        title: "Horario de atención",
        lines: ["Lunes a viernes · 9:00–17:00", "Solo con cita previa"],
      },
    },
    demoNote: "Dirección, horarios y número de WhatsApp ficticios para esta demo.",
    form: {
      title: "Agenda por WhatsApp",
      intro:
        "Completa tus datos y abriremos WhatsApp con el mensaje listo para enviar.",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      phoneLabel: "Teléfono",
      optional: "(opcional)",
      phonePlaceholder: "Tu número de contacto",
      areaLabel: "Área de interés",
      areaPlaceholder: "Sin especificar",
      areaOptions: [
        "Diabetes y metabolismo",
        "Tiroides",
        "Salud hormonal",
        "Otra consulta",
      ],
      scheduleLabel: "Preferencia de horario",
      schedulePlaceholder: "Sin preferencia",
      scheduleOptions: ["Mañana", "Tarde"],
      messageLabel: "¿Algo que quieras adelantar?",
      messagePlaceholder: "Por favor, no incluyas información médica.",
      consent: "Acepto que el consultorio me responda por WhatsApp.",
      submit: "Continuar en WhatsApp",
      disclaimer:
        "Demo estática: no se almacenan datos en este sitio. No incluyas estudios, diagnósticos ni datos clínicos.",
      messages: {
        greeting: "Hola, me gustaría agendar una cita con",
        name: "Nombre",
        phone: "Teléfono",
        area: "Área de interés",
        schedule: "Preferencia de horario",
        comment: "Comentario",
        notProvided: "No indicado",
        footer:
          "Enviado desde la página web. No incluyo estudios ni diagnósticos.",
        success:
          "WhatsApp se abrió en una pestaña nueva con tu solicitud lista para enviar.",
        blocked: "No se pudo abrir WhatsApp automáticamente. ",
        blockedLink: "Abrir WhatsApp manualmente",
      },
    },
  },

  /* ---------------------------------------------------------------------
     CIERRE
     --------------------------------------------------------------------- */
  closing: {
    symbol: "✳",
    text: "Un paso a la vez. <br /><em>En equipo.</em>",
    cta: {
      label: "Agendar por WhatsApp",
      href: "#contacto",
      waKey: "cita",
    },
  },

  /* ---------------------------------------------------------------------
     PIE DE PÁGINA
     --------------------------------------------------------------------- */
  footer: {
    description: "Información clara. Atención cercana.",
    waLabel: "Agendar por WhatsApp",
    waKey: "cita",
    backTop: "Volver arriba",
    copyright:
      "Dra. Elena Martínez · Demo conceptual, datos ficticios.",
    disclaimer:
      "Esta página no ofrece consejo médico ni sustituye una consulta profesional.",
  },

  /* ---------------------------------------------------------------------
     BOTÓN FLOTANTE DE WHATSAPP
     --------------------------------------------------------------------- */
  float: {
    label: "Agendar cita",
    waKey: "cita",
    ariaLabel:
      "Agendar cita por WhatsApp (se abre en una pestaña nueva)",
  },
};
