// The bag: a list of { dress, colour, size, measurements, qty }. size is a catalogue size or "custom".
import { findColour } from './catalogue.js';

export const KEY = 'falone-bag';
export const MAX_QTY = 5;
export const MEASURES = [['bust', 60, 180], ['hips', 60, 200], ['height', 120, 220]]; // name, least, most (cm)

const clamp = (n) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1));
const id = (l) => JSON.stringify([l.dress, l.colour, l.size, l.measurements && MEASURES.map(([m]) => l.measurements[m])]);

export function addLine(bag, line) {
  const i = bag.findIndex((l) => id(l) === id(line));
  if (i < 0) return [...bag, { ...line, qty: clamp(line.qty) }];
  return setQty(bag, i, bag[i].qty + line.qty);
}
export const setQty = (bag, i, qty) => bag.map((l, j) => (j === i ? { ...l, qty: clamp(qty) } : l));
export const removeLine = (bag, i) => bag.filter((_, j) => j !== i);
export const countPieces = (bag) => bag.reduce((n, l) => n + l.qty, 0);

export const validMeasurements = (m) => !!m && MEASURES.every(([k, lo, hi]) => Number.isFinite(m[k]) && m[k] >= lo && m[k] <= hi);

function valid(cat, l) {
  if (!l || typeof l !== 'object' || !Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) return false;
  const colour = findColour(cat, l.dress, l.colour);
  if (!colour) return false;
  if (l.size === 'custom') return colour.status === 'made-to-order' && validMeasurements(l.measurements);
  return cat.sizes.includes(l.size);
}

const browserStorage = () => { try { return window.localStorage; } catch { return null; } };

// Anything unreadable, or no longer in the catalogue, is dropped.
export function readBag(cat, storage = browserStorage()) {
  try {
    const list = JSON.parse(storage.getItem(KEY));
    return Array.isArray(list) ? list.filter((l) => valid(cat, l)) : [];
  } catch { return []; }
}
export function writeBag(bag, storage = browserStorage()) {
  try { storage.setItem(KEY, JSON.stringify(bag)); return true; } catch { return false; }
}
