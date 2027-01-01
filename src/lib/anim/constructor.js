// Precision Multiblock Constructor: the projector that prints its hologram, then builds the structure, as the game does.
// Sources, all in the mod (src/main/java/io/github/enzodr/mekanismengineering/):
// - client/render/ConstructorHologram.java, version A frozen on 22 December 2026: the hologram is the real blocks of the plan turned to green light,
//   printed from the bottom up; while it waits a wave passes over it; while it builds a sheet of light lies on the row being laid, each block laid
//   flashes, and the blocks still to lay stay green; a last wave closes the run. The drawing itself is in hologram.js.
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
import { skin, ProjectorLight, printMs, headAt, fresh, wave, smooth, END_MS, FLASH_MS } from './hologram.js';

const T = (en, fr) => (lang() === 'fr' ? fr : en);
const GEN = 'mekanismgenerators:', MEK = 'mekanism:', ME = 'mekanismengineering:';
const BUILD_MS = 30000, HOLD_MS = 3200, GAP = 1;
const LENS = new THREE.Vector3(0.5, 22 / 16, 1 + 1 / 64);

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
export default async function setup(ctx) {
  const { stage, base, still, host, active, choice } = ctx;
  const note = caption(host);
  const world = new THREE.Group(); stage.root.add(world);

  // ---------------- the light of the projector, written again for each picture as it turns toward the eye
  const light = new ProjectorLight(LENS.toArray());
  stage.scene.add(light); stage.renderer.localClippingEnabled = true;
  stage.scene.onBeforeRender = (_, __, cam) => {
    if (!cur) return;
    // the camera has no perspective: its eye stands far back on the line of sight
    const eye = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2).multiplyScalar(1000).add(stage.controls.target);
    light.start(eye.toArray(), { x0: cur.minX, x1: cur.minX + cur.w, z0: GAP + 1, z1: GAP + 1 + cur.d, h: cur.h });
    shine(); light.end();
  };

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
    Object.assign(s, { holder, order, missing });
    s.holo = skin(s, p => tpl.get(p.id + JSON.stringify(p.props)), [s.minX, 0, GAP + 1]);
    holder.add(s.holo.group);
    s.printMs = printMs(s.h);
    s.total = s.printMs + BUILD_MS + HOLD_MS;
    s.box = new THREE.Box3(new THREE.Vector3(Math.min(s.minX, 0), 0, 0), new THREE.Vector3(Math.max(s.minX + s.w, 1), Math.max(s.h, 2), GAP + 1 + s.d));
    return (built[key] = s);
  }

  // ---------------- one picture at `ms` of the cycle (idle: the hologram is printed, then waits)
  function setPlaced(s, k) {
    if (k === placedNow) return;
    placedNow = k;
    s.seq.forEach((o, i) => { if (o) o.visible = i < k; });
  }
  let text = '';
  let now = { ms: 0, idle: true, placed: 0, layer: 0, row: 0 };
  function render(ms, idle = false) {
    const s = cur, h = s.h, n = s.order.length, bt = ms - s.printMs;
    const printing = ms < s.printMs, building = !idle && !printing && bt < BUILD_MS;
    const placed = idle || printing ? 0 : building ? Math.min(n - 1, Math.floor(n * bt / BUILD_MS)) : n;
    // the master block comes last, out of its row: the light stays where it is
    const { y: layer, z: row } = s.order[Math.min(placed, n - 2)], head = headAt(ms, h);
    now = { ms, bt, idle, printing, building, placed, layer, row };
    setPlaced(s, placed);
    s.holo.show(placed, printing ? head : 1e6,
      y => (printing ? fresh(head, y) : !building ? wave(bt, h, y) : y === layer ? 0.22 : 0),
      y => (!building ? 0.8 : y === layer ? 0.92 : 0.74));
    // the phase, said in words under the view
    let t;
    if (idle && !printing) t = T('Idle: the hologram waits, and a wave of light passes over it from time to time. Nothing is being built.', "Inactif : l'hologramme attend, et une vague de lumière passe dessus de temps en temps. Rien ne se construit.");
    else if (printing) t = T('The projector prints the hologram from the bottom up.', "Le projecteur imprime l'hologramme de bas en haut.");
    else if (building) t = T(`Building, layer ${layer + 1} of ${h}: the green blocks are still to place, the real blocks rise from the floor. This demo takes 30 seconds; in the game the speed depends on the Speed Upgrades.`,
      `Construction, étage ${layer + 1} sur ${h} : les blocs verts restent à poser, les vrais blocs montent depuis le sol. Cette démonstration dure 30 secondes ; dans le jeu, la vitesse dépend des Speed Upgrades.`);
    else t = T('Done: the master block is placed last and the structure forms. It disappears at once and the cycle starts again.', "Terminé : le bloc maître est posé en dernier et la structure se forme. Elle disparaît d'un coup, puis le cycle recommence.");
    if (t !== text) { text = t; note.set(t); }
  }

  /** The light of the picture `render` has set. */
  function shine() {
    const s = cur, { ms, bt, idle, printing, building, placed, layer, row } = now;
    if (printing) light.projection(ms / s.printMs, headAt(ms, s.h));
    if (printing || idle) { light.spot(1); if (idle) light.cone(smooth(0.86 * s.printMs, s.printMs + 200, ms) * (0.8 + 0.2 * Math.sin(ms / 1000 * 2.6))); return; }
    const each = BUILD_MS / s.order.length;
    for (let i = placed - 1; i >= 0; i--) {
      const age = (bt - (i + 1) * each) / FLASH_MS; if (age >= 1) break;
      for (const [p, side] of s.holo.flashSides(i, placed)) light.flash(p, side, Math.max(0, age));
    }
    if (building) { light.row(layer, row); light.cone(0.3); light.spot(1); return; }
    const end = (bt - BUILD_MS) / END_MS;
    if (end < 1) { light.last(end, s.holo.outer); light.spot(1 - end); }
  }

  // ---------------- choosing the structure
  async function show(key) {
    const mine = ++token;
    const s = await make(key);
    if (mine !== token) return;
    if (cur) cur.holder.visible = false;
    cur = s; kindKey = key; clock = 0; placedNow = -1; text = '';
    s.holder.visible = true;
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
  active.onChange(on => { clock = !still || !cur ? 0 : cur.printMs + (on ? BUILD_MS * 0.45 : 0); if (cur) render(clock, !on); stage.draw(); });
  if (!still) {
    stage.live((now, dt) => {
      if (!cur || paused) return false;
      clock += dt; if (active.on && clock >= cur.total) clock -= cur.total;
      render(clock, !active.on);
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
