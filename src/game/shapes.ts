// Builders that gather many small shapes into one mesh, so a whole district
// costs a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface Part {
  geometry: THREE.BufferGeometry;
  color: number;
  at?: [number, number, number];
  turn?: [number, number, number];
  scale?: [number, number, number];
}

const matrix = new THREE.Matrix4();
const quaternion = new THREE.Quaternion();
const euler = new THREE.Euler();

/** A shape placed, turned, tinted and ready to be merged with others. */
export function piece(part: Part): THREE.BufferGeometry {
  const geometry = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry.clone();
  const [x, y, z] = part.at ?? [0, 0, 0];
  const [rx, ry, rz] = part.turn ?? [0, 0, 0];
  const [sx, sy, sz] = part.scale ?? [1, 1, 1];
  matrix.compose(new THREE.Vector3(x, y, z), quaternion.setFromEuler(euler.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  geometry.applyMatrix4(matrix);
  const tint = new THREE.Color(part.color);
  const count = geometry.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { colors[i * 3] = tint.r; colors[i * 3 + 1] = tint.g; colors[i * 3 + 2] = tint.b; }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

export function weld(parts: Part[]): THREE.BufferGeometry {
  const made = parts.map(piece);
  const merged = mergeGeometries(made, false);
  for (const geometry of made) geometry.dispose();
  return merged;
}

/** Collects flat four-sided faces with their own texture coordinates and tint. */
export class Faces {
  private positions: number[] = [];
  private normals: number[] = [];
  private uvs: number[] = [];
  private colors: number[] = [];

  get empty(): boolean { return this.positions.length === 0; }

  /** Corners go round anticlockwise as seen from the front: bottom left, bottom right, top right, top left. */
  quad(corners: Array<[number, number, number]>, normal: [number, number, number], u0: number, v0: number, u1: number, v1: number, tint: THREE.Color): void {
    const uv: Array<[number, number]> = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      this.positions.push(...corners[i]);
      this.normals.push(...normal);
      this.uvs.push(...uv[i]);
      this.colors.push(tint.r, tint.g, tint.b);
    }
  }

  /** The four walls of a box. metres is how much of the world one picture covers. */
  walls(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, metres: number, du: number, dv: number, tint: THREE.Color): void {
    const w = (x1 - x0) / metres;
    const d = (z1 - z0) / metres;
    const v0 = y0 / metres + dv;
    const v1 = y1 / metres + dv;
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], du, v0, du + w, v1, tint);
    this.quad([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], du + 0.3, v0, du + 0.3 + w, v1, tint);
    this.quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], du + 0.55, v0, du + 0.55 + d, v1, tint);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], du + 0.8, v0, du + 0.8 + d, v1, tint);
  }

  /** The top of a box. */
  lid(x0: number, x1: number, y: number, z0: number, z1: number, metres: number, tint: THREE.Color): void {
    this.quad([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [0, 1, 0], x0 / metres, -z1 / metres, x1 / metres, -z0 / metres, tint);
  }

  /** A whole box but for its underside. */
  block(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, metres: number, tint: THREE.Color, underside = false): void {
    this.walls(x0, x1, y0, y1, z0, z1, metres, 0, 0, tint);
    this.lid(x0, x1, y1, z0, z1, metres, tint);
    if (underside) this.quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], 0, 0, (x1 - x0) / metres, (z1 - z0) / metres, tint);
  }

  geometry(): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    return geometry;
  }
}
