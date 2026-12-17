import { findDress, colourOrFirst } from './catalogue.js';
import { addLine, readBag, writeBag, countPieces, MEASURES, MAX_QTY } from './bag.js';
import { cat, flood, showPhoto, smallPhoto, statusText, bagCount } from './theme.js';

const piece = document.querySelector('.piece');
const dress = findDress(cat, piece.dataset.dress);
const $ = (s) => piece.querySelector(s);
const form = $('[data-buy]'); const stage = $('[data-stage]'); const thumbs = $('[data-thumbs]'); const added = $('[data-added]');
const main = stage.querySelector('img');
let colour; let at = 0;

// ---- Photos ----
function view(i) {
  const n = colour.photos.length;
  at = (i + n) % n;
  showPhoto(main, colour.photos[at]);
  thumbs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === at));
}
stage.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return; // Alt+Left is the browser's Back
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (step) { e.preventDefault(); view(at + step); }
});
let startX = null;
main.draggable = false;
stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
stage.addEventListener('pointercancel', () => { startX = null; });
stage.addEventListener('pointerup', (e) => {
  if (startX !== null && Math.abs(e.clientX - startX) > 40) view(at + (e.clientX < startX ? 1 : -1));
  startX = null;
});
function drawThumbs() {
  const { photos } = colour;
  thumbs.replaceChildren(...(photos.length < 2 ? [] : photos.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Photo ${i + 1} of ${photos.length}`);
    b.setAttribute('aria-pressed', i === 0);
    b.append(Object.assign(new Image(), { src: smallPhoto(p.id), alt: '' }));
    b.addEventListener('click', () => view(i));
    return b;
  })));
}

// ---- Colour ----
function choose(slug) {
  const before = colour || dress.colours[0];
  colour = colourOrFirst(dress, slug);
  form.elements.colour.value = colour.slug;
  flood(document.body, colour);
  $('[data-name]').textContent = colour.name;
  $('[data-status]').textContent = statusText(colour);
  const made = colour.status === 'made-to-order';
  $('[data-preview-note]').hidden = !made;
  $('[data-custom]').hidden = !made;
  if (!made) $('[value="custom"]').checked = false;
  showMeasures();
  drawThumbs();
  if (colour !== before) view(0);
}
form.querySelectorAll('[name="colour"]').forEach((r) => r.addEventListener('change', () => {
  choose(r.value);
  history.replaceState(null, '', `?colour=${r.value}`);
  added.textContent = '';
}));

// ---- Size and measurements ----
function showMeasures() { $('[data-measures]').hidden = form.elements.size.value !== 'custom'; }
function error(name, text = '') {
  const p = $(`[data-err="${name}"]`); p.textContent = text; p.hidden = !text;
  const input = form.elements[name];
  if (input instanceof HTMLInputElement) { if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
}
form.querySelectorAll('[name="size"]').forEach((r) => r.addEventListener('change', () => { showMeasures(); error('size'); }));

// Going Back, the browser may restore the chosen size after this script has run.
addEventListener('pageshow', showMeasures);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  showMeasures();
  added.textContent = '';
  const bad = [];
  const size = form.elements.size.value;
  error('size', size ? '' : 'Choose a size.');
  if (!size) bad.push($('[name="size"]'));
  let measurements = null;
  if (size === 'custom') {
    measurements = {};
    for (const [k, lo, hi] of MEASURES) {
      const typed = form.elements[k].value.trim().replace(',', '.').replace(/\s*cm$/i, '');
      const v = typed ? Number(typed) : NaN;
      const ok = v >= lo && v <= hi;
      error(k, ok ? '' : `Enter your ${k} in cm, between ${lo} and ${hi}.`);
      if (ok) measurements[k] = v; else bad.push(form.elements[k]);
    }
  }
  if (bad.length) { bad[0].focus(); return; }
  const before = readBag(cat);
  const bag = addLine(before, { dress: dress.slug, colour: colour.slug, size, measurements, qty: Number(form.elements.qty.value) });
  if (!writeBag(bag)) { added.textContent = 'Your browser is blocking storage, so the bag cannot be kept.'; return; }
  bagCount(bag);
  const link = Object.assign(document.createElement('a'), { href: '/preview/falone/bag/', textContent: 'View bag' });
  const full = countPieces(bag) - countPieces(before) < Number(form.elements.qty.value);
  added.replaceChildren(full ? `Your bag now has ${MAX_QTY} of this piece, the most you can add. ` : `${dress.name} in ${colour.name} added. `, link);
});

choose(new URLSearchParams(location.search).get('colour'));
