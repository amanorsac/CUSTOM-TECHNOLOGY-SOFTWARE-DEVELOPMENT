import { findDress, findColour } from './catalogue.js';
import { readBag, writeBag, setQty, removeLine, countPieces, MAX_QTY } from './bag.js';
import { orderMessage, whatsappUrl, sizeText } from './message.js';
import { cat, bagCount, smallPhoto, statusText } from './theme.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const rowAt = (i) => $('[data-lines]').children[i];
let bag = readBag(cat);

function row(l, i) {
  const c = findColour(cat, l.dress, l.colour);
  const name = `${findDress(cat, l.dress).name} kaftan, ${c.name}`;
  const size = sizeText(l);
  const qty = el('select', { ariaLabel: `Quantity, ${name}` }, ...Array.from({ length: MAX_QTY }, (_, n) => el('option', { textContent: n + 1 })));
  qty.value = l.qty;
  qty.addEventListener('change', () => {
    update(setQty(bag, i, Number(qty.value)), `${name}: quantity ${qty.value}.`);
    rowAt(i).querySelector('select').focus();
  });
  const remove = el('button', { type: 'button', className: 'link', textContent: 'Remove', ariaLabel: `Remove ${name}` });
  remove.addEventListener('click', () => {
    update(removeLine(bag, i), `${name} removed.`);
    (rowAt(Math.min(i, bag.length - 1))?.querySelector('.link') || $('[data-empty] a')).focus();
  });
  const li = el('li', {},
    el('img', { src: smallPhoto(c.photos[0].id), alt: '', width: 128, height: 176 }),
    el('div', {}, el('h2', { textContent: name }), el('p', { textContent: statusText(c) }),
      el('p', { textContent: size[0].toUpperCase() + size.slice(1) }), el('div', { className: 'line-do' }, qty, remove)));
  li.style.setProperty('--line', c.bg);
  return li;
}
function draw() {
  const n = countPieces(bag);
  $('[data-empty]').hidden = n > 0;
  $('[data-full]').hidden = !n;
  $('[data-lines]').replaceChildren(...bag.map(row));
  $('[data-pieces]').textContent = `${n} ${n === 1 ? 'piece' : 'pieces'}`;
  $('[data-text]').textContent = orderMessage(cat, bag);
  bagCount(bag);
}
function update(next, say) { bag = next; writeBag(bag); draw(); $('[data-say]').textContent = say; }
function reload() { bag = readBag(cat); draw(); }

$('[data-wa]').addEventListener('click', () => {
  const url = whatsappUrl(document.body.dataset.whatsapp, orderMessage(cat, bag));
  if (url) { window.open(url, '_blank', 'noopener'); return; }
  $('[data-msg]').hidden = false;
  $('[data-msg-h]').focus();
});
$('[data-copy]').addEventListener('click', async ({ currentTarget: b }) => {
  try {
    await navigator.clipboard.writeText($('[data-text]').textContent);
    b.textContent = 'Copied'; $('[data-say]').textContent = 'Message copied.';
  } catch {
    getSelection().selectAllChildren($('[data-text]'));
    b.textContent = 'Selected. Now copy it';
  }
  setTimeout(() => { b.textContent = 'Copy message'; }, 2500);
});
addEventListener('pageshow', (e) => { if (e.persisted) reload(); });
addEventListener('storage', reload);
draw();
