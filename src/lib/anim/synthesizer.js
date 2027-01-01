// Petrogenic Synthesizer. What the game shows, and where it is written:
// - models/block/petrogenic_synthesizer_active.json (the model the blockstate switches to while it works) lights the bands and the ports.
//   None of its textures has a .mcmeta: it is a swap, not a loop.
// - client/render/RenderPetrogenicSynthesizer.java draws the chosen product on the roof, flat and still: the top face of the product's
//   block, a 3 px square from 6.5 to 9.5 at y = 15.53, on the obsidian inside the steel frame, whether the machine works or not.
// - The same renderer fills the two halves of the round tank around it, water on the left and lava on the right seen from the front: a flat
//   surface at y = 14.5, row by row (TANK_ROWS), with vanilla's water_still and lava_still, which move. A half is full or empty, never
//   in between. Water has the colour of Mekanism's pipes (WaterTint), lava its own, dimmed while the machine rests.
// The 13 products, their order and their fluid costs are the recipes data/mekanismengineering/recipe/petrogenic/*.json
// (water and lava in mB for one block; the same table is in the wiki page). Each texture is the top face of the vanilla block model
// (cube_all: the one texture; cube_column: its `end` texture, the block standing upright).
import { buildBlock, setTint, textureAnimator } from '../mcmodel.js';
import { caption } from './ui.js';
import { L, num } from '../i18n.js';

// [id, name, top texture, water mB, lava mB], in the recipes' own `order`
const PRODUCTS = [
  ['cobblestone', L('Cobblestone'), 'cobblestone', 250, 250],
  ['stone', L('Stone'), 'stone', 250, 250],
  ['smooth_stone', L('Smooth Stone'), 'smooth_stone', 250, 500],
  ['obsidian', L('Obsidian'), 'obsidian', 1000, 1000],
  ['basalt', L('Basalt'), 'basalt_top', 500, 500],
  ['granite', L('Granite'), 'granite', 250, 500],
  ['diorite', L('Diorite'), 'diorite', 250, 500],
  ['andesite', L('Andesite'), 'andesite', 250, 500],
  ['cobbled_deepslate', L('Cobbled Deepslate'), 'cobbled_deepslate', 250, 375],
  ['deepslate', L('Deepslate'), 'deepslate_top', 250, 500],
  ['tuff', L('Tuff'), 'tuff', 500, 500],
  ['blackstone', L('Blackstone'), 'blackstone_top', 250, 500],
  ['smooth_basalt', L('Smooth Basalt'), 'smooth_basalt', 500, 750],
];

// the roof square of RenderPetrogenicSynthesizer (pixels of the model facing north, which is how the page shows it)
const FROM = 6.5, TO = 9.5, TOP = 15.53;
// the round tank: how far each row reaches from the middle, then its two ends along z
const TANK_ROWS = [[2, 2, 3], [4, 3, 4], [5, 4, 6], [6, 6, 10], [5, 10, 12], [4, 12, 13], [2, 13, 14]];
const WALL = 0.5, LIQUID_Y = 14.5, WATER = 0x3F76E4, LAVA = { on: 0xFFFFFF, off: 0x696971 };

/** A one-face model: the top of a block shrunk onto the roof square, whole texture, no shading (the renderer passes colour 1,1,1). */
function roofFace(texture) {
  return {
    textures: { top: 'minecraft:block/' + texture }, render_type: null, special: null,
    elements: [{ from: [FROM, TOP, FROM], to: [TO, TOP, TO], faces: { up: { texture: '#top', uv: [0, 0, 16, 16] } } }],
  };
}

/** The liquids of the round tank: tint index 0 is the water, 1 the lava. */
function liquids() {
  const surface = (texture, tintindex, x0, x1, z0, z1) => ({ from: [x0, LIQUID_Y, z0], to: [x1, LIQUID_Y, z1], faces: { up: { texture, tintindex, uv: [x0, z0, x1, z1] } } });
  return {
    textures: { water: 'minecraft:block/water_still', lava: 'minecraft:block/lava_still' }, render_type: null, special: null,
    elements: TANK_ROWS.flatMap(([r, z0, z1]) => [surface('#water', 0, 8 + WALL, 8 + r, z0, z1), surface('#lava', 1, 8 - r, 8 - WALL, z0, z1)]),
  };
}

export default async function setup({ stage, base, host, active, choice }) {
  const tank = await buildBlock(base, liquids(), { tints: { 0: WATER } });
  stage.root.add(tank);
  const shine = on => setTint(tank, 1, on ? LAVA.on : LAVA.off);
  shine(active.on);
  stage.live(textureAnimator(tank), { fps: 20 });
  const faces = new Map();
  let shown = null, current = 'cobblestone';
  const note = caption(host);

  const text = () => {
    const p = PRODUCTS.find(x => x[0] === current);
    const state = active.on ? L('Running: the LEDs, the core field and the ports are lit.') : L('Idle: the LEDs, the core field and the ports are dark.');
    return state + ' ' + (p ? L('{product} shows on the roof ({water} mB of water and {lava} mB of lava a block).', { product: p[1], water: num(p[3]), lava: num(p[4]) })
      : L('No product chosen: the roof square stays teal.'));
  };

  async function show(id) {
    current = id;
    const p = PRODUCTS.find(x => x[0] === id);
    if (p && !faces.has(id)) {
      const o = await buildBlock(base, roofFace(p[2]));
      // the face lies 0.03 px over the obsidian at 15.5: keep it in front at any zoom
      o.traverse(m => { if (m.material) { m.material.polygonOffset = true; m.material.polygonOffsetFactor = -2; m.material.polygonOffsetUnits = -2; } });
      o.visible = false; stage.root.add(o); faces.set(id, o);
    }
    if (shown) shown.visible = false;
    shown = p ? faces.get(id) : null;
    if (shown) shown.visible = true;
    note.set(text());
    stage.draw();
  }

  choice(L('Product on the roof'), [['none', L('None')], ...PRODUCTS.map(p => [p[0], p[1]])], current, v => show(v));
  active.onChange(on => { shine(on); note.set(text()); });
  await show(current);
  // pressing "Running" is the first thing a reader tries: start it
  active.set(true);
}
setup.active = true;
