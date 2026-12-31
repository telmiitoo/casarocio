/* ========================================
   CASA ROCÍO — PREMIUM INTERACTIONS
   Cursor custom, scroll reveal, micro-interactions
   ======================================== */

// --- CONFIG ---
const CONFIG = {
    whatsappNumber: '34600000000',        // 34 + 9 dígitos (sin + ni espacios)
    whatsappMessage: 'Hola, me interesa alquilar la casa en El Rocío. ¿Podéis darme información sobre disponibilidad y precios?',
    email: 'info@casarocio.es',
    phone: '+34 600 00 00 00',
    formspreeEndpoint: 'https://formspree.io/f/tu-id-aqui',
    googleMapsEmbed: '' // pega aquí el src del iframe de Google Maps (opcional)
};

// --- ESTADO GLOBAL ---
let cursor = null, cursorDot = null, cursorRing = null;
let prefersReducedMotion = false;
let isMobile = false;

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    initCustomCursor();
    initNavigation();
    initScrollReveal();
    initWhatsAppLinks();
    initForm();
    initMapLazyLoad();
    initSmoothScroll();
    initMicroInteractions();
    initParallaxHero();
});

/* ========================================
   CURSOR PERSONALIZADO (solo desktop)
   ======================================== */
function initCustomCursor() {
    if (isMobile || prefersReducedMotion) return;

    cursor = document.querySelector('.cursor');
    cursorDot = document.querySelector('.cursor__dot');
    cursorRing = document.querySelector('.cursor__ring');

    if (!cursor) return;

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }, { passive: true });

    const interactiveElements = 'a, button, .gallery-item, .channel, .casa__highlight, .entorno__distances li, .fab, .btn, input, select, textarea, .header__link, .header__mobile-link, .footer__nav a, .footer__contact a';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveElements)) cursor.classList.add('cursor--active');
    }, { passive: true });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveElements)) cursor.classList.remove('cursor--active');
    }, { passive: true });

    document.addEventListener('mouseleave', () => cursor.classList.add('cursor--hidden'));
    document.addEventListener('mouseenter', () => cursor.classList.remove('cursor--hidden'));

    function animateCursor() {
        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        cursorDot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();
}

/* ========================================
   NAVEGACIÓN + MENÚ MÓVIL
   ======================================== */
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu?.querySelectorAll('.header__mobile-link');

    let lastScroll = 0;
    const onScroll = () => {
        const current = window.scrollY;
        if (current > 60) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
        lastScroll = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = expanded ? '' : 'hidden';
        });
    }

    mobileLinks?.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu?.classList.contains('active')) {
            navToggle.setAttribute('aria-expanded', 'false');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ========================================
   SCROLL REVEAL (IntersectionObserver)
   ======================================== */
function initScrollReveal() {
    if (prefersReducedMotion) {
        document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach(el => {
            el.classList.add('is-visible');
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                if (entry.target.hasAttribute('data-reveal-stagger')) {
                    const siblings = [...entry.target.parentElement.children].filter(el => el.hasAttribute('data-reveal-stagger'));
                    siblings.forEach((el, i) => {
                        el.style.transitionDelay = `${i * 80}ms`;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.08
    });

    document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach(el => observer.observe(el));
}

/* ========================================
   WHATSAPP LINKS
   ======================================== */
function initWhatsAppLinks() {
    const links = document.querySelectorAll('a[href^="https://wa.me"]');
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
    links.forEach(link => { link.href = url; });
}

/* ========================================
   FORMULARIO
   ======================================== */
function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    if (CONFIG.formspreeEndpoint !== 'https://formspree.io/f/tu-id-aqui') {
        form.action = CONFIG.formspreeEndpoint;
    }

    const entrada = document.getElementById('entrada');
    const salida = document.getElementById('salida');
    if (entrada && salida) {
        const today = new Date().toISOString().split('T')[0];
        entrada.min = today;
        entrada.addEventListener('change', () => {
            salida.min = entrada.value;
            if (salida.value && salida.value < entrada.value) salida.value = '';
        });
    }

    const fields = form.querySelectorAll('.form-input, .form-textarea');
    fields.forEach(field => {
        field.addEventListener('focus', () => field.parentElement.classList.add('field--focused'));
        field.addEventListener('blur', () => field.parentElement.classList.remove('field--focused'));
        if (field.value) field.parentElement.classList.add('field--filled');
        field.addEventListener('input', () => {
            field.parentElement.classList.toggle('field--filled', !!field.value);
        });
    });

    form.addEventListener('submit', (e) => {
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span class="btn__text">Enviando…</span>';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.disabled = false;
            btn.style.opacity = '1';
        }, 10000);
    });
}

/* ========================================
   MAPA LAZY LOAD
   ======================================== */
function initMapLazyLoad() {
    const wrapper = document.getElementById('mapWrapper');
    const placeholder = document.getElementById('mapPlaceholder');
    if (!wrapper || !placeholder || !CONFIG.googleMapsEmbed) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                wrapper.innerHTML = `
                    <iframe
                        src="${CONFIG.googleMapsEmbed}"
                        width="100%" height="100%"
                        style="border:0; border-radius: var(--rad-xl);"
                        allowfullscreen="" loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        title="Ubicación de Casa Rocío en El Rocío"
                    ></iframe>
                `;
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '100px', threshold: 0.01 });

    observer.observe(placeholder);
}

/* ========================================
   SMOOTH SCROLL (anchor links)
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            const headerH = document.getElementById('header')?.offsetHeight || 0;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - headerH;

            window.scrollTo({ top: targetPos, behavior: 'smooth' });

            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    });
}

/* ========================================
   MICRO-INTERACCIONES RICAS
   ======================================== */
function initMicroInteractions() {
    if (prefersReducedMotion) return;

    const galleryItems = document.querySelectorAll('.gallery-item, .galeria-item');
    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            if (isMobile) return;
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * 3;
            const rotateY = ((centerX - x) / centerX) * 3;
            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
        });
    });

    document.querySelectorAll('.btn, .channel, .casa__highlight, .entorno__distances li, .fab').forEach(el => {
        el.addEventListener('click', createRipple);
    });

    document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
        input.addEventListener('focus', () => input.style.boxShadow = '0 0 0 3px rgba(196,106,62,0.18)');
        input.addEventListener('blur', () => input.style.boxShadow = '');
    });

    document.querySelectorAll('.header__link:not(.header__link--cta)').forEach(link => {
        link.addEventListener('mouseenter', () => link.style.setProperty('--underline-width', '100%'));
        link.addEventListener('mouseleave', () => link.style.setProperty('--underline-width', '0%'));
    });
}

function createRipple(e) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `
        position: absolute; width: ${size}px; height: ${size}px;
        left: ${x}px; top: ${y}px;
        background: currentColor; opacity: 0.15;
        border-radius: 50%; transform: scale(0);
        animation: rippleAnim 0.5s ease-out forwards;
        pointer-events: none; z-index: 1;
    `;

    if (!document.getElementById('ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }
            .btn, .channel, .casa__highlight, .entorno__distances li, .fab, .galeria-item { position: relative; overflow: hidden; }
        `;
        document.head.appendChild(style);
    }

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
}

/* ========================================
   PARALLAX HERO (sutil, solo desktop)
   ======================================== */
function initParallaxHero() {
    if (isMobile || prefersReducedMotion) return;

    const heroImage = document.querySelector('.hero__image');
    const heroOverlay = document.querySelector('.hero__overlay');
    const heroContent = document.querySelector('.hero__content');
    if (!heroImage) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroHeight = document.querySelector('.hero')?.offsetHeight || window.innerHeight;
                const progress = Math.min(scrollY / heroHeight, 1);

                heroImage.style.transform = `scale(${1.02 - progress * 0.02}) translateY(${scrollY * 0.15}px)`;
                if (heroOverlay) heroOverlay.style.opacity = 0.35 + progress * 0.3;
                if (heroContent) heroContent.style.opacity = 1 - progress * 1.2;

                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ========================================
   UTILIDADES GLOBALES (para consola)
   ======================================== */
window.CasaRocio = {
    config: CONFIG,
    updateConfig: (newConfig) => {
        Object.assign(CONFIG, newConfig);
        initWhatsAppLinks();
        console.log('Config actualizada:', CONFIG);
    },
    generateLocalGalleryHTML: (folder = 'images/', prefix = 'casa-', count = 6, ext = 'jpg') => {
        let html = '';
        const aspects = ['4/5', '4/5', '4/5', '4/5', '4/5', '4/5'];
        for (let i = 1; i <= count; i++) {
            const num = i.toString().padStart(2, '0');
            const cls = i === 1 ? 'gallery-item--main' : '';
            const aspect = aspects[i - 1] || '4/5';
            html += `<figure class="gallery-item ${cls}" style="aspect-ratio: ${aspect}"><img src="${folder}${prefix}${num}.${ext}" alt="Casa Rocío - vista ${i}" loading="lazy" width="1200" height="1500"></figure>\n`;
        }
        return html;
    }
};

console.log('%c🏠 Casa Rocío — Premium loaded', 'color: #c46a3e; font-size: 1.2rem; font-weight: 600;');
console.log('%cEdita CONFIG en script.js con tus datos reales', 'color: #5a5550;');
console.log('%cSustituye imágenes en /images/ cuando las tengas', 'color: #5a5550;');