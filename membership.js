import { initLayout, openEnquiryModal } from './layout.js';
import { observeReveals } from './motion.js';
import { renderPlanCardHTML } from './course-card.js';
import { BATCH_SCHEDULES, MEMBERSHIP_PLANS } from './courses-data.js';
import { escapeHTML } from './format.js';

initLayout('membership');

const plansMount = document.getElementById('membership-plans-mount');
if (plansMount) {
  plansMount.innerHTML = MEMBERSHIP_PLANS.map((plan) => renderPlanCardHTML(plan, 'h2')).join('');

  plansMount.querySelectorAll('.plan-enquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => openEnquiryModal(btn.dataset.plan));
  });
}

const scheduleMount = document.getElementById('membership-schedules-body');
if (scheduleMount) {
  scheduleMount.innerHTML = BATCH_SCHEDULES.map(
    (b) => `
    <tr>
      <td><strong>${escapeHTML(b.batch)}</strong></td>
      <td>${escapeHTML(b.days)}</td>
      <td>${escapeHTML(b.timing)}</td>
      <td>${escapeHTML(b.programmes)}</td>
      <td><span class="badge badge-emerald">${escapeHTML(b.mode)}</span></td>
    </tr>`
  ).join('');
}

observeReveals(document);
