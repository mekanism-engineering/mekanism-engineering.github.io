// The word match shared by the search window and the crafts page (src/scripts/wiki.js).
export const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
const SMALL = new Set('a an and at au aux d de des du en et for how i in is it l la le les my of on or ou the to un une'.split(' '));
// letters to add, drop, change or swap to go from one word to the other
const edits = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
};
// the start of a word first; if that finds nothing, any part of a word; then a word with a typing mistake
const TESTS = [
  (w, q) => w.startsWith(q),
  (w, q) => w.includes(q),
  (w, q) => { const n = q.length < 4 ? 0 : q.length < 8 ? 1 : 2; return edits(q, w) <= n || edits(q, w.slice(0, q.length)) <= n; },
];
/** `entries` is a list of [entry, [[weight, words], ...]], heaviest first. Gives a Map of the entries found and their score. */
export function find(entries, text) {
  const all = norm(text).split(' ').filter(Boolean), big = all.filter(w => !SMALL.has(w)), q = big.length ? big : all;
  for (const test of TESTS) {
    const hits = new Map();
    for (const [entry, fields] of entries) {
      let score = 0;
      if (q.every(w => { const f = fields.find(([, words]) => words.some(x => test(x, w))); score += f?.[0] ?? 0; return f; })) hits.set(entry, score);
    }
    if (hits.size) return hits;
  }
  return new Map();
}
