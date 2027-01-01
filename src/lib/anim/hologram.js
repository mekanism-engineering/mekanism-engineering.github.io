// The hologram of the Precision Multiblock Constructor as the 2.0 draws it, carried over from client/render in the mod:
// - HologramSkin.java: the real blocks turned to light, their own textures in shades of one green, no face between two blocks;
// - ProjectorLight.java: the light the lens throws on them. HologramPrint.java gives the rhythm.
// Places are in blocks, from the corner of a machine that faces north.
import * as THREE from 'three';
import { Layer } from './light.js';

const clamp = x => Math.max(0, Math.min(1, x));
export const smooth = (from, to, x) => { const t = clamp((x - from) / (to - from)); return t * t * (3 - 2 * t); };

// ---------- the rhythm (HologramPrint) ----------
export const END_MS = 1500, FLASH_MS = 420;
const END_CLIMB = 0.62;
export const printMs = h => Math.min(2600, 1400 + 75 * h);
export const headAt = (ms, h) => h * smooth(0, 1, ms / printMs(h));
/** How white the layer `y` is: just printed, or under the wave that goes up from time to time while the structure waits. */
export const fresh = (head, y) => 0.75 * clamp(1 - (head - 1 - y) / 2.5);
export const wave = (since, h, y) => 0.3 * clamp(1 - Math.abs(since % 4000 / 1700 * (h + 4) - 2 - y) / 1.6);
const endHead = (t, h) => -1.5 + (h + 3) * smooth(0, END_CLIMB, t);
const endGlow = (head, y) => clamp(1 - Math.abs(head - y - 0.5) / 1.7);

// ---------- the colours: the picture's own values (sRGB), as the game adds them ----------
const GREEN = [0x3C / 255, 0xFE / 255, 0x9A / 255], WHITE = [0.86, 1, 0.94], LIFT = 0.18;
const tone = (white, alpha) => [...GREEN.map((g, i) => g + (WHITE[i] - g) * white), clamp(alpha)];
const top = c => c + (1 - c) * LIFT;
const linear = c => new THREE.Color().setRGB(0, 0, c, THREE.SRGBColorSpace).b;

// down, up, north, south, west, east
const SIDES = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
const SHADE = [0.5, 1, 0.8, 0.8, 0.6, 0.6], VEIL = -1;

// ---------- the blocks ----------
/** The first picture of each texture in shades of green, brought to the same range of brightness, and a plain tile for the veil of the glass. */
function paint(maps) {
  const size = t => { const w = t.image.width; return [w, t.userData.frames > 1 ? w : t.image.height]; };
  const tile = Math.min(64, Math.max(1, ...maps.flatMap(size))), across = Math.ceil(Math.sqrt(maps.length + 1));
  const cv = document.createElement('canvas'); cv.width = cv.height = across * tile;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  maps.forEach((t, n) => {
    const [w, h] = size(t), from = document.createElement('canvas'); from.width = w; from.height = h;
    const g = from.getContext('2d'); g.drawImage(t.image, 0, 0, w, h, 0, 0, w, h);
    const src = g.getImageData(0, 0, w, h).data, out = ctx.createImageData(tile, tile), light = new Float32Array(tile * tile), solid = [];
    for (let i = 0; i < light.length; i++) {
      const at = (Math.floor(Math.floor(i / tile) * h / tile) * w + Math.floor(i % tile * w / tile)) * 4;
      light[i] = (src[at] * 0.35 + src[at + 1] * 0.45 + src[at + 2] * 0.2) / 255; out.data[i * 4 + 3] = src[at + 3];
      if (src[at + 3] > 40) solid.push(light[i]);
    }
    solid.sort((a, b) => a - b);
    const low = solid[Math.floor(solid.length * 0.04)] ?? 0, high = Math.max(solid[Math.min(solid.length - 1, Math.floor(solid.length * 0.96))] ?? 1, low + 30 / 255);
    for (let i = 0; i < light.length; i++) {
      const l = clamp((light[i] - low) / (high - low)), a = out.data[i * 4 + 3] / 255;
      GREEN.forEach((c, k) => { const dark = c * 0.3, bright = c + (1 - c) * LIFT * l; out.data[i * 4 + k] = 255 * Math.min(1, (dark + (bright - dark) * (l * 0.9 + 0.1)) / top(c)); });
      out.data[i * 4 + 3] = a > 0.9 ? 255 : a < 0.02 ? 0 : 255 * Math.max(0.12, a);
    }
    ctx.putImageData(out, n % across * tile, Math.floor(n / across) * tile);
  });
  ctx.fillStyle = `rgb(${GREEN.map(c => 255 * c / top(c)).join()})`;
  ctx.fillRect(maps.length % across * tile, Math.floor(maps.length / across) * tile, tile, tile);
  const map = new THREE.CanvasTexture(cv);
  map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  return { map, across };
}

/** The faces of a block's drawing: six corners each (x, y, z, u, v down its picture), the side they look to and their texture. */
function facesOf(block) {
  const faces = [], covered = [0, 0, 0, 0, 0, 0];
  for (const mesh of [...block.children].sort((a, b) => a.renderOrder - b.renderOrder)) {
    if (!mesh.geometry) continue;
    const p = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv, map = mesh.material.map, frames = map.userData.frames || 1;
    for (let i = 0; i < p.count; i += 6) {
      const [a, b, c] = [0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(p, i + k));
      const n = b.sub(a).cross(c.sub(a)), area = n.length(), side = SIDES.reduce((best, s, k) => (n.dot(new THREE.Vector3(...s)) > n.dot(new THREE.Vector3(...SIDES[best])) ? k : best), 0);
      const axis = SIDES[side].findIndex(Boolean), edge = SIDES[side][axis] > 0 ? 1 : 0;
      if (Math.abs(a.getComponent(axis) - edge) < 0.07) covered[side] += area;
      const corners = [];
      for (let k = i; k < i + 6; k++) corners.push([p.getX(k), p.getY(k), p.getZ(k), clamp(uv.getX(k)), clamp((1 - uv.getY(k)) * frames)]);
      faces.push({ corners, side, map });
    }
  }
  return { faces, cube: covered.every(a => a > 0.9) };
}

/**
 * The structure `s` as light: `s.order` are its places in the laying order, `drawn(place)` the drawing of its block, `corner` the place
 * of the box in the scene. `show` draws the blocks from the rank `cursor` on, under the height `head`.
 */
export function skin(s, drawn, corner) {
  const key = (x, y, z) => `${x},${y},${z}`, kinds = new Map(), at = new Map();
  s.order.forEach((p, order) => {
    const block = drawn(p); if (!block) return;
    const k = p.id + JSON.stringify(p.props);
    if (!kinds.has(k)) kinds.set(k, { ...facesOf(block), glass: /glass/.test(p.id) });
    at.set(key(p.x, p.y, p.z), { p, order, kind: kinds.get(k) });
  });
  const inside = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < s.w && y < s.h && z < s.d;
  const beside = (p, side) => { const [a, b, c] = SIDES[side], n = [p.x + a, p.y + b, p.z + c]; return { n, out: !inside(...n), cell: at.get(key(...n)) }; };
  // a side of a cube shows: not between two blocks (but a solid one shows through the glass next to it), and not the inner side of the glass
  const seen = (c, side) => { const { out, cell } = beside(c.p, side); return out || (cell?.kind.cube ? !c.kind.glass && cell.kind.glass : !c.kind.glass); };

  const maps = [...new Set([...kinds.values()].flatMap(k => k.faces.map(f => f.map)))], { map, across } = paint(maps);
  const inset = v => 0.002 + v * 0.996, plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), group = new THREE.Group(), parts = [];
  const look = extra => new THREE.MeshBasicMaterial({ map, vertexColors: true, transparent: true, clippingPlanes: [plane], ...extra });
  const depth = look({ colorWrite: false, alphaTest: 0.1 });
  for (let y = 0; y < s.h; y++) for (const glass of [false, true]) {
    const pos = [], uv = [], col = [], orders = [];
    const add = (c, corners, tile, side, alpha) => {
      const sh = side === null ? 1 : linear(0.72 + 0.28 * SHADE[side]);
      for (const [x, v, z, a, b] of corners) {
        pos.push(corner[0] + c.p.x + x, corner[1] + c.p.y + v, corner[2] + c.p.z + z);
        uv.push((tile % across + inset(a)) / across, 1 - (Math.floor(tile / across) + inset(b)) / across); col.push(sh, sh, sh, alpha);
      }
      orders.push(c.order);
    };
    for (const c of at.values()) {
      if (c.p.y !== y || (c.kind.cube && c.kind.glass) !== glass) continue;
      for (const f of c.kind.faces) if (!c.kind.cube || seen(c, f.side)) add(c, f.corners, maps.indexOf(f.map), f.side, c.kind.cube ? 1 : 0.9);
      // the thin green sheet that makes the glass readable
      if (glass) SIDES.forEach((step, side) => {
        if (!seen(c, side)) return;
        const axis = step.findIndex(Boolean), high = step[axis] > 0;
        const corners = [0, 1, 2, 3].map(i => { const t = high ? i : 3 - i, q = [0, 0, 0, 0.5, 0.5]; q[axis] = high ? 1 : 0; q[(axis + 1) % 3] = t === 1 || t === 2 ? 1 : 0; q[(axis + 2) % 3] = t >= 2 ? 1 : 0; return q; });
        add(c, [0, 1, 2, 0, 2, 3].map(i => corners[i]), maps.length, null, 34 / 255);
      });
    }
    if (!orders.length) continue;
    const g = new THREE.BufferGeometry();
    for (const [name, data, n] of [['position', pos, 3], ['uv', uv, 2], ['color', col, 4]]) g.setAttribute(name, new THREE.Float32BufferAttribute(data, n));
    const mesh = new THREE.Mesh(g, look({ depthWrite: false, alphaTest: 0.06 })); mesh.renderOrder = glass ? 5 : 4; group.add(mesh);
    // the solid blocks in depth alone first: a point of the picture gets the light of one face, not of all behind it
    if (!glass) { const first = new THREE.Mesh(g, depth); first.renderOrder = 3; group.add(first); }
    parts.push({ y, glass, g, mesh, orders });
  }

  // the sides that look outside the box, or at an empty place the outside reaches
  const open = new Set(), queue = [];
  const visit = n => { const k = key(...n); if (inside(...n) && !at.has(k) && !open.has(k)) { open.add(k); queue.push(n); } };
  for (let x = 0; x < s.w; x++) for (let y = 0; y < s.h; y++) for (let z = 0; z < s.d; z++) if (SIDES.some(([a, b, c]) => !inside(x + a, y + b, z + c))) visit([x, y, z]);
  while (queue.length) { const q = queue.pop(); for (const d of SIDES) visit(q.map((v, i) => v + d[i])); }
  const cubes = [...at.values()].filter(c => c.kind.cube);
  const outer = cubes.flatMap(c => SIDES.flatMap((_, side) => { const { n, out } = beside(c.p, side); return out || open.has(key(...n)) ? [[c.p, side]] : []; }));
  const byOrder = new Map(cubes.map(c => [c.order, c]));

  return {
    group, outer,
    show(cursor, head, white, alpha) {
      plane.constant = head;
      for (const { y, glass, g, mesh, orders } of parts) {
        const from = orders.findIndex(o => o >= cursor);
        g.setDrawRange(from < 0 ? 0 : from * 6, from < 0 ? 0 : Infinity);
        const t = tone(white(y), 1);
        mesh.material.color.setRGB(top(t[0]), top(t[1]), top(t[2]), THREE.SRGBColorSpace); mesh.material.opacity = alpha(y) * (glass ? 0.75 : 1);
      }
    },
    /** The sides the flash of the block laid at the rank `order` is seen on, `cursor` being the next to lay. */
    flashSides(order, cursor) {
      const c = byOrder.get(order); if (!c) return [];
      return SIDES.flatMap((_, side) => { const { out, cell } = beside(c.p, side); return out || (cell ? cell.order >= cursor : side === 1) ? [[c.p, side]] : []; });
    },
  };
}

// ---------- the light ----------
const minus = (a, b) => a.map((v, i) => v - b[i]), plus = (a, b) => a.map((v, i) => v + b[i]), scale = (a, k) => a.map(v => v * k);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => scale(a, 1 / Math.max(1e-9, Math.hypot(...a)));

/** The light from `lens`, as one mesh of the scene. Write a picture between `start(eye, box)` and `end()`; `box`: { x0, x1, z0, z1, h }. */
export class ProjectorLight extends Layer {
  constructor(lens) { super(null); this.lens = lens; this.renderOrder = 6; }
  start(eye, box) { super.start(0); this.eye = eye; this.box = box; this.corner = [box.x0, 0, box.z0]; }
  four(a, b, c, d, first, second) { this.quad([...a, ...b, ...c, ...d].map(v => v * 16), [0, 0, 0], null, k => (k < 2 ? first : second)); }
  tri(a, b, c, ta, tb) { this.quad([...a, ...b, ...c, ...c].map(v => v * 16), [0, 0, 0], null, k => (k ? tb : ta)); }
  beam(from, to, wide, start, finish) {
    const half = scale(unit(cross(minus(to, from), minus(this.eye, scale(plus(from, to), 0.5)))), wide / 2);
    this.four(minus(from, half), plus(from, half), plus(to, half), minus(to, half), start, finish);
  }
  corners(y, out = 0) { const { x0, x1, z0, z1 } = this.box; return [[x0 - out, y, z0 - out], [x1 + out, y, z0 - out], [x1 + out, y, z1 + out], [x0 - out, y, z1 + out]]; }
  fan(y, near, far, length = 1) {
    const c = this.corners(y).map(p => plus(this.lens, scale(minus(p, this.lens), length)));
    for (let i = 0; i < 4; i++) this.tri(this.lens, c[i], c[(i + 1) % 4], near, far);
  }
  ring(y, tall, low, high, out) {
    const b = this.corners(y, out), t = this.corners(y + tall, out);
    for (let twice = 0; twice < 2; twice++) for (let i = 0; i < 4; i++) this.four(b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i], low, high);
  }
  side({ x, y, z }, side, t) {
    const step = SIDES[side], axis = step.findIndex(Boolean), c = [0, 1, 2, 3].map(i => {
      const at = plus([x, y, z], this.corner);
      at[axis] += step[axis] > 0 ? 1.012 : -0.012; at[(axis + 1) % 3] += i === 1 || i === 2 ? 1.012 : -0.012; at[(axis + 2) % 3] += i >= 2 ? 1.012 : -0.012;
      return at;
    });
    this.four(...c, t, t);
  }

  /** The print at `progress` (0 to 1), its head at `head`. */
  projection(progress, head) {
    if (head <= 0.02) return;
    const left = 1 - smooth(0.86, 1, progress), c = this.corners(head);
    this.fan(head, tone(0.25, 0.34 * left), tone(0, 0.1 * left));
    for (const p of c) this.beam(this.lens, p, 0.035, tone(0.5, 0.8 * left), tone(0.2, 0.45 * left));
    this.ring(head - 0.09, 0.13, tone(0.8, 0.95 * left), tone(0.8, 0.95 * left), 0.02);
    this.ring(head - 1.1, 1.05, tone(0, 0), tone(0.2, 0.4 * left), 0.02);
    this.four(...c, tone(0.2, 0.32 * left), tone(0.2, 0.32 * left));
  }
  /** The light on the front of the structure. */
  cone(k) {
    const { x0, x1, z0, h } = this.box, f = [[x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]];
    for (let i = 0; i < 4; i++) {
      this.tri(this.lens, f[i], f[(i + 1) % 4], tone(0.2, 0.3 * k), tone(0, 0.045 * k));
      this.beam(this.lens, f[i], 0.022, tone(0.4, 0.7 * k), tone(0, 0.12 * k));
    }
  }
  /** The sheet of light on the row being laid. */
  row(layer, row) {
    const y = layer + 1, z = this.box.z0 + row + 0.5, a = [this.box.x0, y, z], b = [this.box.x1, y, z], bar = tone(0.7, 0.85);
    this.tri(this.lens, a, b, tone(0.3, 0.55), tone(0.1, 0.17));
    for (const p of [a, b]) this.beam(this.lens, p, 0.03, tone(0.5, 0.8), tone(0.2, 0.35));
    this.beam(a, b, 0.07, bar, bar);
  }
  flash(p, side, age) { this.side(p, side, tone(0.55, 0.62 * Math.pow(1 - age, 1.6))); }
  /** The last wave once all is laid, and the light that goes back into the lens. */
  last(progress, outer) {
    const { h } = this.box, head = endHead(progress, h);
    if (progress < END_CLIMB) {
      const y = Math.max(0, Math.min(h, head));
      this.ring(y - 0.06, 0.12, tone(0.8, 0.9), tone(0.8, 0.9), 0.03); this.fan(y, tone(0.2, 0.26), tone(0, 0.05));
    } else if (progress < 1) {
      const left = 1 - smooth(END_CLIMB, 0.98, progress);
      this.ring(h - 0.06, 0.12, tone(0.8, 0.9 * left), tone(0.8, 0.9 * left), 0.03); this.fan(h, tone(0.2, 0.3 * left), tone(0, 0.06 * left), left);
    }
    for (const [p, side] of outer) { const g = endGlow(head, p.y); if (g > 0) this.side(p, side, tone(0.45, 0.5 * g)); }
  }
  /** The glow of the lens, a disc that looks at the eye. */
  spot(k) {
    const m = plus(this.lens, [0, 0, 0.05]), to = unit(minus(this.eye, m)), across = unit(cross(to, Math.abs(to[1]) > 0.99 ? [1, 0, 0] : [0, 1, 0])), up = cross(across, to);
    const rim = i => plus(m, plus(scale(across, 0.42 * Math.cos(i * Math.PI / 8)), scale(up, 0.42 * Math.sin(i * Math.PI / 8))));
    for (let i = 0; i < 16; i++) this.tri(m, rim(i), rim(i + 1), tone(0.6, 0.75 * k), tone(0.6, 0));
  }
}
