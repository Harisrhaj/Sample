/**
 * SAMPLE Trading Academy — Shared Header, Theme Switcher, Mobile Drawer, Footer,
 * Toast & In-Person Admission Enquiry Modal
 */
import { BRAND } from './config.js';
import { escapeHTML } from './format.js';
import { initPageTransitions, observeReveals } from './motion.js';
import {
  applyTheme,
  getThemePreference,
  initThemeSystem,
  resolveTheme,
  syncThemeControls
} from './theme.js';
import { setFieldError, validateEmail, validatePhoneIN, validateRequired } from './validate.js';

const NAV_ITEMS = [
  { label: 'Home', href: './index.html', key: 'home' },
  { label: 'Programmes', href: './courses.html', key: 'courses' },
  { label: 'Membership', href: './membership.html', key: 'membership' },
  { label: 'About', href: './about.html', key: 'about' },
  { label: 'FAQ', href: './faq.html', key: 'faq' },
  { label: 'Contact', href: './contact.html', key: 'contact' }
];

const SUN_SVG = `
  <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
`;

const MOON_SVG = `
  <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>
  </svg>
`;

const MONITOR_SVG = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
`;

export function initLayout(activeKey = '') {
  initThemeSystem();

  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');

  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container nav-inner">
        <a href="./index.html" class="brand-mark" aria-label="${escapeHTML(BRAND.fullName)} Home">
          <span class="brand-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path d="M4 17L10 11L14 14L20 7" stroke="var(--brand-arrow-primary)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16 7H20V11" stroke="var(--brand-arrow-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span>
            <span>${escapeHTML(BRAND.name)}</span>
            <span class="brand-sub">Trading Academy</span>
          </span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul class="nav-links">
            ${NAV_ITEMS.map(
              (item) => `
              <li>
                <a class="nav-link ${item.key === activeKey ? 'is-active' : ''}" href="${item.href}">
                  ${escapeHTML(item.label)}
                </a>
              </li>`
            ).join('')}
          </ul>
        </nav>

        <div class="nav-actions">
          <div class="theme-switcher" aria-label="Theme switcher">
            <button type="button" class="theme-toggle-btn" data-theme-toggle aria-label="Toggle Light or Dark mode">
              ${SUN_SVG}
              ${MOON_SVG}
            </button>
            <button type="button" class="theme-dropdown-btn" id="theme-menu-trigger" aria-haspopup="menu" aria-expanded="false" aria-controls="theme-menu" aria-label="Select theme mode">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <div class="theme-menu" id="theme-menu" role="menu" aria-label="Theme options">
              <button type="button" class="theme-menu-item" role="menuitemradio" data-theme-option="light" aria-checked="false">
                <span style="display:inline-flex;align-items:center;gap:0.5rem;">${SUN_SVG}<span>Light Mode</span></span>
              </button>
              <button type="button" class="theme-menu-item" role="menuitemradio" data-theme-option="dark" aria-checked="false">
                <span style="display:inline-flex;align-items:center;gap:0.5rem;">${MOON_SVG}<span>Dark Mode</span></span>
              </button>
              <button type="button" class="theme-menu-item" role="menuitemradio" data-theme-option="system" aria-checked="false">
                <span style="display:inline-flex;align-items:center;gap:0.5rem;">${MONITOR_SVG}<span>System Default</span></span>
              </button>
            </div>
          </div>
          <a href="./contact.html?type=callback" class="btn btn-ghost btn-sm">Request Callback</a>
          <a href="./contact.html?type=visit" class="btn btn-primary btn-sm">Book Visit</a>
        </div>

        <button class="mobile-toggle" id="mobile-menu-btn" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    `;

    const drawer = document.createElement('div');
    drawer.id = 'mobile-drawer';
    drawer.className = 'mobile-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <ul class="mobile-nav-list">
        ${NAV_ITEMS.map(
          (item) => `
          <li>
            <a class="mobile-nav-link ${item.key === activeKey ? 'is-active' : ''}" href="${item.href}">
              ${escapeHTML(item.label)}
            </a>
          </li>`
        ).join('')}
      </ul>
      <div style="padding-top:1rem;border-top:1px solid var(--border-subtle);">
        <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:0.55rem;">
          Appearance
        </div>
        <div class="mobile-theme-bar" role="group" aria-label="Mobile theme selection">
          <button type="button" class="mobile-theme-btn" data-theme-option="light" aria-pressed="false">${SUN_SVG}<span>Light</span></button>
          <button type="button" class="mobile-theme-btn" data-theme-option="dark" aria-pressed="false">${MOON_SVG}<span>Dark</span></button>
          <button type="button" class="mobile-theme-btn" data-theme-option="system" aria-pressed="false">${MONITOR_SVG}<span>System</span></button>
        </div>
      </div>
      <div style="display:grid;gap:0.75rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
        <a href="./contact.html?type=callback" class="btn btn-secondary">Request Callback</a>
        <a href="./contact.html?type=visit" class="btn btn-primary">Book Campus Visit</a>
        <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">WhatsApp Institute Desk</a>
      </div>
    `;
    document.body.appendChild(drawer);

    bindHeaderControls(drawer);
  }

  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="./index.html" class="brand-mark" style="margin-bottom:0.85rem;">
              <span class="brand-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M4 17L10 11L14 14L20 7" stroke="var(--brand-arrow-primary)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M16 7H20V11" stroke="var(--brand-arrow-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span>${escapeHTML(BRAND.name)}</span>
            </a>
            <p style="color:var(--text-muted);font-size:0.88rem;max-width:34ch;margin-bottom:1rem;">
              ${escapeHTML(BRAND.positioning)}
            </p>
            <div style="font-size:0.82rem;color:var(--text-muted);">
              <div>${escapeHTML(BRAND.address)}</div>
              <div style="margin-top:0.25rem;">${escapeHTML(BRAND.visitingHours)}</div>
            </div>
          </div>

          <div class="footer-col">
            <h4>Institute</h4>
            <ul class="footer-links">
              <li><a href="./index.html">Home</a></li>
              <li><a href="./courses.html">Training Programmes</a></li>
              <li><a href="./membership.html">Membership Plans &amp; Schedules</a></li>
              <li><a href="./about.html">About &amp; Campus Facilities</a></li>
              <li><a href="./faq.html">FAQ</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Admissions &amp; Contact</h4>
            <ul class="footer-links">
              <li><a href="./contact.html?type=enquiry">Admission Enquiry</a></li>
              <li><a href="./contact.html?type=callback">Request a Callback</a></li>
              <li><a href="./contact.html?type=visit">Book a Campus Visit</a></li>
              <li><a href="${BRAND.phoneHref}">Phone: ${escapeHTML(BRAND.phoneDisplay)}</a></li>
              <li><a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a></li>
              <li><a href="${BRAND.mapsUrl}" target="_blank" rel="noopener noreferrer">Find Us on Google Maps</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Compliance &amp; Legal</h4>
            <ul class="footer-links">
              <li><a href="./terms.html">Terms and Conditions</a></li>
              <li><a href="./privacy.html">Privacy Policy</a></li>
              <li><a href="./refund.html">Fee &amp; Refund Policy</a></li>
              <li><a href="./risk-disclosure.html">Educational Risk Disclosure</a></li>
              <li style="color:var(--text-muted);font-size:0.82rem;margin-top:0.35rem;">Email: ${escapeHTML(BRAND.supportEmail)}</li>
            </ul>
          </div>
        </div>

        <div class="footer-disclaimer">
          <strong>Educational Disclaimer:</strong> ${escapeHTML(BRAND.disclaimer)}
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${escapeHTML(BRAND.fullName)}. In-person classroom education for adults aged 18+.</span>
          <span>Currency: INR (&#8377;) &middot; Registration &amp; Fees at Institute</span>
        </div>
      </div>
    `;
  }

  syncThemeControls(getThemePreference(), resolveTheme());
  ensureEnquiryModal();
  initPageTransitions();
  requestAnimationFrame(() => observeReveals(document));
}

function bindHeaderControls(drawer) {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggleBtn?.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  };
  toggleBtn?.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentResolved = resolveTheme(getThemePreference());
      applyTheme(currentResolved === 'dark' ? 'light' : 'dark');
    });
  });

  const menuTrigger = document.getElementById('theme-menu-trigger');
  const themeMenu = document.getElementById('theme-menu');
  const closeMenu = () => {
    themeMenu?.classList.remove('is-open');
    menuTrigger?.setAttribute('aria-expanded', 'false');
  };

  menuTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = themeMenu?.classList.toggle('is-open');
    menuTrigger.setAttribute('aria-expanded', String(Boolean(open)));
    if (open) {
      themeMenu?.querySelector('.theme-menu-item.is-active, .theme-menu-item')?.focus();
    }
  });

  document.querySelectorAll('[data-theme-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const option = btn.getAttribute('data-theme-option');
      if (option) applyTheme(option);
      closeMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (themeMenu?.classList.contains('is-open') && !e.target.closest('.theme-switcher')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (themeMenu?.classList.contains('is-open')) {
        closeMenu();
        menuTrigger?.focus();
      }
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    }
  });
}

function ensureEnquiryModal() {
  if (document.getElementById('enquiry-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'enquiry-modal';
  modal.className = 'modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'enquiry-modal-title');
  modal.innerHTML = `
    <div class="modal-panel">
      <div class="modal-header">
        <div>
          <span class="badge badge-emerald" style="margin-bottom:0.35rem;">In-Person Classroom Admission</span>
          <h3 id="enquiry-modal-title" style="font-size:1.15rem;">Admission Enquiry &amp; Callback</h3>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="enquiry-close-btn" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body" id="enquiry-modal-body"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.classList.remove('is-open');
  document.getElementById('enquiry-close-btn')?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

export function openEnquiryModal(subjectTitle = 'Classroom Training Membership') {
  const modal = document.getElementById('enquiry-modal');
  const body = document.getElementById('enquiry-modal-body');
  if (!modal || !body) return;

  body.innerHTML = `
    <p class="text-muted" style="font-size:0.88rem;margin-bottom:1rem;">
      Enquiring about: <strong style="color:var(--text-heading);">${escapeHTML(subjectTitle)}</strong>.
      Registration and fee payment are completed in person when you visit our institute.
    </p>

    <form id="modal-enquiry-form" novalidate>
      <div class="form-group">
        <label class="form-label" for="mod-enq-name">Full Name</label>
        <input id="mod-enq-name" class="form-control" placeholder="Enter your full name" required>
        <span class="field-error"></span>
      </div>
      <div class="form-group">
        <label class="form-label" for="mod-enq-phone">Phone / WhatsApp Number</label>
        <input id="mod-enq-phone" type="tel" class="form-control" placeholder="+91 98000 00000" required>
        <span class="field-error"></span>
      </div>
      <div class="form-group">
        <label class="form-label" for="mod-enq-email">Email Address</label>
        <input id="mod-enq-email" type="email" class="form-control" placeholder="name@example.com" required>
        <span class="field-error"></span>
      </div>
      <div class="form-group">
        <label class="form-label" for="mod-enq-batch">Preferred Batch Timing</label>
        <select id="mod-enq-batch" class="form-control">
          <option>Weekday Morning Batch</option>
          <option>Weekday Evening Batch</option>
          <option>Weekend Intensive Batch</option>
        </select>
      </div>
      <div id="mod-enq-status" aria-live="polite" style="margin-bottom:0.75rem;"></div>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;justify-content:flex-end;">
        <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">WhatsApp Us</a>
        <button type="submit" class="btn btn-primary btn-sm">Submit Enquiry</button>
      </div>
    </form>
  `;

  const form = document.getElementById('modal-enquiry-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('mod-enq-name');
    const phoneEl = document.getElementById('mod-enq-phone');
    const emailEl = document.getElementById('mod-enq-email');
    const batchEl = document.getElementById('mod-enq-batch');
    const statusEl = document.getElementById('mod-enq-status');

    let ok = true;
    if (!validateRequired(nameEl.value, 2)) { setFieldError(nameEl, 'Please enter your full name.'); ok = false; } else setFieldError(nameEl, '');
    if (!validatePhoneIN(phoneEl.value)) { setFieldError(phoneEl, 'Enter a valid 10-digit Indian phone number.'); ok = false; } else setFieldError(phoneEl, '');
    if (!validateEmail(emailEl.value)) { setFieldError(emailEl, 'Enter a valid email address.'); ok = false; } else setFieldError(emailEl, '');

    if (ok && statusEl) {
      statusEl.innerHTML = `
        <div class="alert alert-success" style="font-size:0.84rem;">
          <span><strong>Enquiry Submitted:</strong> Our academic counsellor will contact you regarding <strong>${escapeHTML(subjectTitle)}</strong> (${escapeHTML(batchEl.value)}) to schedule your institute visit.</span>
        </div>
      `;
      showToast('Admission enquiry recorded. Our institute desk will contact you.');
    }
  });

  modal.classList.add('is-open');
}

export function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 240);
  }, 3400);
}

export function initAppSidebarDrawer() {
  // Retained export if needed for future institute dashboards
}
