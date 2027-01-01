// The Joker's goons. They walk the roofs with torches. One that catches
// Batman in the light comes for him: bruisers close in and swing, gunmen keep
// their distance and fire slow, visible shots. One that never saw him coming
// goes down in a single blow. A doorman carries a steel door that stops
// anything from the front, so he has to be passed, dropped on, or shocked. Late
// crews ride down on parasols and go for the generator, not for him.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City, Roof } from './city';
import { canopy, CREAM, RUST } from './carnival';
import { Figure, stand, stride, type FigureParts } from './figure';
import type { Particles } from './particles';
import { clamp, turnTo, type Body } from './physics';
import { weld, type Part } from './shapes';
import { beam, type Beam } from './surfaces';
import { glowTexture, grainTexture } from './textures';

export type GoonKind = 'bruiser' | 'gunman' | 'doorman';
type Mind = 'patrol' | 'hunt' | 'windup' | 'charge' | 'recover' | 'laugh' | 'out' | 'dazed' | 'drop' | 'wreck' | 'away';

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
  /** One of the late crew: only there while a generator is warming up. */
  late: boolean;
  parasol: THREE.Mesh | null;
  door: THREE.Mesh | null;
}

export interface Prey {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  grounded: boolean;
}

export interface GoonEvents {
  hurt(amount: number, fromX: number, fromZ: number, what: string): boolean;
  sound(name: 'spotted' | 'swing' | 'shot' | 'ko' | 'laugh' | 'thud' | 'clang' | 'chute', at: THREE.Vector3): void;
  downed(goon: Goon, silent: boolean): void;
  /** A blow stopped by a doorman's door. */
  blocked(goon: Goon): void;
  /** One of the late crew struck the generator. */
  wrecked(goon: Goon): void;
}

interface Shot { mesh: THREE.Mesh; velocity: THREE.Vector3; life: number }

const SIGHT = 17;
const SIGHT_CONE = Math.cos(0.62);
const WALK = 2.1;
const CHASE = 5.4;
/** How fast a doorman comes on behind his door. */
const RUSH = 12.5;
/** How near the generator the late crew has to be to strike it. */
const WRECK_REACH = 3.3;

const box = new THREE.BoxGeometry(1, 1, 1);
const ball = new THREE.SphereGeometry(1, 12, 9);
const capsule = new THREE.CapsuleGeometry(1, 1, 3, 10);
const tube = new THREE.CylinderGeometry(1, 1, 1, 9);

/** The doorman: a barrel of a man in a waistcoat and a bowler, with a moustache to match. */
function doormanParts(): FigureParts {
  const cloth = 0x7a3a24;
  const vest = 0xc9a45c;
  const skin = 0xb98363;
  const black = 0x1b1a1e;
  return {
    torso: [
      { geometry: capsule, color: 0xd9cfb8, at: [0, 0.32, 0], scale: [0.31, 0.2, 0.24] },
      { geometry: ball, color: vest, at: [0, 0.22, 0.05], scale: [0.31, 0.3, 0.26] },
      { geometry: box, color: cloth, at: [0, -0.04, 0], scale: [0.5, 0.2, 0.36] },
      { geometry: tube, color: black, at: [0, 0.07, 0.02], scale: [0.31, 0.06, 0.26] },
      { geometry: box, color: 0x9c2f2a, at: [0, 0.53, 0.2], scale: [0.16, 0.07, 0.05] },
    ],
    head: [
      { geometry: ball, color: skin, at: [0, 0.07, 0], scale: [0.135, 0.15, 0.14] },
      { geometry: box, color: black, at: [0, 0.025, 0.135], scale: [0.17, 0.035, 0.03] },
      { geometry: ball, color: skin, at: [0, 0.065, 0.14], scale: [0.03, 0.035, 0.03] },
      { geometry: tube, color: black, at: [0, 0.15, 0], scale: [0.21, 0.02, 0.21] },
      { geometry: ball, color: black, at: [0, 0.17, 0], scale: [0.145, 0.13, 0.145] },
      { geometry: tube, color: skin, at: [0, -0.06, 0], scale: [0.08, 0.1, 0.08] },
    ],
    upperArm: [{ geometry: capsule, color: 0xd9cfb8, at: [0, -0.14, 0], scale: [0.105, 0.12, 0.105] }],
    foreArm: [{ geometry: capsule, color: skin, at: [0, -0.12, 0], scale: [0.085, 0.1, 0.085] }, { geometry: ball, color: skin, at: [0, -0.3, 0], scale: [0.075, 0.08, 0.075] }],
    thigh: [{ geometry: capsule, color: cloth, at: [0, -0.2, 0], scale: [0.13, 0.17, 0.13] }],
    shin: [{ geometry: capsule, color: cloth, at: [0, -0.2, 0], scale: [0.1, 0.16, 0.1] }, { geometry: ball, color: black, at: [0, -0.44, 0.05], scale: [0.09, 0.06, 0.16] }],
  };
}

function goonParts(kind: GoonKind): FigureParts {
  if (kind === 'doorman') return doormanParts();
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
    const slab = weld([
      { geometry: box, color: 0x7f8891, at: [0, 0, 0], scale: [1.05, 1.75, 0.07] },
      { geometry: box, color: 0x59616a, at: [0, 0.42, 0.045], scale: [0.8, 0.6, 0.03] },
      { geometry: box, color: 0x59616a, at: [0, -0.4, 0.045], scale: [0.8, 0.6, 0.03] },
      { geometry: ball, color: 0xc9a45c, at: [0.4, 0, 0.08], scale: [0.06, 0.06, 0.06] },
      { geometry: box, color: 0xb8482a, at: [0, 0.8, 0.045], scale: [0.9, 0.09, 0.03] },
    ]);
    const steel = new THREE.MeshStandardMaterial({ map: grainTexture(kit, 'metal'), bumpMap: grainTexture(kit, 'metal'), bumpScale: 1.5, vertexColors: true, roughness: 0.42, metalness: 0.65, envMapIntensity: 2.5 });
    const shade = canopy(1.5, 0.6, RUST, CREAM);
    const canvas = new THREE.MeshStandardMaterial({ map: cloth, vertexColors: true, roughness: 0.75, side: THREE.DoubleSide, envMapIntensity: 2 });
    // One torch in the crowd really lights the roof: the nearest.
    this.light = new THREE.SpotLight(0xffe2ad, 0, 26, 0.42, 0.6, 1.2);
    scene.add(this.light, this.light.target);

    const add = (kind: GoonKind, roof: Roof, corner: number, late = false) => {
      const figure = new Figure(goonParts(kind), suits);
      if (kind === 'bruiser') figure.group.scale.setScalar(1.1);
      let door: THREE.Mesh | null = null;
      if (kind === 'doorman') {
        figure.group.scale.setScalar(1.16);
        door = new THREE.Mesh(slab, steel);
        door.castShadow = true;
        door.receiveShadow = true;
        figure.group.add(door);
      }
      let parasol: THREE.Mesh | null = null;
      if (late) {
        parasol = new THREE.Mesh(shade, canvas);
        parasol.position.y = 3.1;
        parasol.castShadow = true;
        figure.group.add(parasol);
      }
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
        kind, roof, figure, corner, way: corner % 2 === 0 ? 1 : -1, mind: 'patrol', facing: 0, notice: 0, timer: 0, lost: 0, health: 1, phase: Math.random() * 6, cone: light, beam: shaft, lens, shotIn: 1, late, parasol, door,
        body: { position: new THREE.Vector3(), velocity: new THREE.Vector3(), radius: 0.42, height: 1.85, grounded: true },
      });
    };
    // Two at the first generator, three at the second, four at the third, and a few on the roofs between.
    city.generators.forEach((roof, i) => {
      const crews: GoonKind[][] = [['bruiser', 'bruiser'], ['bruiser', 'gunman', 'bruiser'], ['gunman', 'doorman', 'gunman', 'bruiser']];
      crews[i].forEach((kind, k) => add(kind, roof, k));
    });
    const between: Array<[number, number, GoonKind]> = [
      [-2, 1, 'bruiser'], [0, 2, 'bruiser'],
      [0, 3, 'gunman'], [2, 3, 'bruiser'], [0, 4, 'doorman'], [0, 4, 'gunman'], [-2, 5, 'bruiser'],
      [-2, 6, 'gunman'], [1, 6, 'gunman'], [2, 7, 'doorman'], [2, 7, 'gunman'], [-1, 8, 'bruiser'], [-1, 8, 'doorman'],
      [0, 9, 'gunman'], [1, 9, 'bruiser'],
    ];
    for (const [col, row, kind] of between) {
      const roof = city.roofs.find((r) => r.use === 'plain' && Math.round(r.x / 34) === col && r.district === (row < 3 ? 0 : row < 6 ? 1 : row < 9 ? 2 : 3) && Math.abs(r.z + row * 34 + Math.floor(row / 3) * 12) < 1);
      if (roof) add(kind, roof, this.list.some((g) => g.roof === roof) ? 2 : 0);
    }
    // The late crew, used again at each generator.
    const late: GoonKind[] = ['bruiser', 'bruiser', 'bruiser', 'doorman', 'doorman', 'gunman', 'gunman'];
    late.forEach((kind, i) => add(kind, city.generators[0], i, true));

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
      g.mind = g.late ? 'away' : 'patrol';
      g.way = g.corner % 4;
      g.notice = 0;
      g.timer = 0;
      g.lost = 0;
      g.shotIn = 1;
      g.health = g.kind === 'gunman' ? 1 : 2;
      g.facing = 0;
      g.figure.group.visible = !g.late;
      if (g.parasol) g.parasol.visible = false;
    }
    for (const shot of this.shots) { shot.life = 0; shot.mesh.visible = false; }
  }

  private corner(g: Goon, index: number): [number, number] {
    const sx = index === 0 || index === 3 ? -1 : 1;
    const sz = index < 2 ? 1 : -1;
    return [g.roof.x + sx * (g.roof.hw - 1.9), g.roof.z + sz * (g.roof.hd - 1.9)];
  }

  awake(g: Goon): boolean { return g.mind !== 'out' && g.mind !== 'laugh' && g.mind !== 'away'; }

  hunting(g: Goon): boolean { return g.mind === 'hunt' || g.mind === 'windup' || g.mind === 'charge' || g.mind === 'recover'; }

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

  /** True while a blow from this side would meet a doorman's door. */
  guarded(g: Goon, fromX: number, fromZ: number): boolean {
    if (g.kind !== 'doorman' || g.mind === 'dazed' || g.mind === 'recover' || g.mind === 'drop') return false;
    const dx = fromX - g.body.position.x;
    const dz = fromZ - g.body.position.z;
    return (Math.sin(g.facing) * dx + Math.cos(g.facing) * dz) / (Math.hypot(dx, dz) || 1) > 0.25;
  }

  /** A blow, a thrown batarang or a landing. A force of 2 comes from above and goes over any door. False when it was stopped. */
  hit(g: Goon, force: number, fromX: number, fromZ: number, events: GoonEvents): boolean {
    if (!this.awake(g)) return false;
    const p = g.body.position;
    if (force < 2 && this.guarded(g, fromX, fromZ)) {
      this.particles.burst(p.x + Math.sin(g.facing) * 0.8, p.y + 1.2, p.z + Math.cos(g.facing) * 0.8, 14, 7, 0.3, 0.13, 2.4, 2, 1.2, -9);
      events.sound('clang', p);
      events.blocked(g);
      if (g.mind === 'patrol' || g.mind === 'wreck') { g.mind = 'hunt'; g.lost = 0; g.notice = 1; }
      return false;
    }
    const silent = !this.hunting(g) && g.mind !== 'drop' && g.mind !== 'wreck';
    g.health -= silent || g.mind === 'drop' ? 9 : force;
    if (g.parasol) g.parasol.visible = false;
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
    return true;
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

  /** The pulse: torches die, doors drop and shots go out. How many it caught. */
  daze(at: THREE.Vector3, reach: number): number {
    let caught = 0;
    for (const g of this.list) {
      if (!this.awake(g) || g.body.position.distanceTo(at) > reach) continue;
      g.mind = 'dazed';
      g.timer = g.kind === 'doorman' ? 3.2 : 4;
      g.notice = 0;
      g.lost = 0;
      if (g.parasol) g.parasol.visible = false;
      this.particles.burst(g.body.position.x, g.body.position.y + 1.4, g.body.position.z, 12, 4, 0.5, 0.15, 0.5, 1.1, 2.4);
      caught += 1;
    }
    for (const shot of this.shots) if (shot.life > 0 && shot.mesh.position.distanceTo(at) < reach) { shot.life = 0; shot.mesh.visible = false; }
    return caught;
  }

  /** A whirligig has him in its light: every crew near him comes awake. */
  rouse(at: THREE.Vector3, reach: number): void {
    for (const g of this.list) {
      if (g.mind !== 'patrol' || g.body.position.distanceTo(at) > reach) continue;
      g.mind = 'hunt';
      g.lost = 0;
      g.notice = 1;
      g.shotIn = 0.9 + Math.random();
    }
  }

  /** Sends the late crew down on a roof under their parasols. */
  send(roof: Roof, kinds: GoonKind[], events: GoonEvents): void {
    kinds.forEach((kind, i) => {
      const g = this.list.find((m) => m.late && m.kind === kind && (m.mind === 'away' || m.mind === 'out' || m.mind === 'laugh'));
      if (!g) return;
      g.roof = roof;
      const angle = (i / kinds.length) * Math.PI * 2 + 0.6;
      g.body.position.set(roof.x + Math.cos(angle) * (roof.hw - 2.4), roof.y + 13 + i * 3.4, roof.z + Math.sin(angle) * (roof.hd - 2.4));
      g.body.velocity.set(0, 0, 0);
      g.body.grounded = false;
      g.mind = 'drop';
      g.notice = 0;
      g.lost = 0;
      g.timer = 0;
      g.shotIn = 1.4;
      g.health = kind === 'gunman' ? 1 : 2;
      g.facing = Math.atan2(roof.x - g.body.position.x, roof.z - g.body.position.z);
      if (g.parasol) g.parasol.visible = true;
      events.sound('chute', g.body.position);
    });
  }

  /** The late crew still on its feet. */
  get lateLeft(): number { return this.list.filter((g) => g.late && this.awake(g)).length; }

  /** Whoever is left of the late crew gives up when the lights come on. */
  scatter(): void {
    for (const g of this.list) if (g.late && this.awake(g)) { g.mind = 'dazed'; g.timer = 5; g.notice = 0; }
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
      if (g.mind === 'away') { g.figure.group.visible = false; continue; }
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

      if (this.awake(g) && g.mind !== 'dazed' && g.mind !== 'drop') {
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
        if (g.late && (g.lost > 1.5 || away > 13)) { g.mind = 'wreck'; g.timer = 0.6; }
        else if (g.lost > 6) { g.mind = 'patrol'; g.notice = 0; g.timer = 0; }
        const inX = clamp(prey.position.x, g.roof.x - g.roof.hw + 0.8, g.roof.x + g.roof.hw - 0.8);
        const inZ = clamp(prey.position.z, g.roof.z - g.roof.hd + 0.8, g.roof.z + g.roof.hd - 0.8);
        const onRoof = Math.abs(dy) < 2.2 && Math.abs(inX - prey.position.x) + Math.abs(inZ - prey.position.z) < 1.5;
        if (g.kind === 'bruiser') {
          this.walk(g, inX, inZ, flat > 1.3 ? CHASE * pace : 0, dt);
          if (flat < 1.75 && Math.abs(dy) < 1.6) { g.mind = 'windup'; g.timer = 0.46 / pace; }
          // Out of reach on another roof: throw something.
          if (!onRoof && sees && away < 22) { g.shotIn -= dt * 0.45; if (g.shotIn <= 0) { g.shotIn = 1.8; this.fire(g, prey, 17, events); } }
        } else if (g.kind === 'doorman') {
          // Walks him down behind the door, stops, and comes on in one rush.
          this.walk(g, inX, inZ, flat > 3 ? 3.5 * pace : 0, dt);
          turning = 4.5;
          if (onRoof && flat < 7.5 && sees) { g.mind = 'windup'; g.timer = 0.75 / pace; }
        } else {
          if (onRoof && flat < 7) this.walk(g, p.x - dx, p.z - dz, 3.4, dt); else this.walk(g, p.x, p.z, 0, dt);
          if (sees) g.shotIn -= dt * pace;
          if (g.shotIn <= 0) { g.shotIn = 1.7; this.fire(g, prey, 25, events); }
        }
      } else if (g.mind === 'windup') {
        lookTo = bearing;
        this.walk(g, p.x, p.z, 0, dt);
        g.timer -= dt;
        if (g.timer <= 0 && g.kind === 'doorman') {
          events.sound('swing', p);
          g.mind = 'charge';
          g.timer = 0.62;
          g.facing = bearing;
          g.body.velocity.set((dx / flat) * RUSH * pace, 0, (dz / flat) * RUSH * pace);
        } else if (g.timer <= 0) {
          events.sound('swing', p);
          if (flat < 2.1 && Math.abs(dy) < 1.7) events.hurt(0.17 * harm, p.x, p.z, 'goon');
          g.mind = 'recover';
          g.timer = 0.75 / pace;
        }
      } else if (g.mind === 'charge') {
        // Straight on: he cannot turn until he has stopped, and then his back is open.
        g.timer -= dt;
        g.body.velocity.x = Math.sin(g.facing) * RUSH * pace;
        g.body.velocity.z = Math.cos(g.facing) * RUSH * pace;
        if (flat < 1.45 && Math.abs(dy) < 1.7 && events.hurt(0.2 * harm, p.x, p.z, 'door')) g.timer = 0;
        if (g.timer <= 0) { g.mind = 'recover'; g.timer = 1.6 / pace; }
      } else if (g.mind === 'dazed') {
        this.walk(g, p.x, p.z, 0, dt);
        g.timer -= dt;
        if (Math.random() < dt * 9) this.particles.emit({ x: p.x, y: p.y + 2, z: p.z, vx: (Math.random() - 0.5) * 3, vy: 1.5, vz: (Math.random() - 0.5) * 3, life: 0.35, size: 0.12, r: 0.5, g: 1.1, b: 2.4 });
        if (g.timer <= 0) { g.mind = 'hunt'; g.lost = 0; g.shotIn = 0.8; }
      } else if (g.mind === 'drop') {
        lookTo = Math.atan2(g.roof.x - p.x, g.roof.z - p.z);
        g.body.velocity.set(Math.sin(time * 1.2 + g.phase) * 0.7, -4.6, Math.cos(time * 1.2 + g.phase) * 0.7);
        if (g.body.grounded) { g.mind = 'wreck'; g.timer = 0.5; if (g.parasol) g.parasol.visible = false; events.sound('thud', p); }
      } else if (g.mind === 'wreck') {
        const gx = g.roof.x - p.x;
        const gz = g.roof.z - p.z;
        lookTo = Math.atan2(gx, gz);
        turning = 8;
        const there = Math.hypot(gx, gz) < WRECK_REACH;
        this.walk(g, g.roof.x, g.roof.z, there ? 0 : 3.6 * pace, dt);
        if (there) {
          g.timer -= dt;
          if (g.timer <= 0) { g.timer = 1.25; this.particles.burst(p.x + Math.sin(lookTo) * 1.2, p.y + 1.3, p.z + Math.cos(lookTo) * 1.2, 16, 7, 0.4, 0.18, 2.6, 1.7, 0.6, -9); events.sound('thud', p); events.wrecked(g); }
        }
        if (sees && flat < 6.5 && Math.abs(dy) < 2.2) { g.mind = 'hunt'; g.lost = 0; }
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

      if (g.mind !== 'drop') g.body.velocity.y -= 22 * dt;
      this.city.solids.move(g.body, dt);
      // They never step off their own roof.
      p.x = clamp(p.x, g.roof.x - g.roof.hw + 0.7, g.roof.x + g.roof.hw - 0.7);
      p.z = clamp(p.z, g.roof.z - g.roof.hd + 0.7, g.roof.z + g.roof.hd - 0.7);
      g.facing += turnTo(g.facing, lookTo) * Math.min(1, dt * turning);

      const lit = this.awake(g);
      const speed = Math.hypot(g.body.velocity.x, g.body.velocity.z);
      g.phase += dt * (3 + speed * 1.6);
      if (this.awake(g) && speed > 0.3) stride(pose, g.phase, Math.min(1, speed / 5));
      pose.armR = 1.1; pose.elbowR = 0.35;
      if (g.mind === 'hunt' && g.kind === 'gunman') { pose.armR = 1.45; pose.armL = 1.2; pose.elbowR = 0.05; pose.elbowL = 0.3; }
      if (g.kind === 'doorman') {
        // Both hands on the door; down at his side when he is open.
        const up = g.mind !== 'recover' && g.mind !== 'dazed' && lit;
        pose.armL = up ? 1.25 : 0.2; pose.elbowL = up ? 0.6 : 0.2;
        if (g.mind === 'charge') pose.lean = 0.42;
        if (g.door) {
          g.door.visible = lit;
          const ease = Math.min(1, dt * 11);
          const back = g.mind === 'windup' ? 0.42 : g.mind === 'charge' ? 0.85 : 0.68;
          g.door.position.x += ((up ? 0.04 : 0.72) - g.door.position.x) * ease;
          g.door.position.y += ((up ? 1.0 : 0.86) - g.door.position.y) * ease;
          g.door.position.z += ((up ? back : 0.1) - g.door.position.z) * ease;
          g.door.rotation.y += ((up ? 0 : 1.3) - g.door.rotation.y) * ease;
          g.door.rotation.x += ((g.mind === 'charge' ? 0.2 : 0) - g.door.rotation.x) * ease;
        }
      } else if (g.mind === 'windup') { pose.armL = -1.4; pose.elbowL = 1.8; pose.lean = -0.15; }
      else if (g.mind === 'recover') { pose.armL = 1.7; pose.elbowL = 0.05; pose.lean = 0.4; }
      if (g.mind === 'dazed') { pose.lean = 0.35 + Math.sin(time * 6 + g.phase) * 0.14; pose.bank = Math.sin(time * 4.3 + g.phase) * 0.2; pose.head = 0.5; pose.armL = 0.5; pose.elbowL = 1.5; pose.kneeL = 0.5; pose.kneeR = 0.4; pose.drop = 0.1; }
      if (g.mind === 'drop') { pose.armL = 2.9; pose.armR = 2.9; pose.elbowL = 0.1; pose.elbowR = 0.1; pose.legL = 0.3; pose.kneeL = 0.7; pose.kneeR = 0.3; }
      if (g.mind === 'wreck' && speed < 0.6) { const blow = Math.max(0, 1 - g.timer * 1.6); pose.armL = -1.2 + blow * 3; pose.armR = -1.2 + blow * 3; pose.elbowL = 0.7; pose.elbowR = 0.7; pose.lean = blow * 0.5; }
      if (g.mind === 'laugh') {
        const down = clamp(g.timer - 1.6, 0, 1);
        pose.lean = 0.7 + Math.sin(g.timer * 15) * 0.12 * (1 - down * 0.7) + down * 0.8;
        pose.drop = 0.2 + down * 0.55; pose.kneeL = 0.9; pose.kneeR = 1; pose.legL = 0.5; pose.legR = 0.4; pose.armL = 1; pose.elbowL = 1.9; pose.armR = 0.9; pose.elbowR = 1.9;
      }
      if (g.mind === 'out') { pose.lean = -1.5; pose.drop = 0.8; pose.spreadL = 1.1; pose.spreadR = 0.8; pose.armR = 0; pose.legL = 0.2; pose.kneeR = 0.6; }
      // Everybody breathes, and everybody's head follows what they have half seen.
      if (lit) pose.lean += Math.sin(time * 2.1 + g.corner * 2 + g.roof.x) * 0.018;
      const glance = lit && g.mind !== 'dazed' && (g.notice > 0.05 || this.hunting(g)) ? clamp(turnTo(g.facing, bearing), -1, 1) : g.mind === 'patrol' && speed < 0.4 ? Math.sin(time * 0.9 + g.roof.z) * 0.6 : 0;
      g.figure.head.rotation.y += (glance - g.figure.head.rotation.y) * Math.min(1, dt * 7);
      if (lit && away < 26 && Math.sin(time * 2.1 + g.corner * 2 + g.roof.x) > 0.9 && Math.random() < dt * 14) this.particles.emit({ x: p.x + Math.sin(g.facing) * 0.35, y: p.y + 1.72, z: p.z + Math.cos(g.facing) * 0.35, vx: Math.sin(g.facing) * 0.5, vy: 0.25, vz: Math.cos(g.facing) * 0.5, life: 0.9, size: 0.34, r: 0.1, g: 0.12, b: 0.16 });
      g.figure.take(pose, dt, g.mind === 'windup' || g.mind === 'recover' ? 18 : 10);
      g.figure.group.position.copy(p);
      g.figure.group.rotation.y = g.facing;

      const torch = lit && g.mind !== 'dazed' && g.mind !== 'drop';
      g.cone.visible = torch;
      g.lens.visible = torch;
      if (torch) {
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
