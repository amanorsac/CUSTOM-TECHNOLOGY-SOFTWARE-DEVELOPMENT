// Shared by every page: the menu, the bag count, reveals, and flooding an element with a dress colour.
import { pageData } from './catalogue.js';
import { readBag, countPieces } from './bag.js';

export const cat = pageData();
export const still = matchMedia('(prefers-reduced-motion: reduce)');
const IMG = '/assets/preview/falone/img';

export function flood(el, colour) {
  for (const k of ['bg', 'ink', 'fade']) el.style.setProperty(`--${k}`, colour[k]);
}
export const statusText = (c) => (c.status === 'ready' ? 'Ready now' : 'Made to order');
// Made-to-order photos are colour previews, not photos of a finished dress.
export const statusNote = (c) => (c.status === 'ready' ? 'Ready now' : 'Made to order, colour preview');
export const smallPhoto = (id) => `${IMG}/${id}-${cat.widths[id][0]}.webp`;

// Points an <img> at another photo, fading it in once it has loaded. Only the latest request wins.
const latest = new WeakMap();
export function showPhoto(img, photo) {
  const next = new Image();
  latest.set(img, next);
  next.sizes = img.sizes;
  next.srcset = cat.widths[photo.id].map((w) => `${IMG}/${photo.id}-${w}.webp ${w}w`).join(', ');
  next.src = smallPhoto(photo.id);
  const swap = () => {
    if (latest.get(img) !== next) return;
    img.srcset = next.srcset; img.src = next.src; img.alt = photo.alt;
    if (!still.matches) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
  };
  next.decode().then(swap, swap);
}

export function bagCount(bag = readBag(cat)) {
  for (const el of document.querySelectorAll('[data-bag-count]')) el.textContent = countPieces(bag);
}
bagCount();
addEventListener('storage', () => bagCount());
addEventListener('pageshow', (e) => { if (e.persisted) bagCount(); });

const menu = document.querySelector('.menu');
const setMenu = (open) => { menu.setAttribute('aria-expanded', open); document.body.classList.toggle('menu-open', open); };
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menu.focus(); }
});

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.rise, .chapter-satin').forEach((el) => seen.observe(el));
