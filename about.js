import { initLayout } from './layout.js';
import { observeReveals } from './motion.js';
import { renderFacilityCardHTML } from './course-card.js';
import { FACILITIES } from './courses-data.js';

initLayout('about');

const facilitiesMount = document.getElementById('about-facilities-grid');
if (facilitiesMount) {
  facilitiesMount.innerHTML = FACILITIES.map(renderFacilityCardHTML).join('');
}

observeReveals(document);
