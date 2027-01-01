// The item pages, the search list and the small pieces the home page shares with them, as HTML strings.
// Items, families and pictures: src/data/items.mjs. Texts of a page: src/items/<slug>.mjs. Crafts: public/data/recipes.json.
import fs from 'node:fs';
import { FAMS, ITEMS, PAGES, MACHINE, EXTRA } from '../data/items.mjs';
import SHEET from '../data/sheet.json';
import { tr } from './i18n.js';
import { norm } from './search.mjs';

const TEXT = Object.fromEntries(Object.entries(import.meta.glob('../items/*.mjs', { eager: true, import: 'default' })).map(([f, x]) => [f.split('/').pop().slice(0, -4), x]));
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const json = f => JSON.parse(fs.readFileSync(`public/data/${f}`, 'utf8'));
const REC = { en: json('recipes.json'), fr: json('recipes.fr.json') }, BLK = { en: json('blocks.json'), fr: json('blocks.fr.json') };
const bare = id => id.split(':')[1];
const BY = Object.fromEntries(ITEMS.map(i => [i.slug, i]));
export const fam = i => FAMS.find(f => f.key === i.fam);
export const itemOf = slug => BY[slug] ?? EXTRA.find(i => i.slug === slug);

// ---------- typography ----------
const NB = '\u00a0';
/** A number and its unit stay on one line, French signs keep their space, and the apostrophe is the curved one. */
export const polish = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NB}`).replace(/(\d) (?=(?:J|RF|mB|%)(?!\w))/g, `$1${NB}`).replace(/(\d) × (?=\d)/g, `$1${NB}×${NB}`)
  .replace(/ (?=[:;?!»])/g, NB).replace(/(\p{L})'(?=\p{L})/gu, '$1’');
const glue = html => html.replace(/>([^<]+)</g, (_, x) => `>${polish(x)}<`);
export const esc = s => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// ---------- which page tells how an item is made ([page, tab]), and what each page's item is used for ----------
const MADE = {}, USED = {};
for (const i of ITEMS) for (const r of i.recipes) MADE[REC.en[r].result] = [i.slug, i.recipes.length > 1 || MACHINE[i.slug] ? r : ''];
for (const s in MACHINE) for (const m of MACHINE[s]) MADE[m.out] = [s, m.name];
MADE['mekanismengineering:catalyzed_actinide_core'] = ['antiproton-catalysis-chamber', ''];
for (const i of ITEMS) for (const r of i.recipes) for (const k of Object.values(REC.en[r].key)) { const s = MADE[k.show]?.[0]; if (s && s !== i.slug) (USED[s] ??= new Set()).add(i.slug); }
for (const s in MACHINE) for (const m of MACHINE[s]) if (m.by.slug && m.by.slug !== s) (USED[m.by.slug] ??= new Set()).add(s);
// a recipe with a second version: the letter that changes, and the recipe that has the other item
const VARIANT = { unstable_supraquantum_annihilator: ['D', 'unstable_supraquantum_annihilator_polonium', true], supraquantum_time_overclocker: ['L', 'supraquantum_time_overclocker_laser'] };
const TRANSMITTER = { universal_cable: 'Universal Cable', mechanical_pipe: 'Mechanical Pipe', pressurized_tube: 'Pressurized Tube', logistical_transporter: 'Logistical Transporter', thermodynamic_conductor: 'Thermodynamic Conductor' };

// ---------- small pieces ----------
const ic = c => { const p = SHEET[c]; if (!p) throw new Error(`no icon ${c}: run "npm run sheet"`); return `<i class="ic" style="--x:${p[0]};--y:${p[1]}"></i>`; };
const pic = i => ic(`img:${i.img}`);
/** A name, then the mark that says "this opens a page"; the last word and the mark never part. */
export const go = s => { const w = esc(polish(s)).split(' '), l = w.pop(); return `${w.length ? `${w.join(' ')} ` : ''}<em class="nb">${l}<i class="go" aria-hidden="true"></i></em>`; };
const png = f => { const b = fs.readFileSync(`public/${f}`); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };

export function wiki(lang, docs) {
  const lng = lang === 'fr' ? 'fr' : 'en', fr = lng === 'fr', k = fr ? 1 : 0;
  const t = (en, v) => tr(lng, en, v);
  const doc = (slug, l) => { const d = docs.find(d => d.id === (l === 'fr' ? `fr/${slug}` : slug)) ?? docs.find(d => d.id === slug); if (!d) throw new Error(`no page ${slug}`); return d; };
  const title = (slug, l = lng) => doc(slug, l).data.title;
  const href = slug => `${BASE}/${doc(slug, lng).id}/`;
  const root = `${BASE}/${fr ? 'fr/' : ''}`;

  // ---------- crafts ----------
  const link = (show, name, self) => { const m = MADE[show]; return m && m[0] !== self ? `<a href="${href(m[0])}${m[1] ? `#${m[1]}` : ''}">${esc(name)}</a>` : m && m[1] ? `<a href="#${m[1]}">${esc(name)}</a>` : esc(name); };
  const craft = (r, self) => {
    const R = REC[lng][r], v = VARIANT[r], n = {};
    R.pattern.join('').replace(/\S/g, c => (n[c] = (n[c] ?? 0) + 1));
    const pat = R.pattern.map(p => p.padEnd(3)).concat(['   ', '   ']).slice(0, 3);
    return `<div class="rec"><div class="rgrid">${pat.join('').split('').map(c => (c === ' ' ? '<span class="slot"></span>' : `<span class="slot" data-k="${c}" title="${esc(R.key[c].name)}">${ic(R.key[c].show)}</span>`)).join('')}</div><span class="arrow" aria-hidden="true">→</span><span class="slot out" title="${esc(R.name)}">${ic(R.result)}${R.count > 1 ? `<b>${R.count}</b>` : ''}</span>
<ul class="legend">${Object.keys(n).map(c => `<li data-k="${c}">${ic(R.key[c].show)}<b>${n[c]}×</b><span>${link(R.key[c].show, R.key[c].name, self)}${v?.[0] === c ? ` <small>${v[2] ? `${t('Without Mekanism: Generators')}${fr ? ' ' : ''}: ` : `${t('or')} `}${esc(REC[lng][v[1]].key[c].name)}</small>` : ''}</span></li>`).join('')}</ul></div>`;
  };
  const made = (m, self) => {
    const name = t(TRANSMITTER[m.name] ?? ''), inName = m.inName?.[lng] ?? (fr ? `${name} ultime` : `Ultimate ${name}`);
    return `<div class="rec mach"><span class="slot">${ic(m.in[0].show)}</span><span class="arrow" aria-hidden="true">+</span><span class="fluid">${m.fluid[lng]}</span><span class="arrow" aria-hidden="true">→</span><span class="slot out">${ic(m.out)}</span></div>
<p class="note">${link(m.in[0].show, inName, self)}. ${m.by.slug ? `<a href="${href(m.by.slug)}">${esc(title(m.by.slug))}</a>` : m.by.name[lng]}, ${t('{n} seconds', { n: m.secs })}.</p>`;
  };
  const crafts = i => {
    const tabs = [...i.recipes.map(r => [r, REC.en[r].result, REC[lng][r].name, craft(r, i.slug)]), ...(MACHINE[i.slug] ?? []).map(m => [m.name, m.out, BLK[lng][bare(m.out)]?.name ?? title(i.slug), made(m, i.slug)])];
    if (tabs.length < 2) return tabs[0]?.[3] ?? '';
    return `<div class="tabs" role="tablist" aria-label="${t('Pick a part')}">${tabs.map(([r, res, n], x) => `<button type="button" role="tab" id="t-${r}" aria-controls="p-${r}" aria-selected="${!x}" ${x ? 'tabindex="-1"' : ''} title="${esc(n)}" aria-label="${esc(n)}">${ic(res)}</button>`).join('')}</div>${tabs.map(([r, , n, h], x) => `<div role="tabpanel" id="p-${r}" aria-labelledby="t-${r}"${x ? ' hidden' : ''}><h3>${esc(n)}</h3>${h}</div>`).join('')}`;
  };

  // ---------- item page: the band, the family's pictures, then the craft and the text ----------
  // the colour comes from the family; `@slug` in a text is the address of a page
  const text = s => s.replace(/@([a-z][a-z/-]*[a-z])/g, (_, x) => href(x));
  const sec = (id, h, body) => `<section id="${id}"><h2>${h}</h2>${body}</section>`;
  const band = i => {
    const f = fam(i), name = title(i.slug), T = TEXT[i.slug];
    // in French, the name the game shows when the page keeps the English one (`game` in items.mjs when it is not a block)
    const m = docs.find(d => d.id === i.slug)?.data.machine, game = fr && (i.game ?? (m && !m.structure && i.slug !== 'supraquantum-transmitters' && BLK.fr[m.id]?.name));
    const nick = i.nick && t(i.nick) !== name ? t(i.nick) : game && !norm(game).includes(norm(name)) ? `En jeu : ${game}` : '';
    const strip = `<nav class="strip ${i.fam}" aria-label="${t('Other pages of this family')}"><ul class="wrap">${ITEMS.filter(x => x.fam === i.fam).map(x => `<li><a href="${href(x.slug)}"${x === i ? ' aria-current="page"' : ''} aria-label="${esc(title(x.slug))}" data-tip="${esc(title(x.slug))}">${pic(x)}</a></li>`).join('')}</ul></nav>`;
    // on a phone the page is one long column: a row of links to its parts, read from the page itself
    const parts = [...body(i).matchAll(/<(?:section|aside) id="([^"]+)">(?:<div class="card">)?<h2>(.*?)<\/h2>/g)];
    const jump = parts.length > 1 ? `<nav class="strip txt jump" aria-label="${t('On this page')}"><ul>${parts.map(([, id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ul></nav>` : '';
    return glue(`<header class="hd not-content ${{ or: 'orange', blue: 'blue', grey: 'grey' }[i.fam]}" id="band"><div class="wrap"><p class="crumb"><a href="${root}#${i.scene ?? f.scene}">${esc(t(i.scene === 'new' ? 'Road to Supraquantum' : f.name))}</a></p><div class="hd-in"><img class="px" src="${BASE}/img/${i.img}" width="512" height="512" alt="" data-pic="${i.slug}"><div><h1 id="_top">${esc(name)}</h1>${nick ? `<p class="nick">${esc(nick)}</p>` : ''}<p class="lead">${text(T.lead[k])}</p></div></div></div></header>${strip}${jump}`);
  };
  // a page of text: a steel band, then the pages of its group, or the versions of the mod
  const G = { start: 'First steps', guide: 'Guides', ref: 'Reference' };
  const docBand = (slug, h1) => {
    const g = slug.startsWith('changelog') ? '' : PAGES.find(p => p[1] === slug)?.[0];
    const tabs = g ? PAGES.filter(p => p[0] === g).map(p => [p[1], title(p[1])])
      : [['changelog', t('All versions')], ...docs.map(d => d.id).filter(id => id.startsWith('changelog/')).sort().reverse().map(id => [id, id.slice(10).replaceAll('-', '.')])];
    return glue(`<header class="hd doc not-content" id="band"><div class="wrap"><p class="crumb"><a href="${root}#start">Wiki</a>${g ? ` / ${t(G[g])}` : slug === 'changelog' ? '' : ` / ${esc(title('changelog'))}`}</p><h1 id="_top">${esc(h1)}</h1></div></header><nav class="strip txt not-content" aria-label="${t(g ? G[g] : 'All versions')}"><ul>${tabs.map(([s, n]) => `<li><a href="${href(s)}"${s === slug ? ' aria-current="page"' : ''}>${esc(n)}</a></li>`).join('')}</ul></nav>`);
  };
  const stage = v => (v.kind === 'block'
    ? `<div class="me-stage" data-me3d data-kind="block" data-item="${v.item}"${v.focus ? ` data-focus="${v.focus}"` : ''}${v.yaw ? ` data-yaw="${v.yaw}"` : ''}><img class="px" src="${BASE}/img/${v.img}" alt=""><span class="me-pill me-hint">${t('⟲ Drag to turn')}</span></div>`
    : `<div data-me3d data-kind="${v.kind}" data-mode="${v.kind === 'refinery' ? 'exploded' : 'assembled'}"></div>`);
  const build = v => (v?.build ? sec('how-to-build-it', t('How to build it'), `<div data-me3d data-kind="build"><div class="me-stage"><div class="me-loading">${t('Loading the 3D view…')}</div></div></div>`) : '');
  const bom = v => (v?.bom ? '<div data-me-bom></div>' : '');
  const screen = S => {
    const own = fr && !S.enOnly && fs.existsSync(`public/screens/gui/${S.img}-fr.png`), f = `screens/gui/${S.img}-${own ? 'fr' : 'en'}.png`;
    const { w, h } = png(f), pc = (v, of) => `${(v / of * 100).toFixed(2)}%`, cap = S.cap?.[k] ?? (fr && !own ? 'Capture faite dans le jeu en anglais.' : '');
    return sec('screen', S.h?.[k] ?? t('Its screen'), `<div class="gui"><figure><div class="shotn"><img src="${BASE}/${f}" width="${w}" height="${h}" alt="${esc(S.alt[k])}" loading="lazy">${S.marks.map(([en, , low, frBox], n) => [own && frBox ? frBox : en, low, n]).map(([[a, b, c, d], low, n]) => `<span class="mk${low ? ' low' : ''}" data-n="${n + 1}" style="left:${pc(a, w)};top:${pc(b, h)};width:${pc(c - a, w)};height:${pc(d - b, h)}"><b>${n + 1}</b></span>`).join('')}</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure><ol class="keys">${S.marks.map(([, x], n) => `<li data-n="${n + 1}"><b class="n">${n + 1}</b><span>${text(x[k])}</span></li>`).join('')}</ol></div>`);
  };
  const table = b => `<div class="tbl"><table><thead><tr>${b[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${b.slice(1).map(r => `<tr>${r.map(c => `<td>${text(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // the last fold of most pages: the machine's settings, `[key, default, [what it does, ce qu'elle fait]]`
  const config = rows => [t('Server settings'), `${table([[t('Setting'), t('Default'), t('What it does')], ...rows.map(([a, b, c]) => [`<code>${a.replace(/(?=[A-Z])/g, '<wbr>')}</code>`, k ? b.replace(/(\d),(?=\d{3})/g, '$1&nbsp;') : b, c[k]])])}<p><a href="${href('configuration')}">${esc(title('configuration'))}</a></p>`];
  const list = (id, S, tag, cls) => (S ? sec(id, S.h[k], `<${tag} class="${cls}">${S.li.map(s => `<li>${text(s[k])}</li>`).join('')}</${tag}>`) : '');
  const body = i => {
    const T = TEXT[i.slug], rec = crafts(i);
    const used = USED[i.slug] && [...USED[i.slug]].map(s => `<a href="${href(s)}">${pic(BY[s])}${esc(title(s))}</a>`).join('');
    const facts = [...(T.facts ?? []).map(([a, b]) => `<div><dt>${a[k]}</dt><dd>${text(b[k])}</dd></div>`), ...(used ? [`<div><dt>${t('Used to craft')}</dt><dd class="used">${used}</dd></div>`] : [])].join('');
    const folds = [...(T.more?.folds ?? []).map(([h, b]) => [h[k], Array.isArray(b[k]) ? table(b[k]) : text(b[k])]), ...(T.config ? [config(T.config)] : [])];
    const v = T.view;
    const view = v?.html ? sec('view', t('In the game'), v.html[k].replaceAll('src="/', `src="${BASE}/`)) : v ? `<section class="view">${stage({ img: i.img, ...v })}</section>` : '';
    return glue(`<div class="me-block not-content"><div class="wrap two"><aside id="craft"><div class="card"><h2>${t(rec ? 'Its craft' : 'At a glance')}</h2>${rec}${T.carry ? `<p class="note">${text(T.carry[k])}</p>` : ''}${facts && `<dl class="facts">${facts}</dl>`}</div></aside><div class="pg">${view}${build(v)}${bom(v)}${list('start-it', T.steps, 'ol', 'steps')}${T.ports ? sec('ports', T.ports.h[k], `<dl class="facts wide">${T.ports.rows.map(([a, b]) => `<div><dt>${a[k]}</dt><dd>${text(b[k])}</dd></div>`).join('')}</dl>`) : ''}${T.screen ? screen(T.screen) : ''}${list('problems', T.probs, 'ul', 'rows probs')}${folds.length ? sec('more', ['More', 'En savoir plus'][k], folds.map(([h, b]) => `<details class="fold"><summary>${h}</summary><div>${b}</div></details>`).join('')) : ''}</div></div></div>`);
  };

  // ---------- search: every page, already in the document ----------
  // data-w: its other names and what players call it; data-x: what its page speaks of (its headings and its settings)
  const words = (...a) => [...new Set(norm(a.flat(3).filter(Boolean).join(' ').replace(/<[^>]*>/g, ' ').replace(/\w*[a-z][A-Z]\w*/g, w => `${w} ${w.replace(/(?=[A-Z])/g, ' ')}`)).split(' '))].join(' ');
  const row = (slug, p, line, w, x) => `<li${w ? ` data-w="${w}" data-x="${x}"` : ''}><a href="${href(slug)}">${p}<b>${esc(title(slug))}</b><span>${esc(line)}</span></a></li>`;
  const other = slug => title(slug, fr ? 'en' : 'fr');
  const itemWords = i => {
    const T = TEXT[i.slug], blocks = [...i.recipes.map(r => REC.en[r].result), ...(MACHINE[i.slug] ?? []).map(m => m.out)].map(bare);
    return [words(other(i.slug), i.nick, i.nick && t(i.nick), i.alias, i.slug.includes('quantum') && 'quantique', blocks.map(b => [b, BLK.en[b]?.name, BLK.fr[b]?.name]), i.recipes.map(r => [REC.en[r].name, REC.fr[r].name])),
      words(t(i.line), [T.steps, T.ports, T.screen, T.probs].map(s => s?.h?.[k]), T.facts?.map(f => f[0][k]), T.more?.folds?.map(f => f[0][k]), T.config?.map(c => c[0]))];
  };
  const pageWords = (s, w = '') => {
    const md = s === 'crafting' ? '' : doc(s, lng).body ?? '';
    return [words(other(s), w), words([...md.matchAll(/^#{2,4} (.+)$/gm)].map(m => m[1]), s === 'configuration' && [...md.matchAll(/`([\w.]+)`/g)].map(m => m[1]))];
  };
  const families = search => FAMS.map(f => `<section class="${f.key}"><h2>${esc(t(f.name))}</h2><ul>${ITEMS.filter(i => i.fam === f.key).map(i => row(i.slug, pic(i), t(i.line), ...(search ? itemWords(i) : []))).join('')}</ul></section>`).join('');
  const NOTES = ['ref', 'changelog/2-0-0', 'new nouveau nouveautés update mise à jour patch world monde notes de version release'];
  const results = () => glue(`${families(true)}<section class="pgs"><h2>${t('Pages')}</h2><ul>${[...PAGES, NOTES].map(([g, s, w]) => row(s, '', t(G[g]), ...pageWords(s, w))).join('')}</ul></section>`);
  // the page of all the machines and items (src/components/AllItems.astro)
  const all = () => glue(`<div class="res all not-content">${families()}</div>`);
  return { t, title, href, root, band, docBand, body, results, all, pic, pages: g => PAGES.filter(p => p[0] === g).map(p => p[1]) };
}
