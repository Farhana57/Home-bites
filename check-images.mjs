import fs from 'fs';
import path from 'path';

const prodDir = path.join('public', 'images', 'products');
const existing = new Set(
  fs.readdirSync(prodDir).map((f) => path.parse(f).name.toLowerCase())
);

const txt = fs.readFileSync('src/data/catalog.js', 'utf8');
const allMatches = [...txt.matchAll(/['"]([a-z0-9]+(?:-[a-z0-9]+)+)['"]/gi)].map((m) => m[1]);
const unique = [...new Set(allMatches)];

console.log('Existing product images:', existing.size);
console.log('Total kebab-case strings in catalog.js:', unique.length);
console.log('Strings NOT matching existing 42 files:');
console.log(unique.filter((x) => !existing.has(x.toLowerCase())));
