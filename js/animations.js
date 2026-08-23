/* ═══════════════════════════════════════════════════
   VK PORTFOLIO — ANIMATIONS JS
   VK ANTIGRAVITY ENGINE + All interactive effects
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = () => window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;

  /* ─── SCROLL REVEAL ────────────────────────────── */
  function initScrollReveal() {
    const elements = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-timeline'
    );
    if (!elements.length) return;

    if (prefersReducedMotion) {
      elements.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach(el => observer.observe(el));
  }

  /* ─── ANIMATED COUNTERS ────────────────────────── */
  function initCounters() {
    const counters = document.querySelectorAll('.counter[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !entry.target.dataset.started) {
            entry.target.dataset.started = 'true';
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0');
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    }

    if (prefersReducedMotion) {
      el.textContent = target.toFixed(decimals) + suffix;
    } else {
      requestAnimationFrame(step);
    }
  }

  /* ─── PROCESS LINE DRAW ────────────────────────── */
  function initProcessLine() {
    const fill = document.getElementById('processLineFill');
    if (!fill) return;

    if (prefersReducedMotion) {
      fill.style.width = '100%';
      document.querySelectorAll('.process-step').forEach(el => el.classList.add('active'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fill.style.width = '100%';
          fill.classList.add('active');
          document.querySelectorAll('.process-step').forEach((el, i) => {
            setTimeout(() => el.classList.add('active'), i * 200);
          });
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(fill.closest('.process-wrap') || fill);
  }

  /* ─── TYPED TEXT (HERO) ─────────────────────────── */
  function initTypedText() {
    const el = document.getElementById('typedRole');
    if (!el) return;

    const phrases = [
      'Software Engineer',
      'Java & Problem Solving (DSA)',
      'Python & Django Developer',
      '170+ LeetCode Solutions',
      'Full Stack Developer',
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let delay = 100;

    if (prefersReducedMotion) {
      el.textContent = phrases[0];
      return;
    }

    function type() {
      const phrase = phrases[phraseIdx];
      if (!deleting) {
        el.textContent = phrase.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === phrase.length) {
          delay = 1800;
          deleting = true;
        } else {
          delay = 70;
        }
      } else {
        el.textContent = phrase.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          delay = 350;
        } else {
          delay = 45;
        }
      }
      setTimeout(type, delay);
    }

    setTimeout(type, 800);
  }

  /* ─── TERMINAL CARD ANIMATION ───────────────────── */
  function initTerminalCard() {
    const el = document.getElementById('terminalCmd');
    if (!el) return;

    const cmds = ['javac SoftwareEngineer.java', 'java SoftwareEngineer', 'python manage.py runserver', 'git push origin main'];
    let idx = 0;
    let charI = 0;

    if (prefersReducedMotion) {
      el.textContent = cmds[0];
      return;
    }

    function typeCmd() {
      const cmd = cmds[idx];
      if (charI <= cmd.length) {
        el.textContent = cmd.slice(0, charI);
        charI++;
        setTimeout(typeCmd, 70);
      } else {
        setTimeout(() => {
          charI = 0;
          idx = (idx + 1) % cmds.length;
          typeCmd();
        }, 2200);
      }
    }

    setTimeout(typeCmd, 1500);
  }

  /* ─── CUSTOM CURSOR ─────────────────────────────── */
  function initCursor() {
    if (isTouchDevice() || prefersReducedMotion) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let animId;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      dot.style.left  = mouseX + 'px';
      dot.style.top   = mouseY + 'px';
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      animId = requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverTargets = 'a, button, [tabindex="0"], .skill-card-v2, .project-card, .focus-card, .achievement-card, .cert-card';
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  /* ─── MAGNETIC BUTTONS ──────────────────────────── */
  function initMagneticButtons() {
    if (isTouchDevice() || prefersReducedMotion) return;

    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.3;
        const dy = (e.clientY - cy) * 0.3;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ─── CARD TILT ─────────────────────────────────── */
  function initCardTilt() {
    if (isTouchDevice() || prefersReducedMotion) return;

    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = (e.clientY - cy) / rect.height * -6;
        const ry = (e.clientX - cx) / rect.width * 6;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── PARALLAX ──────────────────────────────────── */
  function initParallax() {
    if (prefersReducedMotion) return;

    const parallaxEls = [
      { el: document.querySelector('.hero-orb-1'), speed: 0.08 },
      { el: document.querySelector('.hero-orb-2'), speed: 0.05 },
      { el: document.querySelector('.hero-orb-3'), speed: 0.12 },
    ].filter(p => p.el);

    if (!parallaxEls.length) return;

    function updateParallax() {
      const scrollY = window.scrollY;
      parallaxEls.forEach(({ el, speed }) => {
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─── FLOATING PARTICLES ────────────────────────── */
  function initParticles() {
    if (prefersReducedMotion) return;

    const containers = [
      document.getElementById('heroParticles'),
    ].filter(Boolean);

    containers.forEach(container => {
      const count = 16;
      const particles = [];

      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        const size = Math.random() * 3 + 2;
        p.style.cssText = `
          width:${size}px; height:${size}px;
          background:rgba(37,99,235,${0.06 + Math.random() * 0.08});
          left:${Math.random() * 100}%;
          top:${Math.random() * 100}%;
          position:absolute;
          border-radius:50%;
          pointer-events:none;
        `;
        container.appendChild(p);

        particles.push({
          el: p,
          x: Math.random() * (container.offsetWidth || window.innerWidth),
          y: Math.random() * (container.offsetHeight || 600),
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          size,
        });
      }

      let running = true;
      document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
      });

      function tick() {
        if (!running) { requestAnimationFrame(tick); return; }
        const w = container.offsetWidth || window.innerWidth;
        const h = container.offsetHeight || 600;
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          p.el.style.left = p.x + 'px';
          p.el.style.top  = p.y + 'px';
        });
        requestAnimationFrame(tick);
      }
      tick();
    });
  }

  /* ─── INIT ALL ──────────────────────────────────── */
  function init() {
    initScrollReveal();
    initCounters();
    initProcessLine();
    initTypedText();
    initTerminalCard();
    initCursor();
    initMagneticButtons();
    initCardTilt();
    initParallax();
    initParticles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
