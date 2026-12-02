# Demo Landing Page · Endocrinología

Landing page estática en español para una consulta ficticia de endocrinología. Funciona como demo comercial y como plantilla modular para crear landings de servicios profesionales.

**Demo en vivo:** https://gabriel-dev-210.github.io/demo_landing_page/

![Vista previa de la landing page](preview.png)

## Características

- Diseño adaptable a móvil, tablet y escritorio.
- HTML, CSS y JavaScript nativos: sin frameworks, dependencias ni build.
- Secciones modulares, cada una en su propio archivo.
- Todo el contenido editable centralizado en `src/content/site.js`.
- Imágenes locales organizadas en `assets/images/`.
- Menú móvil accesible, preguntas frecuentes y formulario que prepara un mensaje de WhatsApp.
- SEO básico y metadatos Open Graph listos para personalizar.
- Lista para publicar en GitHub Pages, Cloudflare Pages o cualquier hosting estático.

## Estructura

```text
index.html                 Estructura, SEO y orden de los componentes
assets/
  icons/favicon.svg
  images/                  Fotografías del sitio
src/
  content/site.js          ★ Textos, datos, enlaces e imágenes
  core/icons.js            Iconos SVG reutilizables
  core/ui.js               Utilidades de render
  sections/                Un archivo por sección
  behaviors.js             WhatsApp, menú, formulario y año
  app.js                   Monta las secciones en orden
styles/
  base.css                 Variables, reset y utilidades
  ui.css                   Componentes compartidos
  sections/                Un CSS por sección
  responsive.css           Puntos de quiebre
```

## Personalización rápida

1. **Textos y datos:** edita `src/content/site.js`.
2. **Imágenes:** reemplaza los archivos de `assets/images/` manteniendo el nombre, o cambia las rutas en `site.js`.
3. **WhatsApp:** actualiza `whatsapp.number`, `whatsapp.display` y `whatsapp.messages` en `site.js`.
4. **Colores y tipografías:** edita las variables de `styles/base.css`.
5. **Orden de secciones:** mueve los `<script>` de sección en `index.html`.
6. **SEO:** actualiza el `<title>`, la descripción y las etiquetas Open Graph del `<head>` de `index.html`.

## Publicar en GitHub Pages

1. Abre **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/(root)`.
4. Guarda y espera a que GitHub publique el sitio.

El proyecto no requiere compilación ni variables de entorno.

## Aviso

El nombre, las credenciales, la dirección, los horarios y el número de WhatsApp son ficticios y forman parte de la demo. Sustitúyelos por información verificada y autorizada antes de usar la plantilla en un proyecto real.

Esta página es informativa y no ofrece consejo médico ni sustituye una consulta profesional.
