// A piece of the mod's flat test world for a block animation: one layer of grass blocks, cut square, on the page's own background. The cells of `holes`
// are dug out; a hole on an edge of the piece stays open on that side, so that what it holds is seen from the side as well as from above.
import * as THREE from 'three';
import { getTexture } from '../mcmodel.js';

export const GRASS = 0x91BD59;                         // the plains grass colour, as on the test world
// the game's face brightness: 1 on top, 0.6 east and west, 0.8 north and south
const EW = 0.6, NS = 0.8;

/** `x0..x1`, `z0..z1`: the piece, in whole blocks; `y`: the top of the grass; `holes`: the [x, z] centres of the cells left out. */
export async function diorama(base, { x0, x1, z0, z1, y }, holes) {
  const [top, side, over, dirt] = await Promise.all(['grass_block_top', 'grass_block_side', 'grass_block_side_overlay', 'dirt'].map(n => getTexture(base, 'minecraft:block/' + n)));
  // a grass block's side, as the game draws it: the dirt side, then the overlay multiplied by the grass colour
  const s = side.image.width, sheet = () => { const c = document.createElement('canvas'); c.width = c.height = s; return c; };
  const c = sheet(), o = sheet(), k = o.getContext('2d'), g = c.getContext('2d');
  k.drawImage(over.image, 0, 0);
  k.globalCompositeOperation = 'multiply'; k.fillStyle = '#' + GRASS.toString(16); k.fillRect(0, 0, s, s);
  k.globalCompositeOperation = 'destination-in'; k.drawImage(over.image, 0, 0);
  g.drawImage(side.image, 0, 0); g.drawImage(o, 0, 0);
  const sideTex = new THREE.CanvasTexture(c);
  sideTex.colorSpace = THREE.SRGBColorSpace; sideTex.magFilter = sideTex.minFilter = THREE.NearestFilter; sideTex.generateMipmaps = false;

  const parts = [[top, GRASS], [sideTex, 0xffffff], [dirt, 0xffffff]].map(([map, color]) => ({ map, color, pos: [], uv: [], col: [] }));
  // a quad from its corners (bottom left, bottom right, top right, top left), its picture turned by quarters
  const quad = (part, a, b, d, e, shade, turn = 0) => {
    const uv = [[0, 0], [1, 0], [1, 1], [0, 1]], at = i => uv[(i + turn) % 4], p = [a, b, d, e];
    for (const i of [0, 1, 2, 0, 2, 3]) { parts[part].pos.push(...p[i]); parts[part].uv.push(...at(i)); parts[part].col.push(shade, shade, shade); }
  };
  const dug = new Set(holes.map(([x, z]) => `${Math.floor(x)},${Math.floor(z)}`));
  const solid = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1 && !dug.has(`${x},${z}`);
  for (let x = x0; x < x1; x++) for (let z = z0; z < z1; z++) {
    const X = x + 1, Z = z + 1, b = y - 1;
    if (!solid(x, z)) { quad(2, [x, b, z], [X, b, z], [X, b, Z], [x, b, Z], 0.7); continue; }
    // the same tile on every block, turned at random (blockstates/grass_block.json)
    quad(0, [x, y, z], [X, y, z], [X, y, Z], [x, y, Z], 1, (Math.imul(x * 73856093 ^ z * 19349663, 83492791) >>> 13) & 3);
    if (!solid(x, z - 1)) quad(1, [X, b, z], [x, b, z], [x, y, z], [X, y, z], NS);
    if (!solid(x, z + 1)) quad(1, [x, b, Z], [X, b, Z], [X, y, Z], [x, y, Z], NS);
    if (!solid(x - 1, z)) quad(1, [x, b, z], [x, b, Z], [x, y, Z], [x, y, z], EW);
    if (!solid(x + 1, z)) quad(1, [X, b, Z], [X, b, z], [X, y, z], [X, y, Z], EW);
  }
  const out = new THREE.Group();
  for (const { map, color, pos, uv, col } of parts) {
    if (!pos.length) continue;
    const geo = new THREE.BufferGeometry();
    for (const [n, v, size] of [['position', pos, 3], ['uv', uv, 2], ['color', col, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(v, size));
    out.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, color, vertexColors: true, side: THREE.DoubleSide })));
  }
  return out;
}
