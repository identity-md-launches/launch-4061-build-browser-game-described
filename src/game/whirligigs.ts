// The whirligigs: striped parasols with a motor and a searchlight, watching the
// air between the towers. The goons own the roofs; these own the sky. One that
// holds you in its light wakes the crew below you, then folds its rim and
// comes down at you. Roll out of its way, break its view behind a tower, or
// knock it down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BRASS, canopyParts, CREAM, RUST } from './carnival';
import { PITCH, rowZ, type City } from './city';
import type { Prey } from './goons';
import type { Particles } from './particles';
import { clamp } from './physics';
import { weld } from './shapes';
import { beam, type Beam } from './surfaces';
import { glowTexture, grainTexture } from './textures';

type Mind = 'sweep' | 'lock' | 'swoop' | 'climb' | 'falling' | 'gone';

export interface Whirligig {
  district: number;
  /** Only flies on the hard setting. */
  extra: boolean;
  from: THREE.Vector3;
  to: THREE.Vector3;
  at: THREE.Vector3;
  velocity: THREE.Vector3;
  aim: THREE.Vector3;
  mind: Mind;
  timer: number;
  lost: number;
  notice: number;
  phase: number;
  /** How near the last swoop came. */
  closest: number;
  group: THREE.Group;
  top: THREE.Mesh;
  shaft: THREE.Mesh;
  light: Beam;
  lens: THREE.MeshStandardMaterial;
}

export interface WhirligigEvents {
  spotted(w: Whirligig): void;
  diving(w: Whirligig): void;
  /** Came down on him. */
  struck(w: Whirligig): void;
  /** Came down and only just missed. */
  dodged(w: Whirligig): void;
  downed(w: Whirligig, crashed: boolean): void;
}

const SIGHT = 32;
const SPREAD = 0.25;
const SWOOP = 23;
const LONG = 27;

/** Column and row at each end of a beat. */
const BEATS: Array<{ a: [number, number]; b: [number, number]; district: number; extra: boolean }> = [
  { a: [0, 1], b: [1, 2], district: 0, extra: true },
  { a: [2, 3], b: [0, 3], district: 1, extra: false },
  { a: [0, 5], b: [-2, 4], district: 1, extra: false },
  { a: [-2, 6], b: [0, 6], district: 2, extra: false },
  { a: [0, 7], b: [2, 7], district: 2, extra: false },
  { a: [-1, 8], b: [1, 8], district: 2, extra: false },
  { a: [1, 5], b: [1, 3], district: 1, extra: true },
  { a: [-1, 9], b: [1, 9], district: 3, extra: true },
];

export class Whirligigs {
  readonly list: Whirligig[] = [];
  private toPrey = new THREE.Vector3();
  private look = new THREE.Vector3();
  private spot = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const metal = grainTexture(kit, 'metal');
    const cloth = grainTexture(kit, 'cloth');
    const canvas = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 1.2, vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 2.5 });
    const plated = new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 1.2, vertexColors: true, roughness: 0.4, metalness: 0.7, envMapIntensity: 3 });
    const top = weld(canopyParts(1.75, 0.62, RUST, CREAM));
    const tube = new THREE.CylinderGeometry(1, 1, 1, 12);
    const ball = new THREE.SphereGeometry(1, 14, 10);
    const box = new THREE.BoxGeometry(1, 1, 1);
    const hull = weld([
      { geometry: tube, color: 0x3b4048, at: [0, 0.55, 0], scale: [0.06, 0.9, 0.06] },
      { geometry: ball, color: BRASS, at: [0, -0.05, 0], scale: [0.46, 0.5, 0.46] },
      { geometry: tube, color: 0x3b4048, at: [0, -0.05, 0], scale: [0.5, 0.12, 0.5] },
      { geometry: box, color: RUST, at: [0, 0.1, -0.75], scale: [0.05, 0.5, 0.6] },
      { geometry: box, color: 0x3b4048, at: [0.55, -0.1, 0], scale: [0.5, 0.06, 0.1] },
      { geometry: box, color: 0x3b4048, at: [-0.55, -0.1, 0], scale: [0.5, 0.06, 0.1] },
      { geometry: ball, color: CREAM, at: [0.85, -0.1, 0], scale: [0.14, 0.14, 0.14] },
      { geometry: ball, color: CREAM, at: [-0.85, -0.1, 0], scale: [0.14, 0.14, 0.14] },
    ]);
    const cone = new THREE.ConeGeometry(Math.tan(SPREAD) * LONG, LONG, 24, 1, true).translate(0, -LONG / 2, 0).rotateX(-Math.PI / 2);
    const star = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xfff0cc, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const beat of BEATS) {
      const end = (place: [number, number]) => new THREE.Vector3(place[0] * PITCH, 24 + place[1] * 4.4 + 17, rowZ(place[1]));
      const group = new THREE.Group();
      const parasol = new THREE.Mesh(top, canvas);
      parasol.position.y = 1.2;
      const body = new THREE.Mesh(hull, plated);
      parasol.castShadow = true;
      body.castShadow = true;
      const lens = new THREE.MeshStandardMaterial({ color: 0x14100a, emissive: 0xffeec4, emissiveIntensity: 4, roughness: 0.2 });
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), lens);
      eye.position.set(0, -0.35, 0.28);
      const glow = new THREE.Sprite(star);
      glow.scale.setScalar(2.6);
      eye.add(glow);
      const light = beam(0xffe6b0, 0.2, 1.5);
      const shaft = new THREE.Mesh(cone, light.material);
      shaft.renderOrder = 3;
      shaft.frustumCulled = false;
      group.add(parasol, body, eye);
      scene.add(group, shaft);
      this.list.push({
        district: beat.district, extra: beat.extra, from: end(beat.a), to: end(beat.b), at: new THREE.Vector3(), velocity: new THREE.Vector3(), aim: new THREE.Vector3(0, -1, 0),
        mind: 'sweep', timer: 0, lost: 0, notice: 0, phase: this.list.length * 1.9, closest: 99, group, top: parasol, shaft, light, lens,
      });
    }
    this.reset(false);
  }

  reset(hard: boolean): void {
    for (const w of this.list) {
      w.mind = w.extra && !hard ? 'gone' : 'sweep';
      w.at.copy(w.from).lerp(w.to, 0.5);
      w.velocity.set(0, 0, 0);
      w.aim.set(0, -1, 0);
      w.timer = 0;
      w.lost = 0;
      w.notice = 0;
      w.group.rotation.set(0, 0, 0);
      w.group.visible = w.mind !== 'gone';
      w.shaft.visible = w.group.visible;
    }
  }

  flying(w: Whirligig): boolean { return w.mind !== 'falling' && w.mind !== 'gone'; }

  hunting(w: Whirligig): boolean { return w.mind === 'lock' || w.mind === 'swoop'; }

  /** The nearest one in the air within reach of a place. */
  within(at: THREE.Vector3, reach: number): Whirligig | null {
    let best: Whirligig | null = null;
    let least = reach;
    for (const w of this.list) {
      if (!this.flying(w)) continue;
      const away = w.at.distanceTo(at);
      if (away < least) { least = away; best = w; }
    }
    return best;
  }

  down(w: Whirligig, events: WhirligigEvents, crashed = false): void {
    if (!this.flying(w)) return;
    w.mind = 'falling';
    w.timer = 0;
    w.velocity.multiplyScalar(0.3);
    this.particles.burst(w.at.x, w.at.y, w.at.z, 34, 8, 0.7, 0.2, 2.6, 1.3, 0.5, -8);
    events.downed(w, crashed);
  }

  update(dt: number, time: number, prey: Prey, pace: number, events: WhirligigEvents): void {
    for (const w of this.list) {
      if (w.mind === 'gone') continue;
      const chest = this.spot.copy(prey.position);
      chest.y += 1.1;
      this.toPrey.copy(chest).sub(w.at);
      const away = this.toPrey.length();
      const near = away < 170;
      w.group.visible = near;
      w.shaft.visible = near && w.mind !== 'falling';
      if (!near) continue;
      this.toPrey.multiplyScalar(1 / Math.max(0.01, away));

      const turned = Math.acos(clamp(this.toPrey.dot(w.aim), -1, 1));
      const range = w.mind === 'sweep' ? SIGHT : SIGHT * 1.3;
      const sees = away < range && (w.mind !== 'sweep' || turned < SPREAD) && this.city.solids.clear(w.at.x, w.at.y - 0.4, w.at.z, chest.x, chest.y, chest.z) > 0.98;
      let drift = 3;

      if (w.mind === 'sweep') {
        const t = 0.5 + 0.5 * Math.sin(time * 0.16 + w.phase);
        this.look.copy(w.from).lerp(w.to, t);
        this.look.y += Math.sin(time * 0.9 + w.phase) * 0.9;
        w.velocity.copy(this.look.sub(w.at)).multiplyScalar(0.8);
        if (w.velocity.length() > 9) w.velocity.setLength(9);
        // The light walks round under it, so there is always a way past.
        const a = time * 0.62 + w.phase * 2;
        this.look.set(Math.cos(a) * 0.85, -1, Math.sin(a) * 0.85).normalize();
        w.notice = clamp(w.notice + (sees ? dt * 1.6 * pace : -dt * 0.4), 0, 1);
        if (w.notice > 0.3 && sees) this.look.copy(this.toPrey);
        if (w.notice >= 1) { w.mind = 'lock'; w.timer = 1.7 / pace; w.lost = 0; events.spotted(w); }
      } else if (w.mind === 'lock') {
        this.look.copy(this.toPrey);
        drift = 7;
        w.timer -= dt;
        w.lost = sees ? 0 : w.lost + dt;
        // Keeps above and a little off, then comes.
        w.velocity.x += (this.toPrey.x * (away - 13) * 1.2 - w.velocity.x) * Math.min(1, dt * 2);
        w.velocity.z += (this.toPrey.z * (away - 13) * 1.2 - w.velocity.z) * Math.min(1, dt * 2);
        w.velocity.y += (clamp(chest.y + 7 - w.at.y, -8, 8) - w.velocity.y) * Math.min(1, dt * 2);
        if (w.velocity.length() > 13) w.velocity.setLength(13);
        if (w.lost > 2.4) { w.mind = 'climb'; w.timer = 1.2; w.notice = 0; }
        else if (w.timer <= 0 && sees) { w.mind = 'swoop'; w.timer = 1.35; w.closest = 99; w.velocity.copy(this.toPrey).multiplyScalar(SWOOP); events.diving(w); }
      } else if (w.mind === 'swoop') {
        this.look.copy(w.velocity).normalize();
        drift = 12;
        w.timer -= dt;
        // It bends towards him but cannot turn on the spot: step aside late.
        if (away > 5) { this.toPrey.multiplyScalar(SWOOP); w.velocity.lerp(this.toPrey, Math.min(1, dt * 2.2 * pace)); w.velocity.setLength(SWOOP); }
        w.closest = Math.min(w.closest, away);
        const x = w.at.x + w.velocity.x * dt;
        const y = w.at.y + w.velocity.y * dt;
        const z = w.at.z + w.velocity.z * dt;
        if (away < 1.65) { events.struck(w); w.mind = 'climb'; w.timer = 2.6; w.closest = 99; w.velocity.set(-w.velocity.x * 0.3, 9, -w.velocity.z * 0.3); }
        else if (this.city.solids.clear(w.at.x, w.at.y, w.at.z, x, y, z, 0.5) < 1) { if (w.closest < 6) events.dodged(w); this.down(w, events, true); continue; }
        else if (w.timer <= 0 || (away > 7 && w.closest < 5)) { if (w.closest < 4.2) events.dodged(w); w.mind = 'climb'; w.timer = 2.2; }
        this.particles.emit({ x: w.at.x, y: w.at.y + 0.6, z: w.at.z, vx: 0, vy: 0.4, vz: 0, life: 0.5, size: 0.5, r: 0.7, g: 0.16, b: 0.08 });
      } else if (w.mind === 'climb') {
        this.look.set(this.toPrey.x, -0.6, this.toPrey.z).normalize();
        w.timer -= dt;
        w.velocity.x *= Math.max(0, 1 - dt * 1.5);
        w.velocity.z *= Math.max(0, 1 - dt * 1.5);
        w.velocity.y += (clamp(w.from.y - w.at.y, -6, 9) - w.velocity.y) * Math.min(1, dt * 3);
        if (w.timer <= 0) { w.notice = 0.35; w.mind = 'sweep'; }
      } else {
        w.timer += dt;
        w.velocity.y -= 20 * dt;
        w.group.rotation.z += dt * 5;
        w.group.rotation.x += dt * 3;
        if (Math.random() < dt * 40) this.particles.emit({ x: w.at.x, y: w.at.y, z: w.at.z, vx: 0, vy: 1, vz: 0, life: 0.9, size: 0.8, r: 0.5, g: 0.2, b: 0.08 });
        const floor = this.city.solids.floor(w.at.x, w.at.z, w.at.y + 0.4);
        if (w.at.y + w.velocity.y * dt <= floor + 0.4 || w.timer > 5) {
          this.particles.burst(w.at.x, floor + 0.6, w.at.z, 40, 9, 0.8, 0.26, 2.4, 1.1, 0.35, -10);
          w.mind = 'gone';
          w.group.visible = false;
          continue;
        }
      }

      w.at.addScaledVector(w.velocity, dt);
      w.aim.lerp(this.look, Math.min(1, dt * drift)).normalize();
      w.group.position.copy(w.at);
      const hot = this.hunting(w);
      if (w.mind !== 'falling') {
        w.group.rotation.set(clamp(w.velocity.z * 0.03, -0.6, 0.6), Math.atan2(w.aim.x, w.aim.z), clamp(-w.velocity.x * 0.03, -0.6, 0.6));
        w.shaft.position.copy(w.at);
        w.shaft.position.y -= 0.35;
        w.shaft.lookAt(this.look.copy(w.shaft.position).add(w.aim));
        const flutter = w.mind === 'lock' ? 0.6 + 0.4 * Math.sign(Math.sin(time * (w.timer < 0.7 ? 34 : 15))) : 1;
        w.light.color.value.setHex(hot ? 0xff6848 : w.notice > 0.05 ? 0xffb45e : 0xffe6b0);
        // Held in the light, the player looks out through it: thin then, so it never hides the way out.
        const inside = w.aim.dot(this.spot.copy(prey.position).setY(prey.position.y + 1.5).sub(w.at).normalize());
        w.light.strength.value = (hot ? 0.3 * flutter : 0.2) * (inside > 0.9 ? 0.32 : 1);
        w.lens.emissive.setHex(hot ? 0xff5a38 : 0xffeec4);
      }
      w.top.rotation.y += dt * (hot ? 26 : 11);
      // The rim folds in as it dives.
      const fold = w.mind === 'swoop' ? 0.55 : 1;
      w.top.scale.x += (fold - w.top.scale.x) * Math.min(1, dt * 9);
      w.top.scale.z = w.top.scale.x;
      w.top.scale.y = 1 + (1 - w.top.scale.x) * 1.6;
    }
  }
}
