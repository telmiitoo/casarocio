# 🏠 Casa Rocío — Web Premium (Versión Elegante)

Versión refinada: **calidez andaluza premium**, tipografía editorial, micro-interacciones, cursor custom, scroll reveal, paralaje sutil. Menos ruido, más alma.

---

## 🎯 Qué tienes ahora

| Archivo | Qué es |
|---------|--------|
| `index.html` | Landing page premium (Hero full-screen → La Casa con galería masonry → Entorno con mapa lazy → Contacto minimal) |
| `styles.css` | Sistema de diseño completo: paleta tierra/lino/terracota/oliva, tipografía Cormorant Garamond + DM Sans, animaciones, cursor, ripple, tilt, parallax |
| `script.js` | Cursor custom (desktop), IntersectionObserver reveal, menú móvil, formulario validado, mapa lazy-load, parallax hero, micro-interacciones (tilt, ripple, focus rings) |
| `gracias.html` | Página de confirmación a juego |
| `images/` | Carpeta para tus fotos (vacía) |

---

## ✅ 4 PASOS PARA PERSONALIZARLA (5 min)

### 1. Edita `script.js` → zona **CONFIG** (líneas 5-15)

```javascript
const CONFIG = {
    whatsappNumber: '346XXXXXXXXX',  // Tu WhatsApp: 34 + 9 dígitos, SIN + ni espacios
    whatsappMessage: 'Hola, me interesa alquilar la casa en El Rocío...',
    email: 'tu@email.com',
    phone: '+34 6XX XX XX XX',
    formspreeEndpoint: 'https://formspree.io/f/TU_ID',  // Ver paso 2
    googleMapsEmbed: ''  // Ver paso 3 (opcional)
};
```

> **Importante:** WhatsApp = `346XXXXXXXXX` (código país 34 + 9 dígitos). Sin `+`, sin espacios, sin guiones.

---

### 2. Formulario → Formspree (gratis, 1 min)

1. Entra en **[formspree.io](https://formspree.io)** → "Get Started Free"
2. Crea formulario → te da endpoint `https://formspree.io/f/abc123`
3. Copia en `CONFIG.formspreeEndpoint` en `script.js`
4. Los emails llegan a tu bandeja

---

### 3. Mapa Google Maps (opcional)

1. Google Maps → busca tu casa en El Rocío
2. Click derecho → "Compartir" → "Insertar mapa" → "Copiar HTML"
3. Pega en bloc de notas y **solo copia la URL del `src`** (lo que va entre comillas)
4. Pégalo en `CONFIG.googleMapsEmbed` en `script.js`

Ejemplo:
```javascript
googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3...'
```
El mapa se carga **solo cuando el usuario hace scroll a esa sección** (lazy load).

---

### 4. Sube tus fotos a `images/`

Nombres recomendados (coinciden con el HTML actual):

| Archivo | Qué es | Aspect ratio | Tamaño ideal |
|---------|--------|--------------|--------------|
| `casa-01.jpg` | Fachada principal (hero + grande galería) | 4:5 | 1200×1500 |
| `casa-02.jpg` | Patio andaluz | 4:5 | 800×1000 |
| `casa-03.jpg` | Salón con chimenea | 4:5 | 800×1000 |
| `casa-04.jpg` | Cocina | 4:5 | 800×1000 |
| `casa-05.jpg` | Dormitorio principal | 4:5 | 800×1000 |
| `casa-06.jpg` | Baño / detalle | 4:5 | 800×1000 |

> **Tip:** Fotos horizontales 4:5 o verticales. La primera (`casa-01.jpg`) sale grande en hero y galería.

**Cuando las tengas**, edita `index.html` y cambia las URLs de Unsplash por tus rutas locales:
- Hero: línea ~48 → `src="images/casa-01.jpg"`
- Galería: líneas ~110-130 → cada `<img src="...">` a tu archivo

O usa el helper en consola del navegador:
```js
CasaRocio.generateLocalGalleryHTML()
// Copia el HTML que devuelve y pégalo en la sección .casa__gallery
```

---

## 🚀 SUBIR A NETLIFY (GRATIS, 30 seg)

1. Entra en **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Arrastra la **carpeta entera `Proyecto predeterminado`** (la carpeta, no archivos sueltos)
3. Espera 20 seg → URL tipo `https://casa-rocio.netlify.app`
4. Opcional: Site settings → Domain management → Change site name → `casa-rocio`

**Todo funciona al 100% en Netlify:** formulario, mapa, fuentes, imágenes, cursor, animaciones.

---

## 🎨 PERSONALIZACIÓN AVANZADA (opcional)

### Colores (en `styles.css`, líneas 15-35)
```css
--clr-terracota: #c46a3e;      /* Principal (botones, acentos) */
--clr-terracota-2: #a85834;    /* Hover */
--clr-oliva: #5d6b3a;          /* Secundario (naturaleza, acentos verdes) */
--clr-carbon: #1a1816;         /* Texto principal (casi negro cálido) */
--clr-lino: #faf8f5;           /* Fondo base */
--clr-arena: #e8dfd4;          /* Arena clara (bordes, fondos sutiles) */
```
Cambia estos 6 valores y toda la web se adapta.

### Tipografía
- **Display:** `Cormorant Garamond` (elegante, editorial, serif con contraste)
- **UI:** `DM Sans` (limpia, legible, sans geométrica humanista)
- En `index.html` línea 12-13 cambias el `<link>` de Google Fonts
- En `styles.css` líneas 40-41 cambias `--font-display` y `--font-ui`

### Añadir/quitar secciones
- Cada sección es un `<section>` con su `id` y `aria-labelledby`
- Para añadir al menú: añade `<a href="#tu-id">` en `.header__nav` y `.header__mobile`
- Estilos en `styles.css` siguiendo el patrón `.section-name`

### Textos clave a revisar en `index.html`
- **Línea 9:** `<title>Casa Rocío · El Rocío, Huelva</title>`
- **Línea 14-15:** `meta description` + `og:description` (SEO)
- **Línea 52:** `hero__eyebrow` ("Alojamiento de charme")
- **Línea 53:** `hero__title` ("Casa Rocío")
- **Línea 54:** `hero__subtitle` ("El Rocío, Huelva · Puerta de Doñana")
- **Línea 68-75:** Textos "La casa" (lead + body)
- **Línea 77-100:** Highlights (4 tarjetas)
- **Línea 135-160:** Distancias en "Entorno"
- **Línea 180-210:** Formulario + detalles check-in/mascotas/fianza
- **Línea 230-250:** Footer (tagline, enlaces legales)

---

## ⚡ QUÉ FUNCIONA YA (Premium)

| Feature | Detalle |
|---------|---------|
| **Cursor custom** | Solo desktop, mezcla difference, estado active en elementos interactivos |
| **Scroll reveal** | IntersectionObserver, stagger automático en listas, respeta `prefers-reduced-motion` |
| **Parallax hero** | Imagen + overlay + contenido se mueven a distinta velocidad al scroll |
| **Tilt gallery** | Gallery items rotan sutilmente siguiendo el ratón (desktop) |
| **Ripple buttons** | Click en botones/cards/canales genera onda de color |
| **Focus rings** | Inputs animan box-shadow al enfocar |
| **Mapa lazy** | Google Maps iframe se inyecta solo cuando entra en viewport |
| **Menú móvil** | Panel deslizante, accesible (ARIA, Escape, focus trap básico) |
| **Formulario** | Validación nativa, fechas coherentes, feedback visual, Formspree |
| **WhatsApp float** | Botón fijo con pulso, enlace directo con mensaje predefinido |
| **SEO/Performance** | Semantic HTML, meta tags, Open Graph, lazy loading, fuentes preconectadas, sin deps |

---

## 🛠 SI QUIERES TOCAR CÓDIGO

### Añadir una sección nueva
1. Copia estructura de `.casa` o `.entorno` en `index.html`
2. Añade estilos en `styles.css` usando variables CSS
3. Registra en `initScrollReveal()` si quieres animación (auto-detecta `[data-reveal]`)

### Cambiar animaciones
- `styles.css` líneas 180-210: `@keyframes`, `transition`, `[data-reveal]`
- `script.js` `initScrollReveal()`: ajusta `rootMargin`, `threshold`

### Debug
```js
// En consola del navegador:
CasaRocio.config           // ver config actual
CasaRocio.updateConfig({ whatsappNumber: '34611223344' }) // cambiar al vuelo
```

---

## 📄 LICENCIA

Código tuyo, úsalo libremente. Fuentes Google Fonts (SIL OFL). Fotos Unsplash (gratis comercial) — **reemplázalas por las tuyas cuando las tengas**.

---

**Lista para recibir reservas con estilo.** 🏖️🐎✨