// The solid parts of the city: axis-aligned boxes, how a body moves among them,
// and whether a straight line between two points is clear.
import type * as THREE from 'three';

export interface Solid {
  x0: number; x1: number;
  y0: number; y1: number;
  z0: number; z1: number;
}

export interface Body {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  radius: number;
  height: number;
  grounded: boolean;
}

export interface MoveResult {
  /** Speed of the landing this step, 0 when there was none. */
  landed: number;
  /** A wall was touched: its outward direction and how far its top is above the feet. */
  wall: { nx: number; nz: number; rise: number } | null;
}

/** Ledges up to this high are walked over without a jump. */
const STEP = 0.95;
const CELL = 34;

export class Solids {
  private cells = new Map<number, Solid[]>();
  private found: Solid[] = [];
  private seen = new Set<Solid>();

  private static key(cx: number, cz: number): number { return (cx + 500) * 1000 + (cz + 500); }

  add(solid: Solid): Solid {
    for (let cx = Math.floor(solid.x0 / CELL); cx <= Math.floor(solid.x1 / CELL); cx += 1) {
      for (let cz = Math.floor(solid.z0 / CELL); cz <= Math.floor(solid.z1 / CELL); cz += 1) {
        const key = Solids.key(cx, cz);
        const list = this.cells.get(key);
        if (list) list.push(solid); else this.cells.set(key, [solid]);
      }
    }
    return solid;
  }

  /** Everything whose cells touch the rectangle. The list is reused by the next call. */
  private gather(x0: number, x1: number, z0: number, z1: number): Solid[] {
    this.found.length = 0;
    this.seen.clear();
    for (let cx = Math.floor(x0 / CELL); cx <= Math.floor(x1 / CELL); cx += 1) {
      for (let cz = Math.floor(z0 / CELL); cz <= Math.floor(z1 / CELL); cz += 1) {
        const list = this.cells.get(Solids.key(cx, cz));
        if (!list) continue;
        for (const solid of list) {
          if (this.seen.has(solid)) continue;
          this.seen.add(solid);
          this.found.push(solid);
        }
      }
    }
    return this.found;
  }

  move(body: Body, dt: number): MoveResult {
    const result: MoveResult = { landed: 0, wall: null };
    const p = body.position;
    const v = body.velocity;
    const near = this.gather(p.x - 5, p.x + 5, p.z - 5, p.z + 5);
    const steps = Math.max(1, Math.ceil((v.length() * dt) / 0.35));
    const h = dt / steps;
    let grounded = false;
    for (let step = 0; step < steps; step += 1) {
      p.x += v.x * h;
      p.z += v.z * h;
      for (const s of near) {
        if (p.y >= s.y1 - 0.02 || p.y + body.height <= s.y0) continue;
        const cx = Math.max(s.x0, Math.min(s.x1, p.x));
        const cz = Math.max(s.z0, Math.min(s.z1, p.z));
        const dx = p.x - cx;
        const dz = p.z - cz;
        const d = Math.hypot(dx, dz);
        if (d >= body.radius) continue;
        const rise = s.y1 - p.y;
        if (rise <= STEP && v.y <= 3) {
          p.y = s.y1;
          if (v.y < 0) { result.landed = Math.max(result.landed, body.grounded ? 0 : -v.y); v.y = 0; }
          grounded = true;
          continue;
        }
        let nx = 0;
        let nz = 0;
        if (d > 0.0001) {
          nx = dx / d;
          nz = dz / d;
          p.x = cx + nx * body.radius;
          p.z = cz + nz * body.radius;
        } else {
          // Inside: out by the nearest side.
          const left = p.x - s.x0;
          const right = s.x1 - p.x;
          const back = p.z - s.z0;
          const front = s.z1 - p.z;
          const least = Math.min(left, right, back, front);
          if (least === left) { nx = -1; p.x = s.x0 - body.radius; }
          else if (least === right) { nx = 1; p.x = s.x1 + body.radius; }
          else if (least === back) { nz = -1; p.z = s.z0 - body.radius; }
          else { nz = 1; p.z = s.z1 + body.radius; }
        }
        const into = v.x * nx + v.z * nz;
        if (into < 0) { v.x -= into * nx; v.z -= into * nz; }
        if (!result.wall || rise > result.wall.rise) result.wall = { nx, nz, rise };
      }
      const before = p.y;
      p.y += v.y * h;
      const foot = body.radius * 0.75;
      for (const s of near) {
        if (p.x < s.x0 - foot || p.x > s.x1 + foot || p.z < s.z0 - foot || p.z > s.z1 + foot) continue;
        if (v.y <= 0 && before >= s.y1 - 0.05 && p.y <= s.y1 + 0.001) {
          p.y = s.y1;
          if (!body.grounded) result.landed = Math.max(result.landed, -v.y);
          v.y = 0;
          grounded = true;
        } else if (v.y > 0 && before + body.height <= s.y0 && p.y + body.height > s.y0) {
          p.y = s.y0 - body.height;
          v.y = 0;
        }
      }
    }
    // Stay stuck to a step or a kerb when walking down it.
    if (!grounded && body.grounded && v.y <= 0) {
      const floor = this.floor(p.x, p.z, p.y + 0.1, body.radius * 0.5);
      if (p.y - floor <= STEP) { p.y = floor; v.y = 0; grounded = true; }
    }
    body.grounded = grounded;
    return result;
  }

  /** The highest top at or under y at a place. 0 is the street. */
  floor(x: number, z: number, y: number, reach = 0): number {
    let best = 0;
    for (const s of this.gather(x - reach, x + reach, z - reach, z + reach)) {
      if (x < s.x0 - reach || x > s.x1 + reach || z < s.z0 - reach || z > s.z1 + reach) continue;
      if (s.y1 <= y + 0.05 && s.y1 > best) best = s.y1;
    }
    return best;
  }

  /** How much of the line from a to b is clear, 0 to 1. grow widens every box. */
  clear(ax: number, ay: number, az: number, bx: number, by: number, bz: number, grow = 0): number {
    let best = 1;
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    for (const s of this.gather(Math.min(ax, bx) - grow, Math.max(ax, bx) + grow, Math.min(az, bz) - grow, Math.max(az, bz) + grow)) {
      let enter = 0;
      let leave = best;
      let miss = false;
      for (let axis = 0; axis < 3; axis += 1) {
        const o = axis === 0 ? ax : axis === 1 ? ay : az;
        const d = axis === 0 ? dx : axis === 1 ? dy : dz;
        const lo = (axis === 0 ? s.x0 : axis === 1 ? s.y0 : s.z0) - grow;
        const hi = (axis === 0 ? s.x1 : axis === 1 ? s.y1 : s.z1) + grow;
        if (Math.abs(d) < 1e-6) {
          if (o < lo || o > hi) { miss = true; break; }
          continue;
        }
        const t0 = (lo - o) / d;
        const t1 = (hi - o) / d;
        enter = Math.max(enter, Math.min(t0, t1));
        leave = Math.min(leave, Math.max(t0, t1));
        if (enter > leave) { miss = true; break; }
      }
      if (!miss && enter < best) best = enter;
    }
    return best;
  }
}

/** A repeatable stream of numbers from 0 to 1, so the city is the same city every time. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(value: number, low: number, high: number): number {
  return Math.max(low, Math.min(high, value));
}

/** The shortest way round from one angle to another. */
export function turnTo(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
