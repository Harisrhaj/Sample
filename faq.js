import { initLayout } from './layout.js';
import { animateTabPanel } from './motion.js';
import { PLATFORM_FAQS } from './courses-data.js';
import { escapeHTML } from './format.js';

initLayout('faq');

const mount = document.getElementById('faq-list-mount');
const searchEl = document.getElementById('faq-search');

function renderFaqs(query = '') {
  if (!mount) return;
  const q = query.trim().toLowerCase();
  const filtered = PLATFORM_FAQS.filter(
    (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    mount.innerHTML = `
      <div class="empty-state">
        <h3>No matching questions found</h3>
        <p>Try a different keyword or reach out to our team directly on the Contact page.</p>
        <a href="./contact.html" class="btn btn-primary">Contact Us</a>
      </div>
    `;
    return;
  }

  mount.innerHTML = filtered
    .map(
      (item, idx) => `
      <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span><span class="badge badge-muted" style="margin-right:0.6rem;">${escapeHTML(item.category)}</span>${escapeHTML(item.q)}</span>
          <span class="text-muted">+</span>
        </button>
        <div class="accordion-content">
          <p style="padding-top:0.85rem;color:var(--text-secondary);font-size:0.94rem;">${escapeHTML(item.a)}</p>
        </div>
      </div>`
    )
    .join('');

  mount.querySelectorAll('.accordion-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const open = item?.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(Boolean(open)));
    });
  });
  animateTabPanel(mount);
}

searchEl?.addEventListener('input', (e) => renderFaqs(e.target.value));
renderFaqs();
