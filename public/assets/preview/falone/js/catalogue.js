// Looking things up in the catalogue (data/catalogue.json, printed into each page).
export const findDress = (cat, slug) => cat.dresses.find((d) => d.slug === slug);
export const findColour = (cat, dress, colour) => findDress(cat, dress)?.colours.find((c) => c.slug === colour);
export const colourOrFirst = (dress, slug) => dress.colours.find((c) => c.slug === slug) || dress.colours[0];
export const pageData = () => JSON.parse(document.getElementById('falone-data').textContent);

const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
// WCAG contrast ratio between two #RRGGBB colours.
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
