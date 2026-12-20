// Quantum Digital Pump. Sources, all in the mod (src/main/java/io/github/enzodr/mekanismengineering/):
// - client/render/PumpScreen.java (+ QuantumScreen.java): the wide screen. The bare terminal is the Quantum Digital Miner's art
//   (textures/block/quantum_digital_miner/screen_run.png): its 3-pixel frame as it is, the inside stretched from column 10, the dividing line (rows 88-89,
//   x 16 to 689, column 20) kept while the pump works. On it: "> Hello there..." (scale 2, HIGH, y 14), the name (scale 2, MID, y 46), the small line
//   (scale 1, MID, y 72), the console (scale 1, x 300, y 12, 14 a row), the state and the count (scale 2, HIGH, y 98), the bar (scale 2, y 128) drawn
//   WHOLE, brackets and empty cells too, in the fluid's colour (water 0x5096FF, lava 0xFF8C28, MID while searching). A zone done shows the resting
//   picture: the terminal without the line, the header lower (y 18 / 52) and the long console (x 280). No shadow under the text.
// - common/pump/PumpScreenReadout.java: phases SEARCHING (empty bar, "scanning the zone...", sub line without fluid, flow 0), PUMPING, DONE (zone empty).
//   Words: lang gui.mekanismengineering.qdp_screen.* (en_us / fr_fr). Numbers: a space every three digits.
// - The pump takes the nearest sources first, one after the other (guide); a source it takes does not come back. Lava flows at 0.75 x the water rate.
// The scene is the mod's flat test world, nothing more (as on its captures: flat grass, the sky, the machine on the grass): the sources stand in holes of
// that same ground, and the dirt under the grass shows once a hole is empty. The streams are an illustration: the game draws none.
import * as THREE from 'three';
import { getTexture, setTint, frameAt } from '../mcmodel.js';
import { caption } from './ui.js';
import { L, lang, tr } from '../i18n.js';
import { loadFont, width, write as writeAt } from './mcfont.js';

// the game's words (lang/fr_fr.json, gui.mekanismengineering.qdp_screen.*) and the captions, in French
const FRL = {
  'SEARCHING': 'RECHERCHE', 'PUMPING · {p} %': 'POMPAGE · {p} %', 'scanning the zone...': 'analyse de la zone...',
  '{n} source left': '{n} source restante', '{n} sources left': '{n} sources restantes',
  '{f} · radius {r} · {rate} mB/t': '{f} · rayon {r} · {rate} mB/t', 'radius {r} · {rate} mB/t': 'rayon {r} · {rate} mB/t',
  'Water': 'Eau', 'Lava': 'Lave',
  'Running: the pump takes the nearest source first, then the next one. The streams are an illustration; the screen is the one the machine shows.':
    'En marche : la pompe prend la source la plus proche, puis la suivante. Les filets sont une illustration ; l\'écran est celui de la machine.',
  'Zone empty: the screen goes back to its resting picture. A source the pump took does not come back; the picture then starts again from the beginning.':
    'Zone vide : l\'écran revient à son image de repos. Une source prise ne revient pas ; l\'image repart ensuite du début.',
  'Idle: the pump is stopped until Start is pressed, and the screen is dark.': 'Inactif : la pompe reste à l\'arrêt tant qu\'on n\'appuie pas sur Démarrer, et l\'écran est éteint.',
  'Water first, then lava (12 times the energy of water). The radius is a setting (10 at first, up to 128); the figures are examples.':
    'D\'abord de l\'eau, puis de la lave (12 fois l\'énergie de l\'eau). Le rayon est un réglage (10 au départ, jusqu\'à 128) ; les chiffres sont des exemples.',
};
const t = (en, vars) => { const f = lang() === 'fr' && FRL[en]; return f ? tr('en', f, vars) : L(en, vars); };
const group = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

// QuantumScreen.java / PumpScreen.java
const W = 704, H = 160, SCALE = 2, LINE_Y = 98, BAR_Y = 128, PAD = 22, RIGHT_PAD = 24, FRAME = 3;
const HELLO_Y = 14, NAME_Y = 46, SUB_Y = 72, CONSOLE_X = 300, CONSOLE_Y = 12, PITCH = 14;
const REST_HELLO_Y = 18, REST_NAME_Y = 52, REST_CONSOLE_X = 280;
const HIGH = '#96fff0', MID = '#64d1c7';
const NAME = 'Quantum Digital Pump';
const RUN_CONSOLE = [['Successfully installed fluid_update.exe', MID], ['Firmware updated', MID], ['Update installed:', HIGH], [NAME, HIGH], ['C:\\qdp>_', MID]];
const REST_CONSOLE = [['Electric Pump [V10.7.19.85]', HIGH], ['', MID], ['C:\\pump>mek install fluid_update.exe', MID], ['Downloading fluid_update.exe... done', MID],
  ['Successfully installed fluid_update.exe', MID], ['Firmware updated', MID], ['', MID], ['Update installed:', HIGH], [NAME, HIGH], ['C:\\qdp>_', MID]];

// the fluids: still / flowing textures, tint of the grey water art (vanilla plains water), the machine's glow (ClientSetup), the bar (PumpScreen), the rate
const FLUIDS = [
  { id: 'water', name: 'Water', still: 'minecraft:block/water_still', flow: 'minecraft:block/water_flow', tint: 0x3F76E4, glow: 0x3F76E4, bar: '#5096ff', rate: 16000 },
  { id: 'lava', name: 'Lava', still: 'minecraft:block/lava_still', flow: 'minecraft:block/lava_flow', tint: 0xFFFFFF, glow: 0xFF8A24, bar: '#ff8c28', rate: 12000 },
];
const RADIUS = 10;                                     // the pump's starting radius (screen line only: the sources are well inside it)

// three sources, each alone in its own hole so that each one is seen to be taken once: two of water on the machine's west side, one of lava on its east
// side, in the order the pump takes them (water first, the nearest first). They stand apart so that no stream passes in front of another source's hole.
const SOURCES = [[-1.5, 0.5, 0], [-1.5, -2.5, 0], [2.5, -1.5, 1]];   // x, z of the cell centre, fluid (index in FLUIDS); the surface is at y -1.125
const GROUND = -1;                                     // the ground's top: the model stands one block under its own block
const HOLES = SOURCES.map(([x, z]) => [x - 0.5, x + 0.5, z - 0.5, z + 0.5]);   // the hole each source stands in: x0, x1, z0, z1
const GRASS = 0x91BD59;                                // the plains grass colour, as on the test world
const FAN = new THREE.Vector3(0.5, 1.45, 0.69);       // the fan on top of the machine, where the streams go in
const LEVEL = 0.875;                                   // a source block's surface, as in the game

// the cycle (ms): search, pump the sources one after the other (a stream starts only when the one before is over), the empty zone, then the cut.
// Nothing comes back within a cycle: the picture starts again only after the cut.
const SEARCH = 1000, LIFE = 1500, STEP = LIFE, REST = 1500, CUT = 500;
const PUMP = STEP * (SOURCES.length - 1) + LIFE;
const CYCLE = SEARCH + PUMP + REST + CUT, LOOP = CYCLE;
const STILL_AT = SEARCH + LIFE * 0.6;                  // reduced motion: water, mid-pumping
const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = x => x * x * (3 - 2 * x);
/** Where source `i`'s stream is at `ph` (ms into the cycle): head and tail along the stream (0..1) and the level left in the source. */
function stream(i, ph) {
  const u = (ph - SEARCH - i * STEP) / LIFE;
  if (u <= 0) return { head: 0, tail: 0, level: LEVEL };
  if (u >= 1) return { head: 1, tail: 1, level: 0 };
  return { head: ease(clamp01(u / 0.3)), tail: ease(clamp01((u - 0.7) / 0.3)), level: LEVEL * (1 - ease(clamp01((u - 0.15) / 0.75))) };
}

/** A box with the face brightness of the game's block models (top 1, bottom 0.5, east/west 0.6, north/south 0.8) and, for a strip, the first frame's UVs. */
function blockGeo(frames = 1) {
  const g = new THREE.BoxGeometry(1, 1, 1), shade = [0.6, 0.6, 1, 0.5, 0.8, 0.8], col = [];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) col.push(shade[f], shade[f], shade[f]);
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  if (frames > 1) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - (1 - uv.getY(i)) / frames); }
  return g;
}

/**
 * The mod's flat test world, as its captures show it: flat grass as far as the view goes, and the sky. The grass is one sheet with its top at `y`, each
 * block one tile of the game's texture; its far edge is square to the starting view (`yaw`), `far` blocks behind the origin, so it reads as the horizon.
 * Each of `holes` ([x0, x1, z0, z1], whole blocks) is dug one block deep: its walls are the sides of the grass blocks around it and its floor the dirt under them.
 */
async function ground(base, scene, y, holes, yaw, far) {
  const [top, side, over, dirt] = await Promise.all(['grass_block_top', 'grass_block_side', 'grass_block_side_overlay', 'dirt'].map(n => getTexture(base, 'minecraft:block/' + n)));
  const s = side.image.width, sheetOf = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
  const game = (c, mips) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    // big on the picture, a texel stays a sharp square; small, the game's mipmaps blend the texels instead of dropping some
    t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter; t.generateMipmaps = mips;
    return t;
  };
  // the top of the grass, as the game lays it (blockstates/grass_block.json): the same tile on every block, turned 0, 90, 180 or 270 degrees at random.
  // One sheet of TILES x TILES blocks of the game's own texels, repeated.
  const TILES = 16, tops = sheetOf(TILES * s), tk = tops.getContext('2d'); tk.imageSmoothingEnabled = false;
  for (let i = 0; i < TILES; i++) for (let j = 0; j < TILES; j++) {
    const turn = (Math.imul(i * 73856093 ^ j * 19349663, 83492791) >>> 13) & 3;
    tk.save(); tk.translate((i + 0.5) * s, (j + 0.5) * s); tk.rotate(turn * Math.PI / 2); tk.drawImage(top.image, 0, 0, s, s, -s / 2, -s / 2, s, s); tk.restore();
  }
  const topTex = game(tops, true); topTex.repeat.set(1 / TILES, 1 / TILES);
  // a grass block's side, as the game draws it: the dirt side, then the overlay multiplied by the grass colour
  const c = sheetOf(s), o = sheetOf(s), k = o.getContext('2d'); k.drawImage(over.image, 0, 0);
  k.globalCompositeOperation = 'multiply'; k.fillStyle = '#' + GRASS.toString(16); k.fillRect(0, 0, s, s);
  k.globalCompositeOperation = 'destination-in'; k.drawImage(over.image, 0, 0);
  const g = c.getContext('2d'); g.drawImage(side.image, 0, 0); g.drawImage(o, 0, 0);
  const sideTex = game(c, false);
  dirt.wrapS = dirt.wrapT = THREE.RepeatWrapping; dirt.needsUpdate = true;
  const out = new THREE.Group(), cy = Math.cos(yaw), sy = Math.sin(yaw), WIDE = 40;
  // the sheet: a wide rectangle turned to the view (u across it, v away from it), the holes cut out; a point's texture place is its place in the world
  const at = (u, v) => new THREE.Vector2(u * cy + v * sy, -u * sy + v * cy);
  const shape = new THREE.Shape([at(-WIDE, -WIDE), at(WIDE, -WIDE), at(WIDE, far), at(-WIDE, far)]);
  for (const [x0, x1, z0, z1] of holes) shape.holes.push(new THREE.Path([new THREE.Vector2(x0, z0), new THREE.Vector2(x0, z1), new THREE.Vector2(x1, z1), new THREE.Vector2(x1, z0)]));
  const sheet = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: topTex, color: GRASS, side: THREE.DoubleSide }));
  sheet.position.y = y; out.add(sheet);
  // each hole's walls (the game's face brightness: 0.6 east and west, 0.8 north and south) and its floor
  const quad = (w, h, map, shade) => {
    const q = new THREE.PlaneGeometry(w, h), uv = q.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h);
    return new THREE.Mesh(q, new THREE.MeshBasicMaterial({ map, color: new THREE.Color(shade, shade, shade), side: THREE.DoubleSide }));
  };
  for (const [x0, x1, z0, z1] of holes) {
    const w = x1 - x0, d = z1 - z0, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    for (const [len, px, pz, turn, shade] of [[w, mx, z0, 0, 0.8], [w, mx, z1, 0, 0.8], [d, x0, mz, Math.PI / 2, 0.6], [d, x1, mz, Math.PI / 2, 0.6]]) {
      const q = quad(len, 1, sideTex, shade); q.position.set(px, y - 0.5, pz); q.rotation.y = turn; out.add(q);
    }
    const floor = quad(w, d, dirt, 0.7); floor.rotation.x = -Math.PI / 2; floor.position.set(mx, y - 1, mz); out.add(floor);
  }
  // the sky of the test world: the game's day sky, paler towards the horizon
  const sky = document.createElement('canvas'); sky.width = 2; sky.height = 64;
  const sk = sky.getContext('2d'), fade = sk.createLinearGradient(0, 0, 0, 64);
  fade.addColorStop(0, '#78a7ff'); fade.addColorStop(0.6, '#b4d0ff'); fade.addColorStop(1, '#b4d0ff');
  sk.fillStyle = fade; sk.fillRect(0, 0, 2, 64);
  scene.background = new THREE.CanvasTexture(sky); scene.background.colorSpace = THREE.SRGBColorSpace;
  return out;
}

export default async function setup(ctx) {
  const { stage, base, still, active, onObj, host } = ctx;
  const ids = ['mekanismengineering:block/quantum_digital_miner/screen_run', ...FLUIDS.flatMap(f => [f.still, f.flow])];
  const [runTex, ...fluidTex] = await Promise.all([...ids.map(id => getTexture(base, id)), loadFont(base)]);
  FLUIDS.forEach((f, i) => { f.stillTex = fluidTex[2 * i]; f.flowTex = fluidTex[2 * i + 1]; });
  let clock = still ? STILL_AT : 0;
  const phase = c => ((c % LOOP) + LOOP) % LOOP;
  // the fluid of the source the pump is on (the first one while it searches, the last one once the zone is empty)
  const fluidAt = c => FLUIDS[SOURCES[Math.min(SOURCES.length - 1, Math.max(0, Math.floor((phase(c) - SEARCH) / STEP)))][2]];

  // ---------------- the wide screen (model element x -14..30, y 1..11, z -14.02, in sixteenths)
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  const screenTex = new THREE.CanvasTexture(canvas);
  // the game draws these texels 1:1 on a big screen; a small view shrinks them, so mipmaps keep the letters whole instead of dropping rows
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.magFilter = THREE.NearestFilter; screenTex.minFilter = THREE.LinearMipmapLinearFilter;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(44 / 16, 10 / 16),
    new THREE.MeshBasicMaterial({ map: screenTex, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  screen.position.set(0.5, 6 / 16, -14.02 / 16 - 0.002); screen.rotation.y = Math.PI; screen.renderOrder = 3;
  onObj.add(screen);

  /** The bare terminal (PumpScreen): the art's frame as it is, the inside stretched from column 10, the dividing line kept or not. */
  function terminal(line) {
    const img = runTex.image, col = (c, y0, y1, x0, x1) => g.drawImage(img, c, y0, 1, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    g.clearRect(0, 0, W, H);
    g.drawImage(img, 0, 0, W, FRAME, 0, 0, W, FRAME); g.drawImage(img, 0, H - FRAME, W, FRAME, 0, H - FRAME, W, FRAME);
    g.drawImage(img, 0, FRAME, FRAME, H - 2 * FRAME, 0, FRAME, FRAME, H - 2 * FRAME);
    g.drawImage(img, W - FRAME, FRAME, FRAME, H - 2 * FRAME, W - FRAME, FRAME, FRAME, H - 2 * FRAME);
    if (line) { col(10, FRAME, 88, FRAME, W - FRAME); col(10, 88, 90, FRAME, 16); col(20, 88, 90, 16, 689); col(10, 88, 90, 689, W - FRAME); col(10, 90, H - FRAME, FRAME, W - FRAME); }
    else col(10, FRAME, H - FRAME, FRAME, W - FRAME);
  }
  const write = (text, x, y, colour, s = SCALE) => writeAt(g, text, x, y, colour, s);
  let painted = '';
  function paintScreen(fluid, ph) {
    const searching = ph < SEARCH, done = ph >= SEARCH + PUMP;
    const drained = SOURCES.reduce((n, s, i) => n + (LEVEL - stream(i, ph).level) / LEVEL, 0);
    const left = SOURCES.filter((s, i) => stream(i, ph).level > 0).length;
    const percent = Math.min(99, Math.floor(100 * drained / SOURCES.length));
    const key = [searching, done, left, percent, lang(), fluid.id].join();
    if (key === painted) return;
    painted = key;
    terminal(!done);
    write('> Hello there...', PAD, done ? REST_HELLO_Y : HELLO_Y, HIGH);
    write(NAME, PAD, done ? REST_NAME_Y : NAME_Y, MID);
    (done ? REST_CONSOLE : RUN_CONSOLE).forEach(([line, tone], k) => line && write(line, done ? REST_CONSOLE_X : CONSOLE_X, CONSOLE_Y + k * PITCH, tone, 1));
    if (!done) {
      write(searching ? t('radius {r} · {rate} mB/t', { r: RADIUS, rate: 0 })
        : t('{f} · radius {r} · {rate} mB/t', { f: t(fluid.name), r: RADIUS, rate: group(fluid.rate) }), PAD, SUB_Y, MID, 1);
      const line = searching ? t('SEARCHING') : t('PUMPING · {p} %', { p: percent });
      const count = searching ? t('scanning the zone...') : t(left === 1 ? '{n} source left' : '{n} sources left', { n: group(left) });
      write(line, PAD, LINE_Y, HIGH);
      write(count, W - RIGHT_PAD - width(count) * SCALE, LINE_Y, HIGH);
      const cells = Math.max(1, Math.floor((W - 2 * PAD - 2 * width('[') * SCALE) / Math.max(1, width('█') * SCALE)));
      const filled = searching ? 0 : Math.round(cells * percent / 100);
      write(`[${'█'.repeat(filled)}${'░'.repeat(cells - filled)}]`, PAD, BAR_Y, searching ? MID : fluid.bar);
    }
    screenTex.needsUpdate = true;
  }

  // ---------------- the test world: the grass, the sky, the sources in their holes
  const yaw = 12 * Math.PI / 180, pitch = 24 * Math.PI / 180;
  const world = new THREE.Group(); stage.root.add(world);
  world.add(await ground(base, stage.scene, GROUND, HOLES, yaw, 5));
  // each fluid: its source blocks (the animated still texture) and its streams (the flowing texture, scrolled towards the machine)
  for (const f of FLUIDS) {
    const frames = f.stillTex.userData.frames || 1, geo = blockGeo(frames);
    const mat = new THREE.MeshBasicMaterial({ map: f.stillTex, vertexColors: true, color: f.tint, transparent: f.id === 'water', opacity: 0.9 });
    f.block = (x, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, GROUND - 1, z); m.renderOrder = 4; world.add(m); return m; };
    // the flowing art, first frame, turned a quarter so that it runs along the stream
    const img = f.flowTex.image, s = img.width, c = document.createElement('canvas'); c.width = c.height = s;
    const k = c.getContext('2d'); k.imageSmoothingEnabled = false; k.translate(s, 0); k.rotate(Math.PI / 2); k.drawImage(img, 0, 0, s, s, 0, 0, s, s);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    f.flowMap = tex;
    const smat = new THREE.MeshBasicMaterial({ map: tex, color: f.tint, transparent: true, opacity: f.id === 'water' ? 0.8 : 0.92, depthWrite: false, side: THREE.DoubleSide });
    f.stream = (x, z) => {
      const curve = new THREE.CubicBezierCurve3(new THREE.Vector3(x, GROUND - 0.2, z), new THREE.Vector3(x, 1.9, z), new THREE.Vector3(FAN.x, 2.6, FAN.z), FAN);
      const len = curve.getLength(), tg = new THREE.TubeGeometry(curve, 64, 0.075, 8, false);
      const m = new THREE.Mesh(tg, smat); m.renderOrder = 5; m.frustumCulled = false; world.add(m);
      tex.repeat.set(len / 2, 0.25);                     // the art spans two blocks, as on a flowing fluid's side
      return m;
    };
  }
  const blocks = SOURCES.map(([x, z, f]) => FLUIDS[f].block(x, z)), streams = SOURCES.map(([x, z, f]) => FLUIDS[f].stream(x, z));

  // ---------------- the view: nearly from the front, as the game's capture of the machine, so that the screen reads; a little from above and from the
  // side, so that the holes show
  stage.dir.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  stage.pad = 0.03;
  stage.fitBox = () => new THREE.Box3(new THREE.Vector3(-2.1, -1, -3), new THREE.Vector3(3.1, 2.3, 2));
  stage.frame(true, false);

  // ---------------- one picture for a time of the loop
  const note = caption(host, ''), more = caption(host, '');
  let said = '', cut = 1;
  function frame() {
    const on = active.on, fluid = on ? fluidAt(clock) : FLUIDS[0], ph = on ? phase(clock) : 0;
    // every source is there from the start, and each is drained once: a level only goes down, a stream runs once
    blocks.forEach((b, i) => {
      const level = on ? stream(i, ph).level : LEVEL;
      b.visible = level > 0.002; b.scale.set(1, level, 1); b.position.y = GROUND - 1 + level / 2;
    });
    streams.forEach((m, i) => {
      const s = on ? stream(i, ph) : { head: 0, tail: 0 }, a = Math.round(s.tail * 64), z = Math.round(s.head * 64);
      m.visible = z > a; m.geometry.setDrawRange(a * 8 * 6, (z - a) * 8 * 6);
    });
    for (const f of FLUIDS) {
      const anim = f.stillTex.userData.anim;
      if (anim) f.stillTex.offset.y = -frameAt(anim, clock) / f.stillTex.userData.frames;
      f.flowMap.offset.x = -(clock / 1000) * 1.4;      // runs from the source to the machine
    }
    if (on) { paintScreen(fluid, ph); setTint(onObj, 0, fluid.glow); }
    // the cut before the picture starts again (live only; the pictures of the home page fade in their own assembly)
    const k = !on || still ? 1 : ph > CYCLE - CUT ? Math.abs((ph - (CYCLE - CUT / 2)) / (CUT / 2)) : 1;
    if (k !== cut) { cut = k; stage.renderer.domElement.style.opacity = String(k); }
    const now = !on ? 'idle' : ph >= SEARCH + PUMP ? 'done' : 'run';
    if (now + lang() !== said) {
      said = now + lang();
      note.set(now === 'idle' ? t('Idle: the pump is stopped until Start is pressed, and the screen is dark.')
        : now === 'done' ? t('Zone empty: the screen goes back to its resting picture. A source the pump took does not come back; the picture then starts again from the beginning.')
          : t('Running: the pump takes the nearest source first, then the next one. The streams are an illustration; the screen is the one the machine shows.'));
      more.set(t('Water first, then lava (12 times the energy of water). The radius is a setting (10 at first, up to 128); the figures are examples.'));
    }
  }
  let held = false;
  if (!still) stage.live((now, dt) => { if (held || !active.on) return false; clock += dt; frame(); return true; }, { fps: 30 });
  active.onChange(() => { clock = still ? STILL_AT : 0; painted = ''; frame(); stage.draw(); });
  frame(); active.set(true);

  // for the pictures of the home page: put the loop at an exact time (the live loop is held)
  host.__qdp = {
    loop: LOOP, cycle: CYCLE, search: SEARCH, pump: PUMP, rest: REST, cut: CUT, still: STILL_AT, step: STEP, sources: SOURCES.length,
    // what the picture shows at a time of the loop, for a check of the order: each source's level and whether its stream runs, the screen's count
    state(ms) { const ph = phase(ms); return { levels: SOURCES.map((s, i) => stream(i, ph).level), streams: SOURCES.map((s, i) => { const u = stream(i, ph); return u.head > u.tail; }), fluid: fluidAt(ms).id }; },
    at(ms) { held = true; if (!active.on) active.set(true); clock = ms; frame(); stage.renderer.domElement.style.opacity = '1'; cut = 1; stage.drawNow(); },
    zoom(z) { stage.cam.zoom = z; stage.cam.updateProjectionMatrix(); stage.drawNow(); },
  };
}
setup.active = true;
setup.tints = () => ({ 0: 0x3F76E4 });
