/**
 * SAMPLE — Lightweight Motion, Scroll Reveal & Page Transition Module
 * Uses native IntersectionObserver & CSS transform/opacity transitions.
 * Automatically respects prefers-reduced-motion.
 */

const REDUCED_MOTION = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let revealObserver = null;

function ensureObserver() {
  if (revealObserver || typeof IntersectionObserver === 'undefined' || REDUCED_MOTION()) {
    return revealObserver;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -32px 0px'
    }
  );

  return revealObserver;
}

export function observeReveals(root = document) {
  const candidates = root.querySelectorAll(
    'main section:not(.hero-section):not(.page-hero) .section-header, ' +
      '.trust-item, ' +
      '.voyage-story-deck, ' +
      '.tier-journey-card, ' +
      '.arena-chart-panel, ' +
      '.arena-workstation-card, ' +
      '.courses-grid .course-card, ' +
      '.plans-grid .plan-card, ' +
      '.admission-steps-grid .step-quest-card, ' +
      '.testimonials-grid article, ' +
      '#home-faq-accordion .accordion-item, ' +
      'main section:not(.hero-section):not(.page-hero) .card:not(.sticky-enroll-card):not(.course-card):not(.plan-card), ' +
      '.prose-card'
  );

  const reduced = REDUCED_MOTION();
  const observer = ensureObserver();

  // Group staggered delays within grid containers
  const gridCounters = new WeakMap();

  candidates.forEach((el) => {
    if (el.dataset.revealBound === '1') return;
    el.dataset.revealBound = '1';

    if (reduced || !observer) {
      el.classList.add('reveal', 'is-visible');
      return;
    }

    const parent = el.parentElement;
    if (parent) {
      const idx = gridCounters.get(parent) || 0;
      gridCounters.set(parent, idx + 1);
      const delayMs = Math.min(idx * 55, 220);
      el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    }

    el.classList.add('reveal');

    // Immediately reveal elements already within viewport at load
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      requestAnimationFrame(() => el.classList.add('is-visible'));
    } else {
      observer.observe(el);
    }
  });
}

export function animateProgressBars(root = document) {
  if (REDUCED_MOTION()) return;
  const fills = root.querySelectorAll('.progress-fill');
  fills.forEach((fill) => {
    const targetWidth = fill.style.width;
    if (!targetWidth) return;
    fill.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fill.style.width = targetWidth;
      });
    });
  });
}

export function animateTabPanel(panelEl) {
  if (!panelEl || REDUCED_MOTION()) return;
  panelEl.classList.remove('is-tab-entering');
  void panelEl.offsetWidth;
  panelEl.classList.add('is-tab-entering');
}

export function initPageTransitions() {
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-leaving');
  });

  if (REDUCED_MOTION()) return;

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;

    const href = link.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    let targetUrl;
    try {
      targetUrl = new URL(href, window.location.href);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (
      targetUrl.pathname === window.location.pathname &&
      targetUrl.search === window.location.search
    ) {
      return;
    }

    event.preventDefault();
    document.body.classList.add('is-leaving');
    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 150);
  });
}

export function initVoyageParallax(sectionSelector = '.voyage-section') {
  if (REDUCED_MOTION()) return;
  const section = document.querySelector(sectionSelector);
  if (!section) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.bottom < 0 || rect.top > vh) return;
    const progress = (vh - rect.top) / (vh + rect.height);
    const orbShift = (progress - 0.5) * 36;
    const imgShift = (progress - 0.5) * 18;
    section.style.setProperty('--voyage-shift', `${orbShift.toFixed(1)}px`);
    section.style.setProperty('--voyage-img-shift', `${imgShift.toFixed(1)}px`);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}
