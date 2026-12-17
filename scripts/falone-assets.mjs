// Builds the FALONE draft's images: node scripts/falone-assets.mjs <dir with src/*.jpg and cut/*.png>
// src/ holds the Drive photos (named by folder and position); cut/ comes from falone-cutout.mjs.
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.argv[2];
if (!dir) throw new Error('usage: falone-assets.mjs <source-dir>');
const OUT = 'public/assets/preview/falone/img';
mkdirSync(OUT, { recursive: true });

// name: [source, left, top, height], as fractions of the photo. Every crop is 2:3.
// Height .84 from the top stops just above the watermark; height 1 keeps the whole photo, watermark included.
const CROPS = {
  'ombre-purple-1': ['mall010', 0.03, 0, 0.84], 'ombre-purple-2': ['mall001', 0.13, 0, 0.84], 'ombre-purple-full': ['mall010', 0, 0, 1],
  'ombre-rust-1': ['mall022', 0.16, 0, 0.84], 'ombre-rust-2': ['mall019', 0.07, 0, 0.84], 'ombre-rust-3': ['mall017', 0.2, 0, 0.84], 'ombre-rust-full': ['mall019', 0, 0, 1],
  'ombre-pair': ['mall014', 0, 0, 1],
  'ombre-green-1': ['gpt016', 0.05, 0, 0.84], 'ombre-green-full': ['gpt016', 0, 0, 1],
  'ombre-blue-1': ['gpt020', 0.12, 0, 0.84], 'ombre-blue-full': ['gpt020', 0, 0, 1],
  'ombre-red-1': ['gpt011', 0.08, 0, 0.94],
  'ombre-burgundy-cream-1': ['gpt024', 0.08, 0, 1], 'ombre-cream-burgundy-1': ['gpt021', 0.08, 0, 1],
  'ombre-pink-red-1': ['gpt025', 0.05, 0, 0.84], 'ombre-pink-red-full': ['gpt025', 0, 0, 1],
  'ombre-charcoal-1': ['gpt026', 0.05, 0, 0.84], 'ombre-charcoal-full': ['gpt026', 0, 0, 1],
  'satin-sky-1': ['mall028', 0.25, 0, 0.84], 'satin-sky-2': ['mall032', 0.2, 0, 0.84], 'satin-sky-full': ['mall054', 0, 0, 1],
  'satin-magenta-1': ['mall043', 0.1, 0, 0.84], 'satin-magenta-2': ['mall046', 0.05, 0, 0.84], 'satin-magenta-3': ['mall063', 0.25, 0, 0.84], 'satin-magenta-full': ['mall061', 0, 0, 1],
  'satin-pair': ['mall058', 0.13, 0, 0.84],
  'satin-soft-pink-1': ['gpt023', 0.13, 0, 0.84], 'satin-soft-pink-full': ['gpt023', 0, 0, 1],
  'satin-hot-pink-1': ['gpt029', 0.13, 0, 0.84], 'satin-hot-pink-full': ['gpt029', 0, 0, 1],
  'satin-black-1': ['gpt012', 0.38, 0.02, 0.69], 'satin-white-1': ['gpt012', 0, 0, 0.82], 'satin-bw-full': ['gpt012', 0, 0, 1],
  'lace-mustard-1': ['mall066', 0.14, 0, 0.84], 'lace-mustard-2': ['mall064', 0.13, 0, 0.84], 'lace-mustard-full': ['mall083', 0, 0, 1],
  'lace-olive-1': ['mall101', 0.05, 0, 0.84], 'lace-olive-2': ['mall070', 0.13, 0, 0.84], 'lace-olive-3': ['mall088', 0.25, 0, 0.84], 'lace-olive-full': ['mall101', 0, 0, 1],
  'lace-pair': ['mall110', 0, 0, 1],
  'lace-black-1': ['gpt027', 0.08, 0, 0.84], 'lace-black-2': ['gpt010', 0.19, 0, 0.84],
  'lace-white-1': ['gpt015', 0.17, 0, 0.84], 'lace-white-2': ['gpt030', 0.12, 0, 0.84],
};
const LARGE = new Set(['ombre-purple-1', 'ombre-rust-1', 'satin-magenta-1', 'satin-sky-1', 'lace-olive-1', 'lace-mustard-1']);
const manifest = {};

for (const [name, [src, l, t, h]] of Object.entries(CROPS)) {
  const file = `${dir}/src/${src}.jpg`;
  const { width: W, height: H } = await sharp(file).metadata();
  const height = Math.round(H * h); const width = Math.min(Math.round(height * 2 / 3), W);
  const left = Math.min(Math.round(W * l), W - width);
  const region = { left, top: Math.min(Math.round(H * t), H - height), width, height };
  const widths = [...new Set([640, 1200, ...(LARGE.has(name) ? [1800] : [])].map((w) => Math.min(w, width)))];
  for (const w of widths) await sharp(file).extract(region).resize({ width: w }).webp({ quality: 78, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`);
  manifest[name] = { widths, ratio: '2 / 3' };
}

// The handrail around her fingers, traced on the 1800 x 2400 cut-out.
const RAIL = `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="2400"><rect width="1800" height="2400" fill="#000"/><g fill="#fff">
<path d="M130 1140 185 1146 229 1174 229 1186 250 1187 244 1192 230 1201 235 1207 258 1204 278 1191 296 1179 322 1168 332 1171 312 1181 300 1196 284 1212 271 1224 261 1236 262 1250 130 1250Z"/>
<path d="M264 1242 288 1228 304 1215 318 1201 345 1191 370 1178 384 1180 386 1194 371 1209 340 1226 300 1246Z"/></g></svg>`;
const rail = await sharp(Buffer.from(RAIL)).blur(0.8).extractChannel(0).raw().toBuffer();

// Opening figures. Olive: clear the white wall seen through the lace, and the handrail under the hand.
for (const [name, src] of [['cut-rust', '022'], ['cut-magenta', '043'], ['cut-olive', '101']]) {
  const { data, info } = await sharp(`${dir}/cut/${src}.png`).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  if (src === '101') {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; const fx = x / W; const fy = y / H;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const hi = Math.max(r, g, b); const lo = Math.min(r, g, b); const lum = (r + g + b) / 3;
      const lace = fy > 0.4 && fy < 0.83 && (fx < 0.45 || fx > 0.6) && !(x < 400 && y < 1262) && !(x < 500 && y < 1205);
      const hairEdge = y > 400 && y < 690 && (x < 760 || (x > 1040 && y < 645));
      if ((lace || hairEdge) && hi - lo < 60 && lum > 70) data[i + 3] = Math.min(data[i + 3], Math.max(0, 255 - (lum - 70) * 2.6));
      data[i + 3] = Math.round(data[i + 3] * (1 - rail[y * W + x] / 255));
    }
  }
  const cut = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
  const trimmed = await sharp(cut).trim({ background: '#00000000', threshold: 12 }).png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const widths = [];
  for (const h of [1000, 1700]) {
    const r = await sharp(trimmed).resize({ height: h, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(`${OUT}/${name}-${h}.webp`);
    widths.push([h, r.width, r.height]);
  }
  manifest[name] = { heights: widths, ratio: `${meta.width} / ${meta.height}` };
}
writeFileSync(`${OUT}/manifest.json`, JSON.stringify(manifest, null, 1) + '\n');
console.log(Object.keys(manifest).length, 'images');
