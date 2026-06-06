/* ============================================================
   National Hospital Faisalabad – Main JavaScript
   ============================================================ */

'use strict';

/* ── Navbar Scroll Effect ───────────────────────────────────── */
(function initNavbarScroll() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on page load
})();


/* ── Animated Stats Counter ────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800; // ms
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(ease(progress) * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    };

    requestAnimationFrame(update);
  };

  // Only animate when the stats section enters the viewport
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach(animateCounter);
          obs.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
})();


/* ── Doctor Filter Tabs ─────────────────────────────────────── */
(function initDoctorFilter() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.doctor-item');
  if (!tabs.length || !cards.length) return;

  const specialtyMap = {
    general:      'generalphysician',
    cardiology:   'cardiologist',
    gynecology:   'gynecologist',
    orthopedic:   'orthopedicsurgeon',
    pediatrics:   'pediatrician',
    dermatology:  'dermatologist',
    all:          'all'
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      cards.forEach((card) => {
        const specialty = (card.dataset.specialty || '').toLowerCase();
        const match = filter === 'all' || specialty.includes(specialtyMap[filter] || filter);

        card.style.display  = match ? '' : 'none';
        card.style.animation = match ? 'fadeInUp .4s ease' : '';
      });
    });
  });
})();


/* ── Appointment Form Validation ────────────────────────────── */
(function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  // Set minimum date to today
  const dateInput = form.querySelector('#date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    }
    form.classList.add('was-validated');
  });

  // Pre-fill doctor from URL query param
  const params = new URLSearchParams(window.location.search);
  const doctorParam = params.get('doctor');
  if (doctorParam) {
    const doctorSelect = form.querySelector('#doctor');
    if (doctorSelect) {
      Array.from(doctorSelect.options).forEach((opt) => {
        if (opt.value.startsWith(doctorParam)) {
          opt.selected = true;
        }
      });
    }
  }
})();


/* ── Contact Form (client-side only) ───────────────────────── */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  const btn     = document.getElementById('contactSubmitBtn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // Simulate sending
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending…';

    setTimeout(() => {
      form.reset();
      form.classList.remove('was-validated');
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';

      if (success) {
        success.classList.remove('d-none');
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => success.classList.add('d-none'), 6000);
      }
    }, 1400);
  });
})();


/* ── Smooth Scroll for Anchor Links ────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ── Scroll-Reveal Cards ────────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.service-card, .doctor-card, .highlight-card, .award-card, ' +
    '.mvv-card, .team-card, .contact-info-card, .service-full-card, .doctor-card-full'
  );

  if (!revealEls.length || !('IntersectionObserver' in window)) return;

  revealEls.forEach((el) => {
    el.style.opacity  = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();


/* ── Navbar Mobile Collapse on Link Click ───────────────────── */
(function initNavbarCollapse() {
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  if (!navbarCollapse) return;

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
})();


/* ── Tooltip Initialisation (Bootstrap) ─────────────────────── */
(function initTooltips() {
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach((el) => new bootstrap.Tooltip(el));
})();


/* ── Active Nav Highlight based on current URL ──────────────── */
(function initActiveNav() {
  const path  = window.location.pathname.replace(/\/$/, '') || '/';
  const links = document.querySelectorAll('.navbar-nav .nav-link');

  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href !== '#') {
      const normalised = href.replace(/\/$/, '') || '/';
      if (normalised === path) {
        link.classList.add('active');
      }
    }
  });
})();
