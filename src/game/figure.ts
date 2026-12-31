// A jointed figure: torso, head, two arms and two legs that bend. The hero and
// every goon are built from this one, with their own parts and colours.
import * as THREE from 'three';
import { weld, type Part } from './shapes';

export interface FigureParts {
  torso: Part[]; head: Part[];
  upperArm: Part[]; foreArm: Part[];
  thigh: Part[]; shin: Part[];
}

export interface Pose {
  /** Whole body: lean forward, lean sideways, and drop of the hips. */
  lean: number; bank: number; drop: number;
  head: number;
  armL: number; armR: number;
  /** Arms out to the sides. */
  spreadL: number; spreadR: number;
  elbowL: number; elbowR: number;
  legL: number; legR: number;
  kneeL: number; kneeR: number;
}

export const HIP = 0.98;

export function stand(): Pose {
  return { lean: 0, bank: 0, drop: 0, head: 0, armL: 0.05, armR: 0.05, spreadL: 0.14, spreadR: 0.14, elbowL: 0.2, elbowR: 0.2, legL: 0, legR: 0, kneeL: 0.04, kneeR: 0.04 };
}

/** A run cycle. phase goes round, amount is 0 standing to 1 flat out. */
export function stride(pose: Pose, phase: number, amount: number): void {
  const swing = Math.sin(phase) * 0.95 * amount;
  pose.legL = swing;
  pose.legR = -swing;
  pose.kneeL = 0.1 + Math.max(0, Math.sin(phase + 2.2)) * 1.5 * amount;
  pose.kneeR = 0.1 + Math.max(0, Math.sin(phase + 2.2 + Math.PI)) * 1.5 * amount;
  pose.armL = -swing * 0.85;
  pose.armR = swing * 0.85;
  pose.elbowL = 0.25 + amount * 1.05;
  pose.elbowR = 0.25 + amount * 1.05;
  pose.lean = 0.24 * amount;
  pose.drop = Math.abs(Math.cos(phase)) * 0.06 * amount;
}

export class Figure {
  readonly group = new THREE.Group();
  /** Turns about the hips. Things worn on the back hang from here; its origin is the hips. */
  readonly body = new THREE.Group();
  readonly handR = new THREE.Group();
  readonly head: THREE.Mesh;
  readonly now: Pose = stand();
  private arms: THREE.Mesh[] = [];
  private fores: THREE.Mesh[] = [];
  private legs: THREE.Mesh[] = [];
  private shins: THREE.Mesh[] = [];

  constructor(parts: FigureParts, material: THREE.Material) {
    this.group.add(this.body);
    this.body.position.y = HIP;
    const mesh = (list: Part[], parent: THREE.Object3D, x: number, y: number, z: number): THREE.Mesh => {
      const m = new THREE.Mesh(weld(list), material);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    mesh(parts.torso, this.body, 0, 0, 0);
    this.head = mesh(parts.head, this.body, 0, 0.66, 0.02);
    for (const side of [1, -1]) {
      const arm = mesh(parts.upperArm, this.body, side * 0.29, 0.5, 0);
      const fore = mesh(parts.foreArm, arm, 0, -0.3, 0);
      const leg = mesh(parts.thigh, this.body, side * 0.12, -0.02, 0);
      const shin = mesh(parts.shin, leg, 0, -0.46, 0);
      this.arms.push(arm);
      this.fores.push(fore);
      this.legs.push(leg);
      this.shins.push(shin);
    }
    this.handR.position.set(0, -0.32, 0.02);
    this.fores[1].add(this.handR);
  }

  /** Moves towards a pose. rate is how fast, per second. */
  take(pose: Pose, dt: number, rate = 14): void {
    const t = 1 - Math.exp(-dt * rate);
    const n = this.now;
    n.lean += (pose.lean - n.lean) * t;
    n.bank += (pose.bank - n.bank) * t;
    n.drop += (pose.drop - n.drop) * t;
    n.head += (pose.head - n.head) * t;
    n.armL += (pose.armL - n.armL) * t;
    n.armR += (pose.armR - n.armR) * t;
    n.spreadL += (pose.spreadL - n.spreadL) * t;
    n.spreadR += (pose.spreadR - n.spreadR) * t;
    n.elbowL += (pose.elbowL - n.elbowL) * t;
    n.elbowR += (pose.elbowR - n.elbowR) * t;
    n.legL += (pose.legL - n.legL) * t;
    n.legR += (pose.legR - n.legR) * t;
    n.kneeL += (pose.kneeL - n.kneeL) * t;
    n.kneeR += (pose.kneeR - n.kneeR) * t;
    this.body.position.y = HIP - n.drop;
    this.body.rotation.set(n.lean, 0, n.bank);
    this.head.rotation.x = n.head;
    this.arms[0].rotation.set(-n.armL, 0, n.spreadL);
    this.arms[1].rotation.set(-n.armR, 0, -n.spreadR);
    this.fores[0].rotation.x = -n.elbowL;
    this.fores[1].rotation.x = -n.elbowR;
    this.legs[0].rotation.x = -n.legL;
    this.legs[1].rotation.x = -n.legR;
    this.shins[0].rotation.x = n.kneeL;
    this.shins[1].rotation.x = n.kneeR;
  }
}
