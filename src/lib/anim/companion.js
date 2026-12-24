// The Digital Miner Companion linked to a miner: the mod's item (registry id digital_miner_surveyor) and what its screen shows.
// Sources, in the mod (src/main/):
// - resources/assets/mekanismengineering/models/item/digital_miner_surveyor.json: the unlinked case, and overrides on three item
//   properties, state, progress and machine (1 = Quantum Digital Miner, 2 = QDP, 3 = QDTO, 4 = Digital Miner), that pick
//   models/item/companion/<machine>/<reset | running_N | paused_N | done>.json (N = tenths): the shell of companion/case, and its
//   lights with the screen, the LED and the ring of that state.
// - java/.../client/ClientSetup.java: state = MinerProgress.Status ordinal (OFFLINE 0, NOT_READY 1, WORKING 2, PAUSED 3, DONE 4),
//   progress = its decile; java/.../common/survey/MinerProgress.java: percent = (found - left) * 100 / found, never 100 while a block is
//   left, decile = percent / 10 (at most 9), 10 when done. A searching or mining miner is WORKING (0 % while it searches); a held-up one too.
// - java/.../item/DigitalMinerCompanionItem.java: the server refreshes that state every STATUS_PERIOD = 20 ticks (once a second).
// - textures/item/companion/*.png(.mcmeta): the running screens, the done and reset screens and the running LED are animated strips
//   (2, 6 and 14/10 ticks a frame).
// It stands next to the machine as an illustration of the player's item.
import * as THREE from 'three';
import { buildBlock, textureAnimator } from '../mcmodel.js';

const NS = 'mekanismengineering:item/companion/qdm/';    // the page shows it linked to a Quantum Digital Miner (machine 1)

/** The model of the item for a state and a tenth, as the overrides of digital_miner_surveyor.json choose it. */
export function companionModel(state, decile = 0) {
  if (state === 'not_ready') return 'reset';
  if (state === 'done') return 'done';
  return `${state === 'paused' ? 'paused' : 'running'}_${Math.max(0, Math.min(9, decile))}`;
}

/** The item as a 3D object (in blocks, standing, its screen facing +z) with set(model) and step(ms) -> changed. */
export async function buildCompanion(base, models = []) {
  const obj = new THREE.Group(), states = new Map();
  for (const m of models) {
    const state = await buildBlock(base, NS + m);
    state.visible = false; states.set(m, state); obj.add(state);
  }
  // origin at the middle of its bottom edge
  const box = new THREE.Box3().setFromObject(obj), mid = box.getCenter(new THREE.Vector3());
  for (const state of states.values()) state.position.set(-mid.x, -box.min.y, -mid.z);
  const step = textureAnimator(obj);
  let current = null;
  return {
    obj,
    get model() { return current; },
    /** Switches to a model of the overrides; returns true when the picture changed. */
    set(model, ms = 0) {
      if (model === current) return false;
      current = model;
      for (const [m, state] of states) state.visible = m === model;
      step(ms);
      return true;
    },
    step,
  };
}
