// The Calliope: a steam organ slung under an airship, and the last thing
// between the player and the signal. It circles the tower and plays. While it
// plays its boilers are shuttered and it drops humbugs, striped mines that
// follow you; then it has to let off steam, and for a few seconds the three
// boilers stand open. Break all three and it comes down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BRASS, CREAM, PLUM, striped } from './carnival';
import type { City } from './city';
import type { Prey } from './goons';
import type { Particles } from './particles';
import { turnTo } from './physics';
import { weld, type Part } from './shapes';
import { glowTexture, grainTexture } from './textures';

type Mind = 'away' | 'arrive' | 'play' | 'vent' | 'falling' | 'gone';

export interface Boiler {
  /** In the world; moves with the ship. */
  at: THREE.Vector3;
  local: THREE.Vector3;
  health: number;
  skin: THREE.MeshStandardMaterial;
  halo: THREE.SpriteMaterial;
  shutter: THREE.Mesh;
  jar: number;
}

export interface Humbug {
  at: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  mesh: THREE.Mesh;
}

export interface CalliopeEvents {
  arrived(): void;
  /** The boilers opened, or were shuttered again. */
  vents(open: boolean): void;
  dropped(at: THREE.Vector3): void;
  burst(at: THREE.Vector3, touched: boolean): void;
  broke(left: number, at: THREE.Vector3): void;
  fell(): void;
}

const ORBIT = 23;
const PLAY_SECONDS = 4.2;
const VENT_SECONDS = 5.4;

export class Calliope {
  readonly boilers: Boiler[] = [];
  readonly humbugs: Humbug[] = [];
  /** The middle of the row of boilers. */
  readonly at = new THREE.Vector3();
  mind: Mind = 'away';
  private group = new THREE.Group();
  private pipes: THREE.Mesh[] = [];
  private bulbs: THREE.MeshStandardMaterial;
  private timer = 0;
  private angle = 0;
  private volley = 0;
  private hard = false;
  private tip = 0;
  private spot = new THREE.Vector3();
  private ghost = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const cloth = grainTexture(kit, 'cloth');
    cloth.repeat.set(9, 9);
    const metal = grainTexture(kit, 'metal');
    const skin = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 2, vertexColors: true, roughness: 0.62, metalness: 0.05, envMapIntensity: 3.2, emissive: 0x2a1420, emissiveIntensity: 0.5 });
    const plated = new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 1.4, vertexColors: true, roughness: 0.34, metalness: 0.75, envMapIntensity: 4 });
    const bag = new THREE.SphereGeometry(1, 48, 28).rotateX(Math.PI / 2).scale(4.6, 4.3, 11);
    const hull = new THREE.Mesh(striped(bag, 16, PLUM, CREAM), skin);
    hull.position.y = 7.6;
    const box = new THREE.BoxGeometry(1, 1, 1);
    const tube = new THREE.CylinderGeometry(1, 1, 1, 14);
    const frame: Part[] = [
      { geometry: box, color: 0x6a3b22, at: [0, 2.3, 0], scale: [2.6, 1.5, 11] },
      { geometry: box, color: BRASS, at: [0, 3.1, 0], scale: [2.9, 0.18, 11.4] },
      { geometry: box, color: BRASS, at: [0, 1.5, 0], scale: [2.9, 0.18, 11.4] },
      { geometry: box, color: PLUM, at: [0, 7.8, -11], scale: [0.2, 5.4, 3] },
      { geometry: box, color: PLUM, at: [0, 7.6, -11], scale: [6.4, 0.2, 2.6] },
    ];
    for (const z of [-4.6, 4.6]) for (const x of [-1.2, 1.2]) frame.push({ geometry: tube, color: 0x3b4048, at: [x, 3.6, z], scale: [0.07, 1.6, 0.07] });
    for (const z of [-3.8, 0, 3.8]) frame.push({ geometry: tube, color: 0x3b4048, at: [0, 0.95, z], scale: [0.16, 1.4, 0.16] });
    const gondola = new THREE.Mesh(weld(frame), plated);
    for (const mesh of [hull, gondola]) { mesh.castShadow = true; mesh.receiveShadow = true; }
    this.group.add(hull, gondola);
    // Two ranks of pipes that hop with the tune.
    const pipe = weld([{ geometry: tube, color: BRASS, at: [0, 0.5, 0], scale: [0.2, 1, 0.2] }, { geometry: tube, color: 0xe0b868, at: [0, 1, 0], scale: [0.25, 0.1, 0.25] }]);
    for (let i = 0; i < 18; i += 1) {
      const mesh = new THREE.Mesh(pipe, plated);
      const along = i % 9;
      mesh.position.set(i < 9 ? 1.7 : -1.7, 1.7, -4.2 + along * 1.05);
      mesh.scale.y = 1.5 + Math.abs(along - 4) * 0.42;
      this.pipes.push(mesh);
      this.group.add(mesh);
    }
    this.bulbs = new THREE.MeshStandardMaterial({ color: 0x33200c, emissive: 0xffc878, emissiveIntensity: 3 });
    const string: Part[] = [];
    const ball = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < 30; i += 1) {
      const a = (i / 30) * Math.PI * 2;
      string.push({ geometry: ball, color: 0xffffff, at: [Math.cos(a) * 4.66, 7.5, Math.sin(a) * 11.05], scale: [0.16, 0.16, 0.16] });
    }
    this.group.add(new THREE.Mesh(weld(string), this.bulbs));
    const glow = glowTexture(kit);
    for (const z of [-3.8, 0, 3.8]) {
      const hot = new THREE.MeshStandardMaterial({ color: 0x5a3a18, map: metal, emissive: 0xff7a28, emissiveIntensity: 0.4, roughness: 0.35, metalness: 0.5 });
      const core = new THREE.Mesh(new THREE.SphereGeometry(1.05, 20, 14), hot);
      core.position.set(0, -0.6, z);
      core.castShadow = true;
      const halo = new THREE.SpriteMaterial({ map: glow, color: 0xff8a3a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const star = new THREE.Sprite(halo);
      star.scale.setScalar(7);
      const shutter = new THREE.Mesh(weld([
        { geometry: tube, color: 0x4a5059, at: [0, 0.35, 0], scale: [1.18, 0.7, 1.18] },
        { geometry: tube, color: 0x4a5059, at: [0, -0.5, 0], scale: [1.18, 0.5, 1.18] },
        { geometry: tube, color: BRASS, at: [0, -0.05, 0], scale: [1.26, 0.12, 1.26] },
      ]), plated);
      core.add(star, shutter);
      this.group.add(core);
      this.boilers.push({ at: new THREE.Vector3(), local: core.position.clone(), health: 0, skin: hot, halo, shutter, jar: 0 });
    }
    scene.add(this.group);

    const sweet = striped(new THREE.SphereGeometry(0.62, 22, 14), 10, 0x1c1a1e, CREAM);
    const candy = new THREE.MeshStandardMaterial({ vertexColors: true, bumpMap: metal, bumpScale: 0.6, roughness: 0.25, emissive: 0xff5030, emissiveIntensity: 0.25, envMapIntensity: 4 });
    const warn = new THREE.SpriteMaterial({ map: glow, color: 0xff5a34, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 12; i += 1) {
      const mesh = new THREE.Mesh(sweet, candy);
      const star = new THREE.Sprite(warn);
      star.scale.setScalar(3);
      mesh.add(star);
      mesh.castShadow = true;
      mesh.visible = false;
      scene.add(mesh);
      this.humbugs.push({ at: mesh.position, velocity: new THREE.Vector3(), life: 0, mesh });
    }
    this.reset();
  }

  reset(): void {
    this.mind = 'away';
    this.group.visible = false;
    this.group.rotation.set(0, 0, 0);
    this.tip = 0;
    for (const h of this.humbugs) { h.life = 0; h.mesh.visible = false; }
    for (const b of this.boilers) { b.health = 1; b.jar = 0; }
  }

  /** Brings it out of the clouds. */
  begin(hard: boolean): void {
    this.reset();
    this.hard = hard;
    for (const b of this.boilers) b.health = hard ? 4 : 3;
    this.mind = 'arrive';
    this.timer = 0;
    this.angle = Math.PI * 0.5;
    this.group.visible = true;
  }

  get flying(): boolean { return this.mind === 'arrive' || this.mind === 'play' || this.mind === 'vent'; }

  get open(): boolean { return this.mind === 'vent'; }

  get left(): number { return this.boilers.filter((b) => b.health > 0).length; }

  /** The nearest whole boiler to a place. */
  boilerWithin(at: THREE.Vector3, reach: number): Boiler | null {
    if (!this.flying) return null;
    let best: Boiler | null = null;
    let least = reach;
    for (const b of this.boilers) {
      const away = b.at.distanceTo(at);
      if (b.health > 0 && away < least) { least = away; best = b; }
    }
    return best;
  }

  /** True when the blow counted: only an open boiler can be hurt. */
  hit(b: Boiler, force: number, events: CalliopeEvents): boolean {
    if (!this.open || b.health <= 0) { this.particles.burst(b.at.x, b.at.y, b.at.z, 8, 5, 0.25, 0.14, 1.4, 1.5, 1.6); return false; }
    b.health = Math.max(0, b.health - force);
    b.jar = 1;
    this.particles.burst(b.at.x, b.at.y, b.at.z, 26, 9, 0.6, 0.26, 3, 1.5, 0.5, -6);
    if (b.health > 0) return true;
    this.particles.burst(b.at.x, b.at.y, b.at.z, 70, 13, 1.1, 0.4, 2.8, 1.1, 0.3, -5);
    events.broke(this.left, b.at);
    if (this.left === 0) { this.mind = 'falling'; this.timer = 0; events.fell(); }
    return true;
  }

  humbugAt(at: THREE.Vector3, reach: number): Humbug | null {
    for (const h of this.humbugs) if (h.life > 0 && h.at.distanceTo(at) < reach + 0.62) return h;
    return null;
  }

  burst(h: Humbug, touched: boolean, events: CalliopeEvents): void {
    if (h.life <= 0) return;
    h.life = 0;
    h.mesh.visible = false;
    this.particles.burst(h.at.x, h.at.y, h.at.z, 24, 7, 0.5, 0.24, 2.4, 1, 0.4);
    this.particles.burst(h.at.x, h.at.y, h.at.z, 22, 4, 1.2, 1.2, 0.24, 0.56, 0.14, 0.4);
    events.burst(h.at, touched);
  }

  private drop(events: CalliopeEvents): void {
    const h = this.humbugs.find((m) => m.life <= 0);
    if (!h) return;
    const b = this.boilers[this.volley % 3];
    h.at.copy(b.at);
    h.at.y -= 1.4;
    h.velocity.set((Math.random() - 0.5) * 7, -2.5, (Math.random() - 0.5) * 7);
    h.life = 10;
    h.mesh.visible = true;
    events.dropped(h.at);
  }

  update(dt: number, time: number, prey: Prey, events: CalliopeEvents): void {
    const centre = this.city.signal;
    if (this.mind !== 'away' && this.mind !== 'gone') {
      this.timer += dt;
      const broken = 3 - this.left;
      if (this.mind !== 'falling') this.angle += dt * (0.17 + broken * 0.05);
      const height = centre.y + 7.5 + Math.sin(time * 0.6) * 1.2;
      const away = this.mind === 'arrive' ? Math.pow(Math.max(0, 1 - this.timer / 5), 2) : 0;
      if (this.mind === 'falling') {
        this.tip = Math.min(1.1, this.tip + dt * 0.4);
        this.group.position.y -= dt * (3 + this.timer * 9);
        this.group.position.x += Math.cos(this.angle) * dt * 5;
        this.group.position.z += Math.sin(this.angle) * dt * 5;
        this.group.rotation.x = this.tip * 0.6;
        this.group.rotation.z = this.tip * 0.35;
        const p = this.group.position;
        if (Math.random() < dt * 34) this.particles.burst(p.x + (Math.random() - 0.5) * 7, p.y + 5 + (Math.random() - 0.5) * 7, p.z + (Math.random() - 0.5) * 16, 14, 7, 0.9, 0.7, 2.2, 0.8, 0.2, 2);
        if (p.y < 4) { this.mind = 'gone'; this.group.visible = false; }
      } else {
        this.group.position.set(centre.x + Math.cos(this.angle) * (ORBIT + away * 90), height + away * 60, centre.z + Math.sin(this.angle) * (ORBIT + away * 90));
        const heading = Math.atan2(-Math.sin(this.angle), Math.cos(this.angle));
        this.group.rotation.y += turnTo(this.group.rotation.y, heading) * Math.min(1, dt * 3);
        this.group.rotation.z = Math.sin(time * 0.8) * 0.04;
      }
      if (this.mind === 'arrive' && this.timer > 5) { this.mind = 'play'; this.timer = 0; this.volley = 0; events.arrived(); }
      else if (this.mind === 'play') {
        // More humbugs each time a boiler goes: it gets angrier as it dies.
        const count = 2 + broken + (this.hard ? 1 : 0);
        if (this.volley < count && this.timer > 0.7 + this.volley * 0.65) { this.volley += 1; this.drop(events); }
        if (this.timer > PLAY_SECONDS) { this.mind = 'vent'; this.timer = 0; events.vents(true); }
      } else if (this.mind === 'vent' && this.timer > VENT_SECONDS) { this.mind = 'play'; this.timer = 0; this.volley = 0; events.vents(false); }

      this.group.updateMatrixWorld(true);
      this.at.set(0, 0, 0);
      const open = this.open;
      for (const b of this.boilers) {
        b.at.copy(b.local).applyMatrix4(this.group.matrixWorld);
        this.at.addScaledVector(b.at, 1 / 3);
        b.jar = Math.max(0, b.jar - dt * 3);
        const whole = b.health > 0;
        const up = open && whole ? 0.02 : whole ? 1 : 0.02;
        b.shutter.scale.x += (Math.max(0.02, up) - b.shutter.scale.x) * Math.min(1, dt * 7);
        b.shutter.scale.z = b.shutter.scale.x;
        b.shutter.scale.y = b.shutter.scale.x;
        b.shutter.visible = b.shutter.scale.x > 0.1;
        const glow = whole ? (open ? 2.6 + Math.sin(time * 9) * 0.9 : 0.25) : 0;
        b.skin.emissiveIntensity = glow + b.jar * 5;
        b.halo.opacity = whole && open ? 0.75 + Math.sin(time * 9) * 0.15 : b.jar * 0.6;
        if (open && whole && Math.random() < dt * 16) this.particles.emit({ x: b.at.x, y: b.at.y - 0.8, z: b.at.z, vx: (Math.random() - 0.5) * 4, vy: -3, vz: (Math.random() - 0.5) * 4, life: 0.9, size: 0.9, r: 0.4, g: 0.36, b: 0.3, lift: 7 });
        if (!whole && Math.random() < dt * 9) this.particles.emit({ x: b.at.x, y: b.at.y, z: b.at.z, vx: 0, vy: 2, vz: 0, life: 1.4, size: 1.1, r: 0.5, g: 0.18, b: 0.06, lift: 1 });
      }
      this.pipes.forEach((mesh, i) => {
        const along = i % 9;
        const hop = this.mind === 'play' ? Math.max(0, Math.sin(time * 14 + along * 2.3)) * 0.5 : 0;
        mesh.scale.y = 1.5 + Math.abs(along - 4) * 0.42 + hop;
        if (hop > 0.48 && Math.random() < dt * 7) {
          this.ghost.copy(mesh.position).applyMatrix4(this.group.matrixWorld);
          this.particles.emit({ x: this.ghost.x, y: this.ghost.y + 2.4, z: this.ghost.z, vx: 0, vy: 3, vz: 0, life: 0.8, size: 0.7, r: 0.3, g: 0.3, b: 0.33 });
        }
      });
      this.bulbs.emissiveIntensity = this.mind === 'falling' ? 1 + Math.random() * 2 : 2.6 + Math.sin(time * 7) * 0.9;
    }

    for (const h of this.humbugs) {
      if (h.life <= 0) continue;
      h.life -= dt;
      if (!this.flying) h.life = Math.min(h.life, 0.4);
      this.spot.copy(prey.position);
      this.spot.y += 1.1;
      const away = this.spot.distanceTo(h.at);
      const pace = this.hard ? 8 : 6.6;
      this.spot.sub(h.at).multiplyScalar(pace / Math.max(0.5, away));
      h.velocity.lerp(this.spot, Math.min(1, dt * 1.7));
      const { x, y, z } = h.at;
      h.at.addScaledVector(h.velocity, dt);
      h.mesh.rotation.x += dt * 2.4;
      h.mesh.rotation.y += dt * 1.7;
      if (Math.random() < dt * 14) this.particles.emit({ x, y, z, vx: 0, vy: 0.3, vz: 0, life: 0.5, size: 0.3, r: 1.4, g: 0.5, b: 0.2 });
      if (away < 1.45) this.burst(h, true, events);
      else if (h.life <= 0 || this.city.solids.clear(x, y, z, h.at.x, h.at.y, h.at.z) < 1) { h.life = Math.max(h.life, 0.01); this.burst(h, false, events); }
    }
  }
}
