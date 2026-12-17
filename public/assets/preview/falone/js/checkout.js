// A demonstration only: nothing typed here is stored or sent.
import { findDress, findColour } from './catalogue.js';
import { readBag, writeBag } from './bag.js';
import { sizeText } from './message.js';
import { cat, bagCount } from './theme.js';

const $ = (s) => document.querySelector(s);
const form = $('[data-pay]');
let bag = readBag(cat);
const list = () => bag.map((l) => Object.assign(document.createElement('li'), {
  textContent: `${l.qty} x ${findDress(cat, l.dress).name} kaftan, ${findColour(cat, l.dress, l.colour).name}, ${sizeText(l)}`,
}));

function open() {
  bag = readBag(cat);
  if (!bag.length) { location.replace('/preview/falone/bag/'); return; }
  $('[data-form-wrap]').hidden = false;
  $('[data-summary]').replaceChildren(...list());
}
open();
// The bag can change in another tab while this form is open.
addEventListener('storage', () => { if ($('[data-done]').hidden) open(); });
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });

const RULES = {
  name: [(v) => v.length > 1, 'Enter your full name.'],
  phone: [(v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 9, 'Enter a phone number with at least 9 digits.'],
  town: [(v) => v.length > 1, 'Enter your delivery town.'],
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let bad = null;
  for (const [k, [ok, text]] of Object.entries(RULES)) {
    const input = form.elements[k]; const fine = ok(input.value.trim());
    const p = $(`[data-err="${k}"]`); p.textContent = fine ? '' : text; p.hidden = fine;
    if (fine) input.removeAttribute('aria-invalid'); else { input.setAttribute('aria-invalid', 'true'); bad ||= input; }
  }
  if (bad) { bad.focus(); return; }
  $('[data-done-list]').replaceChildren(...list());
  $('[data-done-to]').textContent = `For ${form.elements.name.value.trim()}, ${form.elements.town.value.trim()}. Chosen: ${form.elements.method.value}. No payment was taken.`;
  writeBag([]); bagCount([]); form.reset();
  $('[data-form-wrap]').hidden = true;
  $('[data-done]').hidden = false;
  $('[data-h]').textContent = 'Thank you';
  $('[data-h]').focus();
});
