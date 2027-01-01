// Finds which files of /mc/ each page really asks for and writes the list (src/data/mc-pages.json) that split-mc.mjs uses.
// Serves dist with no data/mc*.json, so the 3D code falls back to one request per file, and records them while it
// scrolls the page and presses every button of the 3D views. Run after a build, from the site folder, then import + build again.
// usage: node scripts/trace-mc.mjs [dist]
//        PAGES=<page>,<page> node scripts/trace-mc.mjs [dist]   only these pages (as in mc-pages.json), the others kept
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from 'playwright';
const dist = path.resolve(process.argv[2] || 'dist');
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url.replace(/^\/\/+/, '/'), 'http://x').pathname);
  let f = path.join(dist, u);
  if (/^\/data\/mc(\/|\.json)/.test(u) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const pages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name === 'index.html') pages.push('/' + path.relative(dist, d).split(path.sep).join('/')); } })(dist);
const key = u => (u.replace(/^\/fr(?=\/|$)/, '').replace(/^\/|\/$/g, '') || '_home').replace(/\//g, '__');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const only = process.env.PAGES?.split(',').map(s => s.trim());
const found = only ? JSON.parse(fs.readFileSync('src/data/mc-pages.json', 'utf8')) : {};
for (const k of only || []) delete found[k];
const browser = await chromium.launch();
for (const u of only ? pages.filter(u => only.includes(key(u))) : pages) {
  const p = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const seen = new Set();
  p.on('request', r => { const m = r.url().match(/\/mc\/(.+)$/); if (m && !r.url().includes('/data/mc')) seen.add(m[1]); });
  await p.route(/google\.com/, r => r.abort());
  await p.goto(base + (u || '') + '/', { waitUntil: 'networkidle' });
  for (let i = 0; i <= 8; i++) { await p.evaluate(f => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), i / 8); await sleep(350); }
  await p.waitForLoadState('networkidle');
  // on a long page a view can lie between two of the stops above: each one is brought into sight
  for (const v of await p.$$('[data-me3d]')) { await v.scrollIntoViewIfNeeded(); await sleep(500); }
  await p.waitForLoadState('networkidle');
  // every button near a 3D view (states, layers, modes), twice: the second press shows the other state
  for (let pass = 0; pass < 2; pass++) for (const b of await p.$$('[data-me3d] button, [data-me3d] ~ * button, .me-stage button, .me-ref-bar button')) {
    await b.click({ timeout: 800, force: true }).catch(() => {}); await sleep(250);
  }
  await p.waitForLoadState('networkidle'); await sleep(800);
  if (seen.size) found[key(u)] = [...new Set([...(found[key(u)] || []), ...seen])];
  await p.context().close();
}
await browser.close(); server.close();
const sorted = Object.fromEntries(Object.entries(found).sort().map(([k, v]) => [k, v.sort()]));
fs.writeFileSync('src/data/mc-pages.json', JSON.stringify(sorted, null, 1));
console.log(Object.entries(sorted).map(([k, v]) => `${k}: ${v.length} files`).join('\n'));
