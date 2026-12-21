// Lays out a machine page (a page with `machine:` in its front matter) as the 2.0 block page, at build time: an aside with
// the recipe and the facts, then the page's sections in one column, and the long reference sections folded under "More".
//   aside.card    h2 Crafting + the recipe and its notes (when the page has one recipe), then the facts box as a list
//   div           the sections in the wiki's order: Crafting (only when the card has no recipe; else only its ### parts),
//                 Getting started (numbered steps), The interface
//                 (the screen beside its list), Tips and troubleshooting, any other section as it is
//   section#more  What it does, Automation, Configuration and In-game texts, one fold each
// The wiki text is not changed: only its tags and classes are. A heading taken into a fold leaves its anchor on the fold's
// body, so a link to it still lands there (src/components/Footer.astro opens the fold).
import { raw } from 'hast-util-raw';
import { FR } from './i18n-fr.js';

const text = n => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
const rank = n => (n.type === 'element' && /^h[1-6]$/.test(n.tagName) ? +n.tagName[1] : 0);
const classes = n => [].concat(n?.properties?.className || []).map(String);
const has = (n, c) => n?.type === 'element' && classes(n).includes(c);
const is = (n, tag) => n?.type === 'element' && n.tagName === tag;
const setClass = (n, ...c) => { n.properties = { ...n.properties, className: c }; return n; };
const addClass = (n, ...c) => setClass(n, ...classes(n), ...c);
const el = (tagName, className, children = [], props = {}) =>
  ({ type: 'element', tagName, properties: { ...props, ...(className ? { className: [].concat(className) } : {}) }, children });
const solid = list => list.filter(n => !(n.type === 'text' && !n.value.trim()));
// Starlight may already have put a heading in a div.sl-heading-wrapper with its anchor link
const headingOf = n => (rank(n) ? n : has(n, 'sl-heading-wrapper') ? n.children.find(rank) : null);
const slug = s => s.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/ /g, '-');

const KINDS = {
  crafting: ['crafting', 'fabrication'],
  start: ['getting started', 'premiers pas', 'pour commencer', 'prise en main'],
  interface: ['the interface', "l'interface"],
  tips: ['tips and troubleshooting', 'tips', 'conseils et dépannage', 'astuces et dépannage', 'conseils'],
  more: ['what it does', "ce qu'elle fait", "ce qu'il fait", 'automation', 'automatisation', 'configuration', 'in-game texts', 'textes du jeu'],
};
// the French pages write the curly apostrophe (’): titles are matched with the straight one
const kindOf = title => Object.keys(KINDS).find(k => KINDS[k].includes(title.trim().toLowerCase().replace(/’/g, "'"))) || 'other';

// the recipe in the mockup's tags: grid, arrow, output, then a legend with each ingredient's picture
function recipe(node) {
  const grid = node.children.find(n => has(n, 'me-grid'));
  const pics = new Map();
  const slot = s => {
    const name = s.properties?.dataName;
    const img = s.children?.find(n => is(n, 'img'));
    if (img) { addClass(img, 'px'); if (name && !pics.has(name)) pics.set(name, img.properties.src); }
    s.properties = { className: has(s, 'me-out') ? ['slot', 'out'] : ['slot'], ...(name ? { title: name } : {}) };
    return s;
  };
  grid?.children.forEach(n => n.type === 'element' && slot(n));
  for (const n of node.children) {
    if (has(n, 'me-grid')) setClass(n, 'rgrid');
    else if (has(n, 'me-arrow')) { setClass(n, 'arrow'); n.properties.ariaHidden = 'true'; }
    else if (has(n, 'me-slot')) slot(n);
    else if (has(n, 'me-legend')) {
      setClass(n, 'legend');
      for (const li of n.children.filter(c => is(c, 'li'))) {
        const [count, ...rest] = li.children;
        const name = rest.map(text).join('').trim();
        const src = pics.get(name);
        li.children = [
          src ? el('img', 'px', [], { src, width: 28, height: 28, alt: '' }) : el('span'),
          el('b', null, count ? count.children : []),
          el('span', null, [{ type: 'text', value: name }]),
        ];
      }
    }
  }
  return setClass(node, 'rec');
}

// the facts box (a table without a header) as a list of label and value
const facts = box => el('dl', 'facts', box.children.find(n => is(n, 'table')).children
  .flatMap(n => (is(n, 'tbody') ? n.children : []))
  .filter(tr => is(tr, 'tr'))
  .map(tr => { const [k, v] = tr.children.filter(td => is(td, 'td')); return el('div', null, [el('dt', null, k.children), el('dd', null, v.children)]); }));

const plain = n => {
  // a table keeps its scroll box but not the wiki's card around it; a recipe outside the card is drawn as in it
  if (has(n, 'me-tbl')) setClass(n, 'tbl');
  else if (has(n, 'me-recipe')) recipe(n);
};
// "**U** (×2): Ultimate Control Circuit" or "`U` : Ultimate Control Circuit ×2": the letters of the recipe grid, which the legend's pictures replace
const letters = n => is(n, 'ul') && solid(n.children).every(li => { const c = is(li, 'li') && solid(li.children)[0]; return c && (is(c, 'strong') || is(c, 'code')) && text(c).trim().length === 1; });

export default function rehypeBlock() {
  return (tree, file) => {
    const id = file.data.astro?.frontmatter?.machine?.id;
    if (!id) return;
    const fr = /content[\\/]docs[\\/]fr[\\/]/.test(String(file.path || file.history?.[0] || ''));
    // the recipes and the in-game texts come as raw HTML from the import: made into elements here to be rearranged
    const root = raw(tree);
    const kids = solid(root.children);

    // cut the page at its h2: what comes before the first one, then one part per section
    const intro = [], parts = [];
    for (const n of kids) {
      const h = headingOf(n);
      if (h && rank(h) === 2) parts.push({ h, title: text(h), kind: kindOf(text(h)), body: [] });
      else (parts.at(-1)?.body ?? intro).push(n);
    }
    const aside = [];
    const crafting = parts.find(p => p.kind === 'crafting');
    if (crafting) {
      const firstH3 = crafting.body.findIndex(n => rank(headingOf(n) || {}) === 3);
      const before = firstH3 < 0 ? crafting.body : crafting.body.slice(0, firstH3);
      const recipes = crafting.body.filter(n => has(n, 'me-recipe'));
      if (recipes.length === 1 && before.includes(recipes[0])) {
        // the recipe and its notes go in the card; the column keeps only the sub-sections (### ...), without a second heading
        const all = before.filter(n => n !== recipes[0] && !letters(n));
        const long = all.map(text).join('').length > 500;   // too long for the narrow card: a section of the column
        const notes = long ? [] : all;
        let first = true;
        notes.forEach(plain);
        for (const n of notes) if (is(n, 'p')) { addClass(n, 'note', ...(first ? ['first'] : [])); first = false; }
        aside.push(el('h2', null, crafting.h.children), recipe(recipes[0]), ...notes);
        crafting.body = [...(long ? all : []), ...(firstH3 < 0 ? [] : crafting.body.slice(firstH3))];
        crafting.carded = !long;
      }
    }
    const box = intro.find(n => has(n, 'me-tbl-facts'));
    if (box) aside.push(facts(box));

    // a section: its heading and body, with the mockup's classes on what it knows
    const section = p => {
      let body = p.body;
      body = body.filter((n, i) => !(letters(n) && (has(body[i - 1], 'me-recipe') || (p.kind === 'crafting' && aside.length && i === 0))));
      body.forEach(plain);
      if (p.kind === 'crafting') {
        let first = true;
        for (const n of body) if (is(n, 'p')) { addClass(n, 'note', ...(first ? ['first'] : [])); first = false; }
        if (!body.length) return null;
      }
      if (p.kind === 'start') body.forEach((n, i) => { if (is(n, 'p') && body.slice(0, i).some(m => is(m, 'ol'))) addClass(n, 'note'); });
      if (p.kind === 'interface') {
        const at = body.findIndex(n => is(n, 'p') && solid(n.children).length === 1 && is(solid(n.children)[0], 'img'));
        if (at >= 0) {
          const img = addClass(solid(body[at].children)[0], 'px');
          const list = is(body[at + 1], 'ul') ? body[at + 1] : null;
          if (list) addClass(list, 'rows');
          const scr = el('div', list ? 'scr' : ['scr', 'alone'], list ? [img, list] : [img]);
          body.splice(at, list ? 2 : 1, scr);
          // a small sub-section of one paragraph joins the list as one more line
          if (list) for (let i = at + 1; i < body.length;) {
            const h = headingOf(body[i]);
            const next = body[i + 2];
            if (h && rank(h) === 3 && is(body[i + 1], 'p') && (!next || headingOf(next))) {
              list.children.push(el('li', null, [el('b', null, h.children), { type: 'text', value: ': ' }, ...body[i + 1].children]));
              body.splice(i, 2);
            } else i++;
          }
        }
      }
      for (const n of body) {
        if (is(n, 'ul')) addClass(n, 'rows', ...(p.kind === 'tips' ? ['probs'] : []));
        if (is(n, 'ol')) addClass(n, 'steps');
      }
      return body;
    };

    const column = [];
    if (intro.some(n => n !== box)) column.push(el('section', null, intro.filter(n => n !== box)));
    for (const p of parts.filter(q => q.kind !== 'more')) {
      const body = section(p);
      if (body) column.push(el('section', null, p.carded ? body : [el('h2', null, p.h.children), ...body]));
    }
    const more = parts.filter(p => p.kind === 'more');
    if (more.length) {
      column.push(el('section', null, [
        el('h2', null, [{ type: 'text', value: (fr && FR.More) || 'More' }]),
        ...more.map(p => {
          const body = section(p);
          // the in-game texts: one block of them becomes the fold's list itself
          const texts = body.filter(n => has(n, 'me-texts') || (n.children || []).some(c => has(c, 'me-texts')));
          if (texts.length === 1) {
            const det = has(texts[0], 'me-texts') ? texts[0] : texts[0].children.find(c => has(c, 'me-texts'));
            const dl = det.children.find(c => is(c, 'dl'));
            if (dl) body.splice(body.indexOf(texts[0]), 1, setClass(dl, 'game'));
          }
          return el('details', 'fold', [el('summary', null, p.h.children), el('div', null, body, { id: slug(p.title) })]);
        }),
      ], { id: 'more' }));
    }

    const two = el('div', aside.length ? ['wrap', 'pg', 'two'] : ['wrap', 'pg', 'one'], [
      ...(aside.length ? [el('aside', 'card', aside)] : []),
      el('div', null, column),
    ]);
    root.children = [el('div', ['me-block', 'not-content'], [two])];
    return root;
  };
}
