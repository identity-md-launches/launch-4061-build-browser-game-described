// The travelling show that came with the gas: shapes shared by the parasols the
// late crews ride down on, the whirligigs and the Calliope. Panels of rust and
// cream, brass and old bulbs.
import * as THREE from 'three';
import { weld, type Part } from './shapes';

export const RUST = 0xb8482a;
export const CREAM = 0xe9dcbd;
export const BRASS = 0xb48a3c;
export const PLUM = 0x54294a;

/** A parasol of twelve panels in two colours, open side down, its tip at the origin. */
export function canopyParts(radius: number, height: number, first: number, second: number): Part[] {
  const panels: Part[] = [];
  const count = 12;
  for (let i = 0; i < count; i += 1) {
    const wedge = new THREE.ConeGeometry(radius, height, 2, 2, true, (i / count) * Math.PI * 2, (Math.PI * 2) / count);
    panels.push({ geometry: wedge, color: i % 2 === 0 ? first : second, at: [0, -height / 2, 0] });
  }
  return panels;
}

export function canopy(radius: number, height: number, first: number, second: number): THREE.BufferGeometry {
  return weld(canopyParts(radius, height, first, second));
}

/** Gives a round shape lengthwise stripes, by the angle each face stands at about its z axis. */
export function striped(source: THREE.BufferGeometry, stripes: number, first: number, second: number): THREE.BufferGeometry {
  const geometry = source.index ? source.toNonIndexed() : source;
  const at = geometry.attributes.position;
  const colors = new Float32Array(at.count * 3);
  const one = new THREE.Color(first);
  const two = new THREE.Color(second);
  for (let i = 0; i < at.count; i += 3) {
    const x = at.getX(i) + at.getX(i + 1) + at.getX(i + 2);
    const y = at.getY(i) + at.getY(i + 1) + at.getY(i + 2);
    const band = Math.floor(((Math.atan2(y, x) + Math.PI) / (Math.PI * 2)) * stripes + 0.001);
    const tint = band % 2 === 0 ? one : two;
    for (let k = 0; k < 3; k += 1) { colors[(i + k) * 3] = tint.r; colors[(i + k) * 3 + 1] = tint.g; colors[(i + k) * 3 + 2] = tint.b; }
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}
