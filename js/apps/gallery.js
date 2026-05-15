import { ASSETS } from '../paths.js';

const SLIDE_SVGS = [
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect fill='%23121820' width='640' height='480'/%3E%3Crect fill='%231a2430' x='60' y='50' width='520' height='360' opacity='0.5'/%3E%3Ctext x='320' y='420' fill='%236a7585' font-family='Tahoma' font-size='14' text-anchor='middle'%3E02:14 AM%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect fill='%230e141c' width='640' height='480'/%3E%3Crect fill='%23182230' x='80' y='70' width='480' height='320' opacity='0.4'/%3E%3Ctext x='320' y='420' fill='%236a7585' font-family='Tahoma' font-size='14' text-anchor='middle'%3Elate night%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect fill='%23101a24' width='640' height='480'/%3E%3Crect fill='%23202838' x='100' y='90' width='440' height='300' opacity='0.35'/%3E%3Ctext x='320' y='420' fill='%236a7585' font-family='Tahoma' font-size='14' text-anchor='middle'%3Ememory fragment%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect fill='%230c1018' width='640' height='480'/%3E%3Crect fill='%23141822' x='70' y='60' width='500' height='340' opacity='0.3'/%3E%3Ctext x='320' y='420' fill='%236a7585' font-family='Tahoma' font-size='14' text-anchor='middle'%3Earchived%3C/text%3E%3C/svg%3E",
];

const CAPTIONS = ['02:14 AM', 'late night', 'memory fragment', 'archived'];

const SLIDES = ASSETS.screenshots.map((src, i) => ({
  src,
  caption: CAPTIONS[i],
  fallback: SLIDE_SVGS[i],
}));

let intervalId = null;
let index = 0;

function showSlide(slidesEl, captionEl, i) {
  const slides = slidesEl.querySelectorAll('.gallery-slide');
  slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
  captionEl.textContent = SLIDES[i].caption;
}

export function initGallery(slidesEl, captionEl) {
  slidesEl.innerHTML = '';
  SLIDES.forEach((slide, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-slide' + (i === 0 ? ' active' : '');
    const img = document.createElement('img');
    img.src = slide.src;
    img.alt = '';
    img.draggable = false;
    img.addEventListener('error', () => {
      img.src = slide.fallback;
    });
    div.appendChild(img);
    slidesEl.appendChild(div);
  });
  captionEl.textContent = SLIDES[0].caption;
}

export function startGallery(slidesEl, captionEl) {
  stopGallery();
  index = 0;
  showSlide(slidesEl, captionEl, 0);

  intervalId = setInterval(() => {
    index = (index + 1) % SLIDES.length;
    showSlide(slidesEl, captionEl, index);
  }, 7000);
}

export function stopGallery() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
