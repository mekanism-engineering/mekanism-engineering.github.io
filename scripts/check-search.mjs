// The search window's answers on the built site: node scripts/check-search.mjs [dist]. Each word a player may type must bring its page first (^) or among the answers.
import fs from 'node:fs';
import path from 'node:path';
import { norm, find } from '../src/lib/search.mjs';
const DIST = process.argv[2] ?? 'dist';
const ASK = {
  en: { range: 'quantum-digital-miner', install: '^overview', download: 'overview', licence: 'faq', modpack: 'faq', 'chunk loading': '^getting-started', 'side configuration': 'getting-started', maxRadius: 'configuration',
    refinry: '^quantum-ore-refinery', quantm: 'quantum-digital-miner', 'quantum digtal pump': '^quantum-digital-pump', sword: '^supraquantum-annihilator', 'épée': '^supraquantum-annihilator', crafts: '^crafting', 'all machines': 'machines' },
  fr: { recette: 'crafting', 'pompe quantique': '^quantum-digital-pump', 'télécharger': 'overview', chargeur: '^quantum-chargepad', 'accélérateur': 'time-overclocker', temps: 'time-overclocker', foreuse: '^quantum-digital-miner', licence: 'faq', installer: 'overview', 'quantum ore refinery': '^quantum-ore-refinery' },
};
const unesc = s => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let bad = 0;
for (const [lang, asks] of Object.entries(ASK)) {
  const html = fs.readFileSync(path.join(DIST, lang === 'fr' ? 'fr/faq/index.html' : 'faq/index.html'), 'utf8');
  const entries = [...html.matchAll(/<li data-w="([^"]*)" data-x="([^"]*)">([\s\S]*?)<\/li>/g)].map(([, w, x, li]) =>
    [li.match(/href="([^"]*)"/)[1].replace(/\/$/, '').split('/').pop(), [[3, norm(unesc(li.match(/<b[^>]*>([\s\S]*?)<\/b>/)[1])).split(' ')], [2, norm(unesc(w)).split(' ')], [1, norm(unesc(x)).split(' ')]]]);
  if (entries.length < 30) throw new Error(`${lang}: only ${entries.length} entries read from the search window`);
  for (const [q, want] of Object.entries(asks)) {
    const hits = find(entries, q), page = want.replace('^', ''), top = Math.max(...hits.values()), first = entries.find(([p]) => hits.get(p) === top)?.[0];
    if (hits.has(page) && (page === want || first === page)) continue;
    bad++; console.error(`${lang} "${q}": wanted ${want}, first ${first}, all ${[...hits.keys()].slice(0, 8)}`);
  }
  if (find(entries, 'zzzzqqqq').size) { bad++; console.error(`${lang}: nonsense finds something`); }
}
console.log(bad ? `${bad} bad answer(s)` : 'search OK');
process.exit(bad ? 1 : 0);
