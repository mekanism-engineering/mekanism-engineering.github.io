// Puts the game's own light drawings in a 3D view: the star of the Large ASNA (star.js) and the inside of the Antiproton
// Catalysis Chamber (catalysis.js). They give quads turned toward the eye, written again for each picture.
import * as THREE from 'three';
import { getTexture, frameAt, buildBlock } from '../mcmodel.js';
import { LivingStar, LaserCrystal, GASES } from './star.js';
import { CatalysisInterior, SIDES } from './catalysis.js';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => matchMedia('(max-width: 720px), (pointer: coarse)').matches;

/** Quads that share a texture (or none). A solid one hides what is behind it; the others are light added to the picture. */
export class Layer extends THREE.Mesh {
  constructor(map, solid = false) {
    super(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      uniforms: { map: { value: map } }, defines: { ...(map && { PICTURE: 1 }), ...(solid && { SOLID: 1 }) }, side: THREE.DoubleSide,
      transparent: !solid, depthWrite: solid, blending: solid ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 tone; varying vec4 vTone; varying vec2 vUv; void main() { vTone = tone; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // colours are the picture's own values, as the game adds them; what a solid quad lacks in opacity is made up in white
      fragmentShader: `uniform sampler2D map; varying vec4 vTone; varying vec2 vUv; void main() { vec4 t = vTone;
        #ifdef PICTURE
          vec4 p = sRGBTransferOETF(texture2D(map, vUv)); t.rgb *= p.rgb;
        #endif
        #ifdef SOLID
          t = vec4(t.rgb + 1.0 - t.a, 1.0);
        #elif defined(PICTURE)
          t.a *= p.a;
        #endif
        gl_FragColor = t; }`,
    }));
    this.frustumCulled = false; this.map = map; this.room = 0; this.grow();
  }
  grow() {
    const g = this.geometry, room = this.room = this.room * 2 || 64, index = new Uint32Array(room * 6);
    for (let q = 0; q < room; q++) index.set([0, 1, 2, 0, 2, 3].map(i => q * 4 + i), q * 6);
    g.dispose();
    g.setIndex(new THREE.BufferAttribute(index, 1));
    for (const [name, size] of [['position', 3], ['uv', 2], ['tone', 4]]) {
      const all = new Float32Array(room * 4 * size), before = g.getAttribute(name);
      if (before) all.set(before.array);
      g.setAttribute(name, new THREE.BufferAttribute(all, size).setUsage(THREE.DynamicDrawUsage));
    }
    [this.at, this.uv, this.tone] = ['position', 'uv', 'tone'].map(n => g.getAttribute(n));
  }
  start(ms) {
    this.quads = 0;
    const { frames = 1, anim } = this.map?.userData ?? {};
    this.frames = frames; this.frame = anim ? frameAt(anim, ms) : 0;
  }
  /** Four corners in sixteenths of a block, moved by `by`; `uv` runs down the texture; `tone(corner)` gives red, green, blue, opacity. */
  quad(corners, by, uv, tone) {
    if (this.quads === this.room) this.grow();
    for (let k = 0, i = this.quads++ * 4; k < 4; k++, i++) {
      this.at.setXYZ(i, (corners[k * 3] + by[0]) / 16, (corners[k * 3 + 1] + by[1]) / 16, (corners[k * 3 + 2] + by[2]) / 16);
      if (uv) this.uv.setXY(i, uv[k * 2], 1 - (uv[k * 2 + 1] + this.frame) / this.frames);
      this.tone.setXYZW(i, ...tone(k));
    }
  }
  end() {
    this.geometry.setDrawRange(0, this.quads * 6);
    for (const a of [this.at, this.uv, this.tone]) a.needsUpdate = true;
  }
}
const parts = argb => [(argb >> 16 & 255) / 255, (argb >> 8 & 255) / 255, (argb & 255) / 255, (argb >>> 24) / 255];

/**
 * The layers as one object of the scene, hidden until it is shown. `draw(ticks, eye, right, up)` writes the quads for
 * the camera of the moment; `rest` is the tick shown when the reader asks for less motion. A small screen gets fewer pictures.
 */
function light(stage, layers, rest, draw) {
  const group = new THREE.Group(), [right, up, eye] = [0, 0, 0].map(() => new THREE.Vector3());
  let from = 0;
  group.add(...layers); group.visible = false;
  stage.scene.add(group); // beside the structure, so the view keeps its framing
  stage.scene.onBeforeRender = (_, __, cam) => {
    if (!group.visible) { from = 0; return; }
    from ||= performance.now();
    const ms = still() ? rest * 50 : performance.now() - from;
    cam.matrixWorld.extractBasis(right, up, eye);
    // the camera has no perspective: its eye stands far back on the line of sight
    eye.multiplyScalar(4000).addScaledVector(stage.controls.target, 16);
    for (const l of layers) l.start(ms);
    draw(ms / 50, eye.toArray(), right.toArray(), up.toArray());
    for (const l of layers) l.end();
  };
  stage.live(() => group.visible, { fps: small() ? 20 : 30 });
  return group;
}

/** The star, its laser and its gases, and the crystal in the roof. `roles`: what the port of each side does ('in', 'out' or null; north, south, west, east, bottom). */
export async function starLight(stage, base, roles) {
  const block = 'mekanismengineering:block/', large = block + 'large_artificial_solar_neutron_activator';
  const load = (solid, ...ids) => Promise.all(ids.map(async id => new Layer(await getTexture(base, id), solid)));
  const six = name => [0, 1, 2, 3, 4, 5].map(i => `${large}/star/${name}_${i}`);
  const [SURFACE, FILAMENTS, WALL, CRYSTAL, WELL, CLAW] = await Promise.all([load(true, ...six('surface')), load(false, ...six('filaments')),
    load(false, large + '/chamber_lit'), load(true, 'mekanism:block/models/laser_amplifier_side_full'),
    load(true, block + 'artificial_solar_neutron_activator/sun'), load(true, large + '_casing')]);
  const textured = { SURFACE, FILAMENTS, WALL, CRYSTAL, WELL, CLAW }, plain = new Layer();
  const star = new LivingStar(), crystal = new LaserCrystal(), ROOF = [16, 32, 16];
  const sink = by => ({ quad: (part, face, corners, uv, argb) => (textured[part]?.[face] ?? textured[part]?.[0] ?? plain).quad(corners, by, textured[part] && uv, k => parts(argb[k])) });
  const inStar = sink([0, 0, 0]), inRoof = sink(ROOF);
  const group = light(stage, [...Object.values(textured).flat(), plain], 8, (t, eye, right, up) => {
    star.look(...eye, right, up);
    star.emit(1, t, 1, t, roles, GASES.nuclear_waste, GASES.polonium, false, inStar);
    crystal.look(eye.map((v, i) => v - ROOF[i]), right, up);
    crystal.emit(true, 1, t * 0.062, t, false, inRoof);
  });
  // the Laser Amplifier that lights it, over the middle of the roof and firing down: beside the structure, not a block of it
  const amplifier = await buildBlock(base, 'mekanism:block/laser_amplifier', { x: 180 });
  amplifier.position.set(1, 3, 1);
  amplifier.userData = { dx: 1, dy: 2, dz: 1 }; // the side its marker stands on: up, like the middle of the roof
  group.add(amplifier);
  group.userData.above = amplifier;
  return group;
}

/** A Core printed inside the chamber, then on its way out. `sides`: what stands on each side (bottom, top, north, south, west, east): 'glass', 'actinides', 'antimatter', 'output' or 'energy'. */
export async function catalysisLight(stage, base, sides) {
  const TICKS = 400; // a Core in 20 seconds
  const block = 'mekanismengineering:block/', texture = { actinides: 'catalysis_port_input', antimatter: 'catalysis_port_input', output: 'catalysis_port_output', energy: 'catalysis_port_energy' };
  const [core, casing, ...ports] = await Promise.all(['mekanismengineering:item/catalyzed_actinide_core', block + 'antiproton_catalysis_chamber_casing',
    ...sides.map(s => texture[s] && block + texture[s])].map((id, i) => id && getTexture(base, id).then(t => new Layer(t, i === 0))));
  const plain = new Layer(), side = name => SIDES[sides.indexOf(name)] ?? null, MIDDLE = [24, 24, 24];
  const inside = new CatalysisInterior();
  const sink = {
    core(corners, row, column, shade, white) {
      const u = (column + 0.5) / 16, v = (row + 0.5) / 16, dim = shade * (1 - white);
      core.quad(corners, MIDDLE, [u, v, u, v, u, v, u, v], () => [dim, dim, dim, 1 - shade * white]);
    },
    glow: (corners, ...argb) => plain.quad(corners, MIDDLE, null, k => parts(argb[k])),
    // next to a window the light falls on the casing around it
    wall: (corners, shares, face, edge, ...rgb) => (edge ? casing : ports[face.index]).quad(corners, MIDDLE, shares, k => parts(rgb[k] | 0xFF000000)),
  };
  return light(stage, [core, casing, ...ports.filter(Boolean), plain], TICKS * 0.6, (t, eye, right, up) => {
    const age = t % TICKS;
    inside.moment.at(true, age, TICKS, t < TICKS ? -1 : age, t);
    inside.seenFrom(...eye.map((v, i) => v - MIDDLE[i]), ...right, ...up);
    inside.faces(sides.reduce((bits, s, i) => bits | (s === 'glass') << i, 0), side('actinides'), side('antimatter'), side('output'));
    if (inside.hidden()) return;
    inside.emitCore(sink); inside.emitGlow(sink); inside.emitLight(sink);
  });
}
