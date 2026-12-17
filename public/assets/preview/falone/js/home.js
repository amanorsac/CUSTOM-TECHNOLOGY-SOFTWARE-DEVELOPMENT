import { findDress, colourOrFirst } from './catalogue.js';
import { cat, still, flood, showPhoto, statusNote } from './theme.js';

// ---- The opening: three dresses, each on its own colour ----
const all = (s) => [...document.querySelectorAll(`.open ${s}`)];
const floods = all('[data-flood]'); const figs = all('[data-fig]'); const picks = all('[data-pick]');
const [pause] = all('[data-pause]');
let at = 0; let timer = 0; let playing = !still.matches;

function show(i) {
  if (i === at) return;
  floods.forEach((f, j) => { f.classList.toggle('was', j === at); f.classList.toggle('on', j === i); });
  figs.forEach((f, j) => {
    f.classList.toggle('on', j === i);
    if (j === i) f.removeAttribute('aria-hidden'); else f.setAttribute('aria-hidden', 'true');
  });
  picks.forEach((p, j) => p.setAttribute('aria-pressed', j === i));
  at = i;
}
function run() {
  clearInterval(timer);
  pause.textContent = playing ? 'Pause' : 'Play';
  if (playing) timer = setInterval(() => { if (!document.hidden) show((at + 1) % floods.length); }, 6000);
}
picks.forEach((p, i) => p.addEventListener('click', () => { playing = false; show(i); run(); }));
pause.addEventListener('click', () => { playing = !playing; run(); });
still.addEventListener('change', () => { if (still.matches) { playing = false; run(); } });
run();

// On phones the headline sits below the header, however tall the visitor's text size makes it.
const header = document.querySelector('.top');
new ResizeObserver(() => {
  if (!document.body.classList.contains('menu-open')) document.querySelector('.open').style.setProperty('--top', `${header.offsetHeight}px`);
}).observe(header);

// ---- The three chapters ----
for (const el of document.querySelectorAll('.chapter')) {
  const dress = findDress(cat, el.dataset.dress);
  const img = el.querySelector('.chapter-photo img');
  const buttons = el.querySelectorAll('[data-set]');
  buttons.forEach((b) => b.addEventListener('click', () => {
    const c = colourOrFirst(dress, b.dataset.set);
    el.dataset.chosen = '';
    flood(el, c);
    buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
    el.querySelector('[data-name]').textContent = c.name;
    el.querySelector('[data-status]').textContent = statusNote(c);
    el.querySelector('[data-link]').href = `/preview/falone/${dress.slug}/?colour=${c.slug}`;
    showPhoto(img, c.photos[0]);
  }));
}

// Ombré: the section fades from purple to rust as it scrolls by, until a colour is chosen.
const fade = document.querySelector('.chapter-ombre');
const [from, to] = ['purple', 'rust'].map((s) => colourOrFirst(findDress(cat, 'ombre'), s).bg);
let queued = false;
function paint() {
  queued = false;
  if (still.matches || 'chosen' in fade.dataset) return;
  const r = fade.getBoundingClientRect();
  const p = Math.round(Math.min(1, Math.max(0, -r.top / (r.height * 0.8))) * 100);
  fade.style.setProperty('--bg', p ? `color-mix(in srgb, ${to} ${p}%, ${from})` : from);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
paint();
