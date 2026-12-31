// How Batman moves: running, jumping, gliding on the cape, reeling in on the
// line and vaulting past the ledge it caught, and the quick roll that slips a
// blow. The numbers that decide how it all feels are at the top.
import * as THREE from 'three';
import type { InputState } from '../platform/kit/types';
import { EDGE, rowZ, type City, type Ledge } from './city';
import { clamp, turnTo, type Body } from './physics';

export const RUN = 8.6;
export const GLIDE = 15.5;
export const DIVE = 31;
export const REACH = 48;
const GRAVITY = 23;
const JUMP = 9.2;
const ROLL = 19;
const ROLL_TIME = 0.24;
export const ROLL_WAIT = 1.1;
const REEL = 40;
const GRAPPLE_WAIT = 0.35;
/** How far off the middle of the view a ledge can be and still be caught, in radians. */
const AIM = 0.5;
/** The same when he is falling with nothing else to catch: a wider look, for ledges above him only. */
const AIM_FALLING = 1.35;

export type Motion = 'ground' | 'air' | 'glide' | 'reel';

export interface PlayerEvents {
  jumped(): void;
  landed(speed: number): void;
  opened(): void;
  fired(ledge: Ledge): void;
  caught(vaulted: boolean): void;
  missed(): void;
  rolled(): void;
}

export class Player {
  readonly body: Body = { position: new THREE.Vector3(), velocity: new THREE.Vector3(), radius: 0.45, height: 1.9, grounded: true };
  motion: Motion = 'ground';
  facing = Math.PI;
  /** Turn rate in a glide, -1 to 1. */
  bank = 0;
  /** 0 level, 1 a full dive. */
  dive = 0;
  rolling = 0;
  rollWait = 0;
  /** The ledge the line would catch now. */
  aim: Ledge | null = null;
  hooked: Ledge | null = null;
  private heading = 0;
  private speed = 0;
  private airTime = 0;
  private jumpAsked = 0;
  private grappleWait = 0;
  private reelTime = 0;
  private reelTo = new THREE.Vector3();
  private toward = new THREE.Vector3();
  private rollX = 0;
  private rollZ = 0;
  private mantleWait = 0;

  constructor(private city: City) {}

  reset(x: number, y: number, z: number): void {
    this.body.position.set(x, y, z);
    this.body.velocity.set(0, 0, 0);
    this.body.grounded = true;
    this.motion = 'ground';
    this.facing = Math.PI;
    this.bank = 0;
    this.dive = 0;
    this.rolling = 0;
    this.rollWait = 0;
    this.aim = null;
    this.hooked = null;
    this.airTime = 0;
    this.jumpAsked = 0;
    this.grappleWait = 0;
    this.mantleWait = 0;
  }

  /** Finds the ledge nearest the middle of the view that the line can really reach. */
  private seek(camera: THREE.PerspectiveCamera, cone: number): void {
    const p = this.body.position;
    const eye = camera.position;
    camera.getWorldDirection(this.toward);
    const f = this.toward;
    const best: Array<{ ledge: Ledge; score: number }> = [];
    for (const ledge of this.city.ledges) {
      const dx = ledge.x - p.x;
      const dy = ledge.y - p.y;
      const dz = ledge.z - p.z;
      const away = Math.hypot(dx, dy, dz);
      if (away > REACH || away < 4 || dy < -14 || ledge.y < this.city.uniforms.gas.value + 0.5) continue;
      // Only edges that face him, so the line pulls him up over them and not through the building.
      if (dx * ledge.nx + dz * ledge.nz > -0.2) continue;
      const vx = ledge.x - eye.x;
      const vy = ledge.y - eye.y;
      const vz = ledge.z - eye.z;
      const off = Math.acos(clamp((vx * f.x + vy * f.y + vz * f.z) / (Math.hypot(vx, vy, vz) || 1), -1, 1));
      if (off > cone || (cone > AIM && dy < 1.5)) continue;
      const score = off * 60 + away * 0.18 - clamp(dy, -6, 14) * 0.35;
      if (best.length < 6 || score < best[best.length - 1].score) {
        best.push({ ledge, score });
        best.sort((a, b) => a.score - b.score);
        if (best.length > 6) best.pop();
      }
    }
    this.aim = null;
    for (const { ledge } of best) {
      if (this.city.solids.clear(p.x, p.y + 1.5, p.z, ledge.x + ledge.nx * 0.75, ledge.y + 0.25, ledge.z + ledge.nz * 0.75) >= 1) { this.aim = ledge; return; }
    }
  }

  update(dt: number, input: InputState, yaw: number, pitch: number, camera: THREE.PerspectiveCamera, slow: number, events: PlayerEvents): void {
    const { body } = this;
    const v = body.velocity;
    const p = body.position;
    const wantX = -Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x;
    const wantZ = -Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x;
    const want = Math.hypot(wantX, wantZ);
    this.jumpAsked = input.pressed('jump') ? 0.14 : Math.max(0, this.jumpAsked - dt);
    this.grappleWait = Math.max(0, this.grappleWait - dt);
    this.rollWait = Math.max(0, this.rollWait - dt);
    this.mantleWait = Math.max(0, this.mantleWait - dt);

    if (this.motion !== 'reel') {
      this.seek(camera, AIM);
      if (!this.aim && !body.grounded) this.seek(camera, AIM_FALLING);
      if (input.pressed('secondary') && this.grappleWait <= 0) {
        if (this.aim) this.fire(this.aim, events); else { this.grappleWait = 0.2; events.missed(); }
      }
    }

    if (this.motion === 'reel') { this.reel(dt, input, events); return; }

    if (input.pressed('dash') && this.rollWait <= 0) {
      this.rollWait = ROLL_WAIT;
      this.rolling = ROLL_TIME;
      this.rollX = want > 0.2 ? wantX / want : Math.sin(this.facing);
      this.rollZ = want > 0.2 ? wantZ / want : Math.cos(this.facing);
      if (this.motion === 'glide') this.motion = 'air';
      events.rolled();
    }

    if (this.rolling > 0) {
      this.rolling -= dt;
      v.x = this.rollX * ROLL;
      v.z = this.rollZ * ROLL;
      if (!body.grounded) v.y = Math.max(v.y, -1);
      if (this.rolling <= 0) { v.x *= 0.5; v.z *= 0.5; }
    } else if (this.motion === 'glide') {
      this.glide(dt, input, yaw, pitch);
      if (!input.held('jump')) this.motion = 'air';
    } else {
      const top = RUN * slow;
      const ease = 1 - Math.exp(-dt * (body.grounded ? 11 : 3.2));
      // In the air he keeps speed he already has unless he steers against it.
      const fast = Math.hypot(v.x, v.z);
      const goal = body.grounded ? top : Math.max(top, Math.min(fast, 24));
      if (body.grounded || want > 0.1) {
        v.x += (wantX * goal - v.x) * ease;
        v.z += (wantZ * goal - v.z) * ease;
      }
      if (want > 0.15) this.facing += turnTo(this.facing, Math.atan2(wantX, wantZ)) * (1 - Math.exp(-dt * 13));
    }

    if (this.jumpAsked > 0 && (body.grounded || (this.airTime < 0.13 && v.y <= 0))) {
      this.jumpAsked = 0;
      this.airTime = 1;
      v.y = JUMP;
      body.grounded = false;
      events.jumped();
    } else if (!body.grounded && this.motion !== 'glide' && this.rolling <= 0 && input.held('jump') && v.y < 1.5 && this.airTime > 0.1) {
      this.motion = 'glide';
      this.speed = Math.max(9, Math.hypot(v.x, v.z));
      this.heading = Math.hypot(v.x, v.z) > 2 ? Math.atan2(v.x, v.z) : this.facing;
      events.opened();
    }

    if (this.motion !== 'glide' && this.rolling <= 0) v.y = Math.max(-46, v.y - GRAVITY * dt);
    this.bounds(dt);

    const wasUp = !body.grounded;
    const move = this.city.solids.move(body, dt);
    if (body.grounded) {
      if (wasUp && this.airTime > 0.12) events.landed(move.landed);
      this.motion = 'ground';
      this.airTime = 0;
      this.dive = 0;
    } else {
      this.airTime += dt;
      if (this.motion === 'ground') this.motion = 'air';
      if (move.wall) {
        if (this.motion === 'glide') { this.speed = Math.min(this.speed, Math.max(5, Math.hypot(v.x, v.z))); if (this.speed < 6) this.motion = 'air'; }
        // Hands on the edge: up and over anything he can nearly see across.
        const pushing = wantX * -move.wall.nx + wantZ * -move.wall.nz > 0.25 || this.motion === 'glide';
        if (pushing && this.mantleWait <= 0 && move.wall.rise > 0.2 && move.wall.rise < 2.6 && v.y < 6) {
          this.mantleWait = 0.45;
          this.motion = 'air';
          v.y = Math.sqrt(2 * GRAVITY * (move.wall.rise + 0.45));
          v.x = -move.wall.nx * 3.5;
          v.z = -move.wall.nz * 3.5;
          this.facing = Math.atan2(-move.wall.nx, -move.wall.nz);
        }
      }
    }
    if (this.motion !== 'glide') this.bank *= Math.max(0, 1 - dt * 6);
    // Never lost under a roof he was meant to stand on.
    p.y = Math.max(0, p.y);
  }

  private glide(dt: number, input: InputState, yaw: number, pitch: number): void {
    const v = this.body.velocity;
    const steer = input.move.x;
    const goal = Math.atan2(-Math.sin(yaw), -Math.cos(yaw)) - steer * 0.95;
    const turn = turnTo(this.heading, goal);
    const rate = clamp(turn * 2.6, -1.9, 1.9);
    this.heading += rate * dt;
    this.bank += (clamp(rate / 1.4, -1, 1) - this.bank) * (1 - Math.exp(-dt * 6));
    const down = clamp((pitch - 0.34) / 0.6, 0, 1);
    const up = clamp((-0.02 - pitch) / 0.4, 0, 1);
    this.dive += (down - this.dive) * (1 - Math.exp(-dt * 5));
    // Diving buys speed; looking up spends it on height.
    const brake = input.move.y < -0.3 ? 0.62 : 1;
    const wanted = (GLIDE + (DIVE - GLIDE) * down - up * 5.5) * brake;
    this.speed += (wanted - this.speed) * (1 - Math.exp(-dt * (wanted > this.speed ? 1.5 : 0.62)));
    const spare = clamp((this.speed - 12.5) / 12, 0, 1);
    const sink = -2.5 - down * 14 + up * spare * 15 - (brake < 1 ? 1.4 : 0);
    v.y += (sink - v.y) * (1 - Math.exp(-dt * (v.y < sink ? 5 : 3.2)));
    v.x = Math.sin(this.heading) * this.speed;
    v.z = Math.cos(this.heading) * this.speed;
    this.facing += turnTo(this.facing, this.heading) * (1 - Math.exp(-dt * 10));
  }

  private fire(ledge: Ledge, events: PlayerEvents): void {
    this.hooked = ledge;
    this.motion = 'reel';
    this.reelTime = 0;
    this.rolling = 0;
    this.body.grounded = false;
    // First to a point just outside and above the edge, then over it.
    this.reelTo.set(ledge.x + ledge.nx * 0.75, ledge.y + 0.5, ledge.z + ledge.nz * 0.75);
    events.fired(ledge);
  }

  private reel(dt: number, input: InputState, events: PlayerEvents): void {
    const p = this.body.position;
    const v = this.body.velocity;
    const ledge = this.hooked;
    if (!ledge) { this.motion = 'air'; return; }
    this.reelTime += dt;
    this.toward.copy(this.reelTo).sub(p);
    const left = this.toward.length();
    this.toward.multiplyScalar(1 / Math.max(0.001, left));
    // A moment for the line to fly out, then he is pulled.
    const pull = clamp((this.reelTime - 0.09) / 0.28, 0, 1);
    const speed = 6 + (REEL - 6) * pull * pull;
    this.facing += turnTo(this.facing, Math.atan2(-ledge.nx, -ledge.nz)) * (1 - Math.exp(-dt * 12));
    if (input.pressed('dash')) {
      v.copy(this.toward).multiplyScalar(speed * 0.6);
      this.release();
      return;
    }
    if (left > speed * dt + 0.05 && this.reelTime < 3.2) {
      v.copy(this.toward).multiplyScalar(speed);
      p.addScaledVector(v, dt);
      return;
    }
    p.copy(this.reelTo);
    const vault = input.held('jump');
    // Over the edge: a hop on to the roof, or with Jump held a leap high above it, straight into a glide.
    v.set(-ledge.nx * (vault ? 13 : 5), vault ? 17 : 5.2, -ledge.nz * (vault ? 13 : 5));
    this.release();
    this.airTime = 0.2;
    events.caught(vault);
  }

  /** Thrown upwards off something he landed on in the air. */
  bounce(up: number): void {
    this.hooked = null;
    this.motion = 'air';
    this.airTime = 0.2;
    this.body.grounded = false;
    this.body.velocity.multiplyScalar(0.55);
    this.body.velocity.y = up;
  }

  /** Lets go of the line, for whatever reason. */
  release(): void {
    this.hooked = null;
    this.motion = 'air';
    this.airTime = 0.2;
    this.grappleWait = GRAPPLE_WAIT;
  }

  /** Beyond the last roofs the wind turns him back. */
  private bounds(dt: number): void {
    const p = this.body.position;
    const v = this.body.velocity;
    const push = 60 * dt;
    if (p.x > EDGE) v.x -= push;
    if (p.x < -EDGE) v.x += push;
    if (p.z > 34) v.z -= push;
    if (p.z < rowZ(10) - 40) v.z += push;
    p.x = clamp(p.x, -EDGE - 9, EDGE + 9);
    p.z = clamp(p.z, rowZ(10) - 50, 44);
  }
}
