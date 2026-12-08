/**
 * SAMPLE Trading Academy — Shared Admission Enquiry Form, Contact Card & Map Helper
 */
import { BRAND } from './config.js';
import { COURSES, MEMBERSHIP_PLANS } from './courses-data.js';
import { escapeHTML, getQueryParam } from './format.js';
import { showToast } from './layout.js';
import { setFieldError, validateEmail, validatePhoneIN, validateRequired } from './validate.js';

export function initEnquiryWidget({
  formId,
  statusId,
  typeSelectId,
  programmeSelectId,
  nameId,
  phoneId,
  emailId,
  batchId,
  messageId,
  directDetailsId,
  mapContainerId
}) {
  const form = document.getElementById(formId);
  const statusMount = document.getElementById(statusId);
  const typeSelect = document.getElementById(typeSelectId);
  const progSelect = document.getElementById(programmeSelectId);
  const directLinksMount = document.getElementById(directDetailsId);
  const mapFrameMount = document.getElementById(mapContainerId);

  if (progSelect) {
    const options = [
      ...MEMBERSHIP_PLANS.map((p) => p.name),
      ...COURSES.map((c) => c.title)
    ];
    progSelect.innerHTML = options
      .map((o) => `<option value="${escapeHTML(o)}">${escapeHTML(o)}</option>`)
      .join('');
    const requestedProg = getQueryParam('programme');
    if (requestedProg && options.includes(requestedProg)) {
      progSelect.value = requestedProg;
    }
  }

  if (typeSelect) {
    const requestedType = getQueryParam('type');
    if (requestedType === 'callback') typeSelect.value = 'Request a Callback';
    else if (requestedType === 'visit') typeSelect.value = 'Book a Campus Visit';
    else if (requestedType === 'enquiry') typeSelect.value = 'Admission Enquiry';
  }

  if (directLinksMount) {
    directLinksMount.innerHTML = `
      <div>
        <span class="badge badge-violet" style="margin-bottom:0.55rem;">Physical Campus Desk</span>
        <h3 style="font-size:1.2rem;margin-bottom:0.35rem;">Visit or Contact the Institute</h3>
        <p class="text-muted" style="font-size:0.88rem;">${escapeHTML(BRAND.visitingHours)}</p>
      </div>
      <div>
        <div class="text-muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">Campus Address</div>
        <strong>${escapeHTML(BRAND.address)}</strong>
      </div>
      <div>
        <div class="text-muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">Phone &amp; Admissions Desk</div>
        <strong><a href="${BRAND.phoneHref}" style="color:var(--emerald-400);">${escapeHTML(BRAND.phoneDisplay)}</a></strong>
      </div>
      <div>
        <div class="text-muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">Email</div>
        <strong><a href="mailto:${escapeHTML(BRAND.supportEmail)}">${escapeHTML(BRAND.supportEmail)}</a></strong>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
        <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp Institute</a>
        <a href="${BRAND.phoneHref}" class="btn btn-secondary btn-sm">Call Admissions</a>
        <a href="${BRAND.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="border:1px solid var(--border-subtle);">Open Google Maps</a>
      </div>
    `;
  }

  if (mapFrameMount) {
    mapFrameMount.innerHTML = `
      <iframe
        title="SAMPLE Trading Academy Location Map"
        src="${BRAND.mapsEmbedUrl}"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    `;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById(nameId);
    const phoneEl = document.getElementById(phoneId);
    const emailEl = document.getElementById(emailId);
    const batchEl = document.getElementById(batchId);
    const msgEl = document.getElementById(messageId);

    let ok = true;
    if (!validateRequired(nameEl.value, 2)) {
      setFieldError(nameEl, 'Please enter your full name.');
      ok = false;
    } else setFieldError(nameEl, '');

    if (!validatePhoneIN(phoneEl.value)) {
      setFieldError(phoneEl, 'Enter a valid 10-digit Indian mobile number.');
      ok = false;
    } else setFieldError(phoneEl, '');

    if (!validateEmail(emailEl.value)) {
      setFieldError(emailEl, 'Please enter a valid email address.');
      ok = false;
    } else setFieldError(emailEl, '');

    if (!validateRequired(msgEl.value, 8)) {
      setFieldError(msgEl, 'Please share a brief note about your learning goals or preferred visit time.');
      ok = false;
    } else setFieldError(msgEl, '');

    if (ok && statusMount) {
      statusMount.innerHTML = `
        <div class="alert alert-success" style="margin-bottom:1.25rem;">
          <div>
            <strong>${escapeHTML(typeSelect?.value || 'Admission Enquiry')} Submitted:</strong>
            Thank you, <strong>${escapeHTML(nameEl.value.trim())}</strong>. Our admissions team will contact you on <strong>${escapeHTML(phoneEl.value.trim())}</strong> regarding <strong>${escapeHTML(progSelect?.value || 'Classroom Training')}</strong> (${escapeHTML(batchEl?.value || 'Preferred Batch')}) to schedule your institute visit.
          </div>
        </div>
      `;
      showToast('Enquiry received. Our institute team will contact you shortly.');
    }
  });
}
