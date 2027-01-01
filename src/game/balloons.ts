// The Joker's balloons: strings of them tied from roof to roof, grinning, full
// of laughing gas. Touch one and it bursts in your face. Burst one from a
// distance and the gas does the same to whoever stands beside it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PITCH, rowZ, type City } from './city';
import type { Particles } from './particles';
import { seeded } from './physics';
import { grinTexture } from './textures';

export interface Balloon {
  home: THREE.Vector3;
  at: THREE.Vector3;
  size: number;
  phase: number;
  /** How far it rides up and down, and round. */
  sway: number;
  drift: number;
  popped: boolean;
  anchor: THREE.Vector3;
}

const COLORS = [0x8e2fc4, 0x3fae3a, 0xd6362f, 0xe0a324];

export class Balloons {
  readonly list: Balloon[] = [];
  private mesh: THREE.InstancedMesh;
  private strings: THREE.LineSegments;
  private stringAt: THREE.BufferAttribute;
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private euler = new THREE.Euler();
  private scale = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, city: City, private particles: Particles) {
    const random = seeded(77);
    const put = (x: number, y: number, z: number, anchor: THREE.Vector3, drift: number) => {
      const home = new THREE.Vector3(x, y, z);
      this.list.push({ home, at: home.clone(), size: 0.72 + random() * 0.24, phase: random() * 6.28, sway: 0.25 + random() * 0.3, drift, popped: false, anchor });
    };
    /** A sagging string of balloons from one roof's edge to the next. */
    const garland = (ca: number, ra: number, cb: number, rb: number, count: number, lift: number, drift: number) => {
      const a = city.roofs.find((r) => r.x === ca * PITCH && r.z === rowZ(ra));
      const b = city.roofs.find((r) => r.x === cb * PITCH && r.z === rowZ(rb));
      if (!a || !b) return;
      const dx = Math.sign(b.x - a.x);
      const dz = Math.sign(b.z - a.z);
      const from = new THREE.Vector3(a.x + dx * a.hw, a.y + 1, a.z + dz * a.hd);
      const to = new THREE.Vector3(b.x - dx * b.hw, b.y + 1, b.z - dz * b.hd);
      for (let i = 0; i < count; i += 1) {
        const t = (i + 0.5) / count;
        const sag = Math.sin(t * Math.PI) * 2.2;
        const p = from.clone().lerp(to, t);
        put(p.x + (random() - 0.5) * 2.4, p.y - sag + lift + random() * 1.6, p.z + (random() - 0.5) * 2.4, t < 0.5 ? from : to, drift);
      }
    };
    garland(0, 0, 0, 1, 3, 2.4, 0);
    garland(1, 0, 1, 1, 4, 1.5, 0);
    garland(-1, 0, -2, 0, 3, 1.5, 0);
    garland(0, 1, 1, 1, 4, 1.6, 0);
    garland(0, 1, 0, 2, 4, 2, 0);
    garland(1, 1, 1, 2, 4, 2.2, 0);
    garland(0, 2, 0, 3, 5, 1.5, 0.6);
    garland(1, 2, 1, 3, 5, 1, 0.6);
    garland(0, 3, 0, 4, 4, 2, 0.8);
    garland(-1, 3, -1, 4, 4, 2, 0.8);
    garland(0, 4, 0, 5, 4, 2, 0.8);
    garland(-1, 4, -1, 5, 5, 2, 0.8);
    garland(-1, 5, -1, 6, 6, 1, 1.2);
    garland(0, 5, 0, 6, 6, 2, 1.2);
    garland(1, 6, 1, 7, 5, 2, 1.4);
    garland(-1, 6, -1, 7, 5, 2, 1.4);
    garland(1, 7, 1, 8, 6, 2, 1.4);
    garland(0, 8, 1, 8, 5, 2, 1.4);
    garland(1, 8, 1, 9, 6, 2, 1.7);
    garland(0, 8, 0, 9, 6, 2, 1.7);
    garland(0, 9, 0, 10, 7, 4, 1.9);
    // A few tied beside each generator: a risk to him, and to its crew.
    city.generators.forEach((roof, i) => {
      for (let k = 0; k < 2 + i; k += 1) {
        const a = (k / (2 + i)) * Math.PI * 2 + 0.8;
        const x = roof.x + Math.cos(a) * 6.3;
        const z = roof.z + Math.sin(a) * 6.3;
        put(x, roof.y + 2.7, z, new THREE.Vector3(x, roof.y, z), 0);
      }
    });

    const body = new THREE.SphereGeometry(1, 20, 16);
    const p = body.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const y = p.getY(i);
      // Narrow towards the knot.
      const pinch = y < 0 ? 1 + y * 0.28 : 1;
      p.setXYZ(i, p.getX(i) * pinch, y * (y < 0 ? 1.28 : 1.08), p.getZ(i) * pinch);
    }
    body.computeVertexNormals();
    const grin = grinTexture(kit);
    this.mesh = new THREE.InstancedMesh(body, new THREE.MeshStandardMaterial({ map: grin, emissive: 0xffffff, emissiveMap: grin, emissiveIntensity: 0.07, roughness: 0.22, metalness: 0.05, envMapIntensity: 5 }), this.list.length);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.list.forEach((b, i) => this.mesh.setColorAt(i, new THREE.Color(COLORS[i % COLORS.length]).multiplyScalar(1 + b.size * 0.4)));
    scene.add(this.mesh);
    const lines = new THREE.BufferGeometry();
    this.stringAt = new THREE.BufferAttribute(new Float32Array(this.list.length * 6), 3);
    lines.setAttribute('position', this.stringAt);
    this.strings = new THREE.LineSegments(lines, new THREE.LineBasicMaterial({ color: 0x8d93a3, transparent: true, opacity: 0.6 }));
    this.strings.frustumCulled = false;
    scene.add(this.strings);
  }

  reset(): void {
    for (const b of this.list) { b.popped = false; b.at.copy(b.home); }
  }

  pop(b: Balloon): void {
    if (b.popped) return;
    b.popped = true;
    const { x, y, z } = b.at;
    this.particles.burst(x, y, z, 46, 4.5, 1.6, 1.3, 0.24, 0.62, 0.14, 0.5);
    this.particles.burst(x, y, z, 16, 9, 0.35, 0.16, 1.8, 1.6, 1.2);
  }

  /** The first whole balloon that a body at this place touches. */
  touching(x: number, y: number, z: number, reach: number): Balloon | null {
    for (const b of this.list) {
      if (b.popped) continue;
      const dx = b.at.x - x;
      const dz = b.at.z - z;
      const dy = b.at.y - y;
      const r = b.size + reach;
      if (dx * dx + dy * dy + dz * dz < r * r) return b;
    }
    return null;
  }

  /** eye is the camera: a balloon that drifts right up to it draws in, so it never hides the player. */
  update(time: number, eye: THREE.Vector3): void {
    this.list.forEach((b, i) => {
      if (!b.popped) {
        const t = time * 0.7 + b.phase;
        b.at.set(b.home.x + Math.sin(t * 0.8) * (b.sway + b.drift), b.home.y + Math.sin(t) * (b.sway + b.drift * 0.9), b.home.z + Math.cos(t * 0.6) * (b.sway + b.drift));
      }
      this.turn.setFromEuler(this.euler.set(Math.sin(time + b.phase) * 0.12, b.phase + time * 0.25, Math.cos(time * 0.9 + b.phase) * 0.12));
      const clear = Math.max(0, Math.min(1, (b.at.distanceTo(eye) - b.size - 1.2) / 1.8));
      this.scale.setScalar(b.popped ? 0.0001 : Math.max(0.0001, b.size * clear));
      this.mesh.setMatrixAt(i, this.matrix.compose(b.at, this.turn, this.scale));
      if (b.popped) { this.stringAt.setXYZ(i * 2, 0, -5, 0); this.stringAt.setXYZ(i * 2 + 1, 0, -5, 0); } else {
        this.stringAt.setXYZ(i * 2, b.at.x, b.at.y - b.size * 1.28, b.at.z);
        this.stringAt.setXYZ(i * 2 + 1, b.anchor.x, b.anchor.y, b.anchor.z);
      }
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.stringAt.needsUpdate = true;
  }
}
