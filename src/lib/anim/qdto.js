// Quantum Digital Time Overclocker. Sources, all in the mod (src/main/java/io/github/enzodr/mekanismengineering/):
// - client/render/OverclockerScreen.java: while the machine runs, its wide screen shows textures/block/quantum_digital_time_overclocker/screen_run.png
//   with "> Hello there..." (scale 2, HIGH 0xFFE2F6, y 14), the name (scale 2, MID 0xFFA6E4, y 46), a console of five lines (scale 1, x 380, y 12, 14 a
//   row), the dial (screen_dial.png: eight hand positions on its first row, the ring on its second; 14 x 14 at x 22, y 98), the state line at x 46 and the
//   targets at the right (scale 2, HIGH, y 98), and 27 chevrons (screen_chevron.png, 24 x 16 each from x 22, y 129). The pictures are tinted (multiplied).
// - common/overclocker/OverclockerScreenClock.java: at x16 the hand moves one step every half second (0.25 turn a second) and the wave runs 8 chevrons a
//   second; a lit chevron takes the sweep colour of its place (0xBD59FF, 0xFF59FF, 0xFF59D6, 0xFF596A) times its trail (1, 0.85, 0.62 for the next three,
//   then 0.42) times 1.15. Hand HIGH, ring MID while running.
// - common/overclocker/OverclockerScreenReadout.java + lang gui.mekanismengineering.qdto_screen.*: "x%s · %s %%" (the multiplier, the share of the blocks
//   that get their extra ticks), "%s target(s)".
// - The zone box is the Quantum Digital Miner's (RenderQuantumDigitalMiner.zone, OverclockerBox): one translucent white box, a brightness per face, 0.01
//   inside the zone. The radius is a setting from 1 to 18 (16 at first); the levels shown are a setting too. The box is white on any theme here: it
//   stands in front of the test world's grass and sky, not of the page.
// - Sugar cane and cactus stand 3 high at once in the zone, at any speed.
// The scene is the mod's flat test world, nothing more (as on its captures: flat grass, the sky, the machine on the grass): one straight row of sugar
// cane planted in the grass, its water in a trench along it. The row crosses the zone's wall: the same cane inside and outside.
import * as THREE from 'three';
import { getTexture, frameAt } from '../mcmodel.js';
import { caption } from './ui.js';
import { L, lang, tr } from '../i18n.js';
import { loadFont, width, write as writeAt } from './mcfont.js';

const NS = 'mekanismengineering:block/quantum_digital_time_overclocker/';
// the game's words (lang/fr_fr.json, gui.mekanismengineering.qdto_screen.*) and the captions, in French
const FRL = {
  'x{m} · {p} %': 'x{m} · {p} %', '{n} target': '{n} cible', '{n} targets': '{n} cibles',
  'Idle: the machine is stopped, and the screen is dark. Nothing grows faster in the zone.': 'Inactif : la machine est à l\'arrêt et l\'écran est éteint. Rien ne pousse plus vite dans la zone.',
  'Running at x16, an example speed (the server\'s default is x1024): the sugar cane in the zone stands 3 high at once, while the cane just outside it stays small. The canes are then cut back and the picture starts again.':
    'En marche à x16, une vitesse d\'exemple (le réglage par défaut du serveur est x1024) : la canne à sucre de la zone monte d\'un coup à 3 de haut, alors que la canne juste à côté, hors de la zone, reste petite. Les cannes sont ensuite recoupées et l\'image repart.',
  'The zone here has a radius of 2 so that it fits the view; in the game the radius is a setting from 1 to 18 (16 at first). The screen is the one the machine shows; the figures are examples.':
    'La zone a ici un rayon de 2 pour tenir dans la vue ; dans le jeu, le rayon est un réglage de 1 à 18 (16 au départ). L\'écran est celui de la machine ; les chiffres sont des exemples.',
};
const t = (en, vars) => { const f = lang() === 'fr' && FRL[en]; return f ? tr('en', f, vars) : L(en, vars); };

// OverclockerScreen.java
const W = 704, H = 160, SCALE = 2, LINE_Y = 98, CHEVRON_Y = 129, PAD = 22, RIGHT_PAD = 24;
const HELLO_Y = 14, NAME_Y = 46, CONSOLE_X = 380, CONSOLE_Y = 12, PITCH = 14, DIAL = 14, TEXT_X = PAD + DIAL + 10;
const CHEVRONS = 27, CHEVRON_W = 24, CHEVRON_H = 16;
const HIGH = 0xFFE2F6, MID = 0xFFA6E4;
const NAME = 'Quantum Digital Time Overclocker';
const CONSOLE = [['Successfully installed time_update.exe', MID], ['Firmware updated', MID], ['Update installed:', HIGH], [NAME, HIGH], ['C:\\qdto>_', MID]];
// OverclockerScreenClock.java, at x16
const MULT = 16, TURNS = 0.25, WAVE = 8;
const SWEEP = [0xBD59FF, 0xFF59FF, 0xFF59D6, 0xFF596A];
const hex = c => '#' + c.toString(16).padStart(6, '0');
const scale = (c, b) => [16, 8, 0].reduce((n, s) => n | (Math.min(255, Math.round(((c >> s) & 255) * b * 1.15)) << s), 0);
function glow(f) {
  const p = Math.max(0, Math.min(1, f)) * (SWEEP.length - 1), i = Math.min(SWEEP.length - 2, Math.floor(p)), k = p - i, a = SWEEP[i], b = SWEEP[i + 1];
  return [16, 8, 0].reduce((n, s) => n | (Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k) << s), 0);
}
const trail = behind => (behind === 0 ? 1 : behind === 1 ? 0.85 : behind < 5 ? 0.62 : 0.42);

// the loop (ms): two turns of the wave (27 chevrons at 8 a second), the cane grows, stands, is cut back
const LOOP = 2 * CHEVRONS / WAVE * 1000;                // 6750
const GROW = 600, CUT = 5700, POP = 140, STILL_AT = 3000;
const RADIUS = 2;                                       // the drawn zone (a setting: 1 to 18 in the game)
// the row of sugar cane (cell centres x, on the line z -1.5: the zone's front row, clear of the screen): it starts in the zone and runs out of it through
// its west wall, at x -2. The first cane is inside, the next one is the same cane outside. Their water is the trench one cell in front of them (z -2.5), as
// a player digs it
const CANES = [-1.5, -2.5], ROW_Z = -1.5, WATER_Z = -2.5;
const GRASS = 0x91BD59;                                 // the plains grass colour, as on the test world
const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
const easeBack = x => { const c = 1.7; x = clamp01(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

/** A box with the game's face brightness (top 1, bottom 0.5, east/west 0.6, north/south 0.8), for a strip the first frame's UVs. */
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
  const [runTex, chevTex, dialTex, caneTex, waterTex] = await Promise.all([
    getTexture(base, NS + 'screen_run'), getTexture(base, NS + 'screen_chevron'), getTexture(base, NS + 'screen_dial'),
    getTexture(base, 'minecraft:block/sugar_cane'), getTexture(base, 'minecraft:block/water_still'), loadFont(base),
  ]);
  let clock = still ? STILL_AT : 0;

  // ---------------- the wide screen (model element x -14..30, y 17..27, z -14.02, in sixteenths)
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  const screenTex = new THREE.CanvasTexture(canvas);
  // the game draws these texels 1:1 on a big screen; a small view shrinks them, so mipmaps keep the letters whole instead of dropping rows
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.magFilter = THREE.NearestFilter; screenTex.minFilter = THREE.LinearMipmapLinearFilter;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(44 / 16, 10 / 16),
    new THREE.MeshBasicMaterial({ map: screenTex, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  screen.position.set(0.5, 22 / 16, -14.02 / 16 - 0.002); screen.rotation.y = Math.PI; screen.renderOrder = 3;
  onObj.add(screen);

  // a piece of a screen picture multiplied by a colour (the game tints the white dial and the grey chevrons that way), kept per colour
  const tints = new Map();
  const tinted = (tex, sx, sy, sw, sh, colour) => {
    const id = [tex.uuid, sx, sy, colour].join(); let c = tints.get(id);
    if (!c) {
      c = document.createElement('canvas'); c.width = sw; c.height = sh;
      const k = c.getContext('2d'); k.imageSmoothingEnabled = false;
      k.drawImage(tex.image, sx, sy, sw, sh, 0, 0, sw, sh);
      k.globalCompositeOperation = 'multiply'; k.fillStyle = hex(colour); k.fillRect(0, 0, sw, sh);
      k.globalCompositeOperation = 'destination-in'; k.drawImage(tex.image, sx, sy, sw, sh, 0, 0, sw, sh);
      tints.set(id, c);
    }
    return c;
  };
  const write = (text, x, y, colour, s = SCALE) => writeAt(g, text, x, y, hex(colour), s);
  const targets = CANES.filter(x => x > -RADIUS).length;
  let painted = '';
  function paintScreen() {
    const sec = clock / 1000, step = Math.floor(sec * TURNS * 8) % 8, head = Math.floor(sec * WAVE) % CHEVRONS;
    const key = [step, head, lang()].join();
    if (key === painted) return;
    painted = key;
    g.clearRect(0, 0, W, H);
    g.drawImage(runTex.image, 0, 0, W, H, 0, 0, W, H);
    write('> Hello there...', PAD, HELLO_Y, HIGH);
    write(NAME, PAD, NAME_Y, MID);
    CONSOLE.forEach(([line, tone], k) => write(line, CONSOLE_X, CONSOLE_Y + k * PITCH, tone, 1));
    const dw = dialTex.image.width / 8, dh = dialTex.image.height / 2;
    g.drawImage(tinted(dialTex, 0, dh, dw, dh, MID), PAD, LINE_Y, DIAL, DIAL);
    g.drawImage(tinted(dialTex, step * dw, 0, dw, dh, HIGH), PAD, LINE_Y, DIAL, DIAL);
    const line = t('x{m} · {p} %', { m: MULT, p: 100 }), count = t(targets === 1 ? '{n} target' : '{n} targets', { n: targets });
    write(line, TEXT_X, LINE_Y, HIGH);
    write(count, W - RIGHT_PAD - width(count) * SCALE, LINE_Y, HIGH);
    for (let i = 0; i < CHEVRONS; i++) {
      const behind = ((head - i) % CHEVRONS + CHEVRONS) % CHEVRONS;
      g.drawImage(tinted(chevTex, 0, 0, chevTex.image.width, chevTex.image.height, scale(glow(i / (CHEVRONS - 1)), trail(behind))), PAD + i * CHEVRON_W, CHEVRON_Y, CHEVRON_W, CHEVRON_H);
    }
    screenTex.needsUpdate = true;
  }

  // ---------------- the test world: the grass, the sky, the water trench, the row of cane
  // seen a little from the east: the zone's west wall, which the row crosses, is then the box's outline, and the cane outside stands clear of it
  const yaw = -12 * Math.PI / 180, pitch = 22 * Math.PI / 180;
  const world = new THREE.Group(); stage.root.add(world);
  world.add(await ground(base, stage.scene, 0, [[Math.min(...CANES) - 0.5, Math.max(...CANES) + 0.5, WATER_Z - 0.5, WATER_Z + 0.5]], yaw, 6));
  const wf = waterTex.userData.frames || 1, waterGeo = blockGeo(wf);
  const waterMat = new THREE.MeshBasicMaterial({ map: waterTex, vertexColors: true, color: 0x3F76E4, transparent: true, opacity: 0.9 });
  for (const x of CANES) { const m = new THREE.Mesh(waterGeo, waterMat); m.scale.set(1, 0.875, 1); m.position.set(x, -1 + 0.4375, WATER_Z); m.renderOrder = 4; world.add(m); }
  // sugar cane: the game's crossed planes, tinted with the grass colour as the game tints it
  const caneMat = new THREE.MeshBasicMaterial({ map: caneTex, color: GRASS, alphaTest: 0.5, side: THREE.DoubleSide });
  const plane = new THREE.PlaneGeometry(1, 1);
  const canes = CANES.map(x => {
    const segs = [0, 1, 2].map(y => {
      const s = new THREE.Group();
      for (const a of [Math.PI / 4, -Math.PI / 4]) { const p = new THREE.Mesh(plane, caneMat); p.rotation.y = a; p.position.y = 0.5; s.add(p); }
      s.position.set(x, y, ROW_Z); world.add(s); return s;
    });
    return { segs, control: x < -RADIUS };
  });
  /** How much of the 2nd and 3rd blocks of a cane stand at `ms` in the loop (both at once in the zone, with a small pop; never outside it). */
  function grown(c, i, ms) {
    if (c.control || !active.on) return 0;
    const at = GROW + i * 120;
    return ms < CUT ? easeBack((ms - at) / POP) : 1 - clamp01((ms - CUT - i * 80) / 160);
  }

  // ---------------- the zone, as the Quantum Digital Miner draws its own (a translucent white box)
  const shade = new Float32Array(24 * 3);
  [0.78, 0.78, 0.82, 0.82, 0.8, 0.8].forEach((s, f) => shade.fill(s, f * 12, f * 12 + 12));
  const zoneGeo = new THREE.BoxGeometry(1, 1, 1); zoneGeo.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  const zone = new THREE.Mesh(zoneGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide }));
  zone.renderOrder = 6; world.add(zone);
  { const x0 = -RADIUS + 0.01, x1 = RADIUS + 1 - 0.01, y0 = 0.01, y1 = 3 - 0.01;          // levels shown: the ground to the canes' tops
    zone.scale.set(x1 - x0, y1 - y0, x1 - x0); zone.position.set((x0 + x1) / 2, (y0 + y1) / 2, (x0 + x1) / 2); }

  // ---------------- the view: nearly from the front, so that the screen reads; a little from above and from the side, so that the zone reads as a box
  stage.dir.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  stage.pad = 0.03;
  stage.fitBox = () => new THREE.Box3(new THREE.Vector3(-3.1, 0, -3), new THREE.Vector3(3.1, 3.1, 3));
  stage.frame(true, false);

  // ---------------- one picture for a time of the loop
  const note = caption(host, ''), more = caption(host, '');
  let said = '';
  function frame() {
    const ms = ((clock % LOOP) + LOOP) % LOOP;
    canes.forEach((c, i) => {
      const k = grown(c, i, ms);
      for (const s of c.segs.slice(1)) { s.visible = k > 0.01; s.scale.set(1, Math.max(0.01, k), 1); }
    });
    const anim = waterTex.userData.anim;
    if (anim) waterTex.offset.y = -frameAt(anim, clock) / wf;
    if (active.on) paintScreen();
    if (active.on + lang() !== said) {
      said = active.on + lang();
      note.set(active.on ? t('Running at x16, an example speed (the server\'s default is x1024): the sugar cane in the zone stands 3 high at once, while the cane just outside it stays small. The canes are then cut back and the picture starts again.')
        : t('Idle: the machine is stopped, and the screen is dark. Nothing grows faster in the zone.'));
      more.set(t('The zone here has a radius of 2 so that it fits the view; in the game the radius is a setting from 1 to 18 (16 at first). The screen is the one the machine shows; the figures are examples.'));
    }
  }
  let held = false;
  if (!still) stage.live((now, dt) => { if (held) return false; clock += dt; frame(); return true; }, { fps: 30 });
  active.onChange(() => { clock = still ? STILL_AT : 0; painted = ''; frame(); stage.draw(); });
  frame(); active.set(true);

  // for the pictures of the home page: put the loop at an exact time (the live loop is held)
  host.__qdto = {
    loop: LOOP, still: STILL_AT,
    at(ms) { held = true; if (!active.on) active.set(true); clock = ms; frame(); stage.drawNow(); },
    zoom(z) { stage.cam.zoom = z; stage.cam.updateProjectionMatrix(); stage.drawNow(); },
  };
}
setup.active = true;
