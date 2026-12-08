import { initLayout } from './layout.js';
import { createCourseCardElement } from './course-card.js';
import { observeReveals } from './motion.js';
import { CATEGORIES, COURSES } from './courses-data.js';
import { escapeHTML } from './format.js';

initLayout('courses');

const pillsMount = document.getElementById('category-pills');
const gridMount = document.getElementById('marketplace-grid');
const countMount = document.getElementById('results-count');
const searchInput = document.getElementById('course-search');
const levelSelect = document.getElementById('level-filter');

let activeCategory = 'All Programmes';
let searchTerm = '';
let activeLevel = 'All';

function renderCategoryPills() {
  if (!pillsMount) return;
  pillsMount.innerHTML = CATEGORIES.map(
    (cat) => `
    <button type="button" class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" data-category="${escapeHTML(cat)}">
      ${escapeHTML(cat)}
    </button>`
  ).join('');

  pillsMount.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category') || 'All Programmes';
      renderCategoryPills();
      renderCourses();
    });
  });
}

function renderCourses() {
  if (!gridMount) return;

  const filtered = COURSES.filter((c) => {
    const matchesCategory = activeCategory === 'All Programmes' || c.category === activeCategory;
    const matchesLevel = activeLevel === 'All' || c.level === activeLevel;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.shortDesc.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchesCategory && matchesLevel && matchesSearch;
  });

  if (countMount) {
    countMount.textContent = `Showing ${filtered.length} of ${COURSES.length} classroom training programmes`;
  }

  gridMount.innerHTML = '';

  if (filtered.length === 0) {
    gridMount.style.display = 'block';
    gridMount.innerHTML = `
      <div class="empty-state">
        <h3>No programmes match your search</h3>
        <p>Try clearing your search query or selecting All Programmes to view the full SAMPLE classroom curriculum.</p>
        <button type="button" class="btn btn-primary" id="reset-filters-btn">Reset Filters</button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      activeCategory = 'All Programmes';
      activeLevel = 'All';
      searchTerm = '';
      if (searchInput) searchInput.value = '';
      if (levelSelect) levelSelect.value = 'All';
      renderCategoryPills();
      renderCourses();
    });
    return;
  }

  gridMount.style.display = 'grid';
  filtered.forEach((course) => {
    gridMount.appendChild(createCourseCardElement(course, 'View Syllabus'));
  });
  observeReveals(gridMount);
}

searchInput?.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  renderCourses();
});

levelSelect?.addEventListener('change', (e) => {
  activeLevel = e.target.value;
  renderCourses();
});

renderCategoryPills();
renderCourses();
