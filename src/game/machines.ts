// The three rooftop generators and the lamp of the Bat-Signal.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City, Roof } from './city';
import { weld, type Part } from './shapes';
import { glowTexture, grainTexture } from './textures';

export interface Generator {
  roof: Roof;
  running: boolean;
  /** 0 to 1: how far it has been cranked. */
  charge: number;
}

export interface Breaker {
  /** Where a man stands to throw it. */
  at: THREE.Vector3;
  district: number;
  thrown: boolean;
  /** 0 to 1: how far the lever has come down. */
  charge: number;
}

export interface Machines {
  generators: Generator[];
  breakers: Breaker[];
  /** The middle of the signal's lamp. */
  lamp: THREE.Vector3;
  update(dt: number, time: number, signal: number, near: THREE.Vector3): void;
  reset(): void;
}

export function buildMachines(kit: Kit, scene: THREE.Scene, city: City): Machines {
  const metal = grainTexture(kit, 'metal');
  const paint = new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 1.6, vertexColors: true, roughness: 0.5, metalness: 0.55 });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tube = new THREE.CylinderGeometry(1, 1, 1, 18);
  const ring = new THREE.TorusGeometry(1, 0.12, 8, 22);
  const YELLOW = 0xa8802a;
  const IRON = 0x4b5058;
  const housing: Part[] = [
    { geometry: box, color: 0x2c3036, at: [0, 0.15, 0], scale: [5, 0.3, 3] },
    { geometry: box, color: YELLOW, at: [-1.1, 1.2, 0], scale: [2.2, 1.9, 2.1] },
    { geometry: box, color: IRON, at: [-1.1, 2.24, 0], scale: [2.4, 0.18, 2.3] },
    { geometry: tube, color: IRON, at: [1, 1.2, 0], turn: [0, 0, Math.PI / 2], scale: [0.95, 2, 0.95] },
    { geometry: ring, color: YELLOW, at: [0.5, 1.2, 0], turn: [0, Math.PI / 2, 0], scale: [1, 1, 1] },
    { geometry: ring, color: YELLOW, at: [1.5, 1.2, 0], turn: [0, Math.PI / 2, 0], scale: [1, 1, 1] },
    { geometry: tube, color: 0x6b7078, at: [-1.6, 3, 0.5], scale: [0.2, 1.7, 0.2] },
    { geometry: tube, color: 0x6b7078, at: [-0.9, 2.8, 0.5], scale: [0.2, 1.3, 0.2] },
    { geometry: box, color: 0x1c1f24, at: [-1.1, 1.3, 1.08], scale: [1.4, 1, 0.08] },
  ];
  for (let i = 0; i < 6; i += 1) housing.push({ geometry: box, color: 0x15171b, at: [-2.22, 0.65 + i * 0.24, 0], scale: [0.05, 0.1, 1.6] });
  const shape = weld(housing);
  const wheelShape = weld([
    { geometry: ring, color: 0x9da4ad, at: [0, 0, 0], scale: [0.72, 0.72, 0.9] },
    ...[0, 1, 2].map((k): Part => ({ geometry: box, color: 0x9da4ad, at: [0, 0, 0], turn: [0, 0, (k * Math.PI) / 3], scale: [1.4, 0.1, 0.1] })),
  ]);
  const glow = glowTexture(kit);

  const built = city.generators.map((roof) => {
    const group = new THREE.Group();
    group.position.set(roof.x, roof.y, roof.z);
    const body = new THREE.Mesh(shape, paint);
    const wheel = new THREE.Mesh(wheelShape, paint);
    wheel.position.set(2.1, 1.2, 0);
    wheel.rotation.y = Math.PI / 2;
    for (const mesh of [body, wheel]) { mesh.castShadow = true; mesh.receiveShadow = true; }
    const lampSkin = new THREE.MeshStandardMaterial({ color: 0x180808, emissive: 0xff2a1a, emissiveIntensity: 3, roughness: 0.3 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), lampSkin);
    lamp.position.set(-1.1, 2.55, -0.4);
    const halo = new THREE.SpriteMaterial({ map: glow, color: 0xff3a22, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
    const star = new THREE.Sprite(halo);
    star.position.copy(lamp.position);
    star.scale.setScalar(6);
    group.add(body, wheel, lamp, star);
    scene.add(group);
    city.solids.add({ x0: roof.x - 2.3, x1: roof.x + 2.1, y0: roof.y, y1: roof.y + 2.3, z0: roof.z - 1.2, z1: roof.z + 1.2 });
    return { generator: { roof, running: false, charge: 0 }, group, wheel, lampSkin, halo, star, light: 0, spin: 0 };
  });

  // The breakers: a box of switchgear on the north parapet, with a lever and a lamp.
  const cabinet = weld([
    { geometry: box, color: 0x56606b, at: [0, 0.95, 0], scale: [1.5, 1.9, 0.5] },
    { geometry: box, color: 0x23272d, at: [0, 1.15, 0.26], scale: [1.2, 1.2, 0.04] },
    { geometry: box, color: YELLOW, at: [0, 0.35, 0.26], scale: [1.2, 0.16, 0.04] },
    { geometry: tube, color: 0x6b7078, at: [-0.5, 2.3, -0.05], scale: [0.09, 0.9, 0.09] },
    { geometry: tube, color: 0x6b7078, at: [0.5, 2.3, -0.05], scale: [0.09, 0.9, 0.09] },
  ]);
  const handle = weld([{ geometry: box, color: 0xb8bec6, at: [0, 0.3, 0], scale: [0.09, 0.62, 0.09] }, { geometry: tube, color: 0xc03028, at: [0, 0.62, 0], turn: [0, 0, Math.PI / 2], scale: [0.08, 0.36, 0.08] }]);
  const boxes = city.breakers.map(({ roof, district }) => {
    const z = roof.z - roof.hd + 0.35;
    const group = new THREE.Group();
    group.position.set(roof.x, roof.y, z);
    const body = new THREE.Mesh(cabinet, paint);
    const lever = new THREE.Mesh(handle, paint);
    lever.position.set(0.25, 1.15, 0.36);
    for (const mesh of [body, lever]) { mesh.castShadow = true; mesh.receiveShadow = true; }
    const lampSkin = new THREE.MeshStandardMaterial({ color: 0x180808, emissive: 0xff2a1a, emissiveIntensity: 3, roughness: 0.3 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), lampSkin);
    lamp.position.set(0, 2.02, 0.1);
    const halo = new THREE.SpriteMaterial({ map: glow, color: 0xff3a22, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
    const star = new THREE.Sprite(halo);
    star.position.copy(lamp.position);
    star.scale.setScalar(3.4);
    group.add(body, lever, lamp, star);
    scene.add(group);
    city.solids.add({ x0: roof.x - 0.75, x1: roof.x + 0.75, y0: roof.y, y1: roof.y + 1.9, z0: z - 0.3, z1: z + 0.3 });
    const breaker: Breaker = { at: new THREE.Vector3(roof.x, roof.y, z + 0.9), district, thrown: false, charge: 0 };
    return { breaker, lever, lampSkin, halo };
  });

  // One lamp lights whichever machine he is nearest: they stand far apart, and every lamp costs every surface.
  const work = new THREE.PointLight(0xff3a22, 0, 30, 1.4);
  scene.add(work);

  // The signal: a searchlight on a yoke, tipped at the clouds.
  const { x, y, z } = city.signal;
  const stand = new THREE.Mesh(weld([
    { geometry: tube, color: 0x2f343b, at: [0, 0.2, 0], scale: [2.1, 0.4, 2.1] },
    { geometry: box, color: IRON, at: [1.45, 1.4, 0], scale: [0.25, 2.2, 0.7] },
    { geometry: box, color: IRON, at: [-1.45, 1.4, 0], scale: [0.25, 2.2, 0.7] },
  ]), paint);
  stand.position.set(x, y, z);
  const drum = new THREE.Mesh(weld([
    { geometry: tube, color: 0x5a6069, at: [0, 0, 0], scale: [1.25, 1.5, 1.25] },
    { geometry: ring, color: YELLOW, at: [0, 0.75, 0], turn: [Math.PI / 2, 0, 0], scale: [1.25, 1.25, 1] },
  ]), paint);
  drum.position.set(x, y + 2.3, z);
  const lamp = new THREE.Vector3(x, y + 2.6, z);
  drum.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(34, 95, -150).normalize());
  const faceSkin = new THREE.MeshStandardMaterial({ color: 0x59616c, map: metal, bumpMap: metal, bumpScale: 0.5, emissive: 0xfff0c0, emissiveIntensity: 0, roughness: 0.15, metalness: 0.2 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.15, 28).rotateX(-Math.PI / 2), faceSkin);
  face.position.y = 0.78;
  drum.add(face);
  for (const mesh of [stand, drum]) { mesh.castShadow = true; mesh.receiveShadow = true; }
  scene.add(stand, drum);
  city.solids.add({ x0: x - 1.6, x1: x + 1.6, y0: y, y1: y + 2.6, z0: z - 1.3, z1: z + 1.3 });

  return {
    generators: built.map((b) => b.generator),
    breakers: boxes.map((b) => b.breaker),
    lamp,
    update(dt, time, signal, near) {
      for (const b of built) {
        const g = b.generator;
        b.spin += dt * (g.running ? 13 : g.charge * 9);
        b.wheel.rotation.z = b.spin;
        const beat = 0.5 + 0.5 * Math.sin(time * 4);
        if (g.running) {
          b.lampSkin.emissive.setHex(0xffc56a);
          b.lampSkin.emissiveIntensity = 3;
          b.halo.color.setHex(0xffb75a);
          b.light = 70;
          b.group.position.y = g.roof.y + Math.sin(time * 47) * 0.008;
        } else {
          b.lampSkin.emissive.setHex(0xff2a1a);
          b.lampSkin.emissiveIntensity = 0.6 + beat * 3 + g.charge * 3;
          b.halo.color.setHex(0xff3a22);
          b.light = 10 + beat * 24 + g.charge * 30;
          b.group.position.y = g.roof.y + Math.sin(time * 47) * 0.008 * g.charge;
        }
        b.halo.opacity = g.running ? 0.7 : 0.3 + beat * 0.6;
      }
      for (const b of boxes) {
        const down = b.breaker.thrown ? 1 : b.breaker.charge;
        b.lever.rotation.x = 0.5 + down * 1.9;
        b.lampSkin.emissive.setHex(b.breaker.thrown ? 0x54ff7a : 0xff2a1a);
        b.lampSkin.emissiveIntensity = b.breaker.thrown ? 2.4 : 1.6 + Math.sin(time * 4) * 1.4;
        b.halo.color.setHex(b.breaker.thrown ? 0x54ff7a : 0xff3a22);
        b.halo.opacity = b.breaker.thrown ? 0.45 : 0.5 + Math.sin(time * 4) * 0.3;
      }
      faceSkin.emissiveIntensity = signal * 6;
      let least = Math.hypot(near.x - x, near.z - z);
      work.position.set(x, y + 5, z);
      work.color.setHex(0xffe9b0);
      work.intensity = signal * 110;
      for (const b of built) {
        const away = Math.hypot(near.x - b.generator.roof.x, near.z - b.generator.roof.z);
        if (away >= least) continue;
        least = away;
        work.position.set(b.generator.roof.x - 1.1, b.generator.roof.y + 4, b.generator.roof.z + 1.4);
        work.color.setHex(b.generator.running ? 0xffc27a : 0xff4a2a);
        work.intensity = b.light;
      }
      // Dimmed with distance, so it is never seen to jump from one roof to the next.
      work.intensity *= Math.max(0, Math.min(1, (52 - least) / 14));
    },
    reset() {
      for (const b of built) { b.generator.running = false; b.generator.charge = 0; }
      for (const b of boxes) { b.breaker.thrown = false; b.breaker.charge = 0; }
    },
  };
}
