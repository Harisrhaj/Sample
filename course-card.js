/**
 * SAMPLE Trading Academy — Shared Card Components (Courses, Membership, Facilities)
 */
import { renderCourseThumbnailSVG } from './courses-data.js';
import { escapeHTML } from './format.js';

export function createCourseCardElement(course, buttonLabel = 'View Syllabus') {
  const card = document.createElement('article');
  card.className = 'card card-interactive course-card';

  const levelTone =
    course.level === 'Beginner'
      ? 'badge-emerald'
      : course.level === 'Intermediate'
        ? 'badge-amber'
        : 'badge-violet';

  card.innerHTML = `
    <div class="course-thumb">
      ${renderCourseThumbnailSVG(course.thumbTheme)}
      <span class="badge ${levelTone} course-thumb-badge">${escapeHTML(course.level)}</span>
    </div>
    <div class="course-body">
      <div class="course-meta-top">
        <span class="text-emerald" style="font-weight:600;">${escapeHTML(course.category)}</span>
        <span class="badge badge-muted" style="font-size:0.7rem;">In-Person</span>
      </div>
      <h3 class="course-title">
        <a href="./course.html?slug=${encodeURIComponent(course.slug)}">${escapeHTML(course.title)}</a>
      </h3>
      <p class="course-desc">${escapeHTML(course.shortDesc)}</p>
      <div class="course-stats">
        <span>${escapeHTML(course.sessionsLabel)}</span>
      </div>
      <div class="course-footer">
        <div style="font-size:0.86rem;font-weight:700;color:var(--navy-primary);">${escapeHTML(course.feeLabel)}</div>
        <a href="./course.html?slug=${encodeURIComponent(course.slug)}" class="btn btn-primary btn-sm">
          ${escapeHTML(buttonLabel)}
        </a>
      </div>
    </div>
  `;

  return card;
}

export function renderPlanCardHTML(plan, headingTag = 'h3') {
  const tag = headingTag === 'h2' ? 'h2' : 'h3';
  return `
    <article class="card card-interactive plan-card ${plan.featured ? 'is-featured' : ''}">
      <span class="badge ${plan.featured ? 'badge-emerald' : 'badge-violet'}" style="align-self:flex-start;">${escapeHTML(plan.subtitle)}</span>
      <div>
        <${tag} style="font-size:1.35rem;margin-bottom:0.25rem;">${escapeHTML(plan.name)}</${tag}>
        <div style="font-weight:700;color:var(--emerald-400);font-size:0.95rem;">${escapeHTML(plan.fee)}</div>
      </div>
      <ul class="plan-meta-list">
        <li><span class="plan-meta-label">Programme Duration</span><strong>${escapeHTML(plan.duration)}</strong></li>
        <li><span class="plan-meta-label">Training Topics</span><span>${escapeHTML(plan.topics)}</span></li>
        <li><span class="plan-meta-label">Session Frequency</span><span>${escapeHTML(plan.sessionFrequency)}</span></li>
        <li><span class="plan-meta-label">Batch Timings</span><span>${escapeHTML(plan.batchTimings)}</span></li>
      </ul>
      <div>
        <div class="plan-meta-label" style="margin-bottom:0.5rem;">What Is Included</div>
        <ul class="plan-inclusions">
          ${plan.included
            .map((item) => `<li><span class="text-emerald" aria-hidden="true">&#10003;</span><span>${escapeHTML(item)}</span></li>`)
            .join('')}
        </ul>
      </div>
      <button type="button" class="btn ${plan.featured ? 'btn-primary' : 'btn-secondary'} plan-enquire-btn" data-plan="${escapeHTML(plan.name)}">
        Enquire / Join Now
      </button>
    </article>`;
}

export function renderFacilityCardHTML(facility) {
  return `
    <article class="card card-interactive course-card">
      <div class="course-thumb">
        <img src="${escapeHTML(facility.image)}" alt="${escapeHTML(facility.title)} illustration" loading="lazy">
        <span class="badge badge-emerald course-thumb-badge">Campus Space</span>
      </div>
      <div class="course-body">
        <h3 class="course-title" style="font-size:1.08rem;">${escapeHTML(facility.title)}</h3>
        <p class="course-desc" style="margin-bottom:0;">${escapeHTML(facility.desc)}</p>
      </div>
    </article>`;
}
