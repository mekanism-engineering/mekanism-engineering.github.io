// Precision Multiblock Constructor: the projector that prints its hologram, then builds the structure, as the game does.
// Sources, all in the mod (src/main/java/io/github/enzodr/mekanismengineering/):
// - common/constructor/HologramPrint.java: the print sweep. millis(height) = clamp(900 + 90 * height, 1200, 2600); the progress is a smoothstep of
//   the linear one; the front is (height + 3) * progress; a layer is printed while y < front; the 3 layers behind the front glow
//   (glow = clamp(1 - (front - y - 1) / 3, 0, 1), colours lifted towards white by 0.7 * glow).
// - client/render/ConstructorHologram.java: one see-through cube per place of the shell (inset 0.07, fill alpha 0.28 + 0.3 glow, edge alpha 0.6 + 0.35 glow,
//   teal), the box outline (teal, grown by 0.02), a slab at the print front (laser blue, alpha 0.3 + 0.2 pulse, pulse = 0.5 + 0.5 sin(ms / 300)),
//   four beams from the lens to the bottom corners of the box (alpha 0.7). While it builds, the cubes shown are those above the layer in hand,
//   and a second slab marks that layer (alpha 0.22 + 0.2 pulse).
// - the lens sits on the back of the projector, 22/16 of a block high.
// - common/constructor/Plan*, StructurePlan: the structure rises behind the machine (facing north: towards +z), centred on it, floor at its level,
//   a gap of one empty place; the blocks go layer by layer, row by row from the machine side, the master block last.
// What the demo changes: the game builds at 4 blocks a tick without upgrades (a few seconds for a structure this size); the demo takes 30 seconds,
// as asked, then the structure disappears at once and the cycle starts over. The sizes are examples inside the sizes the game allows.
// Not reproduced: the red boxes of blocks in the way, the sounds, and the connected textures (CTM) of the casing, glass and evaporation blocks:
// the blocks show their base texture.
import * as THREE from 'three';
import { buildBlock, variantFor } from '../mcmodel.js';
import { cells as refineryCells, stateOf as refineryState } from '../refinery.js';
import { caption } from './ui.js';
import { lang } from '../i18n.js';
import { loadFont, width, write as writeFont } from './mcfont.js';

const T = (en, fr) => (lang() === 'fr' ? fr : en);
const GEN = 'mekanismgenerators:', MEK = 'mekanism:', ME = 'mekanismengineering:';
const BUILD_MS = 30000, HOLD_MS = 2200;
const INSET = 0.07, OUTSET = 0.02, GAP = 1;
const TEAL = [0.33, 0.84, 0.78], LASER = [0.45, 0.88, 1.0];
const LENS = new THREE.Vector3(0.5, 22 / 16, 1 + 1 / 64);
const srgb = ([r, g, b]) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
const smooth = x => x * x * (3 - 2 * x);
const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
const lift = (c, glow) => c.map(v => v + (1 - v) * 0.7 * glow);

// ---------------------------------------------------------------------------------------------------------------- the structures
// each returns the places of the box: x across, y up, z from the wall that faces the machine; `master` is the block laid last
function fission(w = 5, h = 6, d = 5) {
  const places = [];
  for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
    const edge = (x === 0 || x === w - 1) + (y === 0 || y === h - 1) + (z === 0 || z === d - 1);
    let id, props = {}, master = false;
    if (edge >= 2) id = GEN + 'fission_reactor_casing';
    else if (edge === 1) id = GEN + 'reactor_glass';                     // the glass module (on by default) replaces the casing of every face place
    else if (x % 2 !== z % 2) continue;                                  // the inside: assemblies in columns, air between
    else id = GEN + (y <= h - 3 ? 'fission_fuel_assembly' : 'control_rod_assembly');
    if (x === ((w - 1) >> 1) && y === ((h - 1) >> 1) && z === 0) { id = GEN + 'fission_reactor_port'; props = { mode: 'input' }; master = true; }
    places.push({ x, y, z, id, props, master });
  }
  return { w, h, d, places };
}
function evaporation(h = 10) {
  const w = 4, d = 4, places = [];
  for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
    const edge = (x === 0 || x === w - 1) + (y === 0 || y === h - 1) + (z === 0 || z === d - 1);
    if (edge === 0) continue;                                            // hollow
    if (edge === 1 && y === h - 1) continue;                             // the roof is open
    const master = x === 1 && y === 1 && z === 0;
    places.push(master
      ? { x, y, z, id: MEK + 'thermal_evaporation_controller', props: { facing: 'north', active: false }, master }
      : { x, y, z, id: MEK + 'thermal_evaporation_block', props: {}, master: false });
  }
  return { w, h, d, places };
}
function refinery() {
  const all = refineryCells({ accelerators: 8, module: true });
  const places = all.filter(c => c.id).map(c => ({ x: 8 + c.dx, y: c.dy, z: c.dz, id: ME + c.id, props: refineryState(c, all), master: /controller/.test(c.id) }));
  return { w: 10, h: 4, d: 3, places };
}
const KINDS = {
  fission: { make: fission, name: () => T('Fission Reactor', 'Réacteur à fission') },
  refinery: { make: refinery, name: () => 'Quantum Ore Refinery' },
  evaporation: { make: evaporation, name: () => T('Thermal Evaporation Plant', "Usine d'évaporation thermique") },
};

/** The order of the game: layer by layer, row by row from the machine, each row in the other direction, the master block last. */
function ordered(s) {
  const key = p => (p.master ? 1e9 : p.y * 1e5 + p.z * 100 + (p.z % 2 === 0 ? p.x : s.w - 1 - p.x));
  return s.places.slice().sort((a, b) => key(a) - key(b));
}
/** The shell: places that do not have a solid place on all six sides. */
function shellOf(places) {
  const set = new Set(places.map(p => `${p.x},${p.y},${p.z}`));
  return places.filter(p => ![[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every(([a, b, c]) => set.has(`${p.x + a},${p.y + b},${p.z + c}`)));
}

// one geometry for all the cubes of a layer: 8 corners a cube, 12 triangles and 12 edges (corner bits: 1 = x, 2 = y, 4 = z)
const FACES = [[0, 4, 6, 2], [1, 3, 7, 5], [0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6]];
function cubesOf(list) {
  const pos = [], tri = [], edge = [];
  list.forEach(([x, y, z], i) => {
    const b = i * 8;
    for (let k = 0; k < 8; k++) pos.push(x + (k & 1 ? 1 - INSET : INSET), y + (k & 2 ? 1 - INSET : INSET), z + (k & 4 ? 1 - INSET : INSET));
    for (const [a, c, d, e] of FACES) tri.push(b + a, b + c, b + d, b + a, b + d, b + e);
    for (let k = 0; k < 8; k++) for (const bit of [1, 2, 4]) if (!(k & bit)) edge.push(b + k, b + (k | bit));
  });
  const attr = () => new THREE.Float32BufferAttribute(pos, 3);
  const fill = new THREE.BufferGeometry(), line = new THREE.BufferGeometry();
  fill.setAttribute('position', attr()); fill.setIndex(tri);
  line.setAttribute('position', attr()); line.setIndex(edge);
  return { fill, line };
}

export default async function setup(ctx) {
  const { stage, base, still, host, active, choice } = ctx;
  const note = caption(host);
  const world = new THREE.Group(); stage.root.add(world);

  // ---------------- what the hologram draws besides the cubes: outline, four beams, two slabs
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(unit), new THREE.LineBasicMaterial({ color: srgb(TEAL), transparent: true, opacity: 0.9, depthWrite: false }));
  const beams = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: srgb(LASER), transparent: true, opacity: 0.7, depthWrite: false }));
  const slab = () => new THREE.Mesh(unit, new THREE.MeshBasicMaterial({ color: srgb(LASER), transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  const printSlab = slab(), layerSlab = slab();
  for (const m of [outline, beams]) { m.renderOrder = 6; world.add(m); }
  for (const m of [printSlab, layerSlab]) { m.renderOrder = 5; m.visible = false; world.add(m); }

  // ---------------- one structure, built when it is first chosen
  const built = {};
  let cur = null, clock = 0, token = 0, kindKey = 'fission', paused = false, placedNow = -1;
  async function make(key) {
    if (built[key]) return built[key];
    const s = KINDS[key].make(), order = ordered(s);
    s.minX = Math.trunc(-(s.w - 1) / 2);
    const holder = new THREE.Group(); holder.visible = false; world.add(holder);
    // the real blocks, one template a kind of block (the clones share its geometry and materials)
    const tpl = new Map(), blocks = new THREE.Group(), missing = []; holder.add(blocks);
    s.seq = [];
    for (const p of order) {
      const k = p.id + JSON.stringify(p.props);
      if (!tpl.has(k)) {
        try { const v = await variantFor(base, p.id, p.props); tpl.set(k, await buildBlock(base, v.model, { x: v.x || 0, y: v.y || 0 })); }
        catch (e) { console.warn(e.message); tpl.set(k, null); missing.push(p.id); }
      }
      const o = tpl.get(k) && tpl.get(k).clone();
      if (o) { o.position.set(s.minX + p.x, p.y, GAP + 1 + p.z); o.visible = false; blocks.add(o); }
      s.seq.push(o);
    }
    // the cubes, one mesh a layer so that a layer has its own glow and can be shown or hidden
    s.layers = [];
    const shell = shellOf(order);
    for (let y = 0; y < s.h; y++) {
      const list = shell.filter(p => p.y === y).map(p => [s.minX + p.x, p.y, GAP + 1 + p.z]);
      if (!list.length) { s.layers.push(null); continue; }
      const g = cubesOf(list);
      const fill = new THREE.Mesh(g.fill, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      const line = new THREE.LineSegments(g.line, new THREE.LineBasicMaterial({ transparent: true, depthWrite: false }));
      fill.renderOrder = 3; line.renderOrder = 4; holder.add(fill, line);
      s.layers.push({ fill, line });
    }
    Object.assign(s, { holder, order, missing });
    s.printMs = Math.min(2600, Math.max(1200, 900 + 90 * s.h));
    s.total = s.printMs + BUILD_MS + HOLD_MS;
    s.box = new THREE.Box3(new THREE.Vector3(Math.min(s.minX, 0), 0, 0), new THREE.Vector3(Math.max(s.minX + s.w, 1), Math.max(s.h, 2), GAP + 1 + s.d));
    return (built[key] = s);
  }

  // ---------------- one picture of the cycle at `ms` (idle: the finished hologram, standing still)
  function slabAt(m, s, y, alpha) {
    m.visible = alpha > 0.01;
    if (!m.visible) return;
    m.scale.set(s.w + 2 * OUTSET, 0.06, s.d + 2 * OUTSET); m.position.set(s.minX + s.w / 2, y, GAP + 1 + s.d / 2);
    m.material.opacity = Math.min(alpha, 1);
  }
  function setPlaced(s, k) {
    if (k === placedNow) return;
    placedNow = k;
    s.seq.forEach((o, i) => { if (o) o.visible = i < k; });
  }
  let text = '';
  function render(ms, idle = false) {
    const s = cur, h = s.h, n = s.order.length, pulse = 0.5 + 0.5 * Math.sin(ms / 300);
    const bt = ms - s.printMs;
    const printing = !idle && ms < s.printMs, building = !idle && bt >= 0 && bt < BUILD_MS;
    const placed = idle || printing ? 0 : building ? Math.min(n, Math.floor(n * bt / BUILD_MS)) : n;
    const front = printing ? (h + 3) * smooth(clamp01(ms / s.printMs)) : h + 3;
    const layer = building ? s.order[Math.min(placed, n - 1)].y : h, from = Math.min(layer + 1, h);
    setPlaced(s, placed);
    s.layers.forEach((l, y) => {
      if (!l) return;
      const on = idle || printing ? y < front : building && y >= from;
      l.fill.visible = l.line.visible = on;
      if (!on) return;
      const glow = clamp01(1 - (front - y - 1) / 3), c = srgb(lift(TEAL, glow));
      l.fill.material.color.copy(c); l.fill.material.opacity = 0.28 + 0.3 * glow;
      l.line.material.color.copy(c); l.line.material.opacity = 0.6 + 0.35 * glow;
    });
    slabAt(printSlab, s, front, printing && front > 0 && front <= h ? 0.3 + 0.2 * pulse : 0);
    slabAt(layerSlab, s, from, building ? 0.22 + 0.2 * pulse : 0);
    outline.material.opacity = idle || ms >= s.printMs || front > h ? 0.9 : 0.5;
    // the phase, said in words under the view
    let t;
    if (idle) t = T('Idle: the hologram stands still, as it does when it is switched on and nothing is being built.', "Inactif : l'hologramme reste immobile, comme quand il est allumé et que rien ne se construit.");
    else if (printing) t = T('The projector prints the hologram from the bottom up.', "Le projecteur imprime l'hologramme de bas en haut.");
    else if (building) t = T(`Building, layer ${layer + 1} of ${h}: the see-through cubes are still to place, the real blocks rise from the floor. This demo takes 30 seconds; in the game the speed depends on the Speed Upgrades.`,
      `Construction, étage ${layer + 1} sur ${h} : les cubes translucides restent à poser, les vrais blocs montent depuis le sol. Cette démonstration dure 30 secondes ; dans le jeu, la vitesse dépend des Speed Upgrades.`);
    else t = T('Done: the master block is placed last and the structure forms. It disappears at once and the cycle starts again.', "Terminé : le bloc maître est posé en dernier et la structure se forme. Elle disparaît d'un coup, puis le cycle recommence.");
    if (t !== text) { text = t; note.set(t); }
  }

  // ---------------- choosing the structure
  async function show(key) {
    const mine = ++token;
    const s = await make(key);
    if (mine !== token) return;
    if (cur) cur.holder.visible = false;
    cur = s; kindKey = key; clock = 0; placedNow = -1; text = '';
    s.holder.visible = true;
    // outline and beams for this box (the box grown by 0.02, the beams to its four bottom corners)
    outline.scale.set(s.w + 2 * OUTSET, s.h + 2 * OUTSET, s.d + 2 * OUTSET);
    outline.position.set(s.minX + s.w / 2, s.h / 2, GAP + 1 + s.d / 2);
    const x0 = s.minX - OUTSET, x1 = s.minX + s.w + OUTSET, z0 = GAP + 1 - OUTSET, z1 = GAP + 1 + s.d + OUTSET, c = [];
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) c.push(LENS.x, LENS.y, LENS.z, x, -OUTSET, z);
    beams.geometry.setAttribute('position', new THREE.Float32BufferAttribute(c, 3));
    stage.fitBox = () => s.box.clone();
    stage.frame(true, false);
    if (still) { clock = s.printMs + BUILD_MS * 0.45; render(clock); }
    else render(0, !active.on);
    stage.draw();
  }

  // the view from the machine's west side: the machine on the left, the structure rising behind it on the right
  const yaw = 62 * Math.PI / 180, pitch = 24 * Math.PI / 180;
  stage.dir.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));

  choice(T('Structure', 'Structure'), Object.entries(KINDS).map(([k, v]) => [k, v.name()]), kindKey, k => show(k));
  await show(kindKey);

  // ---------------- the cycle: print, build, hold, vanish at once, again
  active.onChange(on => { clock = 0; if (cur) render(0, !on); stage.draw(); });
  if (!still) {
    stage.live((now, dt) => {
      if (!cur || paused || !active.on) return false;
      clock += dt; if (clock >= cur.total) clock -= cur.total;
      render(clock);
      return true;
    }, { fps: 30 });
    active.set(true);
  }

  // for the pictures of the home page: put the cycle at an exact time (the live loop is held)
  host.__constructor = {
    kinds: Object.keys(KINDS),
    hold(v = true) { paused = v; },
    async kind(k) { await show(k); },
    info: () => ({ printMs: cur.printMs, buildMs: BUILD_MS, holdMs: HOLD_MS, total: cur.total, blocks: cur.order.length, size: [cur.w, cur.h, cur.d], missing: cur.missing }),
    at(ms) { paused = true; if (!active.on) active.set(true); clock = ms; render(ms); stage.drawNow(); },
    /** One camera for all the structures (the union of their boxes), so that the projector stays put while they change. */
    async frameAll(zoom = 1) {
      const box = new THREE.Box3();
      for (const k of Object.keys(KINDS)) box.union((await make(k)).box);
      stage.fitBox = () => box.clone(); stage.frame(true, false);
      stage.cam.zoom = zoom; stage.cam.updateProjectionMatrix(); stage.drawNow();
    },
    /** A title in the game's font over the top-left corner of the view (only the pictures use it). */
    async title(text, scale = 2) {
      await loadFont(base);
      let c = host.querySelector(':scope > canvas.me-gif-title');
      if (!c) {
        c = document.createElement('canvas'); c.className = 'me-gif-title';
        c.style.cssText = 'position:absolute;left:14px;top:12px;pointer-events:none;image-rendering:pixelated';
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        host.append(c);
      }
      const w = (width(text) + 1) * scale, h = 12 * scale;   // accented letters stand 3 font pixels above the line
      c.width = w; c.height = h; c.style.width = w + 'px'; c.style.height = h + 'px';
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      writeFont(g, text, 0, 3 * scale, '#9ff5ea', scale, true);
    },
  };
}
setup.active = true;
