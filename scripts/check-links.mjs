// Checks that every link and picture inside the built site (dist/) points to a file that exists,
// and every link to a part of a page (#anchor) to an id of that page
// (or to the tab of a craft: #basic_alloy_forge_factory opens p-basic_alloy_forge_factory, src/scripts/wiki.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE } from '../site.config.mjs';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const pages = [];
const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } };
walk(DIST);
let bad = 0;
const ids = {};
const has = (page, id) => (ids[page] ??= new Set([...fs.readFileSync(page, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))).has(id);
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const [, url, hash] of html.matchAll(/(?:href|src)="([^"#?]*)(?:\?[^"#]*)?(?:#([^"]+))?"/g)) {
    let target;
    if (!url) target = file;
    else if (url.startsWith('.')) target = path.join(path.dirname(file), decodeURI(url));
    else if (url.startsWith('//') || (!url.startsWith(BASE + '/') && url !== BASE)) continue;
    else target = path.join(DIST, decodeURI(url.slice(BASE.length)));
    if (url.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target) || (hash && target.endsWith('.html') && !has(target, decodeURIComponent(hash)) && !has(target, `p-${hash}`))) { bad++; console.log(`${path.relative(DIST, file)} -> ${url}${hash ? `#${hash}` : ''}`); }
  }
}
console.log(`${pages.length} pages checked, ${bad} broken link(s)`);
process.exit(bad ? 1 : 0);
