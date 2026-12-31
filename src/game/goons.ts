// The Joker's goons. They walk the roofs with torches. One that catches
// Batman in the light comes for him: bruisers close in and swing, gunmen keep
// their distance and fire slow, visible shots. One that never saw him coming
// goes down in a single blow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City, Roof } from './city';
import { Figure, stand, stride, type FigureParts } from './figure';
import type { Particles } from './particles';
import { clamp, turnTo, type Body } from './physics';
import type { Part } from './shapes';
import { beam, type Beam } from './surfaces';
import { glowTexture, grainTexture } from './textures';

export type GoonKind = 'bruiser' | 'gunman';
type Mind = 'patrol' | 'hunt' | 'windup' | 'recover' | 'laugh' | 'out';

export interface Goon {
  kind: GoonKind;
  roof: Roof;
  figure: Figure;
  body: Body;
  mind: Mind;
  facing: number;
  corner: number;
  way: number;
  /** 0 to 1: how sure he is that he saw something. */
  notice: number;
  timer: number;
  lost: number;
  health: number;
  phase: number;
  cone: THREE.Mesh;
  beam: Beam;
  lens: THREE.Mesh;
  shotIn: number;
}

export interface Prey {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  grounded: boolean;
}

export interface GoonEvents {
  hurt(amount: number, fromX: number, fromZ: number, what: string): boolean;
  sound(name: 'spotted' | 'swing' | 'shot' | 'ko' | 'laugh' | 'thud', at: THREE.Vector3): void;
  downed(goon: Goon, silent: boolean): void;
}

interface Shot { mesh: THREE.Mesh; velocity: THREE.Vector3; life: number }

const SIGHT = 17;
const SIGHT_CONE = Math.cos(0.62);
const WALK = 2.1;
const CHASE = 5.4;

const box = new THREE.BoxGeometry(1, 1, 1);
const ball = new THREE.SphereGeometry(1, 12, 9);
const capsule = new THREE.CapsuleGeometry(1, 1, 3, 10);
const tube = new THREE.CylinderGeometry(1, 1, 1, 9);

function goonParts(kind: GoonKind): FigureParts {
  const big = kind === 'bruiser' ? 1.22 : 1;
  const coat = kind === 'bruiser' ? 0x5a2f74 : 0x2e6b45;
  const shirt = kind === 'bruiser' ? 0x3f8f4e : 0xb9702a;
  const hair = kind === 'bruiser' ? 0x4fc24a : 0xb23a3a;
  const legs = 0x2b2b34;
  const torso: Part[] = [
    { geometry: capsule, color: coat, at: [0, 0.33, 0], scale: [0.225 * big, 0.21, 0.16 * big] },
    { geometry: box, color: shirt, at: [0, 0.33, 0.15 * big], scale: [0.13, 0.42, 0.03] },
    { geometry: box, color: coat, at: [0, -0.02, 0], scale: [0.4 * big, 0.22, 0.29 * big] },
    { geometry: ball, color: coat, at: [0, 0.52, 0], scale: [0.27 * big, 0.09, 0.14 * big] },
  ];
  const head: Part[] = [
    { geometry: ball, color: 0xe6e2da, at: [0, 0.07, 0], scale: [0.115, 0.145, 0.125] },
    { geometry: ball, color: 0xd1303a, at: [0, 0.06, 0.13], scale: [0.032, 0.032, 0.032] },
    { geometry: box, color: 0x8f1420, at: [0, 0.005, 0.108], scale: [0.09, 0.02, 0.02] },
    { geometry: ball, color: 0x101010, at: [0.045, 0.1, 0.1], scale: [0.026, 0.03, 0.02] },
    { geometry: ball, color: 0x101010, at: [-0.045, 0.1, 0.1], scale: [0.026, 0.03, 0.02] },
    { geometry: ball, color: hair, at: [0.1, 0.14, -0.03], scale: [0.075, 0.08, 0.09] },
    { geometry: ball, color: hair, at: [-0.1, 0.14, -0.03], scale: [0.075, 0.08, 0.09] },
    { geometry: tube, color: 0xe6e2da, at: [0, -0.06, 0], scale: [0.055, 0.1, 0.055] },
  ];
  return {
    torso, head,
    upperArm: [{ geometry: capsule, color: coat, at: [0, -0.14, 0], scale: [0.078 * big, 0.12, 0.078 * big] }],
    foreArm: [{ geometry: capsule, color: coat, at: [0, -0.12, 0], scale: [0.066 * big, 0.1, 0.066 * big] }, { geometry: ball, color: 0xe6e2da, at: [0, -0.3, 0], scale: [0.06, 0.07, 0.06] }],
    thigh: [{ geometry: capsule, color: legs, at: [0, -0.2, 0], scale: [0.1, 0.17, 0.1] }],
    shin: [{ geometry: capsule, color: legs, at: [0, -0.2, 0], scale: [0.08, 0.16, 0.08] }, { geometry: ball, color: 0x17120f, at: [0, -0.44, 0.05], scale: [0.08, 0.06, 0.15] }],
  };
}

export class Goons {
  readonly list: Goon[] = [];
  private shots: Shot[] = [];
  private light: THREE.SpotLight;
  private scratch = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const cloth = grainTexture(kit, 'cloth');
    const suits = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 1.2, vertexColors: true, roughness: 0.8 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a2c31, map: grainTexture(kit, 'metal'), roughness: 0.45, metalness: 0.7 });
    const cone = new THREE.ConeGeometry(2.6, 9, 20, 1, true).translate(0, -4.5, 0).rotateX(-Math.PI / 2);
    // One torch in the crowd really lights the roof: the nearest.
    this.light = new THREE.SpotLight(0xffe2ad, 0, 26, 0.42, 0.6, 1.2);
    scene.add(this.light, this.light.target);

    const add = (kind: GoonKind, roof: Roof, corner: number) => {
      const figure = new Figure(goonParts(kind), suits);
      if (kind === 'bruiser') figure.group.scale.setScalar(1.1);
      const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.26, 8).rotateX(Math.PI / 2), metal);
      torch.position.set(0, -0.02, 0.1);
      figure.handR.add(torch);
      if (kind === 'gunman') {
        const gun = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.42), metal);
        gun.position.set(0, -0.08, 0.12);
        figure.handR.add(gun);
      }
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffe2ad, emissiveIntensity: 4 }));
      const shaft = beam(0xffdf9e, 0.24, 1.8);
      const light = new THREE.Mesh(cone, shaft.material);
      light.renderOrder = 3;
      figure.group.add(lens, light);
      scene.add(figure.group);
      this.list.push({
        kind, roof, figure, corner, way: corner % 2 === 0 ? 1 : -1, mind: 'patrol', facing: 0, notice: 0, timer: 0, lost: 0, health: 1, phase: Math.random() * 6, cone: light, beam: shaft, lens, shotIn: 1,
        body: { position: new THREE.Vector3(), velocity: new THREE.Vector3(), radius: 0.42, height: 1.85, grounded: true },
      });
    };
    // Two at the first generator, three at the second, four at the third, and a few on the roofs between.
    city.generators.forEach((roof, i) => {
      const crews: GoonKind[][] = [['bruiser', 'bruiser'], ['bruiser', 'gunman', 'bruiser'], ['gunman', 'bruiser', 'gunman', 'bruiser']];
      crews[i].forEach((kind, k) => add(kind, roof, k));
    });
    const between: Array<[number, number, GoonKind]> = [
      [-2, 1, 'bruiser'], [0, 2, 'bruiser'],
      [0, 3, 'gunman'], [2, 3, 'bruiser'], [0, 4, 'bruiser'], [0, 4, 'gunman'], [-2, 5, 'bruiser'],
      [-2, 6, 'gunman'], [1, 6, 'gunman'], [2, 7, 'bruiser'], [2, 7, 'gunman'], [-1, 8, 'bruiser'], [-1, 8, 'bruiser'],
      [0, 9, 'gunman'], [1, 9, 'bruiser'],
    ];
    for (const [col, row, kind] of between) {
      const roof = city.roofs.find((r) => r.use === 'plain' && Math.round(r.x / 34) === col && r.district === (row < 3 ? 0 : row < 6 ? 1 : row < 9 ? 2 : 3) && Math.abs(r.z + row * 34 + Math.floor(row / 3) * 12) < 1);
      if (roof) add(kind, roof, this.list.some((g) => g.roof === roof) ? 2 : 0);
    }

    for (let i = 0; i < 16; i += 1) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6).scale(1, 1, 5), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff9a4a, emissiveIntensity: 5 }));
      mesh.visible = false;
      scene.add(mesh);
      this.shots.push({ mesh, velocity: new THREE.Vector3(), life: 0 });
    }
    // A soft star at each torch, so patrols can be read from across the street.
    const star = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xffdf9e, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const goon of this.list) { const s = new THREE.Sprite(star); s.scale.setScalar(0.9); goon.lens.add(s); }
    this.reset();
  }

  reset(): void {
    for (const g of this.list) {
      const [x, z] = this.corner(g, g.corner % 4);
      g.body.position.set(x, g.roof.y, z);
      g.body.velocity.set(0, 0, 0);
      g.body.grounded = true;
      g.mind = 'patrol';
      g.way = g.corner % 4;
      g.notice = 0;
      g.timer = 0;
      g.lost = 0;
      g.shotIn = 1;
      g.health = g.kind === 'bruiser' ? 2 : 1;
      g.facing = 0;
      g.figure.group.visible = true;
    }
    for (const shot of this.shots) { shot.life = 0; shot.mesh.visible = false; }
  }

  private corner(g: Goon, index: number): [number, number] {
    const sx = index === 0 || index === 3 ? -1 : 1;
    const sz = index < 2 ? 1 : -1;
    return [g.roof.x + sx * (g.roof.hw - 1.9), g.roof.z + sz * (g.roof.hd - 1.9)];
  }

  awake(g: Goon): boolean { return g.mind !== 'out' && g.mind !== 'laugh'; }

  hunting(g: Goon): boolean { return g.mind === 'hunt' || g.mind === 'windup' || g.mind === 'recover'; }

  /** The nearest standing goon a blow from here would reach. */
  within(at: THREE.Vector3, reach: number): Goon | null {
    let best: Goon | null = null;
    let least = reach;
    for (const g of this.list) {
      if (!this.awake(g) || Math.abs(g.body.position.y - at.y) > 2) continue;
      const d = Math.hypot(g.body.position.x - at.x, g.body.position.z - at.z);
      if (d < least) { least = d; best = g; }
    }
    return best;
  }

  /** A blow, a thrown batarang or a landing. */
  hit(g: Goon, force: number, fromX: number, fromZ: number, events: GoonEvents): void {
    if (!this.awake(g)) return;
    const silent = !this.hunting(g);
    g.health -= silent ? 9 : force;
    const p = g.body.position;
    const d = Math.hypot(p.x - fromX, p.z - fromZ) || 1;
    g.body.velocity.set(((p.x - fromX) / d) * 5, 2.5, ((p.z - fromZ) / d) * 5);
    this.particles.burst(p.x, p.y + 1.3, p.z, 12, 5, 0.35, 0.22, 1.8, 1.5, 0.9);
    if (g.health <= 0) {
      g.mind = 'out';
      g.timer = 0;
      events.sound('ko', p);
      events.downed(g, silent);
    } else {
      g.mind = 'recover';
      g.timer = 0.8;
      events.sound('thud', p);
    }
  }

  /** Gas from a burst balloon: every goon close by is helpless with laughter. */
  gas(at: THREE.Vector3, reach: number, events: GoonEvents): void {
    for (const g of this.list) {
      if (!this.awake(g) || g.body.position.distanceTo(at) > reach) continue;
      g.mind = 'laugh';
      g.timer = 0;
      events.sound('laugh', g.body.position);
      events.downed(g, true);
    }
  }

  /** Wakes the crew of a roof: a generator turning over is not quiet. */
  alarm(roof: Roof, events: GoonEvents): void {
    let any = false;
    for (const g of this.list) {
      if (g.roof === roof && g.mind === 'patrol') { g.mind = 'hunt'; g.lost = 0; g.notice = 1; any = true; }
    }
    if (any) events.sound('spotted', new THREE.Vector3(roof.x, roof.y, roof.z));
  }

  private walk(g: Goon, tx: number, tz: number, speed: number, dt: number): number {
    const p = g.body.position;
    const dx = tx - p.x;
    const dz = tz - p.z;
    const d = Math.hypot(dx, dz);
    const ease = Math.min(1, dt * 8);
    const go = d > 0.05 ? speed : 0;
    g.body.velocity.x += ((dx / (d || 1)) * go - g.body.velocity.x) * ease;
    g.body.velocity.z += ((dz / (d || 1)) * go - g.body.velocity.z) * ease;
    return d;
  }

  update(dt: number, time: number, prey: Prey, pace: number, harm: number, events: GoonEvents): void {
    let nearest: Goon | null = null;
    let least = 60;
    for (const g of this.list) {
      const p = g.body.position;
      const away = p.distanceTo(prey.position);
      g.figure.group.visible = away < 110;
      if (away > 110) continue;
      const dx = prey.position.x - p.x;
      const dz = prey.position.z - p.z;
      const flat = Math.hypot(dx, dz) || 0.001;
      const dy = prey.position.y - p.y;
      const bearing = Math.atan2(dx, dz);
      const pose = stand();
      let lookTo = g.facing;
      let turning = 5;
      let sees = false;

      if (this.awake(g)) {
        const inLight = (Math.sin(g.facing) * dx + Math.cos(g.facing) * dz) / flat > SIGHT_CONE;
        const hunting = this.hunting(g);
        const range = hunting ? 30 : SIGHT;
        if (away < range && Math.abs(dy) < (hunting ? 12 : 5) && (hunting || inLight || (flat < 3 && prey.grounded && Math.hypot(prey.velocity.x, prey.velocity.z) > 4))) {
          sees = this.city.solids.clear(p.x, p.y + 1.6, p.z, prey.position.x, prey.position.y + 1.2, prey.position.z) > 0.98;
        }
      }

      if (g.mind === 'patrol') {
        const [tx, tz] = this.corner(g, g.way);
        const pausing = g.timer > 0;
        g.timer = Math.max(0, g.timer - dt);
        if (!pausing && this.walk(g, tx, tz, WALK, dt) < 0.5) { g.way = (g.way + 1) % 4; g.timer = 1.6; }
        if (pausing) { this.walk(g, p.x, p.z, 0, dt); lookTo = g.facing + Math.sin(time * 1.7 + g.phase) * 0.9 * dt * 3; turning = 6; } else lookTo = Math.atan2(tx - p.x, tz - p.z);
        g.notice = clamp(g.notice + (sees ? dt * (away < 7 ? 3.4 : 1.7) * pace : -dt * 0.5), 0, 1);
        if (g.notice > 0.35) lookTo = bearing;
        if (g.notice >= 1) {
          events.sound('spotted', p);
          for (const other of this.list) if (other.roof === g.roof && other.mind === 'patrol') { other.mind = 'hunt'; other.lost = 0; other.shotIn = 0.7 + Math.random() * 0.8; }
          g.mind = 'hunt';
          g.lost = 0;
          g.shotIn = 0.8;
        }
      } else if (g.mind === 'hunt') {
        lookTo = bearing;
        turning = 9;
        g.lost = sees ? 0 : g.lost + dt;
        if (g.lost > 6) { g.mind = 'patrol'; g.notice = 0; g.timer = 0; }
        const inX = clamp(prey.position.x, g.roof.x - g.roof.hw + 0.8, g.roof.x + g.roof.hw - 0.8);
        const inZ = clamp(prey.position.z, g.roof.z - g.roof.hd + 0.8, g.roof.z + g.roof.hd - 0.8);
        const onRoof = Math.abs(dy) < 2.2 && Math.abs(inX - prey.position.x) + Math.abs(inZ - prey.position.z) < 1.5;
        if (g.kind === 'bruiser') {
          this.walk(g, inX, inZ, flat > 1.3 ? CHASE * pace : 0, dt);
          if (flat < 1.75 && Math.abs(dy) < 1.6) { g.mind = 'windup'; g.timer = 0.46 / pace; }
          // Out of reach on another roof: throw something.
          if (!onRoof && sees && away < 22) { g.shotIn -= dt * 0.45; if (g.shotIn <= 0) { g.shotIn = 1.8; this.fire(g, prey, 17, events); } }
        } else {
          if (onRoof && flat < 7) this.walk(g, p.x - dx, p.z - dz, 3.4, dt); else this.walk(g, p.x, p.z, 0, dt);
          if (sees) g.shotIn -= dt * pace;
          if (g.shotIn <= 0) { g.shotIn = 1.7; this.fire(g, prey, 25, events); }
        }
      } else if (g.mind === 'windup') {
        lookTo = bearing;
        this.walk(g, p.x, p.z, 0, dt);
        g.timer -= dt;
        if (g.timer <= 0) {
          events.sound('swing', p);
          if (flat < 2.1 && Math.abs(dy) < 1.7) events.hurt(0.17 * harm, p.x, p.z, 'goon');
          g.mind = 'recover';
          g.timer = 0.75 / pace;
        }
      } else if (g.mind === 'recover') {
        g.body.velocity.x *= Math.max(0, 1 - dt * 6);
        g.body.velocity.z *= Math.max(0, 1 - dt * 6);
        g.timer -= dt;
        if (g.timer <= 0) { g.mind = 'hunt'; g.lost = 0; }
      } else {
        g.timer += dt;
        g.body.velocity.x *= Math.max(0, 1 - dt * 5);
        g.body.velocity.z *= Math.max(0, 1 - dt * 5);
      }

      g.body.velocity.y -= 22 * dt;
      this.city.solids.move(g.body, dt);
      // They never step off their own roof.
      p.x = clamp(p.x, g.roof.x - g.roof.hw + 0.7, g.roof.x + g.roof.hw - 0.7);
      p.z = clamp(p.z, g.roof.z - g.roof.hd + 0.7, g.roof.z + g.roof.hd - 0.7);
      g.facing += turnTo(g.facing, lookTo) * Math.min(1, dt * turning);

      const speed = Math.hypot(g.body.velocity.x, g.body.velocity.z);
      g.phase += dt * (3 + speed * 1.6);
      if (this.awake(g) && speed > 0.3) stride(pose, g.phase, Math.min(1, speed / 5));
      pose.armR = 1.1; pose.elbowR = 0.35;
      if (g.mind === 'hunt' && g.kind === 'gunman') { pose.armR = 1.45; pose.armL = 1.2; pose.elbowR = 0.05; pose.elbowL = 0.3; }
      if (g.mind === 'windup') { pose.armL = -1.4; pose.elbowL = 1.8; pose.lean = -0.15; }
      if (g.mind === 'recover') { pose.armL = 1.7; pose.elbowL = 0.05; pose.lean = 0.4; }
      if (g.mind === 'laugh') {
        const down = clamp(g.timer - 1.6, 0, 1);
        pose.lean = 0.7 + Math.sin(g.timer * 15) * 0.12 * (1 - down * 0.7) + down * 0.8;
        pose.drop = 0.2 + down * 0.55; pose.kneeL = 0.9; pose.kneeR = 1; pose.legL = 0.5; pose.legR = 0.4; pose.armL = 1; pose.elbowL = 1.9; pose.armR = 0.9; pose.elbowR = 1.9;
      }
      if (g.mind === 'out') { pose.lean = -1.5; pose.drop = 0.8; pose.spreadL = 1.1; pose.spreadR = 0.8; pose.armR = 0; pose.legL = 0.2; pose.kneeR = 0.6; }
      g.figure.take(pose, dt, g.mind === 'windup' || g.mind === 'recover' ? 18 : 10);
      g.figure.group.position.copy(p);
      g.figure.group.rotation.y = g.facing;

      const lit = this.awake(g);
      g.cone.visible = lit;
      g.lens.visible = lit;
      if (lit) {
        const sway = Math.sin(time * 1.3 + g.corner) * 0.05;
        g.lens.position.set(-0.32, 1.32, 0.55);
        g.cone.position.copy(g.lens.position);
        g.cone.rotation.set(0.1 + sway, 0, 0);
        const hot = this.hunting(g);
        g.beam.color.value.setHex(hot ? 0xff7a5a : g.notice > 0.05 ? 0xffb45e : 0xffdf9e);
        g.beam.strength.value = hot ? 0.42 : 0.24;
        if (away < least) { least = away; nearest = g; }
      }
    }
    if (nearest) {
      const p = nearest.body.position;
      const s = Math.sin(nearest.facing);
      const c = Math.cos(nearest.facing);
      this.light.position.set(p.x + s * 0.7, p.y + 1.5, p.z + c * 0.7);
      this.light.target.position.set(p.x + s * 9, p.y + 0.3, p.z + c * 9);
      this.light.color.setHex(this.hunting(nearest) ? 0xff9a70 : 0xffe2ad);
      this.light.intensity = 90;
    } else this.light.intensity = 0;
    this.fly(dt, prey, harm, events);
  }

  private fire(g: Goon, prey: Prey, speed: number, events: GoonEvents): void {
    const shot = this.shots.find((s) => s.life <= 0);
    if (!shot) return;
    const p = g.body.position;
    shot.mesh.position.set(p.x + Math.sin(g.facing) * 0.9, p.y + 1.4, p.z + Math.cos(g.facing) * 0.9);
    this.scratch.copy(prey.position);
    this.scratch.y += 1;
    // A little ahead of a moving man, never all the way: keep moving and most shots pass behind.
    const lead = shot.mesh.position.distanceTo(this.scratch) / speed * 0.45;
    this.scratch.addScaledVector(prey.velocity, lead);
    shot.velocity.copy(this.scratch).sub(shot.mesh.position).normalize().multiplyScalar(speed);
    shot.mesh.lookAt(this.scratch);
    shot.life = 2.6;
    shot.mesh.visible = true;
    this.particles.burst(shot.mesh.position.x, shot.mesh.position.y, shot.mesh.position.z, 6, 3, 0.18, 0.25, 2.4, 1.4, 0.5);
    events.sound('shot', p);
  }

  private fly(dt: number, prey: Prey, harm: number, events: GoonEvents): void {
    for (const shot of this.shots) {
      if (shot.life <= 0) continue;
      const m = shot.mesh.position;
      const nx = m.x + shot.velocity.x * dt;
      const ny = m.y + shot.velocity.y * dt;
      const nz = m.z + shot.velocity.z * dt;
      shot.life -= dt;
      const blocked = this.city.solids.clear(m.x, m.y, m.z, nx, ny, nz) < 1;
      m.set(nx, ny, nz);
      this.scratch.copy(prey.position);
      this.scratch.y += 1;
      const near = this.scratch.distanceTo(m) < 0.85;
      if (near) events.hurt(0.12 * harm, m.x - shot.velocity.x, m.z - shot.velocity.z, 'shot');
      if (blocked || near) { shot.life = 0; this.particles.burst(m.x, m.y, m.z, 8, 4, 0.25, 0.16, 2, 1.2, 0.5); }
      shot.mesh.visible = shot.life > 0;
    }
  }
}
