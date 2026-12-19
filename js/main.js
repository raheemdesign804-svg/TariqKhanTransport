// ============================================
// MAIN JAVASCRIPT
// Tariq & Brothers Transport Company
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initStickyHeader();
  initMobileMenu();
  initHeroSlider();
  initScrollReveal();
  initAnimatedCounters();
  initActiveNav();
  initSmoothScroll();
});

// ---- Loading Screen ----
function initLoader() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  const delay = window.innerWidth <= 768 ? 300 : 450;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, delay);
  document.body.style.overflow = 'hidden';
}

// ---- Sticky Header ----
function initStickyHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// ---- Mobile Menu ----
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const closeBtn = document.querySelector('.mobile-menu-close');
  if (!toggle || !menu) return;

  const openMenu = () => {
    menu.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  };
  const closeMenu = () => {
    menu.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', openMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });

  // Close on nav link click
  document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ---- Hero Slider ----
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  const goTo = (index) => {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  };

  const startAutoPlay = () => {
    timer = setInterval(() => goTo(current + 1), 5000);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      goTo(i);
      startAutoPlay();
    });
  });

  slides[0].classList.add('active');
  dots[0]?.classList.add('active');
  startAutoPlay();
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
    el.dataset.delay = el.dataset.delay || (i % 4) * 100;
    observer.observe(el);
  });
}

// ---- Animated Counters ----
function initAnimatedCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();

      const animate = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ---- Active Nav Highlight ----
function initActiveNav() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === filename || (filename === '' && href === 'index.html') ||
        (filename === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ---- Smooth Scroll ----
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerH = document.querySelector('.header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ---- Quote Form Validation & Storage ----
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(err => err.classList.remove('show'));
    form.querySelectorAll('.form-input').forEach(inp => inp.classList.remove('error'));

    // Validate required fields
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
        const err = field.parentElement.querySelector('.form-error');
        if (err) err.classList.add('show');
      }
    });

    // Email validation
    const emailField = form.querySelector('[type="email"]');
    if (emailField && emailField.value && !emailField.value.includes('@')) {
      valid = false;
      emailField.classList.add('error');
    }

    if (valid) {
      // Save quote request locally for Admin Dashboard visibility
      try {
        const quotes = JSON.parse(localStorage.getItem('tb_quotes') || '[]');
        quotes.unshift({
          id: 'QT-' + Date.now().toString().slice(-5),
          name: document.getElementById('q-name')?.value.trim() || 'Client',
          email: document.getElementById('q-email')?.value.trim() || '',
          phone: document.getElementById('q-phone')?.value.trim() || '',
          cargoType: document.getElementById('q-cargo-type')?.value || 'General Cargo',
          pickup: document.getElementById('q-pickup')?.value.trim() || '',
          delivery: document.getElementById('q-delivery')?.value.trim() || '',
          freightType: document.getElementById('q-freight-type')?.value || 'Standard',
          weight: document.getElementById('q-weight')?.value || '-',
          message: document.getElementById('q-message')?.value.trim() || '',
          status: 'Pending',
          createdAt: new Date().toLocaleString()
        });
        localStorage.setItem('tb_quotes', JSON.stringify(quotes));
      } catch (err) { /* ignore storage quota errors */ }

      const success = form.querySelector('.form-success');
      if (success) success.classList.add('show');
      form.reset();
      setTimeout(() => success?.classList.remove('show'), 5000);
    }
  });
}

// ---- Track Shipment ----
function initTrackForm() {
  const trackBtn = document.getElementById('track-btn');
  const trackInput = document.getElementById('tracking-number');
  const result = document.getElementById('track-result');
  if (!trackBtn) return;

  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  trackBtn.addEventListener('click', () => {
    const num = trackInput?.value.trim();
    if (!num) {
      trackInput?.classList.add('error');
      return;
    }
    trackInput?.classList.remove('error');

    // Check if an admin-managed local record exists for this tracking ID
    let matched = null;
    try {
      const shipments = JSON.parse(localStorage.getItem('tb_shipments') || '[]');
      matched = shipments.find(s => s.trackingId && s.trackingId.toLowerCase() === num.toLowerCase());
    } catch (err) { matched = null; }

    if (result) {
      result.classList.add('show');
      if (matched) {
        result.innerHTML = `
          <div style="padding:18px;background:rgba(21,104,214,0.08);border-radius:14px;border:1px solid rgba(21,104,214,0.28);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <strong style="color:var(--navy);font-size:1rem;">${escapeHtml(matched.trackingId)}</strong>
              <span style="background:var(--primary);color:white;font-size:0.75rem;font-weight:700;padding:4px 12px;border-radius:9999px;">${escapeHtml(matched.status)}</span>
            </div>
            <p style="font-size:0.875rem;color:var(--text-mid);margin-bottom:6px;">
              <strong>Route:</strong> ${escapeHtml(matched.origin)} &rarr; ${escapeHtml(matched.destination)} &nbsp;|&nbsp; <strong>Cargo:</strong> ${escapeHtml(matched.cargo || 'General Freight')}
            </p>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Record from local dispatch registry (updated ${escapeHtml(matched.updatedAt || 'recently')}). For live GPS confirmation, message us on WhatsApp at
              <a href="https://wa.me/923018462935" style="color:var(--primary);font-weight:600;">+92 301 8462935</a>.
            </p>
          </div>
        `;
      } else {
        // Show informational message — no fake live tracking
        result.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;padding:16px;background:rgba(21,104,214,0.08);border-radius:12px;border:1px solid rgba(21,104,214,0.2);">
            <i class="fas fa-info-circle" style="color:var(--primary);font-size:1.3rem;"></i>
            <div>
              <h4 style="font-weight:700;color:var(--navy);margin-bottom:4px;">Tracking Number: ${escapeHtml(num)}</h4>
              <p style="color:var(--text-muted);font-size:0.875rem;">
                To get real-time tracking status, please contact us via WhatsApp at
                <a href="https://wa.me/923018462935" style="color:var(--primary);font-weight:600;">+92 301 8462935</a>
                or email <a href="mailto:tariqbrotherstransportcompany@gmail.com" style="color:var(--primary);font-weight:600;">tariqbrotherstransportcompany@gmail.com</a>
                with your tracking number. Our team will respond within minutes.
              </p>
            </div>
          </div>
        `;
      }
    }
  });

  trackInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') trackBtn.click();
  });
}

// ---- Contact Form ----
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });

    if (valid) {
      try {
        const msgs = JSON.parse(localStorage.getItem('tb_messages') || '[]');
        msgs.unshift({
          id: 'MSG-' + Date.now().toString().slice(-5),
          name: document.getElementById('c-name')?.value.trim() || 'Visitor',
          email: document.getElementById('c-email')?.value.trim() || '',
          phone: document.getElementById('c-phone')?.value.trim() || '-',
          subject: document.getElementById('c-subject')?.value.trim() || 'Enquiry',
          message: document.getElementById('c-message')?.value.trim() || '',
          createdAt: new Date().toLocaleString()
        });
        localStorage.setItem('tb_messages', JSON.stringify(msgs));
      } catch (err) { /* ignore storage quota errors */ }

      const success = form.querySelector('.form-success');
      if (success) success.classList.add('show');
      form.reset();
      setTimeout(() => success?.classList.remove('show'), 5000);
    }
  });
}

// ---- Gallery Lightbox ----
function initGallery() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const items = document.querySelectorAll('.gallery-item img');
  let currentIndex = 0;

  const openLightbox = (index) => {
    currentIndex = index;
    lightboxImg.src = items[index].src;
    lightboxImg.alt = items[index].alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  items.forEach((img, i) => {
    img.parentElement.addEventListener('click', () => openLightbox(i));
  });

  lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => {
    openLightbox((currentIndex - 1 + items.length) % items.length);
  });
  lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => {
    openLightbox((currentIndex + 1) % items.length);
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox((currentIndex - 1 + items.length) % items.length);
    if (e.key === 'ArrowRight') openLightbox((currentIndex + 1) % items.length);
  });
}

// ---- Apply Admin CMS Images & Custom Content ----
function applyCmsChanges() {
  try {
    const imgs = JSON.parse(localStorage.getItem('tb_cms_images') || '{}');
    document.querySelectorAll('[data-cms-img]').forEach(el => {
      const key = el.getAttribute('data-cms-img');
      if (imgs[key]) {
        el.src = imgs[key];
      }
    });

    const texts = JSON.parse(localStorage.getItem('tb_cms_texts') || '{}');
    document.querySelectorAll('[data-cms-text]').forEach(el => {
      const key = el.getAttribute('data-cms-text');
      if (texts[key]) {
        el.textContent = texts[key];
      }
    });

    // Append custom gallery photos added in Admin Dashboard
    const extraGrid = document.getElementById('gallery-filter-grid');
    if (extraGrid) {
      const extras = JSON.parse(localStorage.getItem('tb_gallery_extra') || '[]');
      extras.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.setAttribute('data-cat', item.cat || 'trucks');
        const safeCat = (item.catLabel || 'Transport').replace(/</g, '&lt;');
        const safeTitle = (item.title || 'Transport Fleet').replace(/</g, '&lt;');
        div.innerHTML = `
          <span class="gallery-cat-tag">${safeCat}</span>
          <img src="${item.url}" alt="${safeTitle}" loading="lazy" />
          <div class="gallery-overlay"><i class="fas fa-search-plus"></i><span>${safeTitle}</span></div>
        `;
        extraGrid.appendChild(div);
      });
    }
  } catch (err) { /* ignore storage parse issues */ }
}

// ---- Init on DOM ready (called per-page) ----
window.addEventListener('DOMContentLoaded', () => {
  applyCmsChanges();
  initQuoteForm();
  initTrackForm();
  initContactForm();
  initGallery();
});
