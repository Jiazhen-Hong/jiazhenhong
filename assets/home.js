// Keep bookmarks from the former tab-based site working.
const oldPages = ['news', 'research', 'publications', 'people'];
const hash = location.hash.slice(1);
if (oldPages.includes(hash)) location.replace(hash + '/');

const sectionLinks = [...document.querySelectorAll('.sidebar nav a')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));

function updateSection() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .4).pop() || sections[0];
  sectionLinks.forEach((link, i) => {
    if (sections[i] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
window.addEventListener('pageshow', updateSection);

const viewer = document.querySelector('#viewer');
const award = document.querySelector('.zoom');
award.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return;
  event.preventDefault();
  viewer.querySelector('img').src = award.href;
  viewer.showModal();
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
