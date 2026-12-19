// Petrogenic Synthesis Plant. What the game really shows around the model:
// - client/ClientSetup.java (wrapPlantModels) + client/model/PlantBakedModel.java: while the plant works the baked part is
//   part_x0_y1_z0_active instead of part_x0_y1_z0 (the blockstate's own model is the same file for active=true and false: only the parts
//   differ, lit ports, LEDs and steam). Each tower also has a fluid box (petrogenic_synthesis_plant/fluid_water | fluid_lava, and their
//   _active pair while it works), joined from the first millibucket the reserve holds. They use vanilla's water_still / lava_still
//   sprites, which the game animates with their .mcmeta.
// - ClientSetup.plantColors + PlantBakedModel.tint: tint index 0 is the water, 1 the lava, 2 the steam, lit while the machine works and
//   dimmed while it stands idle. The idle part has no tint index.
// The installed modules (Hydro Condenser and Magma Synthesizer Upgrades) are not drawn on the block: the game has no renderer for them.
import { buildBlock, textureAnimator } from '../mcmodel.js';
import { caption } from './ui.js';
import { L } from '../i18n.js';

const PART = 'mekanismengineering:block/petrogenic_synthesis_plant/';
// PlantBakedModel.tint
const TINTS = { idle: { 0: 0x59819E, 1: 0x696971 }, active: { 0: 0x91D1FF, 1: 0xFFFFFF, 2: 0xEBF0F5 } };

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
  const steps = [...boxes, lit].map(textureAnimator);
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
  const setRunning = on => { running = on; obj.visible = !on; lit.visible = on; show(); };
  const setFill = v => { fill = v; show(); };

  choice(L('Machine state'), [['off', L('Idle')], ['on', L('Running')]], 'on', v => setRunning(v === 'on'));
  choice(L('Fluids in the towers'), [['empty', L('Empty')], ['water', L('Water')], ['lava', L('Lava')], ['both', L('Both')]], fill, setFill);
  setFill('both');
  setRunning(true);
}
