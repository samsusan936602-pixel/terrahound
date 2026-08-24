import fs from 'fs';
const path = 'lib/data/products.ts';
let c = fs.readFileSync(path, 'utf8');
c = c.replaceAll('"Variant 2"', '"Large"');
c = c.replaceAll('"Variant 3"', '"Deluxe"');
fs.writeFileSync(path, c);
const remaining = (c.match(/Variant/g) || []).length;
console.log('Done. Remaining Variant count:', remaining);
