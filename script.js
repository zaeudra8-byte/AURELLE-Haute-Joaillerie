/* ==========================================================================
   AURELLE — HAUTE JOAILLERIE INTERACTIVE ENGINE
   Handles: Preloader, Custom Cursor, Sparkles, Parallax, Scroll Reveals,
            Collection Filtering, Quick-View Atelier Modal, Wishlist,
            Shopping Bag, Search Overlay, Newsletter, and Luxury Fallbacks.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. CATALOGUE DATA
     ------------------------------------------------------------------------ */
  const PRODUCTS = {
    'diamond-solitaire': {
      id: 'diamond-solitaire',
      name: 'Diamond Solitaire Ring',
      category: 'Rings',
      filterKey: 'rings',
      price: 4850,
      priceFormatted: '$4,850',
      material: '18K Champagne Gold · 1.5ct GIA Diamond',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'ring',
      description: 'An architectural cathedral solitaire cradling a 1.5-carat D-colour round brilliant diamond in hand-sculpted 18K recycled champagne gold.',
      specs: {
        Metal: '18K Champagne Gold',
        Gemstone: '1.5ct GIA Diamond (VVS1)',
        Setting: 'Six-Prong Gallery',
        Origin: 'Conflict-Free Certified'
      },
      sizes: ['50', '52', '54', '56']
    },
    'royal-pearl-necklace': {
      id: 'royal-pearl-necklace',
      name: 'Royal Pearl Necklace',
      category: 'Necklaces',
      filterKey: 'necklaces',
      price: 3600,
      priceFormatted: '$3,600',
      material: 'South Sea Pearl · Diamond Clasp',
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'pearl',
      description: 'Hand-matched Australian South Sea pearls displaying satin-like lilac-pearl overtones, finished with an heirloom pavé diamond clasp.',
      specs: {
        Metal: '18K Champagne Gold',
        Gemstone: 'South Sea Cultured Pearls',
        Length: '42 cm Atelier Strand',
        Clasp: 'Hidden Pavé Lock'
      },
      sizes: ['40 cm', '42 cm', '45 cm']
    },
    'golden-halo-earrings': {
      id: 'golden-halo-earrings',
      name: 'Golden Halo Earrings',
      category: 'Earrings',
      filterKey: 'earrings',
      price: 2450,
      priceFormatted: '$2,450',
      material: '18K Gold · Pavé Diamond Halo',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'earrings',
      description: 'Sculpted hoops encircled by a whisper-fine halo of hand-set micro-pavé diamonds that capture warm twilight reflections with every turn.',
      specs: {
        Metal: '18K Recycled Gold',
        Gemstone: '0.68ctw Pavé Diamonds',
        Weight: 'Featherlight 6.4g',
        Closure: 'Atelier Hinged Latch'
      },
      sizes: ['Standard', 'Petite']
    },
    'celestial-bracelet': {
      id: 'celestial-bracelet',
      name: 'Celestial Bracelet',
      category: 'Bracelets',
      filterKey: 'bracelets',
      price: 3120,
      priceFormatted: '$3,120',
      material: '18K Champagne Gold · Star-Set Diamonds',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'bracelet',
      description: 'A fluid articulated cuff-bracelet dotted with flush star-set diamonds—designed to drape effortlessly along the wrist alone or layered.',
      specs: {
        Metal: '18K Champagne Gold',
        Gemstone: '0.85ctw Star-Set Diamonds',
        Finish: 'Mirror Satin Polish',
        Edition: 'Numbered Series'
      },
      sizes: ['S (15cm)', 'M (17cm)', 'L (19cm)']
    },
    'emerald-elegance-ring': {
      id: 'emerald-elegance-ring',
      name: 'Emerald Elegance Ring',
      category: 'Rings',
      filterKey: 'rings',
      price: 5400,
      priceFormatted: '$5,400',
      material: 'Colombian Emerald · Baguette Diamonds',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'emerald',
      description: 'An octagonal-cut Colombian emerald of velvety saturation flanked by tapered baguette diamonds in a low-profile gallery.',
      specs: {
        Metal: '18K Champagne Gold',
        Gemstone: '1.8ct Colombian Emerald',
        Accents: '0.45ctw Baguette Diamonds',
        Certification: 'Gübelin & GIA'
      },
      sizes: ['50', '52', '54', '56']
    },
    'aurora-pendant': {
      id: 'aurora-pendant',
      name: 'Aurora Pendant',
      category: 'Necklaces',
      filterKey: 'necklaces',
      price: 2890,
      priceFormatted: '$2,890',
      material: '18K Champagne Gold · Radiant Drop',
      image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=85',
      fallbackType: 'pendant',
      description: 'Inspired by dawn light over lavender skies, this delicate teardrop pendant suspends a radiant diamond medallion on a silk-spun gold chain.',
      specs: {
        Metal: '18K Champagne Gold',
        Gemstone: '0.92ct Radiant Diamond',
        Chain: 'Adjustable 42–46 cm',
        Hallmark: 'AURELLE Star Stamp'
      },
      sizes: ['42 cm', '46 cm']
    }
  };

  /* ------------------------------------------------------------------------
     2. STATE MANAGEMENT
     ------------------------------------------------------------------------ */
  const state = {
    wishlist: new Set(),
    bag: [],
    activeQuickviewId: null,
    selectedSize: null,
    drawerMode: 'bag'
  };

  /* ------------------------------------------------------------------------
     3. BESPOKE SVG STUDIO FALLBACK GENERATOR (Guarantees Zero Broken Images)
     ------------------------------------------------------------------------ */
  function createLuxuryFallbackSVG(type = 'editorial') {
    const palettes = {
      hero: ['#F4ECF9', '#E9DDD0', '#C8A96E', '#27182B'],
      royal: ['#EFE6F7', '#E2D4C6', '#C8A96E', '#27182B'],
      diamond: ['#FAF7FC', '#EDE6F5', '#C8A96E', '#3E2745'],
      gold: ['#F8F1E8', '#EAD8C0', '#B8924C', '#27182B'],
      pearl: ['#FAF8F6', '#ECE4F3', '#D4B77D', '#27182B'],
      ring: ['#FAF7F4', '#EFE6F5', '#C8A96E', '#27182B'],
      earrings: ['#F7F0E8', '#E9DFF0', '#C8A96E', '#27182B'],
      bracelet: ['#F6EFE7', '#E7D8C5', '#B9924A', '#27182B'],
      emerald: ['#F1F5F1', '#E7DFF0', '#2E6F52', '#27182B'],
      pendant: ['#F8F3FA', '#EFE4D8', '#C8A96E', '#27182B'],
      editorial: ['#36213D', '#221327', '#DFC797', '#FAF8F6']
    };

    const [bg1, bg2, accent, ink] = palettes[type] || palettes.hero;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
          <radialGradient id="halo" cx="50%" cy="44%" r="42%">
            <stop offset="0%" stop-color="#FFFDFB" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${bg2}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="1000" fill="url(#g)"/>
        <circle cx="400" cy="440" r="300" fill="url(#halo)"/>
        <rect x="36" y="36" width="728" height="928" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
        <circle cx="400" cy="460" r="150" fill="none" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="400" cy="460" r="126" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1"/>
        <polygon points="400,260 462,330 400,400 338,330" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2"/>
        <path d="M400 292 C400 318 412 330 438 330 C412 330 400 342 400 368 C400 342 388 330 362 330 C388 330 400 318 400 292 Z" fill="${accent}"/>
        <text x="400" y="760" text-anchor="middle" font-family="Georgia, serif" font-size="34" letter-spacing="14" fill="${ink}">AURELLE</text>
        <text x="400" y="805" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="20" letter-spacing="3" fill="${accent}">Haute Joaillerie</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function attachImageFallbacks() {
    document.querySelectorAll('img[data-fallback-type]').forEach((img) => {
      const applyFallback = () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        img.src = createLuxuryFallbackSVG(img.dataset.fallbackType);
      };

      img.addEventListener('error', applyFallback);
      if (img.complete && img.naturalWidth === 0) {
        applyFallback();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. INITIALIZE ICONS & PAGE PRELOADER
     ------------------------------------------------------------------------ */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      return;
    }

    const dismiss = () => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
    };

    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    let dismissed = false;
    const safeDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      dismiss();
    };

    window.addEventListener('load', () => {
      setTimeout(safeDismiss, 1450);
    });

    // Fail-safe so the loader never lingers on slow image connections
    setTimeout(safeDismiss, 2300);
  }

  /* ------------------------------------------------------------------------
     5. SUBTLE SPARKLE GENERATOR
     ------------------------------------------------------------------------ */
  function generateSparkles(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container || prefersReducedMotion) return;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'sparkle-star';
      star.style.left = `${Math.random() * 94 + 3}%`;
      star.style.top = `${Math.random() * 90 + 5}%`;
      star.style.setProperty('--size', `${Math.round(Math.random() * 10 + 7)}px`);
      star.style.setProperty('--duration', `${(Math.random() * 3.5 + 3.2).toFixed(2)}s`);
      star.style.setProperty('--delay', `${(Math.random() * 4).toFixed(2)}s`);
      fragment.appendChild(star);
    }
    container.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     6. CUSTOM DESKTOP CURSOR & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!cursor || !isFinePointer || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let activated = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;

      if (!activated) {
        activated = true;
        ringX = mouseX;
        ringY = mouseY;
        cursor.classList.add('is-active');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-active');
      activated = false;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Contextual Hover States
    document.addEventListener('mouseover', (e) => {
      const labeled = e.target.closest('[data-cursor]');
      if (labeled) {
        label.textContent = labeled.dataset.cursor;
        cursor.classList.add('has-label');
        cursor.classList.remove('is-hovering');
        return;
      }

      const interactive = e.target.closest('a, button, input');
      if (interactive) {
        cursor.classList.add('is-hovering');
        cursor.classList.remove('has-label');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('[data-cursor]')) {
        cursor.classList.remove('has-label');
      }
      if (e.target.closest('a, button, input')) {
        cursor.classList.remove('is-hovering');
      }
    });

    // Subtle Magnetic Pull on Premium CTA Buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * 0.14}px, ${relY * 0.18}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. NAVIGATION SCROLL STATE, ACTIVE LINKS & PARALLAX
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const parallaxEls = Array.from(document.querySelectorAll('.parallax-el'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
    const sections = ['home', 'collections', 'bestsellers', 'our-story']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY;

      // Glassmorphic Navbar Transform
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 36);
      }

      // Active Section Highlight
      let currentId = 'home';
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 220) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const isFilterLink = link.hasAttribute('data-filter-jump');
        if (!isFilterLink) {
          link.classList.toggle('active', href === `#${currentId}`);
        }
      });

      // Subtle Parallax Motion
      if (!prefersReducedMotion && window.innerWidth > 960) {
        const viewportH = window.innerHeight;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > -120 && rect.top < viewportH + 120) {
            const speed = parseFloat(el.dataset.parallaxSpeed || '0.05');
            const centerOffset = rect.top + rect.height / 2 - viewportH / 2;
            const translateY = Math.max(-36, Math.min(36, centerOffset * speed));
            el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
          }
        });
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     8. INTERSECTION OBSERVER SCROLL REVEALS
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.revealDelay || 0;
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('luxuryToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     10. CATEGORY FILTERING & COLLECTION JUMP
     ------------------------------------------------------------------------ */
  function applyCategoryFilter(category) {
    const pills = document.querySelectorAll('.filter-pill');
    const cards = document.querySelectorAll('.product-card');

    pills.forEach((pill) => {
      const isMatch = pill.dataset.filter === category;
      pill.classList.toggle('active', isMatch);
      pill.setAttribute('aria-selected', String(isMatch));
    });

    cards.forEach((card) => {
      const shouldShow = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) {
        card.classList.add('is-visible');
      }
    });
  }

  function initFiltering() {
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        applyCategoryFilter(pill.dataset.filter);
      });
    });

    // Nav links for Rings, Necklaces, Earrings jump & filter smoothly
    document.querySelectorAll('[data-filter-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        const category = link.dataset.filterJump;
        applyCategoryFilter(category);
      });
    });

    // Collection cards jump smoothly to Bestsellers with corresponding filter
    document.querySelectorAll('[data-collection-select]').forEach((card) => {
      card.addEventListener('click', () => {
        const category = card.dataset.collectionSelect;
        applyCategoryFilter(category);
        const target = document.getElementById('bestsellers');
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        const title = card.querySelector('.collection-card__title')?.textContent || 'Collection';
        showToast(`Exploring ${title}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. WISHLIST & SHOPPING BAG MANAGEMENT
     ------------------------------------------------------------------------ */
  function bumpBadge(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = String(value);
   
