/* ═══════════════════════════════════════════════════
   VK PORTFOLIO — MAIN JAVASCRIPT
   Core functionality: loader, navbar, theme, scroll, active links
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── PAGE LOADER ───────────────────────────────── */
  function initLoader() {
    const loader = document.getElementById('page-loader');
    const bar    = document.getElementById('loader-bar');
    const pct    = document.getElementById('loader-percent');
    if (!loader) return;

    document.body.classList.add('loading');

    const steps = [
      { value: 15,  delay: 80  },
      { value: 35,  delay: 240 },
      { value: 65,  delay: 480 },
      { value: 90,  delay: 720 },
      { value: 100, delay: 950 },
    ];

    steps.forEach(({ value, delay }) => {
      setTimeout(() => {
        if (bar) bar.style.width = value + '%';
        if (pct) pct.textContent = value + '%';
      }, delay);
    });

    setTimeout(() => {
      loader.classList.add('hide');
      document.body.classList.remove('loading');
      // Trigger entrance animations in hero
      document.querySelectorAll('.hero-text-col .reveal-up').forEach(el => {
        el.classList.add('visible');
      });
    }, 1300);
  }

  /* ─── NAVBAR & SCROLL HIGHLIGHTING ──────────────── */
  function initNavbar() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;

    function updateNav() {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    /* Active link highlight based on scroll position */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              const href = link.getAttribute('href');
              if (href === `#${id}`) {
                link.classList.add('active');
              } else if (href && href.startsWith('#')) {
                link.classList.remove('active');
              }
            });
          }
        });
      },
      { threshold: 0.25, rootMargin: '-70px 0px -40% 0px' }
    );

    sections.forEach(s => sectionObserver.observe(s));

    /* Smooth close mobile menu on nav item click */
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const collapse = document.getElementById('navbarNav');
        if (collapse && collapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(collapse) || new bootstrap.Collapse(collapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });

    /* Close mobile menu on clicking outside */
    document.addEventListener('click', e => {
      const collapse = document.getElementById('navbarNav');
      const toggler = document.querySelector('.vk-toggler');
      if (collapse && collapse.classList.contains('show')) {
        if (!collapse.contains(e.target) && !toggler?.contains(e.target)) {
          const bsCollapse = bootstrap.Collapse.getInstance(collapse);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });

    /* Close mobile menu on Escape key */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const collapse = document.getElementById('navbarNav');
        if (collapse && collapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(collapse);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  }

  /* ─── SCROLL PROGRESS BAR ───────────────────────── */
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    function update() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = pct + '%';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ─── THEME TOGGLE ──────────────────────────────── */
  function initTheme() {
    const toggles = [
      document.getElementById('themeToggle'),
      document.getElementById('themeToggleMobile')
    ].filter(Boolean);

    const icons = [
      document.getElementById('themeIcon'),
      document.getElementById('themeIconMobile')
    ].filter(Boolean);

    if (!toggles.length) return;

    const savedTheme = localStorage.getItem('vk-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (systemDark ? 'dark' : 'light');

    applyTheme(theme);

    toggles.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('vk-theme', next);
      });
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem('vk-theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });

    function applyTheme(t) {
      document.documentElement.setAttribute('data-theme', t);
      icons.forEach(icon => {
        icon.className = t === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
      });
    }
  }

  /* ─── SMOOTH SCROLL OFFSET ──────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const navHeight = document.getElementById('mainNav')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ─── EXTERNAL LINKS SAFETY ─────────────────────── */
  function initExternalLinks() {
    document.querySelectorAll('a[href^="http"]').forEach(link => {
      if (!link.hasAttribute('target')) link.setAttribute('target', '_blank');
      if (!link.getAttribute('rel')?.includes('noopener')) {
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  /* ─── NAVBAR HAMBURGER ICON ANIMATION ───────────── */
  function initHamburger() {
    const toggler = document.querySelector('.vk-toggler');
    const navCollapse = document.getElementById('navbarNav');
    if (!toggler || !navCollapse) return;

    navCollapse.addEventListener('show.bs.collapse', () => {
      toggler.classList.add('open');
    });
    navCollapse.addEventListener('hide.bs.collapse', () => {
      toggler.classList.remove('open');
    });
  }

  /* ─── STRUCTURED DATA (JSON-LD) ─────────────────── */
  function injectStructuredData() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Vigneshwarar K",
      "alternateName": "VK",
      "jobTitle": "Software Engineer & Full Stack Developer",
      "url": "https://vkcodes-dev.github.io",
      "sameAs": [
        "https://github.com/vkcodes-dev",
        "https://www.linkedin.com/in/vigneshwarar-k-1918b8310/",
        "https://leetcode.com/u/VK_Dev_Rise/"
      ],
      "knowsAbout": ["Java", "Python", "Django", "SQL", "Data Structures & Algorithms", "Full Stack Development", "Machine Learning"],
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "V.S.B. Engineering College"
      }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  /* ─── SKILL FILTER PILLS ────────────────────────── */
  function initSkillFilter() {
    const pills = document.querySelectorAll('.skill-filter-pill');
    const items = document.querySelectorAll('.skill-item');
    if (!pills.length || !items.length) return;

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;

        /* Update active pill */
        pills.forEach(p => {
          p.classList.remove('active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-selected', 'true');

        /* Show/hide items with transition */
        items.forEach(item => {
          const match = filter === 'all' || item.dataset.category === filter;
          if (match) {
            item.classList.remove('hidden');
            item.style.opacity = '0';
            item.style.transform = 'translateY(8px)';
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            });
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ─── HAMBURGER STYLES ──────────────────────────── */
  function injectHamburgerStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .vk-toggler.open .toggler-icon:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
      .vk-toggler.open .toggler-icon:nth-child(2) { opacity: 0; transform: scaleX(0); }
      .vk-toggler.open .toggler-icon:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
      .vk-toggler { border: 1.5px solid var(--border); background: var(--bg-card); cursor: pointer; }
    `;
    document.head.appendChild(style);
  }

  /* ─── INIT ──────────────────────────────────────── */
  function init() {
    initLoader();
    initNavbar();
    initScrollProgress();
    initTheme();
    initSmoothScroll();
    initExternalLinks();
    initHamburger();
    injectHamburgerStyles();
    initSkillFilter();
    injectStructuredData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
