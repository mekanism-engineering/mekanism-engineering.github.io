// Block animations of the 3D views: what the game shows when a machine works, drawn from its own models and textures.
// A block with an `_active` model (the model the game switches to while it works) gets the Idle / Running switch for free;
// a module in this folder adds the rest (what the block does around its model). Every module is loaded only for its page.
//   export default async function setup(ctx) { ... }   ctx: { stage, host, obj, focus, base, still, tween, easeOut, easeInOut, easeBack, icon, BASE, active }
//   `ctx.focus` names what the view is about when the block's animation is shown on another page (data-focus of the view).
//   `ctx.active` is the switch of the Idle / Running pair: { on, set(bool), onChange(fn) }, `ctx.state()` reads it.
import { buildBlock, getJson, textureAnimator } from '../mcmodel.js';
import { choice } from './ui.js';
import { L } from '../i18n.js';

const MODULES = {
  // block id (the item's name) -> () => import('./<module>.js'), one line per block
  large_fluid_pump: () => import('./pump.js'),
  quantum_digital_miner: () => import('./miner.js'),
  precision_logistical_distributor: () => import('./distributor.js'),
  petrogenic_synthesizer: () => import('./synthesizer.js'),
  petrogenic_synthesis_plant: () => import('./plant.js'),
  quantum_chargepad: () => import('./chargepad.js'),
  precision_upgrade_controller: () => import('./upgrade-controller.js'),
  ultimate_quantum_energy_receiver: () => import('./receiver.js'),
  basic_time_overclocker: () => import('./overclocker.js'),
  quantum_digital_pump: () => import('./qdp.js'),
  quantum_digital_time_overclocker: () => import('./qdto.js'),
  precision_multiblock_constructor: () => import('./constructor.js'),
  // a view about one thing around a block, on a page of its own: block id:focus
  'alloy_forge:laser': () => import('./forge-laser.js'),
};

const NS = 'mekanismengineering';

/** Whether the game has an `_active` model for the block (the machine looks different while it works). */
async function activeModel(base, id) {
  const states = await getJson(`${base}/${NS}/blockstates/${id}.json`, true).catch(() => null);
  return Object.values(states?.variants ?? {}).some(v => v.model === `${NS}:block/${id}_active`);
}

export async function animate(id, ctx) {
  const { stage, base } = ctx;
  const load = MODULES[`${id}:${ctx.focus}`] || MODULES[id];
  const mod = load ? (await load()).default : null;
  const hasActive = mod ? !!mod.active : await activeModel(base, id);
  const listeners = [];
  const active = { on: false, onChange: fn => listeners.push(fn), set() {} };
  let onObj = null;
  if (hasActive) {
    onObj = await buildBlock(base, `${NS}:block/${id}_active`, { id: `${NS}:block/${id}`, tints: mod?.tints?.() ?? {} });
    onObj.visible = false; stage.root.add(onObj);
    // a block with nothing else to show starts at work: some look like an empty box at rest (the small ASNA has no sun then)
    const atWork = ctx.still || !mod;
    const ui = choice(ctx.host, L('Machine state'), [['off', L('Idle')], ['on', L('Running')]], atWork ? 'on' : 'off', v => active.set(v === 'on'));
    active.set = on => {
      active.on = on; ctx.obj.visible = !on; onObj.visible = on; ui.set(on ? 'on' : 'off');
      for (const fn of listeners) fn(on);
      stage.draw();
    };
    // the strips of the active model (a fan, a glow) run while it is shown; with reduced motion they stay on their first picture
    const anim = textureAnimator(onObj);
    if (anim.count) stage.live(now => (active.on ? anim(now) : false), { fps: 30 });
    if (atWork) active.set(true);
  } else if (!mod) {
    // a block with one model only (the Circuit Forge's dais): its strips always run, as in the game
    const anim = textureAnimator(ctx.obj);
    if (anim.count) stage.live(anim, { fps: 20 });
  }
  const full = { ...ctx, active, onObj, state: () => active.on, choice: (label, items, value, fn) => choice(ctx.host, label, items, value, fn), buildBlock };
  if (mod) await mod(full);
}
