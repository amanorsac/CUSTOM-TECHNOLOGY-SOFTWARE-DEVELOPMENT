// The order as a WhatsApp message.
import { findDress, findColour } from './catalogue.js';

export function sizeText(l) {
  if (l.size !== 'custom') return `size ${l.size}`;
  const m = l.measurements;
  return `my measurements: bust ${m.bust}, hips ${m.hips}, height ${m.height} cm`;
}
export function orderMessage(cat, bag) {
  const lines = bag.map((l) => {
    const colour = findColour(cat, l.dress, l.colour);
    const made = colour.status === 'made-to-order' ? ' (made to order)' : '';
    return `${l.qty} x ${findDress(cat, l.dress).name} kaftan, ${colour.name}${made}, ${sizeText(l)}`;
  });
  return ["Hello FALONE Couture, I'd like to order:", ...lines, 'Please confirm the price and delivery.'].join('\n');
}
export function whatsappUrl(number, text) {
  const digits = String(number || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : null;
}
