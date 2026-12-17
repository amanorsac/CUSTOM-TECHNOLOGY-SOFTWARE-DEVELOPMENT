import './theme.js';

const form = document.querySelector('[data-filters]');
const racks = [...document.querySelectorAll('[data-rack]')];
const KEYS = ['collection', 'status', 'family'];

// Sets a filter, falling back to "All" for a value that isn't offered.
function set(name, value) {
  const el = form.elements[name];
  if (el instanceof RadioNodeList) { ([...el].find((r) => r.value === value) || el[0]).checked = true; return; }
  el.value = value;
  if (el.selectedIndex < 0) el.value = '';
}
function apply() {
  const want = Object.fromEntries(KEYS.map((k) => [k, form.elements[k].value]));
  let n = 0;
  for (const rack of racks) {
    let here = 0;
    for (const card of rack.querySelectorAll('.card')) {
      card.hidden = !((!want.collection || rack.dataset.rack === want.collection)
        && (!want.status || card.dataset.status === want.status)
        && (!want.family || card.dataset.family === want.family));
      if (!card.hidden) here += 1;
    }
    rack.hidden = !here; n += here;
  }
  document.querySelector('[data-none]').hidden = n > 0;
  document.querySelector('[data-count]').textContent = `${n} ${n === 1 ? 'piece' : 'pieces'}`;
  return want;
}
const keep = (q) => history.replaceState(null, '', `${location.pathname}${q ? `?${q}` : ''}`);

form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('change', () => keep(new URLSearchParams(Object.entries(apply()).filter(([, v]) => v)).toString()));
document.querySelector('[data-clear]').addEventListener('click', () => {
  KEYS.forEach((k) => set(k, '')); apply(); keep('');
  form.elements.collection[0].focus();
});
const q = new URLSearchParams(location.search);
KEYS.forEach((k) => set(k, q.get(k) || ''));
apply();
