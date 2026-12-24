// The home page's links to its scenes, the search window, the tabs and paired highlights of an item page, and the picture
// that goes from one to the other. The scenes' scroll driver is in src/components/Home.astro.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
import { norm, find } from '../lib/search.mjs';
const byHash = () => { try { return location.hash.length < 2 ? null : document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return null; } };

// ---------- the language link keeps the place: "#~3" is the page's third section (anchors differ between languages), "#~r:x" a recipe ----------
const marks = () => $$('.sl-markdown-content :is(h2, h3, h4)[id], .pg section[id], .me-home .sc[id]');
const key = el => el.closest('[data-r]')?.dataset.r;
addEventListener('click', e => {
  const a = e.target.closest('a[hreflang]'); if (!a) return;
  const all = marks(), n = all.findLastIndex(el => el.offsetParent !== null && el.getBoundingClientRect().top < innerHeight / 3);
  a.hash = n < 0 || scrollY < 80 ? '' : key(all[n]) ? `~r:${key(all[n])}` : `~${n}`;
}, true);
if (location.hash.startsWith('#~')) {
  const k = location.hash.slice(2), el = k.startsWith('r:') ? $(`[data-r="${CSS.escape(k.slice(2))}"] [id]`) : marks()[k];
  history.replaceState(history.state, '', location.pathname + (el ? `#${el.id}` : ''));
  el?.scrollIntoView();
}

// ---------- home: a link to a scene lands where all its items are shown ----------
if ($('.me-home')) {
  const land = sc => {
    const pinned = getComputedStyle($('.stage', sc)).position === 'sticky', top = sc.getBoundingClientRect().top + scrollY;
    scrollTo({ top: pinned ? top + sc.offsetHeight - 2 * innerHeight : top, behavior: 'instant' });
  };
  const go = () => { const sc = byHash(); if (sc?.matches('.sc')) land(sc); };
  addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'), sc = a && document.getElementById(a.hash.slice(1)); if (sc?.matches('.sc')) { e.preventDefault(); if (location.hash !== a.hash) location.hash = a.hash; land(sc); } });
  addEventListener('hashchange', go);
  if (performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') { go(); addEventListener('load', go); }
  // with the keyboard, an item that is not shown yet brings its scene to that point
  addEventListener('focusin', e => { const st = e.target.closest('.st'); if (st && e.target.matches(':focus-visible') && +getComputedStyle(st).opacity < 1) land(st.closest('.sc')); });
}

// ---------- search ----------
const dlg = $('.srch'), inp = $('input', dlg), res = $('.res', dlg), items = $$('li', res);
const words = s => norm(s ?? '').split(' ');
const entry = (el, name) => [el, [[3, words(name)], [2, words(el.dataset.w)], [1, words(el.dataset.x)]]];
const entries = items.map(li => entry(li, $('b', li).textContent));
const filter = () => {
  const hits = find(entries, inp.value);
  for (const li of items) { li.hidden = !hits.has(li); li.classList.remove('first'); }
  for (const s of $$('section', res)) s.hidden = !$('li:not([hidden])', s);
  if (norm(inp.value) && hits.size) { const top = Math.max(...hits.values()), first = items.find(li => hits.get(li) === top); first.classList.add('first'); first.scrollIntoView({ block: 'nearest' }); if (first === items.find(li => !li.hidden)) res.scrollTop = 0; }
  $('.none', res).hidden = hits.size > 0;
};
const open = () => { if (dlg.open) return; inp.value = ''; filter(); dlg.showModal(); res.scrollTop = 0; inp.focus(); };
for (const b of $$('[data-search]')) b.addEventListener('click', open);
inp.addEventListener('input', filter);
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.res a')) dlg.close(); });
dlg.addEventListener('keydown', e => {
  const links = $$(':is(li, .none):not([hidden]) a', res), at = links.indexOf(document.activeElement);
  if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); if (inp.value.trim()) $('.first a', res)?.click(); }
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = at < 0 ? (e.key === 'ArrowDown' ? (inp.value && links.length > 1 && $('.first a', res) === links[0] ? 1 : 0) : -1) : at + (e.key === 'ArrowDown' ? 1 : -1); (links[n] ?? (n < 0 ? inp : links.at(-1)))?.focus(); }
});
addEventListener('keydown', e => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if ((e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); open(); }
});

// ---------- crafts page: the filter ----------
const box = $('.me-filter');
if (box) {
  const input = $('input', box), crafts = $$('[data-r]').map(el => entry(el, $('h3', el).textContent));
  const show = () => { const hits = find(crafts, input.value); for (const [el] of crafts) el.hidden = !hits.has(el); for (const g of $$('.me-crafts')) g.hidden = !$('[data-r]:not([hidden])', g); $('.none', box).hidden = hits.size > 0; };
  box.hidden = false; input.addEventListener('input', show); show();
}

// ---------- item page ----------
// two parts that name the same thing light up together: a slot and its line, a mark and its line
const pair = (root, key) => { for (const ev of ['pointerover', 'pointerout', 'focusin', 'focusout']) root.addEventListener(ev, e => { const el = e.target.closest(`[data-${key}]`), v = el?.dataset[key]; for (const x of $$(`[data-${key}]`, root)) x.classList.toggle('on', /over|in$/.test(ev) && v !== undefined && x.dataset[key] === v); }); };
for (const r of $$('.rec')) pair(r, 'k');
for (const r of $$('.gui')) pair(r, 'n');
const tabs = $$('.tabs button');
const pick = b => { for (const x of tabs) { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; } };
tabs.forEach((b, i) => { b.onclick = () => pick(b); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); } }; });
const tabHash = () => { const b = document.getElementById(`t-${location.hash.slice(1)}`); if (b) { pick(b); scrollTo(0, 0); } };
if (tabs.length) { tabHash(); addEventListener('hashchange', tabHash); }
$('.strip [aria-current]')?.parentElement.parentElement.scrollTo({ left: $('.strip [aria-current]').offsetLeft + $('.strip [aria-current]').offsetWidth / 2 - innerWidth / 2 });

// ---------- the picture goes with the visitor, from the home page to the item's page and back ----------
const slugOf = u => (u ? new URL(u).pathname.split('/').at(-2) ?? '' : '');
const picOf = slug => { const all = $$(`.me-home [data-pic="${CSS.escape(slug)}"]`); return all.find(p => { const r = p.getBoundingClientRect(); return p === lastPic || (r.top < innerHeight && r.bottom > 0 && p.closest('.sc').classList.contains('lit') && +getComputedStyle(p.closest('.st') ?? p).opacity > 0.9); }); };
let lastPic = null;
addEventListener('click', e => { lastPic = $('[data-pic]', e.target.closest('li,.hs') ?? document.createElement('i')); }, true);
const calm = v => { v?.ready.catch(() => {}); v?.finished.catch(() => {}); v?.updateCallbackDone.catch(() => {}); }; // a page left too soon cancels the picture's trip: nothing to report
const name = p => { if (p) p.style.viewTransitionName = 'pic'; return p; };
addEventListener('pageswap', e => { calm(e.viewTransition); if (e.viewTransition && $('.me-home')) name(lastPic?.dataset.pic === slugOf(e.activation?.entry.url) ? lastPic : null); });
addEventListener('pagereveal', e => { calm(e.viewTransition); if (!e.viewTransition || !$('.me-home')) return; const p = name(picOf(slugOf(window.navigation?.activation?.from?.url))); e.viewTransition.finished.finally(() => p && (p.style.viewTransitionName = '')); });
