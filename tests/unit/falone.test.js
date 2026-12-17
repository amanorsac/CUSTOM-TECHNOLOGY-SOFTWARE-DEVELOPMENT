import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { findDress, findColour, colourOrFirst, contrast } from '../../public/assets/preview/falone/js/catalogue.js';
import { addLine, setQty, removeLine, countPieces, readBag, writeBag, MAX_QTY } from '../../public/assets/preview/falone/js/bag.js';
import { orderMessage, whatsappUrl } from '../../public/assets/preview/falone/js/message.js';
import { renderPages } from '../../scripts/falone-pages.mjs';

const ROOT = 'public/assets/preview/falone';
const cat = JSON.parse(readFileSync(`${ROOT}/data/catalogue.json`, 'utf8'));
const manifest = JSON.parse(readFileSync(`${ROOT}/img/manifest.json`, 'utf8'));
const line = (o = {}) => ({ dress: 'ombre', colour: 'purple', size: 'M', measurements: null, qty: 1, ...o });
const store = (value) => ({ v: value, getItem() { return this.v; }, setItem(k, v) { this.v = v; } });

describe('catalogue', () => {
  const all = cat.dresses.flatMap((d) => d.colours.map((c) => ({ d, c })));
  it('has three dresses and 19 colours, 6 of them ready', () => {
    expect(cat.dresses.map((d) => [d.slug, d.colours.length])).toEqual([['ombre', 9], ['satin', 6], ['lace', 4]]);
    expect(all.filter(({ c }) => c.status === 'ready')).toHaveLength(6);
  });
  it('gives every colour readable text and photos that exist, with alt text', () => {
    for (const { d, c } of all) {
      expect(contrast(c.bg, c.ink), `${d.slug} ${c.slug}`).toBeGreaterThanOrEqual(4.5);
      expect(['ready', 'made-to-order']).toContain(c.status);
      expect(c.photos.length).toBeGreaterThan(0);
      for (const p of c.photos) {
        expect(p.alt).toBeTruthy();
        for (const w of manifest[p.id].widths) expect(existsSync(`${ROOT}/img/${p.id}-${w}.webp`)).toBe(true);
      }
    }
  });
  it('calls the images made in the gpt folder colour previews, and shoot photos not', () => {
    for (const { c } of all) for (const p of c.photos) {
      expect(p.alt.startsWith('Colour preview')).toBe(c.status === 'made-to-order');
      const source = readFileSync('scripts/falone-assets.mjs', 'utf8').match(new RegExp(`'${p.id}': \\['([^']+)'`))[1];
      expect(source.startsWith('gpt'), p.id).toBe(c.status === 'made-to-order');
    }
  });
  it('falls back to the first colour', () => {
    const lace = findDress(cat, 'lace');
    expect(colourOrFirst(lace, 'olive').slug).toBe('olive');
    expect(colourOrFirst(lace, 'tartan').slug).toBe('mustard');
    expect(colourOrFirst(lace, null).slug).toBe('mustard');
    expect(findColour(cat, 'ombre', 'nope')).toBeUndefined();
  });
});

describe('bag', () => {
  it('merges the same piece, and keeps other sizes and measurements apart', () => {
    let b = addLine([], line());
    b = addLine(b, line({ qty: 2 }));
    expect(b).toEqual([line({ qty: 3 })]);
    b = addLine(b, line({ size: 'L' }));
    b = addLine(b, line({ colour: 'green', size: 'custom', measurements: { bust: 98, hips: 104, height: 168 } }));
    b = addLine(b, line({ colour: 'green', size: 'custom', measurements: { bust: 90, hips: 104, height: 168 } }));
    expect(b).toHaveLength(4);
    expect(countPieces(b)).toBe(6);
  });
  it('caps quantities, and removes lines', () => {
    let b = addLine([line({ qty: 4 })], line({ qty: 4 }));
    expect(b[0].qty).toBe(MAX_QTY);
    b = setQty(b, 0, 99); expect(b[0].qty).toBe(5);
    b = setQty(b, 0, 0); expect(b[0].qty).toBe(1);
    expect(removeLine(b, 0)).toEqual([]);
  });
  it('survives corrupt, stale and blocked storage', () => {
    for (const bad of [null, '', '{', '"x"', '{"a":1}', '[null,3]']) expect(readBag(cat, store(bad))).toEqual([]);
    const stale = [line(), line({ colour: 'gone' }), line({ dress: 'coat' }), line({ size: 'XXS' }), line({ qty: 'two' }), line({ size: 'custom' })];
    expect(readBag(cat, store(JSON.stringify(stale)))).toEqual([line()]);
    const blocked = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
    expect(readBag(cat, blocked)).toEqual([]);
    expect(writeBag([line()], blocked)).toBe(false);
  });
  it('round-trips', () => {
    const s = store(null);
    expect(writeBag([line()], s)).toBe(true);
    expect(readBag(cat, s)).toEqual([line()]);
  });
});

describe('WhatsApp message', () => {
  const bag = [line(), line({ dress: 'lace', colour: 'black', size: 'custom', measurements: { bust: 98, hips: 104, height: 168 }, qty: 2 })];
  const text = "Hello FALONE Couture, I'd like to order:\n1 x Ombré kaftan, Purple, size M\n2 x Lace kaftan, Black (made to order), my measurements: bust 98, hips 104, height 168 cm\nPlease confirm the price and delivery.";
  it('lists the order without prices', () => expect(orderMessage(cat, bag)).toBe(text));
  it('links only when a number is set', () => {
    expect(whatsappUrl('', text)).toBeNull();
    expect(whatsappUrl('+233 20 000 0000', text)).toBe(`https://wa.me/233200000000?text=${encodeURIComponent(text)}`);
  });
});

describe('pages', () => {
  const pages = renderPages(cat, manifest);
  it('are built from the current catalogue (run: node scripts/falone-build.mjs)', () => {
    expect(Object.keys(pages)).toHaveLength(7);
    for (const [file, html] of Object.entries(pages)) expect(readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === html, file).toBe(true);
  });
  it('show no prices and stay out of search', () => {
    for (const html of Object.values(pages)) {
      expect(html).not.toMatch(/GH₵|GHS|\$\d|subtotal/i);
      expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
      expect(html.match(/<h1/g)).toHaveLength(1);
    }
  });
});
