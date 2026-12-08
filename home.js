import { initLayout, openEnquiryModal } from './layout.js';
import { initArenaKineticChart, initHeroMarketChart, initHeroParticles } from './hero-chart.js';
import {
  createCourseCardElement,
  renderFacilityCardHTML,
  renderPlanCardHTML
} from './course-card.js';
import { initEnquiryWidget } from './enquiry-form.js';
import { animateTabPanel, initVoyageParallax, observeReveals } from './motion.js';
import {
  ARENA_CONCEPTS,
  BATCH_SCHEDULES,
  COURSES,
  FACILITIES,
  MEMBERSHIP_PLANS,
  PLATFORM_FAQS,
  PROGRESSION_TIERS,
  TESTIMONIALS,
  VOYAGE_CHAPTERS
} from './courses-data.js';
import { escapeHTML } from './format.js';

initLayout('home');
initHeroParticles('hero-particles-canvas');
initHeroMarketChart('hero-market-chart');
initVoyageParallax('.voyage-section');

/* --------------------------------------------------------------------------
   1. One Piece Style — Horizontal Storytelling Chapters
   -------------------------------------------------------------------------- */
const voyageTabsMount = document.getElementById('voyage-tabs');
const voyageTrackMount = document.getElementById('voyage-track');
const voyagePrevBtn = document.getElementById('voyage-prev');
const voyageNextBtn = document.getElementById('voyage-next');

if (voyageTabsMount && voyageTrackMount) {
  let activeChapter = 0;

  voyageTabsMount.innerHTML = VOYAGE_CHAPTERS.map(
    (ch, idx) => `
    <button
      type="button"
      class="voyage-tab-btn ${idx === 0 ? 'is-active' : ''}"
      role="tab"
      aria-selected="${idx === 0 ? 'true' : 'false'}"
      data-chapter-idx="${idx}"
    >
      ${escapeHTML(ch.num)}. ${escapeHTML(ch.tag)}
    </button>`
  ).join('');

  voyageTrackMount.innerHTML = VOYAGE_CHAPTERS.map(
    (ch) => `
    <article class="voyage-slide">
      <div class="voyage-chapter-num" aria-hidden="true">${escapeHTML(ch.num)}</div>
      <div>
        <div class="section-eyebrow" style="margin-bottom:0.35rem;">${escapeHTML(ch.tag)}</div>
        <h3 style="font-size:1.2rem;margin-bottom:0.4rem;">${escapeHTML(ch.title)}</h3>
        <p class="text-secondary" style="font-size:0.94rem;">${escapeHTML(ch.body)}</p>
      </div>
    </article>`
  ).join('');

  const setChapter = (nextIdx) => {
    activeChapter = (nextIdx + VOYAGE_CHAPTERS.length) % VOYAGE_CHAPTERS.length;
    voyageTrackMount.style.transform = `translate3d(-${activeChapter * 100}%, 0, 0)`;
    voyageTabsMount.querySelectorAll('.voyage-tab-btn').forEach((btn, idx) => {
      const active = idx === activeChapter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  voyageTabsMount.querySelectorAll('.voyage-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setChapter(Number(btn.dataset.chapterIdx)));
  });
  voyagePrevBtn?.addEventListener('click', () => setChapter(activeChapter - 1));
  voyageNextBtn?.addEventListener('click', () => setChapter(activeChapter + 1));
}

/* --------------------------------------------------------------------------
   2. Naruto Style — Progression Journey (Beginner -> Intermediate -> Advanced)
   -------------------------------------------------------------------------- */
const tiersMount = document.getElementById('progression-tiers-mount');
const conduitFill = document.getElementById('progression-conduit-fill');
const featuredMount = document.getElementById('featured-courses-grid');
const tierSummaryEl = document.getElementById('tier-filter-summary');
const tierShowAllBtn = document.getElementById('tier-show-all-btn');

let activeTier = 'Beginner';

function renderTierCourses(tierOrAll) {
  if (!featuredMount) return;
  featuredMount.innerHTML = '';

  const list =
    tierOrAll === 'All'
      ? [
          COURSES.find((c) => c.level === 'Beginner'),
          COURSES.find((c) => c.level === 'Intermediate'),
          COURSES.find((c) => c.level === 'Advanced'),
          COURSES[6]
        ].filter(Boolean)
      : COURSES.filter((c) => c.level === tierOrAll);

  if (tierSummaryEl) {
    tierSummaryEl.textContent =
      tierOrAll === 'All'
        ? 'Showing highlighted classroom tracks across Beginner, Intermediate, and Advanced levels'
        : `${tierOrAll} Level Curriculum (${list.length} in-person classroom programmes)`;
  }

  list.forEach((course) => {
    featuredMount.appendChild(createCourseCardElement(course, 'View Syllabus'));
  });
  animateTabPanel(featuredMount);
  observeReveals(featuredMount);
}

if (tiersMount) {
  const cardsMarkup = PROGRESSION_TIERS.map(
    (t, idx) => `
    <button
      type="button"
      class="tier-journey-card ${t.level === activeTier ? 'is-selected' : ''}"
      data-tier="${escapeHTML(t.level)}"
      data-step-idx="${idx}"
      aria-pressed="${t.level === activeTier ? 'true' : 'false'}"
    >
      <div class="tier-art-wrap">
        <img src="${escapeHTML(t.image)}" alt="${escapeHTML(t.title)} anime training illustration" loading="lazy">
        <span class="tier-rank-seal">${escapeHTML(t.rank)}</span>
      </div>
      <div class="tier-card-body">
        <span class="badge badge-${t.tone === 'amber' ? 'amber' : t.tone === 'violet' ? 'violet' : 'emerald'}" style="align-self:flex-start;">
          ${escapeHTML(t.element)}
        </span>
        <h3>${escapeHTML(t.title)}</h3>
        <p>${escapeHTML(t.summary)}</p>
        <div class="tier-scroll-footer">
          <span class="text-secondary">${escapeHTML(t.focus)}</span>
          <span class="text-emerald">Explore &rarr;</span>
        </div>
      </div>
    </button>`
  ).join('');

  tiersMount.insertAdjacentHTML('beforeend', cardsMarkup);

  const selectTier = (tier, idx) => {
    activeTier = tier;
    if (conduitFill) {
      const pct = ((idx + 1) / PROGRESSION_TIERS.length) * 100;
      conduitFill.style.width = `${pct}%`;
    }
    tiersMount.querySelectorAll('.tier-journey-card').forEach((card) => {
      const selected = card.dataset.tier === tier;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
    renderTierCourses(tier);
  };

  tiersMount.querySelectorAll('.tier-journey-card').forEach((card) => {
    card.addEventListener('click', () => {
      selectTier(card.dataset.tier, Number(card.dataset.stepIdx));
    });
  });

  tierShowAllBtn?.addEventListener('click', () => {
    renderTierCourses('All');
  });

  renderTierCourses(activeTier);
}

/* --------------------------------------------------------------------------
   3. Dragon Ball Z Style — Interactive Kinetic Chart & Risk Aura Arena
   -------------------------------------------------------------------------- */
const arenaModesMount = document.getElementById('arena-modes-mount');
const arenaPanel = document.getElementById('arena-chart-panel');
const arenaTitleEl = document.getElementById('arena-active-title');
const arenaBadgeEl = document.getElementById('arena-active-badge');
const arenaReadoutEl = document.getElementById('arena-readout');

const arenaChart = initArenaKineticChart('arena-kinetic-chart');

if (arenaModesMount) {
  const syncArenaReadout = (concept) => {
    if (arenaTitleEl) arenaTitleEl.textContent = concept.title;
    if (arenaBadgeEl) arenaBadgeEl.textContent = concept.badge;
    if (arenaReadoutEl) {
      arenaReadoutEl.innerHTML = `
        <span>${escapeHTML(concept.metricA)}</span>
        <span>${escapeHTML(concept.metricB)}</span>
        <span style="color:#00E5A3;">${escapeHTML(concept.metricC)}</span>
      `;
    }
  };

  arenaModesMount.innerHTML = ARENA_CONCEPTS.map(
    (c, idx) => `
    <button
      type="button"
      class="arena-mode-btn ${idx === 0 ? 'is-active' : ''}"
      role="tab"
      aria-selected="${idx === 0 ? 'true' : 'false'}"
      data-arena-id="${escapeHTML(c.id)}"
    >
      <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#38BDF8;margin-bottom:0.25rem;">
        ${escapeHTML(c.label)}
      </div>
      <div class="arena-mode-title">${escapeHTML(c.title)}</div>
      <div class="arena-mode-desc">${escapeHTML(c.desc)}</div>
    </button>`
  ).join('');

  syncArenaReadout(ARENA_CONCEPTS[0]);

  arenaModesMount.querySelectorAll('.arena-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.arenaId;
      const concept = ARENA_CONCEPTS.find((c) => c.id === id);
      if (!concept) return;

      arenaModesMount.querySelectorAll('.arena-mode-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      arenaChart.setMode(id);
      syncArenaReadout(concept);

      if (arenaPanel) {
        arenaPanel.classList.add('is-surging');
        window.setTimeout(() => arenaPanel.classList.remove('is-surging'), 420);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Membership Plans, Schedules, Gallery, Testimonials, FAQ & Map
   -------------------------------------------------------------------------- */
const plansMount = document.getElementById('membership-plans-grid');
if (plansMount) {
  plansMount.innerHTML = MEMBERSHIP_PLANS.map((plan) => renderPlanCardHTML(plan, 'h3')).join('');
  plansMount.querySelectorAll('.plan-enquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => openEnquiryModal(btn.dataset.plan));
  });
}

const scheduleMount = document.getElementById('home-schedules-body');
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

const facilitiesMount = document.getElementById('home-facilities-grid');
if (facilitiesMount) {
  facilitiesMount.innerHTML = FACILITIES.map(renderFacilityCardHTML).join('');
}

const testimonialsMount = document.getElementById('testimonials-grid');
if (testimonialsMount) {
  testimonialsMount.innerHTML = TESTIMONIALS.map(
    (t) => `
    <article class="card chronicle-card">
      <p style="color:var(--text-secondary);font-size:0.94rem;line-height:1.65;">
        &ldquo;${escapeHTML(t.quote)}&rdquo;
      </p>
      <div style="border-top:1px solid var(--border-subtle);padding-top:1rem;">
        <div style="font-weight:700;font-size:0.95rem;">${escapeHTML(t.name)}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHTML(t.role)}</div>
        <div style="font-size:0.75rem;color:var(--emerald-400);margin-top:0.25rem;">${escapeHTML(t.course)}</div>
      </div>
    </article>`
  ).join('');
}

const faqMount = document.getElementById('home-faq-accordion');
if (faqMount) {
  faqMount.innerHTML = PLATFORM_FAQS.slice(0, 4)
    .map(
      (item, idx) => `
      <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${escapeHTML(item.q)}</span>
          <span class="text-muted">+</span>
        </button>
        <div class="accordion-content">
          <p style="padding-top:0.85rem;color:var(--text-secondary);font-size:0.93rem;">${escapeHTML(item.a)}</p>
        </div>
      </div>`
    )
    .join('');

  faqMount.querySelectorAll('.accordion-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const open = item?.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(Boolean(open)));
    });
  });
}

initEnquiryWidget({
  formId: 'home-contact-form',
  statusId: 'home-contact-status',
  typeSelectId: 'home-contact-type',
  programmeSelectId: 'home-contact-programme',
  nameId: 'home-contact-name',
  phoneId: 'home-contact-phone',
  emailId: 'home-contact-email',
  batchId: 'home-contact-batch',
  messageId: 'home-contact-message',
  directDetailsId: 'home-contact-details',
  mapContainerId: 'home-map-container'
});

observeReveals(document);
