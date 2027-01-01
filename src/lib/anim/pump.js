// Large Fluid Pump (block « la Vis »). What the game shows, and where it is written:
// - At rest the screw is part of the block's model. While it pumps, the game switches to large_fluid_pump_active (lit ports, no screw) and
//   client/render/RenderLargeFluidPump.java turns large_fluid_pump_screw in its place: a whole turn in 60 ticks around the drum's axis, each
//   face shaded for the way it looks at that moment.
// - client/model/LargePumpFluidModel.java: the fluid of the tank lies in the drum, at rest as at work (large_fluid_pump_fluid, a full drum
//   of 26 rows of pixels, of which common/.../PumpGlass.java keeps the ones up to the tank's level), in the colour of ClientSetup.glow.
import { loadModel, setTint, textureAnimator } from '../mcmodel.js';
import { L } from '../i18n.js';

// the colours the mod gives the fluid (client/ClientSetup.java, glow()); with no fluid the drum is empty
const FLUIDS = [
  ['water', L('Water'), 0x3F76E4, '#3f76e4'],
  ['lava', L('Lava'), 0xFF8A24, '#ff8a24'],
  ['heavy', L('Heavy water'), 0x4A5CC8, '#4a5cc8'],
  ['none', L('Empty'), null, '#54e2d5'],
];
const MODEL = 'mekanismengineering:block/large_fluid_pump_';
const TURN = 60 * 50;          // ms for a whole turn
const AXIS = 12 / 16;          // the drum's axis in the models, which are drawn one block low
const ROWS = 13;               // the level shown, of 26: half a tank, so that the screw is seen above it and through it

/** The fluid's model cut at a level, as LargePumpFluidModel does: a side belongs to its row, a ledge to the row above it, one surface. */
function level(model, rows) {
  const elements = model.elements.map(el => ({ ...el, faces: Object.fromEntries(Object.entries(el.faces).filter(([dir, f]) => {
    const flat = dir === 'up' || dir === 'down', row = Math.round(el.to[1]) + (flat && !f.cullface ? 2 : 1);
    return f.cullface ? row === rows : row <= rows;
  })) }));
  return { ...model, elements };
}

/** Turns the screw and shades its faces for where they look now (1 up, 0.5 down, 0.8 north and south, 0.6 east and west). */
function turner(screw) {
  const parts = screw.children.map(({ geometry: g }) => { g.computeVertexNormals(); return [g.attributes.normal.array, g.attributes.color]; });
  return angle => {
    screw.rotation.x = angle;
    const c = Math.cos(angle), s = Math.sin(angle);
    for (const [n, color] of parts) {
      for (let i = 0; i < n.length; i += 3) {
        const x = n[i], y = n[i + 1] * c - n[i + 2] * s, z = n[i + 1] * s + n[i + 2] * c;
        color.array.fill(Math.min(x * x * 0.6 + y * y * (3 + y) / 4 + z * z * 0.8, 1), i, i + 3);
      }
      color.needsUpdate = true;
    }
  };
}

export default async function setup({ stage, base, active, choice, buildBlock }) {
  const [screw, fluid] = await Promise.all([buildBlock(base, MODEL + 'screw'), loadModel(base, MODEL + 'fluid').then(m => buildBlock(base, level(m, ROWS)))]);
  for (const { geometry } of screw.children) geometry.translate(0, -AXIS, 0);
  screw.position.y = AXIS;
  stage.root.add(screw, fluid);

  const turn = turner(screw), flow = textureAnimator(fluid);
  stage.live(now => { if (active.on) turn(now % TURN / TURN * 2 * Math.PI); return active.on; }, { fps: 30 });
  stage.live(now => fluid.visible && flow(now), { fps: 20 });

  const pick = id => { const f = FLUIDS.find(x => x[0] === id); fluid.visible = f[2] !== null; if (fluid.visible) setTint(fluid, 1, f[2]); stage.draw(); };
  choice(L('Pumped fluid'), FLUIDS.map(([id, label, , dot]) => [id, label, dot]), 'water', pick);
  pick('water');
  active.onChange(on => { screw.visible = on; });
  // pressing "Running" is the first thing a reader tries: start it
  active.set(true);
}
setup.active = true;
