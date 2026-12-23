// The living star of the Large ASNA, its laser, its gases and the crystal of its laser block: the mod's own drawing (LivingStar, StarGas,
// LaserCrystal and LightQuads in client/render), carried over line by line so the site shows the same picture. Lengths are sixteenths of a block.
// It gives quads; light.js draws them.
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
export const Part = { SURFACE: 'SURFACE', WALL: 'WALL', FILAMENTS: 'FILAMENTS', LASER: 'LASER', CROWN: 'CROWN', RIM: 'RIM', ARCH: 'ARCH', WAVE: 'WAVE', IMPACT: 'IMPACT', GAS: 'GAS', MOUTH: 'MOUTH', CRYSTAL: 'CRYSTAL', WELL: 'WELL', CLAW: 'CLAW' };
/* The colours of a gas on its way: its thread, the bright packets along it, the mouth of its port. */
export const GASES = {
  polonium: { tint: 0x1B9E7B, packet: 0x6CFFA6, mouth: 0x2BE08C },
  nuclear_waste: { tint: 0x9E8254, packet: 0xFFD288, mouth: 0xE0B877 },
};

class LightQuads {
  static FULL_TURN = 2 * Math.PI;
  /* The most points of a ribbon and the most rays of a glow. */
  static MOST_POINTS = 26;
  static MOST_RAYS = 40;
  /* How a round glow fades: (distance, opacity) from its middle out. */
  static ROUND_GLOW = [0, 1, 0.3, 0.5, 0.6, 0.16, 1, 0];

  /* The unit circle cut into each number of rays a glow can have, the first ray there again at the end. */
  static CIRCLE_COS = new Array(LightQuads.MOST_RAYS + 1);
  static CIRCLE_SIN = new Array(LightQuads.MOST_RAYS + 1);

  static {
    for (let rays = 1; rays <= LightQuads.MOST_RAYS; rays++) {
      LightQuads.CIRCLE_COS[rays] = new Float64Array(rays + 1);
      LightQuads.CIRCLE_SIN[rays] = new Float64Array(rays + 1);
      for (let i = 0; i <= rays; i++) {
        LightQuads.CIRCLE_COS[rays][i] = Math.cos(i * LightQuads.FULL_TURN / rays);
        LightQuads.CIRCLE_SIN[rays][i] = Math.sin(i * LightQuads.FULL_TURN / rays);
      }
    }
  }

  eye = new Float64Array(3);
  right = new Float64Array(3);
  up = new Float64Array(3);

  corners = new Float32Array(12);
  uv = new Float32Array(8);
  argb = new Int32Array(4);

  /* The ribbon under way: the width and the colour of its soft sheath and of its core at each point. */
  sheathWidth = new Float64Array(LightQuads.MOST_POINTS);
  sheath = new Int32Array(LightQuads.MOST_POINTS);
  width = new Float64Array(LightQuads.MOST_POINTS);
  core = new Int32Array(LightQuads.MOST_POINTS);
  points = new Float64Array(LightQuads.MOST_POINTS * 3);
  across = new Float64Array(LightQuads.MOST_POINTS * 3);

  /* The way of each ray of the glow under way, on the screen; the first is there again at the end. */
  rayRight = new Float64Array(LightQuads.MOST_RAYS + 1);
  rayUp = new Float64Array(LightQuads.MOST_RAYS + 1);
  sink = null;

  into(receiver) {
    this.sink = receiver;
  }

  /* Where the picture is taken from, and the unit vectors to the right and to the top of the screen. */
  look(x, y, z, screenRight, screenUp) {
    this.eye[0] = x;
    this.eye[1] = y;
    this.eye[2] = z;
    this.right.set(screenRight);
    this.up.set(screenUp);
  }

  point(i, x, y, z) {
    this.points[i * 3] = x;
    this.points[i * 3 + 1] = y;
    this.points[i * 3 + 2] = z;
  }

  /* The unit way across the ribbon at each point: square to its run and to the line of sight. */
  aim(count) {
    for (let i = 0; i < count; i++) {
      let before = Math.max(0, i - 1) * 3;
      let after = Math.min(count - 1, i + 1) * 3;
      let runX = this.points[after] - this.points[before];
      let runY = this.points[after + 1] - this.points[before + 1];
      let runZ = this.points[after + 2] - this.points[before + 2];
      let sightX = this.points[i * 3] - this.eye[0];
      let sightY = this.points[i * 3 + 1] - this.eye[1];
      let sightZ = this.points[i * 3 + 2] - this.eye[2];
      let x = runY * sightZ - runZ * sightY;
      let y = runZ * sightX - runX * sightZ;
      let z = runX * sightY - runY * sightX;
      let length = Math.sqrt(x * x + y * y + z * z) + 1e-9;
      this.across[i * 3] = x / length;
      this.across[i * 3 + 1] = y / length;
      this.across[i * 3 + 2] = z / length;
    }
  }

  /* The sheath: two bands that fade from the middle of the ribbon to its edges. */
  soft(part, count) {
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < count - 1; i++) {
        this.beside(0, i, 0);
        this.beside(1, i, side * this.sheathWidth[i] / 2);
        this.beside(2, i + 1, side * this.sheathWidth[i + 1] / 2);
        this.beside(3, i + 1, 0);
        this.argb[0] = this.sheath[i];
        this.argb[1] = this.sheath[i] & 0xFFFFFF;
        this.argb[2] = this.sheath[i + 1] & 0xFFFFFF;
        this.argb[3] = this.sheath[i + 1];
        this.send(part, 0);
      }
    }
  }

  strip(part, count) {
    for (let i = 0; i < count - 1; i++) {
      this.beside(0, i, -this.width[i] / 2);
      this.beside(1, i, this.width[i] / 2);
      this.beside(2, i + 1, this.width[i + 1] / 2);
      this.beside(3, i + 1, -this.width[i + 1] / 2);
      this.argb[0] = this.core[i];
      this.argb[1] = this.core[i];
      this.argb[2] = this.core[i + 1];
      this.argb[3] = this.core[i + 1];
      this.send(part, 0);
    }
  }

  beside(corner, i, by) {
    this.place(corner, this.points[i * 3] + this.across[i * 3] * by, this.points[i * 3 + 1] + this.across[i * 3 + 1] * by, this.points[i * 3 + 2] + this.across[i * 3 + 2] * by);
  }

  /* A round glow that faces the screen.
   profile: (distance, opacity) from its middle out, the distance as a part of the radius
   lengths: how long each ray is, 1 for the radius; null when they all are
   */
  glow(part, x, y, z, radius, rgb, force, rays, profile, lengths) {
    for (let i = 0; i <= rays; i++) {
      let length = lengths === null ? radius : radius * lengths[i % rays];
      this.rayRight[i] = length * LightQuads.CIRCLE_COS[rays][i];
      this.rayUp[i] = length * LightQuads.CIRCLE_SIN[rays][i];
    }
    for (let ring = 0; ring < profile.length - 2; ring += 2) {
      let inner = LightQuads.colour(rgb, force * profile[ring + 1]);
      let outer = LightQuads.colour(rgb, force * profile[ring + 3]);
      for (let i = 0; i < rays; i++) {
        this.onRay(0, x, y, z, i, profile[ring], inner);
        this.onRay(1, x, y, z, i + 1, profile[ring], inner);
        this.onRay(2, x, y, z, i + 1, profile[ring + 2], outer);
        this.onRay(3, x, y, z, i, profile[ring + 2], outer);
        this.send(part, 0);
      }
    }
  }

  onRay(corner, x, y, z, ray, reach, colour) {
    let a = this.rayRight[ray] * reach;
    let b = this.rayUp[ray] * reach;
    this.place(corner, x + this.right[0] * a + this.up[0] * b, y + this.right[1] * a + this.up[1] * b, z + this.right[2] * a + this.up[2] * b);
    this.argb[corner] = colour;
  }

  place(corner, x, y, z) {
    this.corners[corner * 3] = x;
    this.corners[corner * 3 + 1] = y;
    this.corners[corner * 3 + 2] = z;
  }

  texture(corner, u, v) {
    this.uv[corner * 2] = u;
    this.uv[corner * 2 + 1] = v;
  }

  send(part, face) {
    if ((this.argb[0] | this.argb[1] | this.argb[2] | this.argb[3]) >>> 25 !== 0) {
      this.sink.quad(part, face, this.corners, this.uv, this.argb);
    }
  }

  static smooth(from, to, x) {
    let t = clamp((x - from) / (to - from), 0.0, 1.0);
    return t * t * (3 - 2 * t);
  }

  static channel(value) {
    // called for every corner of every quad: a cast rounds these positive numbers as Math.round does, for less
    return value > 0 ? value < 1 ? Math.trunc((value * 255 + 0.5)) : 255 : 0;
  }

  static rgba(r, g, b, alpha) {
    return LightQuads.channel(alpha) << 24 | LightQuads.channel(r) << 16 | LightQuads.channel(g) << 8 | LightQuads.channel(b);
  }

  static colour(rgb, alpha) {
    return LightQuads.channel(alpha) << 24 | rgb;
  }

  static mixed(from, to, k, alpha) {
    let sum = 0;
    for (let shift = 0; shift <= 16; shift += 8) {
      let start = from >> shift & 255;
      sum |= Math.trunc(Math.round(start + ((to >> shift & 255) - start) * k)) << shift;
    }
    return LightQuads.colour(sum, alpha);
  }

  /* An opaque colour of this strength: light added to a wall is dosed by its colour. */
  static scaled(rgb, strength) {
    return LightQuads.rgba((rgb >> 16 & 255) / 255.0 * strength, (rgb >> 8 & 255) / 255.0 * strength, (rgb & 255) / 255.0 * strength, 1);
  }
}

class StarGas {
  static C = 24;
  /* The threads of one gas, shared by the ports of that gas; the points of a thread. */
  static THREADS = 6;
  static THREAD_POINTS = LightQuads.MOST_POINTS;
  static THREAD_WIDTH = 1.35;
  static THREAD_TURN = 128 * Math.PI / 180;
  /* How far round the star each point of a thread is. */
  static THREAD_COS = new Float64Array(StarGas.THREAD_POINTS);
  static THREAD_SIN = new Float64Array(StarGas.THREAD_POINTS);
  /* The quads the lit mouths may use together: two ports have halos of 16 sides, more ports have fewer sides each. */
  static MOUTH_QUADS = 98;
  static MOUTH_SIDES = 16;
  /* The faces that can hold a port, as LargeActivatorLook names them, and the way each looks out. The mouth of the bottom one is on the floor. */
  static FACES = ["north", "south", "west", "east", "down"];
  static OUTWARD = [[0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0], [0, -1, 0]];
  static SIDE_MOUTH = 16;
  static BOTTOM_MOUTH = 22;

  static {
    for (let i = 0; i < StarGas.THREAD_POINTS; i++) {
      let round = StarGas.THREAD_TURN * Math.pow(i / (StarGas.THREAD_POINTS - 1), 1.15);
      StarGas.THREAD_COS[i] = Math.cos(round);
      StarGas.THREAD_SIN[i] = Math.sin(round);
    }
  }

  pen = null;

  constructor(pen) {
    this.pen = pen;
  }

  /* Sends the gas of both sides; force is how bright it is, 0 while the star is not lit enough. */
  emit(roles, entry, exit, radius, phase, force) {
    if (force <= 0) {
      return;
    }
    let entries = entry === null ? 0 : StarGas.ports(roles, 'in');
    let exits = exit === null ? 0 : StarGas.ports(roles, 'out');
    if (entries + exits === 0) {
      return;
    }
    let sides = Math.min(StarGas.MOUTH_SIDES, Math.floor((Math.floor(StarGas.MOUTH_QUADS / (entries + exits)) - 1) / 3));
    if (entries > 0) {
      this.gas(roles, 'in', entries, entry, sides, radius, phase, force);
    }
    if (exits > 0) {
      this.gas(roles, 'out', exits, exit, sides, radius, phase, force);
    }
  }

  static ports(roles, role) {
    return roles.filter(r => r === role).length;
  }

  gas(roles, role, ports, gas, sides, radius, phase, force) {
    let inward = role === 'in';
    let port = 0;
    for (let face = 0; face < StarGas.FACES.length; face++) {
      if (roles[face] !== role) {
        continue;
      }
      // the ports of a gas take its threads in turn, and each opens its own out evenly
      let threads = Math.floor((StarGas.THREADS - port + ports - 1) / ports);
      let packet = 0;
      for (let i = 0; i < threads; i++) {
        let thread = port + i * ports;
        this.thread(StarGas.OUTWARD[face], inward, i / threads, radius, phase);
        packet = Math.max(packet, this.flow(gas, inward, phase / StarGas.THREAD_POINTS + thread * 5 % StarGas.THREADS / StarGas.THREADS, force * 0.85));
      }
      this.mouth(StarGas.OUTWARD[face], gas.mouth, force * (0.45 + 0.55 * packet), sides);
      port++;
    }
  }

  static mouthAt(outward) {
    return outward[1] === 0 ? StarGas.SIDE_MOUTH : StarGas.BOTTOM_MOUTH;
  }

  /* The points of a thread, the way the gas goes: between the hole of the port and the star, which it goes round before it dives in. */
  thread(outward, inward, place, radius, phase) {
    let way = inward ? 1 : -1;
    let near = radius + 2.9;
    // the fan opens about the port's axis: "first" is up, or east for the bottom port, and "second" is their cross product
    let firstX = outward[1] === 0 ? 0 : 1;
    let firstY = 1 - firstX;
    let secondX = -outward[2] * firstY;
    let secondY = outward[2] * firstX;
    let secondZ = outward[0] * firstY - outward[1] * firstX;
    for (let i = 0; i < StarGas.THREAD_POINTS; i++) {
      let s = i / (StarGas.THREAD_POINTS - 1);
      let fan = LightQuads.FULL_TURN * (place + 1.0 / 12) + way * (0.9 * s + phase * 0.012);
      let out = near + (StarGas.mouthAt(outward) - near) * (1 - LightQuads.smooth(0, 0.30, s)) - (near - radius * 0.97) * LightQuads.smooth(0.80, 1, s);
      let along = out * StarGas.THREAD_COS[i];
      let first = out * StarGas.THREAD_SIN[i] * Math.cos(fan);
      let second = out * StarGas.THREAD_SIN[i] * Math.sin(fan);
      this.pen.point(inward ? i : StarGas.THREAD_POINTS - 1 - i, StarGas.C + outward[0] * along + firstX * first + secondX * second,
          StarGas.C + outward[1] * along + firstY * first + secondY * second, StarGas.C + outward[2] * along + secondZ * second);
    }
  }

  /* Draws the gas along the thread: a soft sheath, a core, and two bright packets that advance. Gives how bright the end at the port is. */
  flow(gas, inward, advance, force) {
    let atPort = 0;
    for (let i = 0; i < StarGas.THREAD_POINTS; i++) {
      let s = i / (StarGas.THREAD_POINTS - 1);
      let behind = s * 2 - advance;
      behind -= Math.floor(behind);
      let packet = behind < 0.42 ? Math.pow(1 - behind / 0.42, 1.3) : Math.max(0, 1 - (1 - behind) / 0.1);
      if (i === (inward ? 0 : StarGas.THREAD_POINTS - 1)) {
        atPort = packet;
      }
      this.pen.sheathWidth[i] = StarGas.THREAD_WIDTH * 3.4;
      this.pen.sheath[i] = LightQuads.colour(gas.tint, force * (0.5 + 0.5 * LightQuads.smooth(0, 0.06, s)) * (0.18 + 0.55 * packet));
      this.pen.width[i] = StarGas.THREAD_WIDTH * (0.55 + 0.55 * packet);
      this.pen.core[i] = LightQuads.mixed(gas.tint, gas.packet, packet, force * (0.22 + 0.78 * packet));
    }
    this.pen.aim(StarGas.THREAD_POINTS);
    this.pen.soft(Part.GAS, StarGas.THREAD_POINTS);
    this.pen.strip(Part.GAS, StarGas.THREAD_POINTS);
    return atPort;
  }

  /* The 4 x 4 hole of the port lights up, with a glow round it. */
  mouth(outward, rgb, force, sides) {
    let at = StarGas.mouthAt(outward) - 0.06;
    let axis = outward[0] !== 0 ? 0 : outward[1] !== 0 ? 1 : 2;
    let u = axis === 0 ? 1 : 0;
    let v = 3 - axis - u;
    for (let corner = 0; corner < 4; corner++) {
      this.pen.corners[corner * 3 + axis] = (StarGas.C + outward[axis] * at);
      this.pen.corners[corner * 3 + u] = (StarGas.C + (corner === 1 || corner === 2 ? 2 : -2));
      this.pen.corners[corner * 3 + v] = (StarGas.C + (corner > 1 ? 2 : -2));
      this.pen.argb[corner] = LightQuads.colour(rgb, force);
    }
    this.pen.send(Part.MOUTH, 0);
    let glow = at - 0.5;
    this.pen.glow(Part.MOUTH, StarGas.C + outward[0] * glow, StarGas.C + outward[1] * glow, StarGas.C + outward[2] * glow, 5.5, rgb, 0.55 * force, sides, LightQuads.ROUND_GLOW, null);
  }
}

export class LivingStar {
  static C = 24;
  static LOW = 2;
  static HIGH = 46;
  static REST = 0.002;
  static RADIUS = 10.2;
  static PULSE_TICKS = 40;
  static FIRE = 0xFF7A1E;
  static WHITE = 0xFFF6D0;
  static RED = 0xFF1E14;
  static WALL_LIGHT = 0xFFA850;

  /* The star is a cube blown into a ball: this many quads along the side of each of its 6 faces, near and from afar. */
  static BALL = 7;
  static BALL_FAR = 4;
  static DIRECTIONS = LivingStar.directions(LivingStar.BALL);
  static DIRECTIONS_FAR = LivingStar.directions(LivingStar.BALL_FAR);
  static SPIN_AXIS = LivingStar.unit(0.25, 1, 0.1);
  static FILAMENTS_AXIS = LivingStar.unit(-0.4, 1, 0.3);
  /* Red, green, blue and opacity in the middle of the disc, then at its rim. */
  static SURFACE_TINT = [1.12, 1.12, 1.05, 1, 1, 0.42, 0.16, 1];
  static FILAMENTS_TINT = [1, 0.95, 0.8, 0.75, 1, 0.5, 0.15, 0.2];
  static RIM_TINT = [1, 0.4, 0.1, 0, 1, 0.55, 0.2, 0.55];

  /* The light on a wall is cut where the blocks meet, so a quad never spans two of them. */
  static WALL_CUTS = [2, 8, 16, 24, 32, 40, 46];
  static WALL_CUTS_FAR = [2, 16, 32, 46];
  static WALL_GAP = 0.02;
  /* The middle of the ceiling is the mouth of the laser block, not a wall: from here to there along both axes. */
  static MOUTH_LOW = 16;
  static MOUTH_HIGH = 32;
  /* The laser leaves the lower tip of the LaserCrystal, in the mouth. */
  static LASER_TOP = 46.17;

  static LASER_POINTS = 15;
  static CROWN_RAYS = LightQuads.MOST_RAYS;
  static CROWN_PROFILE = [0.38, 1, 0.5, 0.6, 0.72, 0.18, 1, 0];
  static WAVE_SIDES = 28;

  static ARCHES = 7;
  static ARCH_POINTS = 15;

  static CROWN_FIRST = new Float64Array(LivingStar.CROWN_RAYS);
  static CROWN_SECOND = new Float64Array(LivingStar.CROWN_RAYS);
  static ARCH_LIFE = new Float64Array(LivingStar.ARCHES);
  static ARCH_START = new Float64Array(LivingStar.ARCHES);

  /* How far round the star each side of the wave is, and how much each point of an arch bows: none of it follows the time. */
  static WAVE_COS = new Float64Array(LivingStar.WAVE_SIDES + 1);
  static WAVE_SIN = new Float64Array(LivingStar.WAVE_SIDES + 1);
  static ARCH_BOW = new Float64Array(LivingStar.ARCH_POINTS);

  static {
    for (let side = 0; side <= LivingStar.WAVE_SIDES; side++) {
      let turn = side * LightQuads.FULL_TURN / LivingStar.WAVE_SIDES;
      LivingStar.WAVE_COS[side] = Math.cos(turn);
      LivingStar.WAVE_SIN[side] = Math.sin(turn);
    }
    for (let i = 0; i < LivingStar.ARCH_POINTS; i++) {
      let s = 2.0 * i / (LivingStar.ARCH_POINTS - 1) - 1;
      LivingStar.ARCH_BOW[i] = Math.pow(1 - s * s, 0.7);
    }
    for (let i = 0; i < LivingStar.CROWN_RAYS; i++) {
      LivingStar.CROWN_FIRST[i] = 6 * LivingStar.chance(i);
      LivingStar.CROWN_SECOND[i] = 6 * LivingStar.chance(100 + i);
    }
    for (let i = 0; i < LivingStar.ARCHES; i++) {
      LivingStar.ARCH_LIFE[i] = 46 + 24 * LivingStar.chance(200 + i);
      LivingStar.ARCH_START[i] = 70 * LivingStar.chance(300 + i);
    }
  }

  pen = new LightQuads();
  gas = new StarGas(this.pen);
  spin = new Float64Array(9);
  filamentsSpin = new Float64Array(9);
  ballCorners = new Float64Array((LivingStar.BALL + 1) * (LivingStar.BALL + 1) * 3);
  facing = new Float64Array((LivingStar.BALL + 1) * (LivingStar.BALL + 1));
  shades = new Int32Array((LivingStar.BALL + 1) * (LivingStar.BALL + 1));
  rays = new Float64Array(LivingStar.CROWN_RAYS);
  archFoot = new Float64Array(3);
  archWay = new Float64Array(3);
  archSide = new Float64Array(3);

  /* Where the picture is taken from, and the unit vectors to the right and to the top of the screen. */
  look(x, y, z, screenRight, screenUp) {
    this.pen.look(x, y, z, screenRight, screenUp);
  }

  /* Sends one picture.
   power: 0 at rest, when nothing is drawn, to 1
   phase: the star's own time in ticks
   laser: what is left of the laser, 1 to 0 when it is cut
   clock: the game's time in ticks, which the bulges of the laser follow
   faces: the gas role of each face, as LargeActivatorLook packs it
   entry: the gas that comes in, null while it is not known
   exit: the gas that goes out, null while it is not known
   far: whether to send only a simpler star, the laser, the glow and the light on the walls
   receiver: gets the quads, the opaque ones first
   */
  emit(power, phase, laser, clock, roles, entry, exit, far, receiver) {
    if (power <= LivingStar.REST) {
      return;
    }
    this.pen.into(receiver);
    let lit = LightQuads.smooth(0.10, 0.75, power);
    let beat = phase / LivingStar.PULSE_TICKS % 1;
    let kick = Math.exp(-5 * beat);
    let radius = LivingStar.RADIUS * Math.pow(lit, 0.6) * (1 + 0.035 * kick + 0.012 * Math.sin(phase * 0.3)) + 0.01;
    let burning = lit > 0.01;
    if (burning) {
      LivingStar.turn(this.spin, LivingStar.SPIN_AXIS, phase * 0.035);
      this.drawBall(Part.SURFACE, radius, this.spin, far ? LivingStar.BALL_FAR : LivingStar.BALL, LivingStar.SURFACE_TINT, 1);
      // the two textured lights together, then all that has no texture: the renderer changes its brush as little as it can
      this.walls(far ? LivingStar.WALL_CUTS_FAR : LivingStar.WALL_CUTS, lit * (0.78 + 0.32 * kick));
      if (!far) {
        LivingStar.turn(this.filamentsSpin, LivingStar.FILAMENTS_AXIS, -phase * 0.05);
        this.drawBall(Part.FILAMENTS, radius * 1.025, this.filamentsSpin, LivingStar.BALL, LivingStar.FILAMENTS_TINT, lit);
      }
      this.crown(radius, phase, lit);
    }
    this.laser(LivingStar.C + radius * 0.96, LightQuads.smooth(0, 0.12, power) * (0.75 + 0.25 * kick) * laser, clock, 1 + 0.25 * kick);
    if (far) {
      return;
    }
    if (burning) {
      this.fire(radius, phase, lit);
    }
    this.gas.emit(roles, entry, exit, radius, phase, LightQuads.smooth(0.35, 0.9, power));
  }

  /* What leaves the star: its rim, its arches, the wave that runs over it from the laser's impact at each beat, and the impact itself. */
  fire(radius, phase, lit) {
    let beat = phase / LivingStar.PULSE_TICKS % 1;
    let kick = Math.exp(-5 * beat);
    this.drawBall(Part.RIM, radius * 1.05, this.spin, LivingStar.BALL, LivingStar.RIM_TINT, lit);
    for (let i = 0; i < LivingStar.ARCHES; i++) {
      this.arch(i, radius, phase, lit);
    }
    this.wave(beat * 1.35 * Math.PI, radius * 1.03, lit * 0.95 * Math.sqrt(1 - beat));
    this.pen.glow(Part.IMPACT, LivingStar.C, LivingStar.C + radius, LivingStar.C, 5.5 + 3 * kick, 0xFF5A3C, 0.9 * lit, 20, LightQuads.ROUND_GLOW, null);
    this.pen.glow(Part.IMPACT, LivingStar.C, LivingStar.C + radius, LivingStar.C, 2.6 + 1.6 * kick, LivingStar.WHITE, lit, 16, LightQuads.ROUND_GLOW, null);
  }

  // ---- the light on the walls

  walls(cuts, force) {
    for (let axis = 0; axis < 3; axis++) {
      if (this.pen.eye[axis] > LivingStar.LOW + LivingStar.WALL_GAP) {
        this.wall(cuts, axis, LivingStar.LOW + LivingStar.WALL_GAP, force);
      }
      if (this.pen.eye[axis] < LivingStar.HIGH - LivingStar.WALL_GAP) {
        this.wall(cuts, axis, LivingStar.HIGH - LivingStar.WALL_GAP, force);
      }
    }
  }

  wall(cuts, axis, at, force) {
    for (let i = 0; i < cuts.length - 1; i++) {
      for (let j = 0; j < cuts.length - 1; j++) {
        if (axis === 1 && at > LivingStar.C && LivingStar.inMouth(cuts[i]) && LivingStar.inMouth(cuts[j])) {
          continue;
        }
        this.wallCorner(0, axis, at, cuts[i], cuts[j], cuts[i], cuts[j], force);
        this.wallCorner(1, axis, at, cuts[i], cuts[j], cuts[i + 1], cuts[j], force);
        this.wallCorner(2, axis, at, cuts[i], cuts[j], cuts[i + 1], cuts[j + 1], force);
        this.wallCorner(3, axis, at, cuts[i], cuts[j], cuts[i], cuts[j + 1], force);
        this.pen.send(Part.WALL, 0);
      }
    }
  }

  static inMouth(start) {
    return start >= LivingStar.MOUTH_LOW && start < LivingStar.MOUTH_HIGH;
  }

  /* The corner (u, v) of the quad of a wall that starts at (startU, startV); its texture starts where the block does. */
  wallCorner(corner, axis, at, startU, startV, u, v, force) {
    this.pen.corners[corner * 3 + axis] = at;
    this.pen.corners[corner * 3 + (axis + 1) % 3] = u;
    this.pen.corners[corner * 3 + (axis + 2) % 3] = v;
    this.pen.texture(corner, u / 16 - Math.floor(startU / 16), v / 16 - Math.floor(startV / 16));
    let depth = Math.abs(LivingStar.C - at);
    let square = depth * depth + (LivingStar.C - u) * (LivingStar.C - u) + (LivingStar.C - v) * (LivingStar.C - v);
    this.pen.argb[corner] = LightQuads.scaled(LivingStar.WALL_LIGHT, force * depth / Math.sqrt(square) * 480 / (square + 120));
  }

  // ---- the laser

  laser(bottom, force, clock, wide) {
    if (force < 0.01) {
      return;
    }
    // 35 ticks are a whole number of bulges: the clock of an old world keeps its precision
    let fallen = clock % 35 * 2.4;
    for (let i = 0; i < LivingStar.LASER_POINTS; i++) {
      let y = LivingStar.LASER_TOP + (bottom - LivingStar.LASER_TOP) * i / (LivingStar.LASER_POINTS - 1);
      let bulge = Math.max(0, Math.cos((y + fallen) * LightQuads.FULL_TURN / 14));
      bulge = bulge * bulge * bulge;
      this.pen.point(i, LivingStar.C, y, LivingStar.C);
      this.pen.sheathWidth[i] = (9 + 4 * bulge) * wide;
      this.pen.sheath[i] = LightQuads.colour(LivingStar.RED, force * (0.42 + 0.35 * bulge));
      this.pen.width[i] = (3.4 + 1.4 * bulge) * wide;
      this.pen.core[i] = LightQuads.colour(LivingStar.RED, force * 0.75);
    }
    this.pen.aim(LivingStar.LASER_POINTS);
    this.pen.soft(Part.LASER, LivingStar.LASER_POINTS);
    this.pen.strip(Part.LASER, LivingStar.LASER_POINTS);
    for (let i = 0; i < LivingStar.LASER_POINTS; i++) {
      // the heart of the beam swells with the same bulges: 1.5 to 2.4 across
      this.pen.width[i] = (1.5 + 0.9 * (this.pen.width[i] / wide - 3.4) / 1.4) * wide;
      this.pen.core[i] = LightQuads.colour(0xFFC9BC, force);
    }
    this.pen.strip(Part.LASER, LivingStar.LASER_POINTS);
  }

  // ---- the star

  /* The glow behind the star: 40 rays whose lengths ripple. */
  crown(radius, phase, lit) {
    for (let i = 0; i < LivingStar.CROWN_RAYS; i++) {
      this.rays[i] = 0.72 + 0.16 * Math.sin(i * 2.4 + phase * 0.11 + LivingStar.CROWN_FIRST[i]) + 0.16 * Math.sin(phase * 0.17 + LivingStar.CROWN_SECOND[i]);
    }
    this.pen.glow(Part.CROWN, LivingStar.C, LivingStar.C, LivingStar.C, radius * 2.35, LivingStar.FIRE, 0.62 * lit, LivingStar.CROWN_RAYS, LivingStar.CROWN_PROFILE, this.rays);
  }

  /* A ball made of the 6 faces of a cube, cells quads along each side; only the half that looks at the camera is sent.
   tint: the colour in the middle of the disc then at its rim, by the angle with the line of sight
   opacity: multiplies the opacity of the tint
   */
  drawBall(part, radius, rotation, cells, tint, opacity) {
    let lookX = LivingStar.C - this.pen.eye[0];
    let lookY = LivingStar.C - this.pen.eye[1];
    let lookZ = LivingStar.C - this.pen.eye[2];
    let away = Math.max(1e-6, Math.sqrt(lookX * lookX + lookY * lookY + lookZ * lookZ));
    let directions = cells === LivingStar.BALL ? LivingStar.DIRECTIONS : LivingStar.DIRECTIONS_FAR;
    let count = (cells + 1) * (cells + 1);
    let rim = LightQuads.rgba(tint[4], tint[5], tint[6], tint[7] * opacity);
    for (let face = 0; face < 6; face++) {
      for (let at = 0; at < count; at++) {
        let from = (face * count + at) * 3;
        for (let row = 0; row < 3; row++) {
          this.ballCorners[at * 3 + row] = rotation[row * 3] * directions[from] + rotation[row * 3 + 1] * directions[from + 1]
              + rotation[row * 3 + 2] * directions[from + 2];
        }
        this.facing[at] = clamp(-(this.ballCorners[at * 3] * lookX + this.ballCorners[at * 3 + 1] * lookY + this.ballCorners[at * 3 + 2] * lookZ) / away, 0.0, 1.0);
        // once for the four quads that meet there
        this.shades[at] = this.facing[at] <= 0 ? rim : LivingStar.shade(tint, this.facing[at], opacity);
      }
      for (let i = 0; i < cells; i++) {
        for (let j = 0; j < cells; j++) {
          this.ballQuad(part, face, radius, i, j, cells);
        }
      }
    }
  }

  static shade(tint, f, opacity) {
    return LightQuads.rgba(tint[4] + (tint[0] - tint[4]) * f, tint[5] + (tint[1] - tint[5]) * f, tint[6] + (tint[2] - tint[6]) * f,
        (tint[7] + (tint[3] - tint[7]) * f) * opacity);
  }

  ballQuad(part, face, radius, i, j, cells) {
    // half of the ball looks away: nothing is worked out for a quad with no corner toward the camera
    let first = i * (cells + 1) + j;
    let next = first + cells + 1;
    if (this.facing[first] <= 0 && this.facing[first + 1] <= 0 && this.facing[next] <= 0 && this.facing[next + 1] <= 0) {
      return;
    }
    for (let corner = 0; corner < 4; corner++) {
      let ci = corner === 1 || corner === 2 ? i + 1 : i;
      let cj = corner > 1 ? j + 1 : j;
      let at = ci * (cells + 1) + cj;
      this.pen.place(corner, LivingStar.C + radius * this.ballCorners[at * 3], LivingStar.C + radius * this.ballCorners[at * 3 + 1], LivingStar.C + radius * this.ballCorners[at * 3 + 2]);
      this.pen.texture(corner, ci / cells, cj / cells);
      this.pen.argb[corner] = this.shades[at];
    }
    if (part !== Part.SURFACE || this.facesTheEye()) {
      this.pen.send(part, face);
    }
  }

  /* Whether the camera is on the outer side of the quad: an opaque one that it sees from behind is hidden by the others. */
  facesTheEye() {
    let firstX = this.pen.corners[6] - this.pen.corners[0];
    let firstY = this.pen.corners[7] - this.pen.corners[1];
    let firstZ = this.pen.corners[8] - this.pen.corners[2];
    let secondX = this.pen.corners[9] - this.pen.corners[3];
    let secondY = this.pen.corners[10] - this.pen.corners[4];
    let secondZ = this.pen.corners[11] - this.pen.corners[5];
    let x = firstY * secondZ - firstZ * secondY;
    let y = firstZ * secondX - firstX * secondZ;
    let z = firstX * secondY - firstY * secondX;
    // the corners of the ball's quads all turn the same way, so this normal points out of it
    return x * (this.pen.eye[0] - this.pen.corners[0]) + y * (this.pen.eye[1] - this.pen.corners[1]) + z * (this.pen.eye[2] - this.pen.corners[2]) > 0;
  }

  /* An arch of plasma: it rises from the star, dances, falls back, and another one starts elsewhere. */
  arch(index, radius, phase, lit) {
    let lives = (phase + LivingStar.ARCH_START[index]) / LivingStar.ARCH_LIFE[index];
    let age = lives % 1;
    // each life of each arch has its own place, the same at every picture
    let seed = 1000 + (Math.floor(lives) * LivingStar.ARCHES + index) * 6;
    LivingStar.direction(seed, this.archFoot);
    this.archFoot[1] *= 0.6;
    LivingStar.normalise(this.archFoot);
    LivingStar.direction(seed + 2, this.archSide);
    LivingStar.cross(this.archFoot, this.archSide, this.archWay);
    LivingStar.normalise(this.archWay);
    LivingStar.cross(this.archFoot, this.archWay, this.archSide);
    let height = (4 + 3 * LivingStar.chance(seed + 4)) * Math.pow(Math.sin(Math.PI * age), 0.8);
    let open = 0.28 + 0.22 * LivingStar.chance(seed + 5);
    let force = lit * Math.pow(Math.sin(Math.PI * age), 0.6);
    for (let i = 0; i < LivingStar.ARCH_POINTS; i++) {
      let s = 2.0 * i / (LivingStar.ARCH_POINTS - 1) - 1;
      let bow = 1 - s * s;
      let out = radius * 0.985 + height * LivingStar.ARCH_BOW[i];
      let foot = Math.cos(s * open) * out;
      let way = Math.sin(s * open) * out;
      let sway = 0.9 * Math.sin(s * 3 + phase * 0.12) * bow;
      let x = this.archFoot[0] * foot + this.archWay[0] * way + this.archSide[0] * sway;
      let y = this.archFoot[1] * foot + this.archWay[1] * way + this.archSide[1] * sway;
      let z = this.archFoot[2] * foot + this.archWay[2] * way + this.archSide[2] * sway;
      this.pen.point(i, LivingStar.C + this.spin[0] * x + this.spin[1] * y + this.spin[2] * z, LivingStar.C + this.spin[3] * x + this.spin[4] * y + this.spin[5] * z, LivingStar.C + this.spin[6] * x + this.spin[7] * y + this.spin[8] * z);
      this.pen.sheathWidth[i] = 3.4;
      this.pen.sheath[i] = LightQuads.colour(LivingStar.FIRE, force * 0.6);
      this.pen.width[i] = 0.95;
      this.pen.core[i] = LightQuads.mixed(LivingStar.FIRE, LivingStar.WHITE, 0.55 + 0.45 * Math.sin(s * 9 - phase * 0.55), force);
    }
    this.pen.aim(LivingStar.ARCH_POINTS);
    this.pen.soft(Part.ARCH, LivingStar.ARCH_POINTS);
    this.pen.strip(Part.ARCH, LivingStar.ARCH_POINTS);
  }

  /* The ring of light a pulse sends down the star, at the angle from its top. */
  wave(from, radius, force) {
    let bright = LightQuads.colour(0xFFF0D0, force);
    let clear = LightQuads.colour(0xFFF0D0, 0);
    this.band(from - 0.2, from, radius, clear, bright);
    this.band(from, from + 0.09, radius, bright, clear);
  }

  band(first, second, radius, firstColour, secondColour) {
    let low = clamp(first, 0.0, Math.PI);
    let high = clamp(second, 0.0, Math.PI);
    let lowFlat = radius * Math.sin(low);
    let lowY = LivingStar.C + radius * Math.cos(low);
    let highFlat = radius * Math.sin(high);
    let highY = LivingStar.C + radius * Math.cos(high);
    for (let i = 0; i < LivingStar.WAVE_SIDES; i++) {
      this.onStar(0, lowFlat, lowY, i, firstColour);
      this.onStar(1, highFlat, highY, i, secondColour);
      this.onStar(2, highFlat, highY, i + 1, secondColour);
      this.onStar(3, lowFlat, lowY, i + 1, firstColour);
      this.pen.send(Part.WAVE, 0);
    }
  }

  /* A corner on the circle of the star that is flat from its axis, at the height y. */
  onStar(corner, flat, y, side, colour) {
    this.pen.place(corner, LivingStar.C + flat * LivingStar.WAVE_COS[side], y, LivingStar.C + flat * LivingStar.WAVE_SIN[side]);
    this.pen.argb[corner] = colour;
  }

  // ---- chance and small geometry

  /* The same number from 0 to 1 for the same seed, with no order to respect and nothing to keep. */
  static chance(seed) {
    // the mixing steps of SplitMix64
    const wrap = v => BigInt.asUintN(64, v);
    let mixed = wrap(BigInt(seed + 1) * 0x9E3779B97F4A7C15n);
    mixed = wrap((mixed ^ mixed >> 30n) * 0xBF58476D1CE4E5B9n);
    mixed = wrap((mixed ^ mixed >> 27n) * 0x94D049BB133111EBn);
    return Number((mixed ^ mixed >> 31n) >> 11n) / 2 ** 53;
  }

  /* A direction with the same chance everywhere on a ball, from two chances. */
  static direction(seed, into) {
    let y = 2 * LivingStar.chance(seed) - 1;
    let turn = LightQuads.FULL_TURN * LivingStar.chance(seed + 1);
    let flat = Math.sqrt(1 - y * y);
    into[0] = flat * Math.cos(turn);
    into[1] = y;
    into[2] = flat * Math.sin(turn);
  }

  /* The corners of the ball's quads before it turns, face by face (west, east, down, up, north, south), as unit vectors. */
  static directions(cells) {
    let side = cells + 1;
    let all = new Float64Array(6 * side * side * 3);
    for (let face = 0; face < 6; face++) {
      let axis = face >> 1;
      let sign = face % 2 === 0 ? -1 : 1;
      for (let i = 0; i < side; i++) {
        for (let j = 0; j < side; j++) {
          // the cube's face, blown: its normal, plus a step along the next axis, plus one along their cross product
          let u = Math.tan((2.0 * i / cells - 1) * Math.PI / 4);
          let v = Math.tan((2.0 * j / cells - 1) * Math.PI / 4);
          let length = Math.sqrt(1 + u * u + v * v);
          let at = ((face * side + i) * side + j) * 3;
          all[at + axis] = sign / length;
          all[at + (axis + 1) % 3] = u / length;
          all[at + (axis + 2) % 3] = sign * v / length;
        }
      }
    }
    return all;
  }

  static cross(a, b, into) {
    into[0] = a[1] * b[2] - a[2] * b[1];
    into[1] = a[2] * b[0] - a[0] * b[2];
    into[2] = a[0] * b[1] - a[1] * b[0];
  }

  static normalise(vector) {
    let length = Math.sqrt(vector[0] * vector[0] + vector[1] * vector[1] + vector[2] * vector[2]) + 1e-9;
    vector[0] /= length;
    vector[1] /= length;
    vector[2] /= length;
  }

  static unit(x, y, z) {
    let vector = [x, y, z];
    LivingStar.normalise(vector);
    return vector;
  }

  /* The rotation by angle about a unit axis, row by row. */
  static turn(matrix, axis, angle) {
    let c = Math.cos(angle);
    let s = Math.sin(angle);
    let k = 1 - c;
    let x = axis[0];
    let y = axis[1];
    let z = axis[2];
    matrix[0] = c + x * x * k;
    matrix[1] = x * y * k - z * s;
    matrix[2] = x * z * k + y * s;
    matrix[3] = y * x * k + z * s;
    matrix[4] = c + y * y * k;
    matrix[5] = y * z * k - x * s;
    matrix[6] = z * x * k - y * s;
    matrix[7] = z * y * k + x * s;
    matrix[8] = c + z * z * k;
  }
}

export class LaserCrystal {
  /* On its own, held by the claws, then in the middle of the roof: the height of its middle and half its edge. */
  static ALONE_HEIGHT = 10.2;
  static ALONE_HALF = 2.9;
  static ROOF_HEIGHT = 17.2;
  static ROOF_HALF = 1.75;
  static MIDDLE = 8;
  /* Just above the lit floor of the model, which takes over once the light is full. */
  static WELL_HEIGHT = 14.21;
  static WELL_EDGE = 2;
  static CLAW_HEIGHT = 17.9;
  static CLAW_OUT = 3.4;
  /* The mouth under the block: the ceiling around it, its lit bottom (just under the model's), its glow, then where a ray leaves the crystal and reaches a claw's foot. */
  static CEILING = 14;
  static MOUTH_HEIGHT = 16.84;
  static MOUTH_GLOW_HEIGHT = 14.9;
  static MOUTH_RAY_HEIGHT = 15.6;
  static FOOT_HEIGHT = 14.5;
  static FOOT_OUT = 3.3;
  /* The two steps of a claw's foot, for the claw at the low corner: from and to along both axes, bottom and top, then its picture in pixels (u, v, to u, v). They stand
   higher than the floor of the well, so the model cannot hold them: they would show from the roof.
   */
  static FOOT = [[2.005, 4.155, 13.2, 14.5, 1, 2, 4, 5], [3.3, 4.82, 13.7, 15.1, 4, 4, 6, 6]];
  /* The roof of the machine around the block, which hides what is above it from an eye under it: its top, half its side, and the top of the highest light. */
  static ROOF_TOP = 16;
  static ROOF_REACH = 24;
  static LIGHT_TOP = 25.4;
  static CLAWS = 4;
  static RAY_POINTS = 6;
  static GLOW = 0xFF3A1E;
  static VEIL = 0xFF8A50;
  static HEART = 0xFFC9BC;
  static IMPACT = 0xFF5A3C;
  static WHITE = 0xFFF6D0;
  /* Where the beam strikes the crystal. */
  static IMPACT_HEIGHT = 18.9;
  /* The impact is drawn that much nearer to the eye, past the crystal's corners: not cut by them, and still inside a laser set against the roof. */
  static IMPACT_AHEAD = 3.2;
  /* The veil of light stands just off the faces. */
  static VEIL_OFF = 1.01;
  static FACES = 6;
  /* For each face of the cube stood on its corner: its normal then its four corners, counter-clockwise from outside. */
  static FACE_LENGTH = 15;
  static CUBE = LaserCrystal.cube();
  /* The part of the texture on each face, from 0 to 1, by corner. */
  static TEXTURE_LOW = 6 / 16.0;
  static TEXTURE_HIGH = 10 / 16.0;

  pen = new LightQuads();
  height = 0;
  half = 0;
  cos = 0;
  sin = 0;

  /* Where the picture is taken from, in sixteenths from the block's corner, and the unit vectors to the right and to the top of the screen. */
  look(eye, right, up) {
    this.pen.look(eye[0], eye[1], eye[2], right, up);
  }

  /*     roof: whether the block is in the roof of a formed Large; alone, it never receives a beam
   glow: from 0, no beam, to 1
   angle: how far it has turned, in radians
   time: in ticks, for the flicker of the rays
   far: from afar only the crystal, its well and its glow are left
   */
  emit(roof, glow, angle, time, far, sink) {
    this.pen.into(sink);
    this.height = roof ? LaserCrystal.ROOF_HEIGHT : LaserCrystal.ALONE_HEIGHT;
    this.half = roof ? LaserCrystal.ROOF_HALF : LaserCrystal.ALONE_HALF;
    this.cos = Math.cos(angle);
    this.sin = Math.sin(angle);
    let lit = roof && glow > 0;
    let below = this.pen.eye[1] < LaserCrystal.CEILING;
    if (lit) {
      this.well(glow, below);
    }
    let power = lit ? glow : 0;
    for (let face = 0; face < LaserCrystal.FACES; face++) {
      this.face(face, power);
    }
    if (roof && below) {
      for (const step of LaserCrystal.FOOT) {
        for (let claw = 0; claw < LaserCrystal.CLAWS; claw++) {
          this.foot(step, claw);
        }
      }
    }
    if (!lit) {
      return;
    }
    for (let face = 0; face < LaserCrystal.FACES; face++) {
      this.veil(face, glow);
    }
    if (below) {
      this.lights(LaserCrystal.MOUTH_GLOW_HEIGHT, LaserCrystal.MOUTH_RAY_HEIGHT, LaserCrystal.FOOT_HEIGHT, LaserCrystal.FOOT_OUT, glow, time, far);
    }
    if (this.seesOverTheRoof()) {
      this.lights(this.height, this.height, LaserCrystal.CLAW_HEIGHT, LaserCrystal.CLAW_OUT, glow, time, far);
      this.impact(glow, far);
    }
  }

  /* Whether the line from the eye to the top of the highest light passes over the edge of the roof. */
  seesOverTheRoof() {
    let away = Math.max(Math.abs(this.pen.eye[0] - LaserCrystal.MIDDLE), Math.abs(this.pen.eye[2] - LaserCrystal.MIDDLE));
    return this.pen.eye[1] >= LaserCrystal.CEILING || (LaserCrystal.LIGHT_TOP - this.pen.eye[1]) * LaserCrystal.ROOF_REACH < (LaserCrystal.LIGHT_TOP - LaserCrystal.ROOF_TOP) * away;
  }

  /* One side of the crystal: its glow, and from near its ray to each claw. */
  lights(glowHeight, from, tip, out, glow, time, far) {
    if (!far) {
      for (let claw = 0; claw < LaserCrystal.CLAWS; claw++) {
        this.ray(claw, from, tip, out, glow * (0.65 + 0.35 * Math.sin(time * 0.5 + claw * 1.6)));
      }
    }
    this.pen.glow(Part.LASER, LaserCrystal.MIDDLE, glowHeight, LaserCrystal.MIDDLE, this.half * 3, LaserCrystal.GLOW, 0.8 * glow, 24, LightQuads.ROUND_GLOW, null);
  }

  /* The flash where the beam strikes, as large on the screen as if it stood on the crystal. */
  impact(glow, far) {
    let x = this.pen.eye[0] - LaserCrystal.MIDDLE;
    let y = this.pen.eye[1] - LaserCrystal.IMPACT_HEIGHT;
    let z = this.pen.eye[2] - LaserCrystal.MIDDLE;
    // an eye inside the flash still has half the way before it
    let way = Math.min(0.5, LaserCrystal.IMPACT_AHEAD / Math.max(1e-9, Math.sqrt(x * x + y * y + z * z)));
    x = LaserCrystal.MIDDLE + x * way;
    y = LaserCrystal.IMPACT_HEIGHT + y * way;
    z = LaserCrystal.MIDDLE + z * way;
    this.pen.glow(Part.LASER, x, y, z, 6.5 * (1 - way), LaserCrystal.IMPACT, 0.85 * glow, far ? 8 : 24, LightQuads.ROUND_GLOW, null);
    this.pen.glow(Part.LASER, x, y, z, 2.8 * (1 - way), LaserCrystal.WHITE, glow, far ? 8 : 16, LightQuads.ROUND_GLOW, null);
  }

  /* The lit floor of the well, or the lit bottom of the mouth, turned down, for an eye below. */
  well(glow, below) {
    for (let corner = 0; corner < 4; corner++) {
      let east = corner > 1 !== below;
      let south = corner === 1 || corner === 2;
      this.pen.place(corner, east ? 16 - LaserCrystal.WELL_EDGE : LaserCrystal.WELL_EDGE, below ? LaserCrystal.MOUTH_HEIGHT : LaserCrystal.WELL_HEIGHT, south ? 16 - LaserCrystal.WELL_EDGE : LaserCrystal.WELL_EDGE);
      this.pen.texture(corner, east ? 1 : 0, south ? 1 : 0);
      this.pen.argb[corner] = LightQuads.rgba(glow, glow, glow, 1);
    }
    this.pen.send(Part.WELL, 0);
  }

  /* The sides of a step the camera sees, shaded as the game shades a block. */
  foot(step, claw) {
    let reach = (step[1] - step[0]) / 2;
    let x = (claw & 1) === 0 ? step[0] + reach : 16 - step[0] - reach;
    let z = (claw & 2) === 0 ? step[0] + reach : 16 - step[0] - reach;
    if (this.pen.eye[1] < step[2]) {
      for (let corner = 0; corner < 4; corner++) {
        let east = corner > 1;
        let north = corner === 1 || corner === 2;
        this.pen.place(corner, x + (east ? reach : -reach), step[2], z + (north ? -reach : reach));
        this.steel(corner, step, east, north, 0.5);
      }
      this.pen.send(Part.CLAW, 0);
    }
    for (let side = 0; side < 4; side++) {
      let outX = side < 2 ? side * 2 - 1 : 0;
      let outZ = side < 2 ? 0 : side * 2 - 5;
      if ((this.pen.eye[0] - x) * outX + (this.pen.eye[2] - z) * outZ <= reach) {
        continue;
      }
      for (let corner = 0; corner < 4; corner++) {
        let right = corner > 1;
        let low = corner === 1 || corner === 2;
        let along = right ? 1 : -1;
        this.pen.place(corner, x + reach * (outX + outZ * along), low ? step[2] : step[3], z + reach * (outZ - outX * along));
        this.steel(corner, step, right, low, side < 2 ? 0.6 : 0.8);
      }
      this.pen.send(Part.CLAW, side + 1);
    }
  }

  steel(corner, step, right, low, shade) {
    this.pen.texture(corner, step[right ? 6 : 4] / 16, step[low ? 7 : 5] / 16);
    this.pen.argb[corner] = LightQuads.rgba(shade, shade, shade, 1);
  }

  face(face, glow) {
    if (!this.place(face, this.half)) {
      return;
    }
    let from = face * LaserCrystal.FACE_LENGTH;
    let normalZ = this.cos * LaserCrystal.CUBE[from + 2] - this.sin * LaserCrystal.CUBE[from];
    let shade = 0.62 + 0.38 * LaserCrystal.CUBE[from + 1] + 0.12 * normalZ;
    let light = shade * (0.72 - 0.1 * glow) * (1 - glow) + glow * (1 + 0.25 * shade);
    for (let corner = 0; corner < 4; corner++) {
      this.pen.texture(corner, corner === 1 || corner === 2 ? LaserCrystal.TEXTURE_HIGH : LaserCrystal.TEXTURE_LOW, corner > 1 ? LaserCrystal.TEXTURE_HIGH : LaserCrystal.TEXTURE_LOW);
      this.pen.argb[corner] = LightQuads.rgba(light, light + 0.25 * glow, light + 0.15 * glow, 1);
    }
    this.pen.send(Part.CRYSTAL, face);
  }

  veil(face, glow) {
    if (this.place(face, this.half * LaserCrystal.VEIL_OFF)) {
      for (let corner = 0; corner < 4; corner++) {
        this.pen.argb[corner] = LightQuads.colour(LaserCrystal.VEIL, 0.45 * glow);
      }
      this.pen.send(Part.LASER, face);
    }
  }

  /* Puts the pen on a face, turned: whether the camera sees it. */
  place(face, size) {
    let from = face * LaserCrystal.FACE_LENGTH;
    let seen = 0;
    for (let corner = 0; corner < 4; corner++) {
      let at = from + 3 + corner * 3;
      let x = LaserCrystal.MIDDLE + size * (this.cos * LaserCrystal.CUBE[at] + this.sin * LaserCrystal.CUBE[at + 2]);
      let y = this.height + size * LaserCrystal.CUBE[at + 1];
      let z = LaserCrystal.MIDDLE + size * (this.cos * LaserCrystal.CUBE[at + 2] - this.sin * LaserCrystal.CUBE[at]);
      this.pen.place(corner, x, y, z);
      if (corner === 0) {
        seen = (x - this.pen.eye[0]) * (this.cos * LaserCrystal.CUBE[from] + this.sin * LaserCrystal.CUBE[from + 2]) + (y - this.pen.eye[1]) * LaserCrystal.CUBE[from + 1]
            + (z - this.pen.eye[2]) * (this.cos * LaserCrystal.CUBE[from + 2] - this.sin * LaserCrystal.CUBE[from]);
      }
    }
    return seen < 0;
  }

  /* From the crystal to the tip of a claw, and the spark there: the first bit of the claw goes east, the second south. */
  ray(claw, from, tip, out, force) {
    let tipX = LaserCrystal.MIDDLE + ((claw & 1) === 0 ? -out : out);
    let tipZ = LaserCrystal.MIDDLE + ((claw & 2) === 0 ? -out : out);
    for (let i = 0; i < LaserCrystal.RAY_POINTS; i++) {
      let way = i / (LaserCrystal.RAY_POINTS - 1);
      this.pen.point(i, LaserCrystal.MIDDLE + (tipX - LaserCrystal.MIDDLE) * way, from + (tip - from) * way, LaserCrystal.MIDDLE + (tipZ - LaserCrystal.MIDDLE) * way);
      this.pen.sheathWidth[i] = this.half * 0.9;
      this.pen.sheath[i] = LightQuads.colour(LaserCrystal.GLOW, force * 0.8);
      this.pen.width[i] = this.half * 0.2;
      this.pen.core[i] = LightQuads.colour(LaserCrystal.HEART, force);
    }
    this.pen.aim(LaserCrystal.RAY_POINTS);
    this.pen.soft(Part.LASER, LaserCrystal.RAY_POINTS);
    this.pen.strip(Part.LASER, LaserCrystal.RAY_POINTS);
    this.pen.glow(Part.LASER, tipX, tip, tipZ, this.half * 0.8, LaserCrystal.VEIL, force, 12, LightQuads.ROUND_GLOW, null);
  }

  static cube() {
    let stand = new Float64Array(9);
    let side = Math.sqrt(0.5);
    LivingStar.turn(stand, [side, 0, -side], Math.atan(Math.sqrt(2)));
    let all = new Float64Array(LaserCrystal.FACES * LaserCrystal.FACE_LENGTH);
    for (let face = 0; face < LaserCrystal.FACES; face++) {
      let axis = face >> 1;
      let sign = face % 2 === 0 ? -1 : 1;
      for (let point = 0; point < 5; point++) {
        let flat = new Float64Array(3);
        flat[axis] = sign;
        if (point > 0) {
          flat[(axis + 1) % 3] = point === 2 || point === 3 ? 1 : -1;
          flat[(axis + 2) % 3] = point > 2 ? sign : -sign;
        }
        for (let row = 0; row < 3; row++) {
          all[face * LaserCrystal.FACE_LENGTH + point * 3 + row] = stand[row * 3] * flat[0] + stand[row * 3 + 1] * flat[1] + stand[row * 3 + 2] * flat[2];
        }
      }
    }
    return all;
  }
}
