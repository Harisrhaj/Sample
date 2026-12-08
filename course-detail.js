import { initLayout, openEnquiryModal } from './layout.js';
import { createCourseCardElement } from './course-card.js';
import { observeReveals } from './motion.js';
import { BRAND } from './config.js';
import { COURSES, renderCourseThumbnailSVG } from './courses-data.js';
import { escapeHTML, getQueryParam } from './format.js';

initLayout('courses');

const mount = document.getElementById('course-detail-mount');
const slug = getQueryParam('slug');
const course = slug ? COURSES.find((c) => c.slug === slug) : COURSES[0];

if (!mount) {
  // No-op
} else if (!course) {
  mount.innerHTML = `
    <div class="container section">
      <div class="empty-state">
        <span class="badge badge-amber" style="margin-bottom:0.75rem;">Programme Not Found</span>
        <h3>We couldn't locate that training programme</h3>
        <p>The requested syllabus could not be found in our classroom catalogue.</p>
        <a href="./courses.html" class="btn btn-primary">Browse All Programmes</a>
      </div>
    </div>
  `;
} else {
  document.title = `${course.title} — SAMPLE Trading Academy`;
  const related = COURSES.filter((c) => c.id !== course.id).slice(0, 3);

  mount.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;margin-bottom:1rem;">
          <a href="./courses.html" class="text-muted" style="font-size:0.86rem;">&larr; Back to Programmes</a>
          <span class="text-muted">/</span>
          <span class="badge badge-emerald">${escapeHTML(course.category)}</span>
          <span class="badge ${course.level === 'Beginner' ? 'badge-emerald' : course.level === 'Intermediate' ? 'badge-amber' : 'badge-violet'}">${escapeHTML(course.level)} &middot; In-Person</span>
        </div>
        <h1 style="max-width:26ch;">${escapeHTML(course.title)}</h1>
        <p style="margin-top:0.85rem;">${escapeHTML(course.intro)}</p>
      </div>
    </section>

    <section class="section-sm">
      <div class="container course-detail-grid">
        <div style="display:flex;flex-direction:column;gap:2.25rem;">
          <!-- Learning Objectives -->
          <div class="card" style="padding:1.75rem;">
            <h2 style="font-size:1.35rem;margin-bottom:1.15rem;">Learning Objectives</h2>
            <div class="objectives-grid">
              ${course.objectives
                .map(
                  (obj) => `
                  <div class="objective-item">
                    <span class="text-emerald" aria-hidden="true">&#10003;</span>
                    <span>${escapeHTML(obj)}</span>
                  </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Prerequisites -->
          <div class="card" style="padding:1.5rem;">
            <h2 style="font-size:1.2rem;margin-bottom:0.5rem;">Eligibility &amp; Prerequisites</h2>
            <p class="text-secondary" style="font-size:0.94rem;">${escapeHTML(course.prerequisites)}</p>
          </div>

          <!-- Classroom Syllabus -->
          <div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
              <h2 style="font-size:1.45rem;">Classroom Syllabus</h2>
              <span class="text-muted" style="font-size:0.86rem;">
                ${course.chapters.length} Modules &middot; ${escapeHTML(course.sessionsLabel)}
              </span>
            </div>

            <div class="accordion-list">
              ${course.chapters
                .map(
                  (ch, idx) => `
                  <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
                    <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                      <span>${escapeHTML(ch.title)}</span>
                      <span class="text-muted tabular" style="font-size:0.82rem;">${ch.lessons.length} topics</span>
                    </button>
                    <div class="accordion-content">
                      ${ch.lessons
                        .map(
                          (topic) => `
                          <div class="lesson-row">
                            <span>${escapeHTML(topic.title)}</span>
                            <span class="badge badge-muted" style="font-size:0.72rem;flex-shrink:0;">${escapeHTML(topic.format)}</span>
                          </div>`
                        )
                        .join('')}
                    </div>
                  </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Faculty Profile -->
          <div class="card" style="padding:1.75rem;">
            <div class="section-eyebrow">Classroom Faculty</div>
            <h2 style="font-size:1.3rem;margin-bottom:0.25rem;">${escapeHTML(course.instructor.name)}</h2>
            <div class="text-emerald" style="font-size:0.9rem;font-weight:600;margin-bottom:0.75rem;">${escapeHTML(course.instructor.role)}</div>
            <p style="color:var(--text-secondary);font-size:0.94rem;">${escapeHTML(course.instructor.bio)}</p>
          </div>

          <!-- Programme FAQs -->
          <div>
            <h2 style="font-size:1.35rem;margin-bottom:1rem;">Programme FAQs</h2>
            <div class="accordion-list">
              ${course.faqs
                .map(
                  (faq, i) => `
                  <div class="accordion-item ${i === 0 ? 'is-open' : ''}">
                    <button type="button" class="accordion-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
                      <span>${escapeHTML(faq.q)}</span>
                      <span class="text-muted">+</span>
                    </button>
                    <div class="accordion-content">
                      <p style="padding-top:0.85rem;color:var(--text-secondary);font-size:0.92rem;">${escapeHTML(faq.a)}</p>
                    </div>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- Sticky Admission Enquiry Sidebar -->
        <aside class="card sticky-enroll-card">
          <div class="course-thumb" style="border-radius:var(--radius-md);margin-bottom:1.25rem;">
            ${renderCourseThumbnailSVG(course.thumbTheme)}
          </div>

          <div style="margin-bottom:1rem;">
            <div style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">Membership Fee</div>
            <div style="font-family:var(--font-display);font-size:1.35rem;font-weight:800;color:var(--navy-primary);margin-top:0.15rem;">
              ${escapeHTML(course.feeLabel)}
            </div>
          </div>

          <button type="button" id="detail-enquire-btn" class="btn btn-primary btn-lg" style="width:100%;margin-bottom:0.75rem;">
            Submit Admission Enquiry
          </button>
          <a href="./contact.html?type=callback&programme=${encodeURIComponent(course.title)}" class="btn btn-secondary" style="width:100%;margin-bottom:0.75rem;">
            Request a Callback
          </a>
          <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="width:100%;margin-bottom:1.25rem;border:1px solid var(--border-subtle);">
            Enquire via WhatsApp
          </a>

          <ul style="list-style:none;margin:0;padding:1rem 0 0;border-top:1px solid var(--border-subtle);display:grid;gap:0.6rem;font-size:0.86rem;color:var(--text-secondary);">
            <li style="display:flex;justify-content:space-between;gap:0.5rem;"><span>Training Mode</span><strong>In-Person Classroom</strong></li>
            <li style="display:flex;justify-content:space-between;gap:0.5rem;"><span>Level</span><strong>${escapeHTML(course.level)}</strong></li>
            <li style="display:flex;justify-content:space-between;gap:0.5rem;"><span>Schedule</span><strong>Weekday / Weekend</strong></li>
            <li style="display:flex;justify-content:space-between;gap:0.5rem;"><span>Admission</span><strong>At Institute Campus</strong></li>
          </ul>

          <div class="alert alert-info" style="margin-top:1.25rem;font-size:0.8rem;">
            <span>Registration and fee payment take place in person at the institute after your counselling session.</span>
          </div>
        </aside>
      </div>
    </section>

    <!-- Related Programmes -->
    <section class="section" style="border-top:1px solid var(--border-subtle);background:var(--bg-white);">
      <div class="container">
        <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">Related Training Programmes</h2>
        <div class="courses-grid" id="related-courses-grid"></div>
      </div>
    </section>
  `;

  const relatedMount = document.getElementById('related-courses-grid');
  if (relatedMount) {
    related.forEach((rel) => relatedMount.appendChild(createCourseCardElement(rel, 'View Syllabus')));
  }

  mount.querySelectorAll('.accordion-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const isOpen = item?.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(Boolean(isOpen)));
    });
  });

  document.getElementById('detail-enquire-btn')?.addEventListener('click', () => {
    openEnquiryModal(course.title);
  });

  observeReveals(mount);
}
