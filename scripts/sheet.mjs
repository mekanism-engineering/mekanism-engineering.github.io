// One picture for every small icon of the home page, the search and the item pages: src/styles/icons.webp, its style and
// the place of each icon (src/data/sheet.json). Run after import:wiki, which makes the recipes and the mod's icons.
import fs from 'node:fs';
import sharp from 'sharp';
import { ITEMS, MACHINE } from '../src/data/items.mjs';
const REC = JSON.parse(fs.readFileSync('public/data/recipes.json', 'utf8'));
const cells = [...new Set([
  ...ITEMS.flatMap(i => i.recipes.flatMap(r => { if (!REC[r]) throw new Error(`${i.slug}: no recipe ${r}`); return [REC[r].result, ...Object.values(REC[r].key).map(k => k.show)]; })),
  ...Object.values(MACHINE).flat().flatMap(m => [...m.in.map(x => x.show), m.by.show, m.out].filter(Boolean)),
  ...ITEMS.map(i => `img:${i.img}`),
])];
const COLS = 14, CELL = 100, IN = 96, rows = Math.ceil(cells.length / COLS);
const input = await Promise.all(cells.map(async (c, n) => ({
  input: await sharp(c.startsWith('img:') ? `public/img/${c.slice(4)}` : `public/icons/${c.replace(':', '/')}.png`).resize(IN, IN, { fit: 'contain', background: '#0000', kernel: 'lanczos3' }).png().toBuffer(),
  left: (n % COLS) * CELL + 2, top: Math.floor(n / COLS) * CELL + 2 })));
await sharp({ create: { width: COLS * CELL, height: rows * CELL, channels: 4, background: '#0000' } }).composite(input).webp({ quality: 92, alphaQuality: 100 }).toFile('src/styles/icons.webp');
fs.writeFileSync('src/styles/sheet.css', `/* made by scripts/sheet.mjs */\n.ic{display:inline-block;flex:none;width:28px;height:28px;background:url(./icons.webp) calc(var(--x)/${COLS - 1}*100%) calc(var(--y)/${rows - 1}*100%)/${COLS * 100}% ${rows * 100}% no-repeat}\n`);
fs.writeFileSync('src/data/sheet.json', JSON.stringify(Object.fromEntries(cells.map((c, n) => [c, [n % COLS, Math.floor(n / COLS)]]))));
console.log(`sheet: ${cells.length} icons`);
