// What works inside the Antiproton Catalysis Chamber, seen through its glass: the mod's own drawing (CatalysisInterior and its parts in
// client/render), carried over line by line so the site shows the same picture. Lengths are sixteenths of a block, from the middle of the cavity.
// It gives quads; light.js draws them.
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
/* The six sides of the cavity in the order of the game's directions, with the step toward each. */
export const SIDES = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]].map(([x, y, z], index) => ({ index, x, y, z }));

class CatalysisMoment {
  /* The ticks after a delivery during which something of the exit still shows, and those after which the Core itself is inside the port. */
  static EXIT_END = 34.0;
  static CORE_GONE = 23.0;
  /* The first pixel lands this many ticks into the cycle, so that the Core before it has left; the last ones this long before the end. */
  static FIRST_LANDING = 33.0;
  static LAST_LANDING = 10.0;
  /* The Core flashes for these last ticks of the cycle. */
  static FLASH = 3.0;
  /* A pixel flies this long and glows this long once landed. In a cycle too short for that both shrink, so that no more than this many fly or glow at once. */
  static FLIGHT = 11.0;
  static GLOW = 9.0;
  static MOST_FLYING = 8.5;
  static MOST_GLOWING = 7.0;

  cycle = false;
  exit = false;
  age = 0;
  duration = 0;
  since = 0;
  clock = 0;
  strength = 0;
  flashStrength = 0;
  slide = 0;
  firstLanding = 0;
  landingStep = 0;
  flightTicks = 0;
  glowTicks = 0;

  /* Sets the moment: whether the chamber works, how far its cycle is and how long it lasts (0 when not known yet), the ticks since the last Core was delivered,
   and a clock in ticks that only moves what comes and goes. The cycle after a delivery waits for the Core to be gone. A progress past the duration is a Core
   that the server delivers late, being short of energy: it stays in the middle, without its flash.
   */
  at(active, progress, duration, since, clock) {
    this.age = progress;
    this.duration = duration;
    this.since = since;
    this.clock = clock;
    this.exit = since >= 0 && since < CatalysisMoment.EXIT_END;
    this.cycle = active && duration > 0 && !(this.exit && since < CatalysisMoment.CORE_GONE);
    this.strength = 0;
    this.flashStrength = 0;
    this.slide = 0;
    if (this.exit) {
      this.strength = 1 - CatalysisMoment.smooth(0, 5, since);
      this.flashStrength = 1 - CatalysisMoment.smooth(0, 14, since);
      this.slide = CatalysisMoment.smooth(5, 22, since);
    }
    if (this.cycle) {
      let rise = since >= 0 ? CatalysisMoment.smooth(CatalysisMoment.FIRST_LANDING - 8, CatalysisMoment.FIRST_LANDING + 7, since) : 1;
      this.strength = Math.max(this.strength, Math.min(rise, CatalysisMoment.smooth(0, 16, progress)));
      this.flashStrength = Math.max(this.flashStrength, CatalysisMoment.smooth(duration - CatalysisMoment.FLASH, duration, progress) * (1 - CatalysisMoment.smooth(duration + 2, duration + 10, progress)));
      // the Core of this cycle is in the middle, wherever the one before it went
      this.slide = 0;
      this.firstLanding = Math.min(CatalysisMoment.FIRST_LANDING, Math.max(0, duration - CatalysisMoment.LAST_LANDING));
      this.landingStep = Math.max(0, duration - CatalysisMoment.FIRST_LANDING - CatalysisMoment.LAST_LANDING) / CatalysisInterior.PIXELS;
      this.flightTicks = Math.min(CatalysisMoment.FLIGHT, CatalysisMoment.MOST_FLYING * this.landingStep);
      this.glowTicks = Math.min(CatalysisMoment.GLOW, CatalysisMoment.MOST_GLOWING * this.landingStep);
    }
  }

  /* Whether there is nothing to draw. */
  still() {
    return !this.cycle && !this.exit;
  }

  printing() {
    return this.cycle && this.age < this.duration - CatalysisMoment.FLASH;
  }

  coreWhole() {
    return this.cycle && !this.printing() || this.exit && this.since < CatalysisMoment.CORE_GONE;
  }

  /* The tick of the cycle at which the pixel of this rank lands. */
  landing(rank) {
    return this.firstLanding + rank * this.landingStep;
  }

  /* 0 before from, 1 after to, and an even start and stop between them. */
  static smooth(from, to, x) {
    let share = clamp((x - from) / (to - from), 0.0, 1.0);
    return share * share * (3 - 2 * share);
  }
}

class CatalysisShapes {
  /* A round glow: the opacity falls from its centre to its edge by these steps (share of the radius, share of the opacity). */
  static HALO_RADII = [0.0, 0.3, 0.6, 1.0];
  static HALO_ALPHAS = [1.0, 0.5, 0.16, 0.0];
  /* The sides of a circle, for the halo and the rings: with more, the flash would take more quads than the budget. */
  static ROUND_SIDES = 24;
  static TRAIL_POINTS = 10;
  static ROUND_COS = new Float32Array(CatalysisShapes.ROUND_SIDES + 1);
  static ROUND_SIN = new Float32Array(CatalysisShapes.ROUND_SIDES + 1);

  static {
    for (let side = 0; side <= CatalysisShapes.ROUND_SIDES; side++) {
      let angle = 2 * Math.PI * side / CatalysisShapes.ROUND_SIDES;
      CatalysisShapes.ROUND_COS[side] = Math.cos(angle);
      CatalysisShapes.ROUND_SIN[side] = Math.sin(angle);
    }
  }

  scene = null;
  /* The quad being written, four corners of three coordinates. */
  corners = new Float32Array(12);

  // a ribbon being drawn: its points, widths and opacities, and the half width across it at each point
  line = new Float32Array((CatalysisShapes.ROUND_SIDES + 1) * 3);
  widths = new Float32Array(CatalysisShapes.ROUND_SIDES + 1);
  alphas = new Float32Array(CatalysisShapes.ROUND_SIDES + 1);
  across = new Float32Array((CatalysisShapes.ROUND_SIDES + 1) * 3);

  constructor(scene) {
    this.scene = scene;
  }

  halo(sink, x, y, z, radius, rgb, alpha) {
    // seven sixteenths nearer to the eye than the Core, so that it covers it
    let cx = x + 7 * this.scene.backX;
    let cy = y + 7 * this.scene.backY;
    let cz = z + 7 * this.scene.backZ;
    for (let band = 0; band < CatalysisShapes.HALO_RADII.length - 1; band++) {
      let inner = radius * CatalysisShapes.HALO_RADII[band];
      let outer = radius * CatalysisShapes.HALO_RADII[band + 1];
      let innerColor = CatalysisShapes.argb(rgb, alpha * CatalysisShapes.HALO_ALPHAS[band]);
      let outerColor = CatalysisShapes.argb(rgb, alpha * CatalysisShapes.HALO_ALPHAS[band + 1]);
      for (let side = 0; side < CatalysisShapes.ROUND_SIDES; side++) {
        this.round(0, cx, cy, cz, inner, side);
        this.round(1, cx, cy, cz, inner, side + 1);
        this.round(2, cx, cy, cz, outer, side + 1);
        this.round(3, cx, cy, cz, outer, side);
        this.glow(sink, innerColor, innerColor, outerColor, outerColor);
      }
    }
  }

  /* Puts a corner on a circle that faces the camera. */
  round(corner, x, y, z, radius, side) {
    let cos = radius * CatalysisShapes.ROUND_COS[side];
    let sin = radius * CatalysisShapes.ROUND_SIN[side];
    this.put(corner, x + cos * this.scene.rightX + sin * this.scene.upX, y + cos * this.scene.rightY + sin * this.scene.upY, z + cos * this.scene.rightZ + sin * this.scene.upZ);
  }

  ring(sink, radius, opened, rgb) {
    for (let side = 0; side <= CatalysisShapes.ROUND_SIDES; side++) {
      let cos = radius * CatalysisShapes.ROUND_COS[side];
      let sin = radius * CatalysisShapes.ROUND_SIN[side];
      this.point(side, cos * this.scene.rightX + sin * this.scene.upX, cos * this.scene.rightY + sin * this.scene.upY, cos * this.scene.rightZ + sin * this.scene.upZ, 2.4 * (1 - opened) + 0.3, 0.9 * (1 - opened));
    }
    this.ribbon(sink, CatalysisShapes.ROUND_SIDES + 1, rgb, true);
  }

  trail(sink, x, y, z, width, alpha, rgb, soft) {
    for (let point = 0; point < CatalysisShapes.TRAIL_POINTS; point++) {
      let share = point / (CatalysisShapes.TRAIL_POINTS - 1.0);
      this.point(point, x * share, y * share, z * share, width * share, alpha * share);
    }
    this.ribbon(sink, CatalysisShapes.TRAIL_POINTS, rgb, soft);
  }

  point(index, x, y, z, width, alpha) {
    this.line[index * 3] = x;
    this.line[index * 3 + 1] = y;
    this.line[index * 3 + 2] = z;
    this.widths[index] = width;
    this.alphas[index] = alpha;
  }

  /* Draws the line as a band turned to the eye; a soft one is brightest on the line and goes out toward both edges. A line that closes has no seam. */
  ribbon(sink, points, rgb, soft) {
    let closed = points === CatalysisShapes.ROUND_SIDES + 1;
    let beforeFirst = closed ? points - 2 : 0;
    let afterLast = closed ? 1 : points - 1;
    for (let point = 0; point < points; point++) {
      let before = point > 0 ? point - 1 : beforeFirst;
      let after = point < points - 1 ? point + 1 : afterLast;
      this.spread(3 * before, 3 * point, 3 * after, this.widths[point] / 2);
    }
    for (let point = 0; point < points - 1; point++) {
      if (soft) {
        this.band(sink, point, 0, -1, rgb);
        this.band(sink, point, 0, 1, rgb);
      } else {
        this.band(sink, point, -1, 1, rgb);
      }
    }
  }

  /* Sets the half width across the line at one of its points, square to the line and to the sight. */
  spread(before, at, after, half) {
    let tx = this.line[after] - this.line[before];
    let ty = this.line[after + 1] - this.line[before + 1];
    let tz = this.line[after + 2] - this.line[before + 2];
    let ex = this.line[at] - this.scene.eyeX;
    let ey = this.line[at + 1] - this.scene.eyeY;
    let ez = this.line[at + 2] - this.scene.eyeZ;
    let sx = ty * ez - tz * ey;
    let sy = tz * ex - tx * ez;
    let sz = tx * ey - ty * ex;
    let scale = half / (Math.sqrt(sx * sx + sy * sy + sz * sz) + 1e-9);
    this.across[at] = sx * scale;
    this.across[at + 1] = sy * scale;
    this.across[at + 2] = sz * scale;
  }

  /* The stretch of a ribbon from one point to the next, between two edges given in half widths; from the line itself (0) it fades to nothing at the other edge. */
  band(sink, point, from, to, rgb) {
    let start = CatalysisShapes.argb(rgb, this.alphas[point]);
    let end = CatalysisShapes.argb(rgb, this.alphas[point + 1]);
    this.edge(0, point, from);
    this.edge(1, point, to);
    this.edge(2, point + 1, to);
    this.edge(3, point + 1, from);
    this.glow(sink, start, from === 0 ? rgb : start, from === 0 ? rgb : end, end);
  }

  edge(corner, point, side) {
    let at = point * 3;
    this.put(corner, this.line[at] + side * this.across[at], this.line[at + 1] + side * this.across[at + 1], this.line[at + 2] + side * this.across[at + 2]);
  }

  /* A square turned to the camera. */
  billboard(sink, x, y, z, size, color) {
    let half = size / 2;
    let rx = this.scene.rightX * half;
    let ry = this.scene.rightY * half;
    let rz = this.scene.rightZ * half;
    let ux = this.scene.upX * half;
    let uy = this.scene.upY * half;
    let uz = this.scene.upZ * half;
    this.put(0, x - rx - ux, y - ry - uy, z - rz - uz);
    this.put(1, x + rx - ux, y + ry - uy, z + rz - uz);
    this.put(2, x + rx + ux, y + ry + uy, z + rz + uz);
    this.put(3, x - rx + ux, y - ry + uy, z - rz + uz);
    this.glow(sink, color);
  }

  square(x, y, z, side, halfSide, rise, halfRise) {
    for (let corner = 0; corner < 4; corner++) {
      let a = corner === 0 || corner === 3 ? -halfSide : halfSide;
      let b = corner < 2 ? -halfRise : halfRise;
      this.put(corner, x + side[0] * a + rise[0] * b, y + side[1] * a + rise[1] * b, z + side[2] * a + rise[2] * b);
    }
  }

  put(corner, x, y, z) {
    this.corners[corner * 3] = x;
    this.corners[corner * 3 + 1] = y;
    this.corners[corner * 3 + 2] = z;
  }

  static argb(rgb, alpha) {
    return Math.round(255 * clamp(alpha, 0.0, 1.0)) << 24 | rgb;
  }

  /* Hands out a quad of light, unless it is too faint to change a colour. */
  glow(sink, color0, color1 = color0, color2 = color0, color3 = color0) {
    if ((color0 >>> 24 | color1 >>> 24 | color2 >>> 24 | color3 >>> 24) > 1) {
      sink.glow(this.corners, color0, color1, color2, color3);
    }
  }
}

export class CatalysisInterior {
  /* From the centre of the cavity to a wall. */
  static WALL = 8.0;

  /* The places of the Core's pixels in its 16 by 16 texture, as row times 16 plus column, in the order they land. */
  static ORDER = [
    0xC7, 0xC5, 0xC6, 0xC9, 0xCA, 0xC8, 0xB6, 0xBA, 0xB4, 0xB5, 0xB8, 0xBB, 0xB7, 0xAA, 0xB9, 0xA5, 0xA3, 0xA9, 0xAC, 0xA6, 0xAB, 0xA4,
    0x94, 0x9C, 0xA7, 0xA8, 0x96, 0x95, 0x98, 0x99, 0x84, 0x93, 0x9B, 0x8A, 0x83, 0x85, 0x8C, 0x9A, 0x97, 0x88, 0x7B, 0x73, 0x8B, 0x89,
    0x7C, 0x78, 0x87, 0x86, 0x77, 0x75, 0x76, 0x74, 0x79, 0x7A, 0x68, 0x64, 0x63, 0x6C, 0x67, 0x65, 0x5C, 0x69, 0x6A, 0x6B, 0x54, 0x57,
    0x66, 0x5B, 0x45, 0x58, 0x5A, 0x59, 0x55, 0x53, 0x4A, 0x49, 0x47, 0x56, 0x38, 0x4B, 0x44, 0x46, 0x48, 0x3A, 0x36, 0x39, 0x35, 0x37];
  static PIXELS = CatalysisInterior.ORDER.length;
  /* The columns of the pixels in each row, one bit each, with an empty row either side of the texture (row + 1). */
  static WHOLE = new Int32Array(18);

  static {
    for (const place of CatalysisInterior.ORDER) {
      CatalysisInterior.WHOLE[(place >> 4) + 1] |= 1 << (place & 15);
    }
  }

  /* The Core's size across, so its pixels are a little larger than those of the blocks, and how thick a pixel is for its width. */
  static SIZE = 17.0;
  static THICKNESS = 1.6;
  /* The Core sways this far either side of the glass, a turn in this many ticks, and leans back by this much; in radians. */
  static SWAY = 0.42;
  static SWAY_TICKS = 110.0;
  static LEAN_COS = Math.cos(0.10);
  static LEAN_SIN = Math.sin(0.10);
  static SIDES = SIDES;

  moment = new CatalysisMoment();
  shapes = new CatalysisShapes(this);
  glow = new CatalysisGlow(this);
  light = new CatalysisLight(this);

  // the eye, from the centre of the cavity, and the camera's axes
  eyeX = 0;
  eyeY = 0;
  eyeZ = 0;
  rightX = 0;
  rightY = 0;
  rightZ = 0;
  upX = 0;
  upY = 0;
  upZ = 0;
  /* One step from the scene back to the eye. */
  backX = 0;
  backY = 0;
  backZ = 0;

  // the faces
  windows = 0;
  glassX = 0;
  glassZ = -1;
    actinides = null;
    antimatter = null;
    output = null;

  // the Core: its axes, its middle, and the pixels of each row that are drawn
  axisX = new Float32Array(3);
  axisY = new Float32Array(3);
  axisZ = new Float32Array(3);
  coreAt = new Float32Array(3);
  rows = new Int32Array(18);

  /* Sets the eye, from the centre of the cavity, and the camera's axes to the right and up. */
  seenFrom(x, y, z, rightX, rightY, rightZ, upX, upY, upZ) {
    this.eyeX = x;
    this.eyeY = y;
    this.eyeZ = z;
    this.rightX = rightX;
    this.rightY = rightY;
    this.rightZ = rightZ;
    this.upX = upX;
    this.upY = upY;
    this.upZ = upZ;
    this.backX = rightY * upZ - rightZ * upY;
    this.backY = rightZ * upX - rightX * upZ;
    this.backZ = rightX * upY - rightY * upX;
  }

  /* Sets what stands on each side of the cavity: the windows, one bit for each direction, and the faces of the three ports, null for one that was not found. The
   Core looks to the first window that is not above or below, or to the north without one.
   */
  faces(windows, actinides, antimatter, output) {
    this.windows = windows;
    this.actinides = actinides;
    this.antimatter = antimatter;
    this.output = output;
    this.glassX = 0;
    this.glassZ = -1;
    for (const direction of CatalysisInterior.SIDES) {
      if (direction.y === 0 && this.window(direction)) {
        this.glassX = direction.x;
        this.glassZ = direction.z;
        break;
      }
    }
  }

  /* Whether the eye cannot see the cavity: it is not in it, nor in front of any window. */
  hidden() {
    for (const direction of CatalysisInterior.SIDES) {
      if (this.window(direction) && this.toward(direction) > CatalysisInterior.WALL) {
        return false;
      }
    }
    return Math.max(Math.abs(this.eyeX), Math.max(Math.abs(this.eyeY), Math.abs(this.eyeZ))) > CatalysisInterior.WALL;
  }

  /* How far the eye is from the centre in this direction. */
  toward(direction) {
    return this.eyeX * direction.x + this.eyeY * direction.y + this.eyeZ * direction.z;
  }

  window(direction) {
    return (this.windows >> direction.index & 1) !== 0;
  }

  /* The Core alone, the only part that hides what is behind it: the pixels already landed, or the whole of it from the flash until it is inside the port. */
  emitCore(sink) {
    if (!this.moment.printing() && !this.moment.coreWhole()) {
      return;
    }
    this.turnCore();
    this.placeCore();
    this.rows.set(CatalysisInterior.WHOLE);
    if (this.moment.printing()) {
      for (let rank = CatalysisInterior.PIXELS - 1; rank >= 0 && this.moment.age < this.moment.landing(rank); rank--) {
        this.rows[(CatalysisInterior.ORDER[rank] >> 4) + 1] &= ~(1 << (CatalysisInterior.ORDER[rank] & 15));
      }
      this.core(sink, CatalysisInterior.SIZE, 0);
    } else {
      this.core(sink, CatalysisInterior.SIZE * (1 - 0.55 * this.moment.slide) * (1 + 0.12 * this.moment.flashStrength), 0.45 * this.moment.flashStrength);
    }
  }

  /* The light, in quads that hide nothing. */
  emitGlow(sink) {
    this.glow.emit(sink);
  }

  /* The light on the walls. */
  emitLight(sink) {
    this.light.emit(sink);
  }

  /* Where the middle of the Core is, on its way to the output port when it leaves. */
  placeCore() {
    let out = this.output === null ? 0 : this.moment.slide * 0.95 * CatalysisInterior.WALL;
    CatalysisInterior.set(this.coreAt, this.output === null ? 0 : this.output.x * out, this.output === null ? 0 : this.output.y * out, this.output === null ? 0 : this.output.z * out);
  }

  /* The Core's three axes: its face to the glass, swaying and leaning back. */
  turnCore() {
    let turn = Math.atan2(-this.glassX, -this.glassZ) + CatalysisInterior.SWAY * Math.sin(2 * Math.PI * this.moment.clock / CatalysisInterior.SWAY_TICKS);
    let cos = Math.cos(turn);
    let sin = Math.sin(turn);
    CatalysisInterior.set(this.axisX, cos, 0, -sin);
    CatalysisInterior.set(this.axisY, sin * CatalysisInterior.LEAN_SIN, CatalysisInterior.LEAN_COS, cos * CatalysisInterior.LEAN_SIN);
    CatalysisInterior.set(this.axisZ, sin * CatalysisInterior.LEAN_COS, -CatalysisInterior.LEAN_SIN, cos * CatalysisInterior.LEAN_COS);
  }

  /* One box for each pixel in rows, without the faces between two of them nor those turned away from the eye. */
  core(sink, size, white) {
    let pixel = size / 16;
    for (const place of CatalysisInterior.ORDER) {
      let row = place >> 4;
      let column = place & 15;
      if ((this.rows[row + 1] >> column & 1) === 0) {
        continue;
      }
      let across = (7.5 - column) * pixel;
      let high = (7.5 - row) * pixel;
      let px = this.coreAt[0] + this.axisX[0] * across + this.axisY[0] * high;
      let py = this.coreAt[1] + this.axisX[1] * across + this.axisY[1] * high;
      let pz = this.coreAt[2] + this.axisX[2] * across + this.axisY[2] * high;
      let half = pixel / 2;
      let deep = half * CatalysisInterior.THICKNESS;
      this.face(sink, px, py, pz, this.axisZ, -deep, this.axisX, half, this.axisY, half, place, 1.0, white);
      this.face(sink, px, py, pz, this.axisZ, deep, this.axisX, half, this.axisY, half, place, 0.8, white);
      if ((this.rows[row] >> column & 1) === 0) {
        this.face(sink, px, py, pz, this.axisY, half, this.axisX, half, this.axisZ, deep, place, 1.0, white);
      }
      if ((this.rows[row + 2] >> column & 1) === 0) {
        this.face(sink, px, py, pz, this.axisY, -half, this.axisX, half, this.axisZ, deep, place, 0.6, white);
      }
      if ((this.rows[row + 1] << 1 >> column & 1) === 0) {
        this.face(sink, px, py, pz, this.axisX, half, this.axisY, half, this.axisZ, deep, place, 0.75, white);
      }
      if ((this.rows[row + 1] >> column + 1 & 1) === 0) {
        this.face(sink, px, py, pz, this.axisX, -half, this.axisY, half, this.axisZ, deep, place, 0.75, white);
      }
    }
  }

  /* The face of a box out along normal from its centre, unless it is turned away from the eye. */
  face(sink, x, y, z, normal, out, side, halfSide, rise, halfRise, place,
      shade, white) {
    let cx = x + normal[0] * out;
    let cy = y + normal[1] * out;
    let cz = z + normal[2] * out;
    if (((this.eyeX - cx) * normal[0] + (this.eyeY - cy) * normal[1] + (this.eyeZ - cz) * normal[2]) * out <= 0) {
      return;
    }
    this.shapes.square(cx, cy, cz, side, halfSide, rise, halfRise);
    // the flash whitens the shaded faces as much as the bright ones
    sink.core(this.shapes.corners, place >> 4, place & 15, shade + (1 - shade) * white, white);
  }

  static set(axis, x, y, z) {
    axis[0] = x;
    axis[1] = y;
    axis[2] = z;
  }
}

class CatalysisLight {
  /* A lit face is cut in this many pieces each way, and the light stands this far in front of it. */
  static CUTS = 4;
  static LIFT = 0.1;
  static POINTS = (CatalysisLight.CUTS + 1) * (CatalysisLight.CUTS + 1);
  static WALL = CatalysisInterior.WALL;

  scene = null;
  moment = null;

  // the sources, then the points of the face being lit
  sourceAt = new Float32Array(12);
  sourceRgb = new Float32Array(12);
  gridAt = new Float32Array(CatalysisLight.POINTS * 3);
  gridRgb = new Float32Array(CatalysisLight.POINTS * 3);
  cornerPoint = new Int32Array(4);
  shares = new Float32Array(8);

  constructor(scene) {
    this.scene = scene;
    this.moment = scene.moment;
  }

  /* The light that the ports, the Core and the flash throw on the walls of the cavity and on the inner sides of the windows the eye is in front of. A face is cut in
   4 by 4 so that the light falls off across it. Where it is stronger than a colour can say, the piece is handed out twice at half the strength.
   */
  emit(sink) {
    this.sources();
    for (const face of CatalysisInterior.SIDES) {
      if (!this.scene.window(face)) {
        this.wall(sink, face, null);
      } else if (this.scene.toward(face) > CatalysisLight.WALL) {
        for (const side of CatalysisInterior.SIDES) {
          if ((side.index >> 1) !== (face.index >> 1)) {
            this.wall(sink, face, side);
          }
        }
      }
    }
  }

  /* Sets the four lights: one in front of each gas port, one in the middle that grows with the Core, and the flash. */
  sources() {
    this.port(0, this.scene.actinides, 0, 0xFF7A20, 0.62 * this.moment.strength);
    this.port(3, this.scene.antimatter, 3, 0x8A48FF, 0.75 * this.moment.strength);
    let middle = this.moment.exit ? 0.184 * 0.6 * (1 - CatalysisMoment.smooth(6, 28, this.moment.since)) : 0;
    if (this.moment.cycle) {
      middle = Math.max(middle, (0.04 + 0.144 * Math.min(1, this.moment.age / this.moment.duration)) * this.moment.strength);
    }
    this.source(6, 0, 0, 0, 0xB05CA0, middle);
    this.source(9, 0, 0, 0, 0xFFE2D0, 0.8 * this.moment.flashStrength);
  }

  /* A light 2.5 in front of a port, moved aside by this much; none without a port. */
  port(at, port, aside, rgb, force) {
    if (port === null) {
      this.source(at, 0, 0, 0, rgb, 0);
      return;
    }
    let out = CatalysisInterior.WALL - 2.5;
    let flat = port.y !== 0;
    let x = port.x * out + aside * (flat ? Math.abs(this.scene.glassZ) : port.z);
    let z = port.z * out + aside * (flat ? Math.abs(this.scene.glassX) : -port.x);
    this.source(at, x, port.y * out, z, rgb, force);
  }

  source(at, x, y, z, rgb, force) {
    this.sourceAt[at] = x;
    this.sourceAt[at + 1] = y;
    this.sourceAt[at + 2] = z;
    let strongest = force * 90 / 255;
    this.sourceRgb[at] = strongest * (rgb >> 16);
    this.sourceRgb[at + 1] = strongest * (rgb >> 8 & 255);
    this.sourceRgb[at + 2] = strongest * (rgb & 255);
  }

  /* Lights the wall toward face, or with a side the inner side of the window there. */
  wall(sink, face, side) {
    // the lit face looks back to the axis of the cavity
    let out = side === null ? face : side;
    if (this.scene.toward(out) >= CatalysisLight.WALL) {
      return;
    }
    let centre = side === null ? 0 : 2 * CatalysisLight.WALL;
    let west = this.reach(SIDES[4], face, side);
    let east = this.reach(SIDES[5], face, side);
    let bottom = this.reach(SIDES[0], face, side);
    let top = this.reach(SIDES[1], face, side);
    let north = this.reach(SIDES[2], face, side);
    let south = this.reach(SIDES[3], face, side);
    for (let point = 0; point < CatalysisLight.POINTS; point++) {
      let at = 3 * point;
      let column = point % (CatalysisLight.CUTS + 1);
      let row = Math.floor(point / (CatalysisLight.CUTS + 1));
      this.stand(at, out, 2 * CatalysisLight.WALL * column / CatalysisLight.CUTS - CatalysisLight.WALL, CatalysisLight.WALL - 2 * CatalysisLight.WALL * row / CatalysisLight.CUTS);
      this.gridAt[at] = centre * face.x + clamp(this.gridAt[at], -west, east);
      this.gridAt[at + 1] = centre * face.y + clamp(this.gridAt[at + 1], -bottom, top);
      this.gridAt[at + 2] = centre * face.z + clamp(this.gridAt[at + 2], -north, south);
      this.light(at, -out.x, -out.y, -out.z);
    }
    for (let piece = 0; piece < CatalysisLight.CUTS * CatalysisLight.CUTS; piece++) {
      this.piece(sink, face, side, Math.floor(piece / CatalysisLight.CUTS), piece % CatalysisLight.CUTS);
    }
  }

  /* Puts a point of the grid in front of the wall toward out, u and v along the axes of a block's texture on that wall. */
  stand(at, out, u, v) {
    this.gridAt[at] = (CatalysisLight.WALL - CatalysisLight.LIFT) * out.x;
    this.gridAt[at + 1] = (CatalysisLight.WALL - CatalysisLight.LIFT) * out.y;
    this.gridAt[at + 2] = (CatalysisLight.WALL - CatalysisLight.LIFT) * out.z;
    if (out.x !== 0) {
      this.gridAt[at + 1] = v;
      this.gridAt[at + 2] = out.x * u;
    } else if (out.y !== 0) {
      this.gridAt[at] = u;
      this.gridAt[at + 2] = out.y * v;
    } else {
      this.gridAt[at] = -out.z * u;
      this.gridAt[at + 1] = v;
    }
  }

  /* How far a lit face goes toward edge: it stops where the next lit face stands, or the light of both would add up along the edge. */
  reach(edge, face, side) {
    let open = side === null ? this.scene.window(edge) : (edge.index >> 1) === (face.index >> 1);
    return open ? CatalysisLight.WALL : CatalysisLight.WALL - CatalysisLight.LIFT;
  }

  /* The light that reaches a point of a lit face. */
  light(at, nx, ny, nz) {
    let red = 0;
    let green = 0;
    let blue = 0;
    for (let source = 0; source < this.sourceAt.length; source += 3) {
      let dx = this.sourceAt[source] - this.gridAt[at];
      let dy = this.sourceAt[source + 1] - this.gridAt[at + 1];
      let dz = this.sourceAt[source + 2] - this.gridAt[at + 2];
      let facing = dx * nx + dy * ny + dz * nz;
      if (facing > 0) {
        let square = dx * dx + dy * dy + dz * dz;
        let share = facing / (Math.sqrt(square) * (square + 16));
        red += share * this.sourceRgb[source];
        green += share * this.sourceRgb[source + 1];
        blue += share * this.sourceRgb[source + 2];
      }
    }
    this.gridRgb[at] = red;
    this.gridRgb[at + 1] = green;
    this.gridRgb[at + 2] = blue;
  }

  piece(sink, face, side, down, along) {
    let brightest = 0;
    for (let corner = 0; corner < 4; corner++) {
      let cornerDown = down + (corner >> 1);
      let cornerAlong = along + ((corner + 1 & 2) >> 1);
      let at = 3 * (cornerDown * (CatalysisLight.CUTS + 1) + cornerAlong);
      this.scene.shapes.put(corner, this.gridAt[at], this.gridAt[at + 1], this.gridAt[at + 2]);
      this.shares[corner * 2] = cornerAlong / CatalysisLight.CUTS;
      this.shares[corner * 2 + 1] = cornerDown / CatalysisLight.CUTS;
      this.cornerPoint[corner] = at;
      brightest = Math.max(brightest, Math.max(this.gridRgb[at], Math.max(this.gridRgb[at + 1], this.gridRgb[at + 2])));
    }
    if (brightest < 1 / 255.0) {
      return;
    }
    let times = brightest > 1 ? 2 : 1;
    for (let time = 0; time < times; time++) {
      sink.wall(this.scene.shapes.corners, this.shares, face, side, this.lit(this.cornerPoint[0], times), this.lit(this.cornerPoint[1], times), this.lit(this.cornerPoint[2], times), this.lit(this.cornerPoint[3], times));
    }
  }

  lit(at, times) {
    return CatalysisLight.level(this.gridRgb[at] / times) << 16 | CatalysisLight.level(this.gridRgb[at + 1] / times) << 8 | CatalysisLight.level(this.gridRgb[at + 2] / times);
  }

  static level(share) {
    return Math.round(255 * Math.min(1, share));
  }
}

class CatalysisGlow {
  /* For each pixel in landing order, its number in reading order: it spreads the curves of the flights. */
  static READING = new Int32Array(CatalysisInterior.PIXELS);

  static {
    for (let rank = 0; rank < CatalysisInterior.PIXELS; rank++) {
      for (const place of CatalysisInterior.ORDER) {
        CatalysisGlow.READING[rank] += place < CatalysisInterior.ORDER[rank] ? 1 : 0;
      }
    }
  }

  static ACTINIDES = 0xC4502E;
  static ACTINIDES_BRIGHT = 0xFF8A3A;
  static ANTIMATTER = 0xA464B3;
  static ANTIMATTER_BRIGHT = 0xA456FF;
  static FLASH_COLOR = 0xFFB890;
  static OUTPUT_COLOR = 0x7CF0A0;

  static FLIGHT_POINTS = 7;
  static FRAME_POINTS = 8;
  /* Half the side of the frame of light. */
  static FRAME = 6.9;

  scene = null;
  moment = null;
  shapes = null;

  constructor(scene) {
    this.scene = scene;
    this.moment = scene.moment;
    this.shapes = scene.shapes;
  }

  /* Everything that is only light: the ports, the hologram, the flights and the frame while the Core is printed, then the flash, the rings and the exit. */
  emit(sink) {
    let pulse = 0.9 * this.moment.strength * (0.75 + 0.25 * Math.sin(this.moment.clock * 0.5));
    this.port(sink, this.scene.actinides, CatalysisGlow.ACTINIDES_BRIGHT, pulse);
    this.port(sink, this.scene.antimatter, CatalysisGlow.ANTIMATTER_BRIGHT, pulse);
    if (this.moment.exit) {
      this.port(sink, this.scene.output, CatalysisGlow.OUTPUT_COLOR, 0.9 * CatalysisMoment.smooth(0, 0.4, CatalysisMoment.smooth(5, 22, this.moment.since)) * (1 - CatalysisMoment.smooth(22, 32, this.moment.since)));
    }
    if (this.moment.printing()) {
      this.scene.turnCore();
      for (let rank = 0; rank < CatalysisInterior.PIXELS; rank++) {
        this.pixel(sink, rank);
      }
      this.frame(sink);
    } else if (this.moment.coreWhole()) {
      this.burst(sink);
    }
  }

  /* The square of a port, just in front of its wall. */
  port(sink, face, rgb, alpha) {
    if (face === null) {
      return;
    }
    let out = CatalysisInterior.WALL - CatalysisLight.LIFT;
    let x = face.x * out;
    let y = face.y * out;
    let z = face.z * out;
    let flat = face.y !== 0;
    let sideX = face.x !== 0 ? 0 : 2;
    let sideZ = face.x !== 0 ? 2 : 0;
    let riseY = flat ? 0 : 2;
    let riseZ = flat ? 2 : 0;
    this.shapes.put(0, x - sideX, y - riseY, z - sideZ - riseZ);
    this.shapes.put(1, x + sideX, y - riseY, z + sideZ - riseZ);
    this.shapes.put(2, x + sideX, y + riseY, z + sideZ + riseZ);
    this.shapes.put(3, x - sideX, y + riseY, z - sideZ + riseZ);
    this.shapes.glow(sink, CatalysisShapes.argb(rgb, alpha));
  }

  /* One pixel of the Core before it lands (its hologram, and itself in flight) and just after. */
  pixel(sink, rank) {
    let place = CatalysisInterior.ORDER[rank];
    let k = CatalysisInterior.SIZE / 16;
    let across = (7.5 - (place & 15)) * k;
    let high = (7.5 - (place >> 4)) * k;
    let x = this.scene.axisX[0] * across + this.scene.axisY[0] * high;
    let y = this.scene.axisX[1] * across + this.scene.axisY[1] * high;
    let z = this.scene.axisX[2] * across + this.scene.axisY[2] * high;
    let violet = CatalysisGlow.violet(place);
    let landed = this.moment.age - this.moment.landing(rank);
    if (landed >= 0) {
      if (landed < this.moment.glowTicks) {
        let fading = 1 - landed / this.moment.glowTicks;
        // one sixteenth nearer to the eye, along the line of sight
        this.shapes.billboard(sink, x + this.scene.backX, y + this.scene.backY, z + this.scene.backZ, k * (1 + 0.5 * fading), CatalysisShapes.argb(violet ? CatalysisGlow.ANTIMATTER_BRIGHT : CatalysisGlow.ACTINIDES_BRIGHT, 0.7 * fading));
      }
      return;
    }
    let wave = 1.1 * (y + 24) - this.moment.clock * 0.35 % (2 * Math.PI);
    this.shapes.square(x, y, z, this.scene.axisX, 0.42 * k, this.scene.axisY, 0.42 * k);
    let color = CatalysisShapes.argb(violet ? CatalysisGlow.ANTIMATTER : CatalysisGlow.ACTINIDES, this.moment.strength * (0.27 + 0.11 * Math.cos(wave)));
    this.shapes.glow(sink, color);
    let port = violet ? this.scene.antimatter : this.scene.actinides;
    if (port !== null && landed >= -this.moment.flightTicks) {
      this.fly(sink, port, violet, CatalysisGlow.READING[rank], 1 + landed / this.moment.flightTicks, x - this.scene.axisZ[0] * 0.8 * k, y - this.scene.axisZ[1] * 0.8 * k, z - this.scene.axisZ[2] * 0.8 * k);
    }
  }

  static violet(place) {
    let row = place >> 4;
    let column = place & 15;
    let edge = row === 5 || row === 10 ? 6 : 5;
    return row >= 5 && row <= 10 && column >= edge && column <= 15 - edge;
  }

  /* A pixel done of the way from its port to the front of its place, on a curve that goes in first; a violet one goes round the Core, by either side. */
  fly(sink, port, violet, number, done, toX, toY, toZ) {
    let fromX = port.x * CatalysisInterior.WALL;
    let fromY = port.y * CatalysisInterior.WALL;
    let fromZ = port.z * CatalysisInterior.WALL;
    let bendX = fromX - port.x * 5;
    let bendY = fromY - port.y * 5;
    let bendZ = fromZ - port.z * 5;
    let spread = 3.5 * Math.sin(number * 2.1);
    let aside = violet ? number % 2 === 0 ? -6.5 : 6.5 : 0;
    if (port.y !== 0) {
      // from the floor or the ceiling the pixels spread along the glass instead of in height
      bendX += Math.abs(this.scene.glassZ) * (spread + aside);
      bendZ += Math.abs(this.scene.glassX) * (spread + aside);
    } else {
      bendX += port.z * aside;
      bendY += spread;
      bendZ -= port.x * aside;
    }
    if (violet) {
      bendX += this.scene.glassX;
      bendY += 2;
      bendZ += this.scene.glassZ;
    }
    let tail = Math.max(0, done - 0.32);
    for (let point = 0; point < CatalysisGlow.FLIGHT_POINTS; point++) {
      let share = point / (CatalysisGlow.FLIGHT_POINTS - 1.0);
      let w = tail + (done - tail) * share;
      let a = (1 - w) * (1 - w);
      let b = 2 * w * (1 - w);
      let c = w * w;
      this.shapes.point(point, a * fromX + b * bendX + c * toX, a * fromY + b * bendY + c * toY, a * fromZ + b * bendZ + c * toZ, 0.2 + 2 * share, 0.9 * share);
    }
    this.shapes.ribbon(sink, CatalysisGlow.FLIGHT_POINTS, violet ? CatalysisGlow.ANTIMATTER : CatalysisGlow.ACTINIDES, true);
    let last = (CatalysisGlow.FLIGHT_POINTS - 1) * 3;
    this.shapes.billboard(sink, this.shapes.line[last], this.shapes.line[last + 1], this.shapes.line[last + 2], CatalysisInterior.SIZE / 16, CatalysisShapes.argb(violet ? CatalysisGlow.ANTIMATTER_BRIGHT : CatalysisGlow.ACTINIDES_BRIGHT, 1));
  }

  /* The square of light at the height of the row being printed; it goes out just before the flash. */
  frame(sink) {
    let printed = this.moment.landingStep > 0 ? clamp((this.moment.age - this.moment.firstLanding) / (this.moment.landingStep * CatalysisInterior.PIXELS), 0.0, 1.0) : 0;
    let high = (10 * printed - 5.5) * CatalysisInterior.SIZE / 16;
    let alpha = this.moment.strength * (1 - CatalysisMoment.smooth(this.moment.duration - 10, this.moment.duration - CatalysisMoment.FLASH, this.moment.age));
    // the side by the glass first, then round; the first two orange, the others violet
    let x = this.scene.glassX;
    let z = this.scene.glassZ;
    for (let side = 0; side < 4; side++) {
      let rgb = side < 2 ? CatalysisGlow.ACTINIDES_BRIGHT : CatalysisGlow.ANTIMATTER_BRIGHT;
      this.bar(sink, x, high, z, 1.1, 0.4 * alpha, rgb, true);
      this.bar(sink, x, high, z, 0.26, 0.9 * alpha, rgb, false);
      let turned = -z;
      z = x;
      x = turned;
    }
  }

  /* One side of the frame, the one toward x and z. */
  bar(sink, x, high, z, width, alpha, rgb, soft) {
    for (let point = 0; point < CatalysisGlow.FRAME_POINTS; point++) {
      let along = 2.0 * point / (CatalysisGlow.FRAME_POINTS - 1) - 1;
      this.shapes.point(point, CatalysisGlow.FRAME * (x - z * along), high, CatalysisGlow.FRAME * (z + x * along), width, alpha);
    }
    this.shapes.ribbon(sink, CatalysisGlow.FRAME_POINTS, rgb, soft);
  }

  /* The flash round the Core, the two rings that open from the centre when it is delivered, and its trail on the way to the port. */
  burst(sink) {
    this.scene.placeCore();
    let x = this.scene.coreAt[0];
    let y = this.scene.coreAt[1];
    let z = this.scene.coreAt[2];
    this.shapes.halo(sink, x, y, z, 11 * this.moment.flashStrength + 3 * (1 - this.moment.slide) + 0.1, CatalysisGlow.FLASH_COLOR, 0.34 * this.moment.flashStrength + 0.08 * (1 - this.moment.slide));
    if (!this.moment.exit) {
      return;
    }
    let opened = this.moment.since / 12;
    if (opened < 1) {
      let spread = Math.pow(opened, 0.6);
      this.shapes.ring(sink, 14 * spread, opened, CatalysisGlow.ANTIMATTER_BRIGHT);
      this.shapes.ring(sink, 10 * spread, opened, CatalysisGlow.ACTINIDES_BRIGHT);
    }
    if (this.moment.slide > 0 && this.moment.slide < 1 && this.scene.output !== null) {
      this.shapes.trail(sink, x, y, z, 5, 0.7, CatalysisGlow.ANTIMATTER_BRIGHT, true);
      this.shapes.trail(sink, x, y, z, 1.4, 0.8, CatalysisGlow.ACTINIDES_BRIGHT, false);
    }
  }
}
