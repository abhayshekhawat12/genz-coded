/* ============================================================
   inapp_roadmap.js — Doctor Roadmap Module Logic
   GenZ Coded | Module 08
   ============================================================ */

(function () {
  'use strict';

  // ── Scroll Progress Bar (scoped to #drProgressBar)
  function updateRoadmapProgress() {
    const section = document.getElementById('doctor-roadmap');
    const bar = document.getElementById('drProgressBar');
    if (!section || !bar) return;

    const rect = section.getBoundingClientRect();
    const sectionH = section.offsetHeight;
    const viewH = window.innerHeight;

    // How far we've scrolled through the section (0 → 1)
    const scrolled = Math.min(1, Math.max(0, (-rect.top + viewH * 0.5) / (sectionH - viewH * 0.5)));
    bar.style.width = (scrolled * 100) + '%';

    // Animate road fill
    const roadPath = document.getElementById('drRoadFill');
    if (roadPath) {
      const totalLen = 2400;
      const offset = totalLen - totalLen * scrolled;
      roadPath.style.strokeDashoffset = Math.max(0, offset);
    }
  }

  // ── Intersection Observer for step cards
  function initCardObserver() {
    const cards = document.querySelectorAll('.dr-step-card');
    if (!cards.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('dr-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    cards.forEach((c, i) => {
      c.style.transitionDelay = (i * 0.1) + 's';
      obs.observe(c);
    });

    // Fallback – make all visible after 1 s
    setTimeout(() => cards.forEach(c => c.classList.add('dr-visible')), 1000);
  }

  // ── Pin Tooltip
  function initPinTooltips() {
    const tooltip = document.getElementById('drTooltip');
    const ttTitle = document.getElementById('drTtTitle');
    const ttBody  = document.getElementById('drTtBody');
    if (!tooltip) return;

    const pinColors = { '1': '#20C9A6', '2': '#F5C842', '3': '#FF5C5C', '4': '#A78BFA', '5': '#3B82F6' };
    const cards = document.querySelectorAll('.dr-step-card');

    document.querySelectorAll('.dr-pin').forEach(pin => {
      pin.addEventListener('mouseenter', () => {
        ttTitle.textContent = pin.dataset.title || '';
        ttTitle.style.color = pinColors[pin.dataset.pin] || '#fff';
        ttBody.textContent  = pin.dataset.tip || '';
        tooltip.classList.add('dr-tt-show');
      });
      pin.addEventListener('mousemove', (e) => {
        tooltip.style.left = (e.clientX + 18) + 'px';
        tooltip.style.top  = (e.clientY - 16) + 'px';
      });
      pin.addEventListener('mouseleave', () => {
        tooltip.classList.remove('dr-tt-show');
      });
      pin.addEventListener('click', () => {
        const idx = parseInt(pin.dataset.pin, 10) - 1;
        if (cards[idx]) cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  // ── Resources Panel Toggle (global so onclick="" works)
  window.drTogglePanel = function (btn) {
    const panel = btn.nextElementSibling;
    const isOpen = panel.classList.toggle('dr-panel-open');
    btn.textContent = isOpen ? '✕ Close' : '📖 Resources';
  };

  // ── Init on DOM ready
  function init() {
    initCardObserver();
    initPinTooltips();
    window.addEventListener('scroll', updateRoadmapProgress, { passive: true });
    updateRoadmapProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
