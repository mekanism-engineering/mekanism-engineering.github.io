// Petrogenic Synthesis Plant. What the game really shows around the model:
// - client/ClientSetup.java (wrapPlantModels) + client/model/PlantBakedModel.java: while the plant works the baked part is
//   part_x0_y1_z0_active instead of part_x0_y1_z0 (the blockstate's own model is the same file for active=true and false: only the parts
//   differ, lit ports, LEDs and steam). Each tower also has a fluid box (petrogenic_synthesis_plant/fluid_water | fluid_lava, and their
//   _active pair while it works), joined from the first millibucket the reserve holds. They use vanilla's water_still / lava_still
//   sprites, which the game animates with their .mcmeta.
// - ClientSetup.plantColors + PlantBakedModel.tint: tint index 0 is the water, 1 the lava, 2 the steam, lit while the machine works and
//   dimmed while it stands idle. The idle part has no tint index.
// The installed modules (Hydro Condenser and Magma Synthesizer Upgrades) are not drawn on the block: the game has no renderer for them.
import * as THREE from 'three';
import { buildBlock, getTexture, textureAnimator } from '../mcmodel.js';
import { caption } from './ui.js';
import { L } from '../i18n.js';

const PART = 'mekanismengineering:block/petrogenic_synthesis_plant/';
// PlantBakedModel.tint; the water has the colour of Mekanism's pipes (WaterTint), at rest as at work
const WATER = 0x3F76E4;
const TINTS = { idle: { 0: WATER, 1: 0x696971 }, active: { 0: WATER, 1: 0xFFFFFF, 2: 0xEBF0F5 } };

// The whirl between the towers while the machine works (client/render/RenderPetrogenicPlant.java, PlantWhirl.java): an arm of water and one of
// lava, opposite each other, winding up the spindle, one turn in 48 ticks. An arm is 20 blades, each 15 degrees from the one below.
const TURN = 48 * 50, BLADES = 20, FLOOR = 3.4, CEILING = 14, NEAR = 9.5, FAR = 14.8, HEIGHT = 4, HALF = 0.9152;
async function arm(base, start, texture, color) {
  const map = await getTexture(base, texture), frames = map.userData.frames, pos = [], uv = [];
  const face = (turn, p, u0, v0, u1, v1) => {
    const c = Math.cos(turn), s = Math.sin(turn);
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const x = p[i][0] - 8, z = p[i][2] - 8;
      pos.push((x * c + z * s) / 16, p[i][1] / 16 + 1, (z * c - x * s) / 16);
      uv.push((i < 2 ? u0 : u1) / 16, 1 - (i === 0 || i === 3 ? v0 : v1) / 16 / frames);
    }
  };
  for (let i = 0; i < BLADES; i++) {
    const y0 = FLOOR + i * (CEILING - HEIGHT - FLOOR) / (BLADES - 1), y1 = y0 + HEIGHT, z0 = 8 - HALF, z1 = 8 + HALF, edge = 2 * HALF * i % 12;
    const turn = (start + i * 15) * Math.PI / 180;
    face(turn, [[NEAR, y1, z0], [NEAR, y1, z1], [FAR, y1, z1], [FAR, y1, z0]], NEAR, z0, FAR, z1);
    face(turn, [[NEAR, y0, z1], [NEAR, y0, z0], [FAR, y0, z0], [FAR, y0, z1]], NEAR, z0, FAR, z1);
    face(turn, [[FAR, y1, z0], [FAR, y0, z0], [NEAR, y0, z0], [NEAR, y1, z0]], NEAR, 16 - y1, FAR, 16 - y0);
    face(turn, [[NEAR, y1, z1], [NEAR, y0, z1], [FAR, y0, z1], [FAR, y1, z1]], NEAR, 16 - y1, FAR, 16 - y0);
    face(turn, [[FAR, y1, z1], [FAR, y0, z1], [FAR, y0, z0], [FAR, y1, z0]], edge, 2, edge + 2 * HALF, 6);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, color, alphaTest: 0.5 }));
}

export default async function setup({ stage, base, host, obj, still, choice }) {
  // the part is authored one block up (JOINED in mcmodel.js): the fluids and the lit part go to the same place
  const part = async (model, tints) => { const o = await buildBlock(base, model, { tints }); o.position.y = 1; stage.root.add(o); return o; };
  const lit = await part(PART + 'part_x0_y1_z0_active', TINTS.active);
  lit.visible = false;
  const fluids = {
    idle: { water: await part(PART + 'fluid_water', TINTS.idle), lava: await part(PART + 'fluid_lava', TINTS.idle) },
    active: { water: await part(PART + 'fluid_water_active', TINTS.active), lava: await part(PART + 'fluid_lava_active', TINTS.active) },
  };
  const boxes = [...Object.values(fluids.idle), ...Object.values(fluids.active)];

  // vanilla's water and lava sprites (and Mekanism's steam) run all the time, in the game as here
  const whirl = new THREE.Group();
  whirl.add(await arm(base, 0, 'minecraft:block/water_still', WATER), await arm(base, 180, 'minecraft:block/lava_still', 0xFFFFFF));
  whirl.position.set(0.5, 0, 0.5); stage.root.add(whirl);
  if (!still) stage.live(now => { whirl.rotation.y = now % TURN / TURN * 2 * Math.PI; return running; }, { fps: 30 });

  const steps = [...boxes, lit, whirl].map(textureAnimator);
  const anim = ms => { let c = false; for (const s of steps) c = s(ms) || c; return c; };
  if (!still) stage.live(now => anim(now), { fps: 20 });
  else anim(0);

  let running = false, fill = 'both';
  const note = caption(host);
  const text = () => {
    const tanks = { empty: L('Both towers are empty.'), water: L('The water tower holds water.'), lava: L('The lava tower holds lava.'), both: L('The towers hold water and lava.') }[fill];
    return `${running ? L('Running: the ports are lit.') : L('Idle: the ports are dark.')} ${tanks}`;
  };
  const refresh = () => { note.set(text()); stage.draw(); };

  const show = () => {
    for (const [k, set] of Object.entries(fluids)) for (const [f, o] of Object.entries(set)) o.visible = (k === 'active') === running && (fill === f || fill === 'both');
    refresh();
  };
  const setRunning = on => { running = on; obj.visible = !on; lit.visible = whirl.visible = on; show(); };
  const setFill = v => { fill = v; show(); };

  choice(L('Machine state'), [['off', L('Idle')], ['on', L('Running')]], 'on', v => setRunning(v === 'on'));
  choice(L('Fluids in the towers'), [['empty', L('Empty')], ['water', L('Water')], ['lava', L('Lava')], ['both', L('Both')]], fill, setFill);
  setFill('both');
  setRunning(true);
}
