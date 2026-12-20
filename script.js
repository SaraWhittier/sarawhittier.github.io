// Navigation. Without JavaScript the links stay visible, even on small screens.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
document.body.classList.add('enhanced');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// Each group has the same name as its filter button.
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-tags]');
if (filters.length) {
  function filterCards() {
    const hash = location.hash.slice(1);
    const active = [...filters].some(button => button.dataset.filter === hash) ? hash : 'all';
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === active));
    document.querySelectorAll('[data-group]').forEach(group => {
      group.hidden = active !== 'all' && group.dataset.group !== active;
    });
    let count = 0;
    cards.forEach(card => {
      card.hidden = active !== 'all' && !card.dataset.tags.split(' ').includes(active);
      if (!card.hidden) count++;
    });
    document.querySelector('#count').textContent = count + (count === 1 ? ' project' : ' projects');
  }
  filters.forEach(button => button.addEventListener('click', () => {
    location.hash = button.dataset.filter;
    filterCards();
  }));
  window.addEventListener('hashchange', filterCards);
  filterCards();
}

// The arrows change the home page image only when someone presses them.
const landscape = document.querySelector('#landscape');
if (landscape) {
  const scenes = [
    ['sara/backpacking.webp', 'Sara Whittier backpacking beside a pond'],
    ['work/beach.webp', 'Cabretta Island Beach'],
    ['work/opes.webp', 'OPES Site'],
    ['work/river.webp', 'Satilla River']
  ];
  let current = 0;
  document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.slide) + scenes.length) % scenes.length;
      const [image, label] = scenes[current];
      landscape.src = 'assets/' + image;
      landscape.alt = label;
      document.querySelector('#slide-number').textContent = String(current + 1).padStart(2, '0');
      document.querySelector('#scene-name').textContent = label;
    });
  });
}

// The gallery opens a native dialog with Escape and arrow-key support.
const viewer = document.querySelector('dialog');
if (viewer) {
  let photos = [];
  let selected;
  function showPhoto(index) {
    selected = (index + photos.length) % photos.length;
    const link = photos[selected];
    const image = new Image();
    viewer.querySelector('.full').replaceChildren(image);
    image.src = link.href;
    const description = link.querySelector('img').alt;
    const caption = link.textContent.replace('↗', '').trim() || description;
    image.alt = description || caption;
    viewer.querySelector('.full').href = link.href;
    const position = photos.length > 1 ? (selected + 1) + ' / ' + photos.length + ' · ' : '';
    viewer.querySelector('p').textContent = position + caption;
  }
  document.querySelectorAll('.photo').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    photos = [...link.parentElement.querySelectorAll('.photo')];
    showPhoto(photos.indexOf(link));
    viewer.querySelectorAll('.previous, .next').forEach(button => button.hidden = photos.length < 2);
    viewer.showModal();
  }));
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.querySelector('.previous').onclick = () => showPhoto(selected - 1);
  viewer.querySelector('.next').onclick = () => showPhoto(selected + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(selected - 1);
    if (event.key === 'ArrowRight') showPhoto(selected + 1);
  });
}

// Project media only appears when you add files in media.js.
// Every slide remains readable as ordinary HTML if JavaScript is turned off.
const media = document.querySelector('#media');
if (media && typeof projectMedia !== 'undefined') {
  const files = projectMedia[media.dataset.project] || [];
  if (files.length) {
    media.hidden = false;
    media.classList.add('deck');
    media.setAttribute('data-deck', '');
    media.setAttribute('aria-label', 'Samples');
    media.innerHTML = '<h2>Samples</h2><div aria-live="polite"></div>';
    files.forEach(([filename, caption]) => {
      const slide = document.createElement('figure');
      slide.className = 'slide';
      const full = document.createElement('a');
      full.href = 'assets/' + filename;
      full.target = '_blank';
      full.rel = 'noopener';
      const image = new Image();
      image.alt = caption + ' (opens full size)';
      image.src = full.href;
      full.append(image);
      const label = document.createElement('figcaption');
      label.textContent = caption;
      slide.append(full, label);
      media.querySelector('div').append(slide);
    });
  }
}

// Additional sample carousels for each project.
document.querySelectorAll('[data-deck]').forEach(deck => {
  const slides = deck.querySelectorAll('.slide');
  if (slides.length < 2) return;
  let current = 0;
  const bar = document.createElement('div');
  bar.className = 'deck-controls';
  bar.innerHTML = '<button type="button">← Previous</button><span></span><button type="button">Next →</button>';
  bar.querySelector('span').setAttribute('aria-live', 'polite');
  deck.append(bar);
  function showSlide(number) {
    current = (number + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = current !== i; });
    bar.querySelector('span').textContent = (current + 1) + ' of ' + slides.length;
  }
  const [previous, next] = bar.querySelectorAll('button');
  previous.onclick = () => showSlide(current - 1);
  next.onclick = () => showSlide(current + 1);
  deck.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showSlide(current + 1);
    if (event.key === 'ArrowLeft') showSlide(current - 1);
  });
  showSlide(0);
});

// Open the corresponding course when a link points to a course ID.
function revealCourse() {
  const course = document.getElementById(location.hash.slice(1));
  if (course?.matches('.course-group details')) {
    course.open = true;
    course.scrollIntoView({block: 'start'});
  }
}
window.addEventListener('hashchange', revealCourse);
revealCourse();
