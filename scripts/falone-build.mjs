// Builds the FALONE Couture draft's seven pages from its catalogue: node scripts/falone-build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderPages } from './falone-pages.mjs';

const read = (f) => JSON.parse(readFileSync(`public/assets/preview/falone/${f}`, 'utf8'));
for (const [file, html] of Object.entries(renderPages(read('data/catalogue.json'), read('img/manifest.json')))) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(file);
}
