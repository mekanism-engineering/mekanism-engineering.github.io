// Cuts data/mc.json into one file per page: public/data/mc/<page>.json holds only the files that page asks for
// (the list is src/data/mc-pages.json, made by scripts/trace-mc.mjs). A file missing from a page's list is still fetched on its own.
// usage: node scripts/split-mc.mjs   (run by import-wiki.mjs right after it writes data/mc.json)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const listFile = path.join(ROOT, 'src/data/mc-pages.json');
if (!fs.existsSync(listFile)) { console.warn('no src/data/mc-pages.json: run scripts/trace-mc.mjs; pages download data/mc.json'); process.exit(0); }
const all = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/mc.json'), 'utf8'));
const out = path.join(ROOT, 'public/data/mc'); fs.mkdirSync(out, { recursive: true });
let bytes = 0;
for (const [page, keys] of Object.entries(JSON.parse(fs.readFileSync(listFile, 'utf8')))) {
  const part = {}; for (const k of keys) if (k in all) part[k] = all[k];
    else if (k.endsWith('.mcmeta')) part[k] = null; // a tall texture that is not animated: says so, instead of a request for nothing
    else console.warn(page, 'lists a file that is not in mc.json:', k);
  const s = JSON.stringify(part); bytes += s.length; fs.writeFileSync(path.join(out, page + '.json'), s);
}
console.log('data/mc/: one file per page,', bytes, 'bytes in all');
