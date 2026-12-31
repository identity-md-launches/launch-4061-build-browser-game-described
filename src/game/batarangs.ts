// The batarang: thrown flat and spinning, it bends a little towards what the
// player was looking at.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Particles } from './particles';
import type { Solids } from './physics';
import { grainTexture } from './textures';

interface Flight { mesh: THREE.Mesh; velocity: THREE.Vector3; life: number; seek: THREE.Vector3 | null }

const SPEED = 44;

export class Batarangs {
  private flights: Flight[] = [];
  private to = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private solids: Solids, private particles: Particles) {
    const outline: Array<[number, number]> = [[0, 0.1], [0.04, 0.17], [0.08, 0.09], [0.4, 0.13], [0.24, 0.02], [0.13, -0.07], [0, -0.02], [-0.13, -0.07], [-0.24, 0.02], [-0.4, 0.13], [-0.08, 0.09], [-0.04, 0.17]];
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    const blade = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2);
    const steel = new THREE.MeshStandardMaterial({ color: 0x8f9bb0, map: grainTexture(kit, 'metal'), emissive: 0x3d6fae, emissiveIntensity: 0.8, roughness: 0.25, metalness: 0.9, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i += 1) {
      const mesh = new THREE.Mesh(blade, steel);
      mesh.visible = false;
      mesh.castShadow = true;
      scene.add(mesh);
      this.flights.push({ mesh, velocity: new THREE.Vector3(), life: 0, seek: null });
    }
  }

  clear(): void {
    for (const f of this.flights) { f.life = 0; f.mesh.visible = false; }
  }

  throw(from: THREE.Vector3, towards: THREE.Vector3, seek: THREE.Vector3 | null): void {
    const flight = this.flights.find((f) => f.life <= 0) ?? this.flights[0];
    flight.mesh.position.copy(from);
    flight.velocity.copy(towards).sub(from).normalize().multiplyScalar(SPEED);
    flight.life = 1.3;
    flight.seek = seek;
    flight.mesh.visible = true;
  }

  /** meet is asked at every step whether something is there; true ends the flight. */
  update(dt: number, meet: (at: THREE.Vector3) => boolean): void {
    for (const f of this.flights) {
      if (f.life <= 0) continue;
      f.life -= dt;
      const m = f.mesh.position;
      if (f.seek) {
        this.to.copy(f.seek).sub(m);
        if (this.to.dot(f.velocity) > 0) f.velocity.lerp(this.to.normalize().multiplyScalar(SPEED), Math.min(1, dt * 12)); else f.seek = null;
      }
      const steps = 4;
      for (let i = 0; i < steps && f.life > 0; i += 1) {
        const x = m.x;
        const y = m.y;
        const z = m.z;
        m.addScaledVector(f.velocity, dt / steps);
        if (meet(m)) f.life = 0;
        else if (this.solids.clear(x, y, z, m.x, m.y, m.z) < 1) { f.life = 0; this.particles.burst(x, y, z, 7, 4, 0.25, 0.14, 1.6, 1.4, 1); }
      }
      f.mesh.rotation.set(0.15, f.mesh.rotation.y + dt * 34, 0);
      this.particles.emit({ x: m.x, y: m.y, z: m.z, vx: 0, vy: 0, vz: 0, life: 0.22, size: 0.22, r: 0.35, g: 0.6, b: 1.1 });
      f.mesh.visible = f.life > 0;
    }
  }
}
