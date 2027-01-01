// Batman: the armoured figure, the cape that hangs, streams and opens into
// wings, and the line he swings from.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Figure, stand, stride } from './figure';
import type { Part } from './shapes';
import { emblemTexture, glowTexture, grainTexture } from './textures';

export type HeroMode = 'ground' | 'air' | 'glide' | 'reel' | 'crank' | 'down';

export interface HeroView {
  mode: HeroMode;
  /** Ground speed as a share of a full run. */
  run: number;
  /** Turn rate, -1 to 1, for the bank in a glide. */
  bank: number;
  /** 0 level, 1 a full dive. */
  dive: number;
  rising: boolean;
  dash: boolean;
  /** 1 as a blow or a throw starts, falling to 0. */
  strike: number;
  hurt: number;
  time: number;
}

const COLUMNS = 14;
const ROWS = 9;

export interface Hero {
  group: THREE.Group;
  figure: Figure;
  /** Where the line leaves the hand, in the world. Read after update. */
  hand: THREE.Vector3;
  update(dt: number, view: HeroView): void;
  /** Draws the line from the hand to a point, or hides it. */
  line(to: THREE.Vector3 | null): void;
  /** Puts the dark patch under him on whatever he is above. */
  shade(floor: number): void;
}

export function buildHero(kit: Kit, scene: THREE.Scene): Hero {
  const cloth = grainTexture(kit, 'cloth');
  cloth.repeat.set(3, 3);
  const suit = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 1.4, vertexColors: true, roughness: 0.58, metalness: 0.22, envMapIntensity: 3 });
  const capsule = new THREE.CapsuleGeometry(1, 1, 4, 12);
  const ball = new THREE.SphereGeometry(1, 16, 12);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const cone = new THREE.ConeGeometry(1, 1, 8);
  const tube = new THREE.CylinderGeometry(1, 0.82, 1, 10);
  const GREY = 0x565d68;
  const BLACK = 0x15181f;
  const GOLD = 0xc99526;
  const SKIN = 0xc48f70;
  const torso: Part[] = [
    { geometry: capsule, color: GREY, at: [0, 0.4, 0], scale: [0.235, 0.17, 0.16] },
    { geometry: capsule, color: GREY, at: [0, 0.14, 0], scale: [0.185, 0.15, 0.135] },
    { geometry: ball, color: GREY, at: [0.1, 0.42, 0.09], scale: [0.13, 0.11, 0.09] },
    { geometry: ball, color: GREY, at: [-0.1, 0.42, 0.09], scale: [0.13, 0.11, 0.09] },
    { geometry: ball, color: BLACK, at: [0, -0.03, 0], scale: [0.2, 0.13, 0.15] },
    { geometry: tube, color: GOLD, at: [0, 0.07, 0], scale: [0.2, 0.07, 0.155] },
    { geometry: box, color: GOLD, at: [0, 0.07, 0.155], scale: [0.1, 0.09, 0.03] },
    { geometry: ball, color: BLACK, at: [0, 0.54, -0.04], scale: [0.27, 0.11, 0.16] },
  ];
  for (const x of [-0.13, -0.075, 0.075, 0.13]) torso.push({ geometry: box, color: GOLD, at: [x, 0.07, 0.135], scale: [0.035, 0.08, 0.05] });
  const head: Part[] = [
    { geometry: ball, color: BLACK, at: [0, 0.1, 0], scale: [0.115, 0.15, 0.13] },
    { geometry: ball, color: SKIN, at: [0, 0.025, 0.042], scale: [0.083, 0.075, 0.09] },
    { geometry: tube, color: BLACK, at: [0, -0.05, -0.02], scale: [0.09, 0.12, 0.09] },
    { geometry: cone, color: BLACK, at: [0.075, 0.27, 0], turn: [0, 0, -0.08], scale: [0.034, 0.2, 0.05] },
    { geometry: cone, color: BLACK, at: [-0.075, 0.27, 0], turn: [0, 0, 0.08], scale: [0.034, 0.2, 0.05] },
    { geometry: cone, color: BLACK, at: [0, 0.085, 0.135], turn: [1.9, 0, 0], scale: [0.02, 0.08, 0.02] },
  ];
  const figure = new Figure({
    torso, head,
    upperArm: [{ geometry: ball, color: GREY, at: [0, 0, 0], scale: [0.1, 0.1, 0.1] }, { geometry: capsule, color: GREY, at: [0, -0.15, 0], scale: [0.07, 0.11, 0.07] }],
    foreArm: [
      { geometry: capsule, color: BLACK, at: [0, -0.13, 0], scale: [0.062, 0.1, 0.062] },
      { geometry: ball, color: BLACK, at: [0, -0.3, 0.01], scale: [0.06, 0.07, 0.065] },
      { geometry: cone, color: BLACK, at: [0, -0.08, -0.08], turn: [-0.8, 0, 0], scale: [0.02, 0.12, 0.035] },
      { geometry: cone, color: BLACK, at: [0, -0.16, -0.08], turn: [-0.8, 0, 0], scale: [0.02, 0.12, 0.035] },
    ],
    thigh: [{ geometry: capsule, color: GREY, at: [0, -0.2, 0], scale: [0.1, 0.17, 0.1] }],
    shin: [
      { geometry: capsule, color: BLACK, at: [0, -0.18, 0], scale: [0.078, 0.16, 0.08] },
      { geometry: ball, color: BLACK, at: [0, -0.44, 0.05], scale: [0.075, 0.06, 0.14] },
    ],
  }, suit);
  const eyes = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe8f2ff, emissiveIntensity: 2.2 }));
  for (const side of [-1, 1]) {
    const eye = eyes.clone();
    eye.position.set(side * 0.045, 0.115, 0.115);
    eye.scale.set(1.2, 0.6, 0.6);
    figure.head.add(eye);
  }
  const emblem = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshStandardMaterial({ map: emblemTexture(kit), transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -4 }));
  emblem.position.set(0, 0.43, 0.186);
  figure.body.add(emblem);

  // The cape: a sheet worked out afresh every frame.
  const capeGeometry = new THREE.PlaneGeometry(1, 1, COLUMNS, ROWS);
  const capeMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1e29, map: cloth, bumpMap: cloth, bumpScale: 1, roughness: 0.74, metalness: 0.05, side: THREE.DoubleSide, envMapIntensity: 3 });
  const cape = new THREE.Mesh(capeGeometry, capeMaterial);
  cape.castShadow = true;
  cape.frustumCulled = false;
  figure.body.add(cape);
  const points = capeGeometry.attributes.position;
  let open = 0;
  let flow = 0;
  const shapeCape = (time: number, dive: number) => {
    for (let r = 0; r <= ROWS; r += 1) {
      const v = r / ROWS;
      for (let c = 0; c <= COLUMNS; c += 1) {
        const u = (c / COLUMNS) * 2 - 1;
        const side = Math.abs(u);
        const ripple = Math.sin(time * 7 + v * 5 + u * 2.4) * 0.05 * v * (0.4 + flow);
        // Hanging from the shoulders, folded round the back.
        const hx = u * (0.24 + v * 0.3);
        const hy = 0.56 - v * (1.42 - flow * 0.35);
        const hz = -0.13 - Math.cos(u * 1.5) * 0.09 - v * (0.1 + flow * 0.95) + ripple + Math.cos(u * 9) * 0.035 * v;
        // Open wings: scalloped along the trailing edge, bowed by the air.
        const scallop = 0.72 + 0.28 * Math.abs(Math.cos(u * Math.PI * 1.5));
        const reach = 1.9 * (1 - dive * 0.42);
        const wx = u * reach * (1 - v * 0.12);
        const wy = 0.62 - side * side * 0.16 - v * 1.55 * scallop * (1 - side * 0.32);
        const wz = -0.12 - (1 - side) * 0.2 * v + side * 0.02 + Math.sin(time * 17 + side * 6 + v * 4) * 0.03 * v;
        points.setXYZ(r * (COLUMNS + 1) + c, hx + (wx - hx) * open, hy + (wy - hy) * open, hz + (wz - hz) * open);
      }
    }
    points.needsUpdate = true;
    capeGeometry.computeVertexNormals();
  };

  const group = figure.group;
  scene.add(group);

  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 5).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0x9aa4b2, map: cloth, emissive: 0x6f8fc0, emissiveIntensity: 0.7, roughness: 0.4, metalness: 0.7 }));
  rope.visible = false;
  rope.frustumCulled = false;
  scene.add(rope);

  const patch = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x000000, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  scene.add(patch);

  const hand = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const along = new THREE.Vector3();
  let phase = 0;

  return {
    group, figure, hand,
    update(dt, view) {
      const time = view.time;
      const fresh = stand();
      phase += dt * (4 + view.run * 10);
      let rate = 14;
      let openTo = 0;
      let flowTo = view.run * 0.7;
      if (view.mode === 'ground') {
        fresh.lean = 0.04 + Math.sin(time * 1.6) * 0.012;
        fresh.drop = 0.03;
        if (view.run > 0.05) stride(fresh, phase, view.run);
      } else if (view.mode === 'air') {
        fresh.lean = view.rising ? 0.15 : 0.3;
        fresh.legL = 0.9; fresh.kneeL = 1.3; fresh.legR = -0.25; fresh.kneeR = 0.6;
        fresh.spreadL = 0.8; fresh.spreadR = 0.8; fresh.elbowL = 0.6; fresh.elbowR = 0.6;
        flowTo = view.rising ? 0.2 : 1;
      } else if (view.mode === 'glide') {
        fresh.lean = 1.28 + view.dive * 0.42;
        fresh.bank = -view.bank * 0.55;
        fresh.head = -0.75;
        fresh.spreadL = 1.42 - view.dive * 0.5; fresh.spreadR = 1.42 - view.dive * 0.5;
        fresh.elbowL = 0.05; fresh.elbowR = 0.05; fresh.armL = 0.15; fresh.armR = 0.15;
        fresh.legL = -0.12; fresh.legR = -0.2; fresh.kneeL = 0.12; fresh.kneeR = 0.2;
        openTo = 1;
        rate = 10;
      } else if (view.mode === 'reel') {
        fresh.lean = 0.5; fresh.armR = 2.9; fresh.elbowR = 0.05; fresh.spreadR = 0.05; fresh.spreadL = 0.5;
        fresh.legL = 0.5; fresh.kneeL = 1.1; fresh.legR = -0.3; fresh.kneeR = 0.5; fresh.head = -0.4;
        flowTo = 1.1;
      } else if (view.mode === 'crank') {
        fresh.lean = 0.42; fresh.drop = 0.12; fresh.kneeL = 0.5; fresh.kneeR = 0.5; fresh.legL = 0.45; fresh.legR = 0.15;
        fresh.armL = 1.25 + Math.sin(time * 9) * 0.3; fresh.armR = 1.25 + Math.cos(time * 9) * 0.3; fresh.elbowL = 0.5; fresh.elbowR = 0.5;
      } else {
        fresh.lean = 1.45; fresh.drop = 0.72; fresh.legL = -0.2; fresh.kneeL = 0.5; fresh.spreadL = 1; fresh.spreadR = 0.7;
        rate = 6;
      }
      if (view.dash) { fresh.lean = 0.9; fresh.drop = 0.35; fresh.kneeL = 1.4; fresh.legL = 1.1; flowTo = 1.3; }
      if (view.strike > 0 && view.mode !== 'glide') { fresh.armR = 1.65; fresh.elbowR = 0.05; fresh.armL = -0.4; fresh.lean += 0.25; fresh.legL = 0.6; rate = 26; }
      if (view.hurt > 0.5) { fresh.lean -= 0.4; fresh.head = 0.3; }
      figure.take(fresh, dt, rate);
      open += (openTo - open) * (1 - Math.exp(-dt * 11));
      flow += (flowTo - flow) * (1 - Math.exp(-dt * 6));
      shapeCape(time, view.mode === 'glide' ? view.dive : 0);
      group.updateMatrixWorld(true);
      figure.handR.getWorldPosition(hand);
    },
    line(to) {
      rope.visible = to !== null;
      if (!to) return;
      along.copy(to).sub(hand);
      const length = Math.max(0.01, along.length());
      rope.position.copy(hand);
      rope.quaternion.setFromUnitVectors(up, along.multiplyScalar(1 / length));
      rope.scale.set(1, length, 1);
    },
    shade(floor) {
      const above = group.position.y - floor;
      patch.position.set(group.position.x, floor + 0.05, group.position.z);
      patch.scale.setScalar(1 + above * 0.05);
      (patch.material as THREE.MeshBasicMaterial).opacity = 0.7 * Math.max(0.25, 1 - above / 30);
      patch.visible = floor > 1;
    },
  };
}
