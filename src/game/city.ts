// Gotham: three districts of towers between avenues, the police headquarters
// at the north end, and the dark skyline round them. This file lays the city
// out, builds it as a few large meshes, and keeps what the rest of the game
// needs to know: the solids, the ledges a line can catch, and the roofs.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seeded, Solids, type Solid } from './physics';
import { Faces, weld, type Part } from './shapes';
import { cityUniforms, gassed, type CityUniforms, type Grid } from './surfaces';
import { FACADES, FACADE_METRES, facadeTextures, glowTexture, grainTexture, roofTexture, signTexture, streetTexture, type FacadeStyle } from './textures';

export const PITCH = 34;
const AVENUE = 12;
export const DISTRICTS = ['The Narrows', 'Old Gotham', 'Diamond District'];
/** The side edges of the playable city. */
export const EDGE = 2 * PITCH + 24;

export type RoofUse = 'start' | 'generator' | 'signal' | 'plain';

export interface Roof {
  x: number; z: number;
  /** Half its width and depth, inside the parapet. */
  hw: number; hd: number;
  y: number;
  district: number;
  use: RoofUse;
  /** Something large stands in the middle, so patrols keep to the rim. */
  busy: boolean;
}

export interface Ledge { x: number; y: number; z: number; nx: number; nz: number }

/** Dark patches, fans, steam and flags: where they go is decided here, and life.ts builds and moves them. */
export interface Dressing {
  /** Middle, width and depth of whatever stands there. */
  stains: Array<{ x: number; y: number; z: number; w: number; d: number }>;
  /** The spinning heads on the roof plant. */
  turbines: Array<{ x: number; y: number; z: number; district: number }>;
  vents: THREE.Vector3[];
  flags: Array<{ x: number; y: number; z: number; color: number }>;
  /** Every lamp on a roof's edge, by district. */
  lamps: THREE.Vector3[][];
}

export interface City {
  dressing: Dressing;
  solids: Solids;
  roofs: Roof[];
  ledges: Ledge[];
  uniforms: CityUniforms;
  grids: Grid[];
  start: Roof;
  generators: Roof[];
  signal: Roof;
  /** The roofs whose breakers feed each district's generator. */
  breakers: Array<{ roof: Roof; district: number }>;
  /** Where the light of each district has got to; call every frame. */
  update(dt: number, time: number): void;
  /** Starts the light running out from a district's generator. */
  power(district: number): void;
  reset(): void;
}

/** Column and row of the roofs with a breaker, by district: off to the sides, so a district has to be crossed. */
const BREAKERS: Array<Array<[number, number]>> = [[[-2, 1], [0, 2]], [[2, 3], [0, 4], [-2, 5]], [[-2, 6], [2, 7], [-1, 8]]];

export function rowZ(row: number): number {
  return -(row * PITCH + Math.floor(Math.max(0, row) / 3) * AVENUE);
}

const districtOf = (row: number): number => (row < 3 ? 0 : row < 6 ? 1 : row < 9 ? 2 : 3);

export function buildCity(kit: Kit, scene: THREE.Scene): City {
  const random = seeded(1939);
  const between = (low: number, high: number) => low + random() * (high - low);
  const solids = new Solids();
  const roofs: Roof[] = [];
  const ledges: Ledge[] = [];
  const uniforms = cityUniforms();
  const grids: Grid[] = [0, 1, 2, 3].map(() => ({ origin: { value: new THREE.Vector2() }, wave: { value: -40 } }));
  const running = [false, false, false, false];

  // ---- materials -----------------------------------------------------------
  const roofMap = roofTexture(kit, false);
  const roofBump = roofTexture(kit, true);
  const metal = grainTexture(kit, 'metal');
  const felt = gassed(new THREE.MeshStandardMaterial({ map: roofMap, bumpMap: roofBump, bumpScale: 2.2, vertexColors: true, roughness: 0.82, metalness: 0.05 }), uniforms, null, true);
  const plant = gassed(new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 1.2, vertexColors: true, roughness: 0.55, metalness: 0.45 }), uniforms);
  const skins = FACADES.map((style) => ({ style, art: facadeTextures(kit, style) }));
    const facades: Array<Array<{ faces: Faces; material: THREE.MeshStandardMaterial }>> = grids.map((grid) => skins.map(({ style, art }) => ({
    faces: new Faces(),
    material: gassed(new THREE.MeshStandardMaterial({
      map: art.map, emissiveMap: art.glow, bumpMap: art.bump, bumpScale: 3, emissive: 0xffffff, emissiveIntensity: 1.25,
      vertexColors: true, roughness: 1, roughnessMap: art.rough, metalness: style === 'glass' ? 0.35 : 0.08,
    }), uniforms, grid),
  })));
  const tops = grids.map(() => new Faces());
  const parts: Part[][] = grids.map(() => []);
  const lamps: number[][] = grids.map(() => []);

  const box = new THREE.BoxGeometry(1, 1, 1);
  const tube = new THREE.CylinderGeometry(1, 1, 1, 12);
  const spike = new THREE.ConeGeometry(1, 1, 8);
  const ball = new THREE.SphereGeometry(1, 10, 7);
  const dressing: Dressing = { stains: [], turbines: [], vents: [], flags: [], lamps: [[], [], [], []] };
  const stain = (x: number, y: number, z: number, w: number, d: number) => { dressing.stains.push({ x, y, z, w, d }); };
  const block = (d: number, color: number, x: number, y: number, z: number, w: number, h: number, l: number, solid = false) => {
    parts[d].push({ geometry: box, color, at: [x, y + h / 2, z], scale: [w, h, l] });
    if (solid) { solids.add({ x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - l / 2, z1: z + l / 2 }); stain(x, y, z, w, l); }
  };

  const tint = (style: FacadeStyle): THREE.Color => {
    const shade = between(0.62, 1.05);
    const color = new THREE.Color(shade, shade, shade);
    if (style === 'stone') color.multiply(new THREE.Color(1, 0.96, 0.88));
    if (style === 'deco') color.multiply(new THREE.Color(0.94, 0.98, 1.06));
    return color;
  };

  /** Points along the top edge of a box that the line can catch. */
  const edgeLedges = (s: Solid) => {
    const along = (from: number, to: number, place: (t: number) => void) => {
      const count = Math.max(1, Math.round((to - from) / 5));
      for (let i = 0; i < count; i += 1) place(from + ((i + 0.5) / count) * (to - from));
    };
    along(s.x0, s.x1, (x) => { ledges.push({ x, y: s.y1, z: s.z0, nx: 0, nz: -1 }, { x, y: s.y1, z: s.z1, nx: 0, nz: 1 }); });
    along(s.z0, s.z1, (z) => { ledges.push({ x: s.x0, y: s.y1, z, nx: -1, nz: 0 }, { x: s.x1, y: s.y1, z, nx: 1, nz: 0 }); });
  };

  const dark = new THREE.Color(0.55, 0.56, 0.6);
  const trim = new THREE.Color(0.95, 0.93, 0.9);

  /** A box of building: walls with windows, a cornice, a roof with a parapet. */
  const tier = (district: number, style: FacadeStyle, x: number, z: number, w: number, d: number, y0: number, y1: number, playable: boolean): Solid => {
    const skin = facades[district][FACADES.indexOf(style)];
    const color = tint(style);
    const s: Solid = { x0: x - w / 2, x1: x + w / 2, y0, y1, z0: z - d / 2, z1: z + d / 2 };
    skin.faces.walls(s.x0, s.x1, y0, y1, s.z0, s.z1, FACADE_METRES, Math.floor(random() * 12) / 12, Math.floor(random() * 8) / 8, color);
    tops[district].lid(s.x0, s.x1, y1, s.z0, s.z1, 9, dark);
    if (!playable) return s;
    solids.add(s);
    // Cornice below the edge, parapet above it.
    const lip = 0.35;
    tops[district].block(s.x0 - lip, s.x1 + lip, y1 - 1.1, y1 - 0.35, s.z0 - lip, s.z1 + lip, 9, trim, true);
    const wall = 0.45;
    const high = 0.75;
    const rim: Array<[number, number, number, number]> = [[s.x0, s.x1, s.z0, s.z0 + wall], [s.x0, s.x1, s.z1 - wall, s.z1], [s.x0, s.x0 + wall, s.z0 + wall, s.z1 - wall], [s.x1 - wall, s.x1, s.z0 + wall, s.z1 - wall]];
    for (const [x0, x1, z0, z1] of rim) {
      tops[district].block(x0, x1, y1, y1 + high, z0, z1, 9, trim);
      solids.add({ x0, x1, y0: y1, y1: y1 + high, z0, z1 });
    }
    edgeLedges({ ...s, y1: y1 + high });
    return s;
  };

  const gargoyle = (d: number, x: number, y: number, z: number, turn: number) => {
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const at = (along: number, up: number): [number, number, number] => [x + s * along, y + up, z + c * along];
    parts[d].push(
      { geometry: box, color: 0x6d6a64, at: at(0, 0.45), turn: [0, turn, 0], scale: [0.7, 0.9, 1.1] },
      { geometry: ball, color: 0x64615b, at: at(0.75, 0.95), turn: [0, turn, 0], scale: [0.36, 0.34, 0.5] },
      { geometry: spike, color: 0x5a5752, at: at(0.62, 1.38), turn: [-0.5, turn, 0], scale: [0.14, 0.5, 0.14] },
      { geometry: spike, color: 0x5f5c56, at: at(-0.35, 1.1), turn: [-0.9, turn, 0], scale: [0.62, 1.2, 0.16] },
    );
  };

  /** What stands about on an ordinary roof. */
  const furnish = (roof: Roof) => {
    const { x, z, hw, hd, y, district: d } = roof;
    const spots: Array<[number, number]> = [[-1, -1], [1, 1], [1, -1], [-1, 1]];
    const reach = Math.min(hw, hd) - 5;
    for (const [sx, sz] of spots) {
      const px = x + sx * reach * 0.75;
      const pz = z + sz * reach * 0.75;
      const pick = random();
      if (pick < 0.3) {
        block(d, 0x7d848c, px, y, pz, 2.4, 1.3, 1.8, true);
        parts[d].push({ geometry: tube, color: 0x3a3f46, at: [px, y + 1.36, pz], scale: [0.7, 0.14, 0.7] });
        dressing.turbines.push({ x: px, y: y + 1.42, z: pz, district: d });
      } else if (pick < 0.48) {
        for (const [lx, lz] of spots) block(d, 0x4c4a47, px + lx, y, pz + lz, 0.16, 2, 0.16);
        parts[d].push({ geometry: tube, color: 0x6b4a33, at: [px, y + 3.5, pz], scale: [1.55, 3, 1.55] }, { geometry: spike, color: 0x3b3634, at: [px, y + 5.6, pz], scale: [1.8, 1.2, 1.8] });
        stain(px, y, pz, 3.4, 3.4);
        solids.add({ x0: px - 1.45, x1: px + 1.45, y0: y, y1: y + 5, z0: pz - 1.45, z1: pz + 1.45 });
      } else if (pick < 0.62) {
        block(d, 0x565a60, px, y, pz, 2.8, 2.5, 2.4, true);
        block(d, 0x23262b, px, y, pz + 1.22, 1, 2, 0.06);
      } else if (pick < 0.8) {
        for (let i = 0; i < 3; i += 1) parts[d].push({ geometry: tube, color: 0x8b9097, at: [px + i * 0.7 - 0.7, y + 0.5 + i * 0.12, pz], scale: [0.16, 1 + i * 0.24, 0.16] });
        stain(px, y, pz, 2.4, 0.9);
        dressing.vents.push(new THREE.Vector3(px, y + 1.6, pz));
      }
    }
  };

  // ---- the playable blocks -------------------------------------------------
  const special = new Map<string, { use: RoofUse; y: number }>([
    ['0,0', { use: 'start', y: 22 }],
    ['1,2', { use: 'generator', y: 35 }],
    ['-1,5', { use: 'generator', y: 48 }],
    ['1,8', { use: 'generator', y: 60 }],
    ['0,10', { use: 'signal', y: 74 }],
  ]);
  const low = new Set(['2,1', '-2,4', '0,7', '2,6', '-1,1']);
  const styleFor = (district: number): FacadeStyle => {
    const r = random();
    if (district === 0) return r < 0.7 ? 'brick' : 'stone';
    if (district === 1) return r < 0.5 ? 'stone' : r < 0.85 ? 'deco' : 'brick';
    if (district === 2) return r < 0.5 ? 'glass' : 'deco';
    return 'deco';
  };
  for (let row = 0; row <= 10; row += 1) {
    for (let col = -2; col <= 2; col += 1) {
      const id = `${col},${row}`;
      const plan = special.get(id);
      const district = districtOf(row);
      if (row === 10 && !plan) continue;
      const x = col * PITCH;
      const z = rowZ(row);
      const w = plan ? 22 : between(17, 23);
      const d = plan ? 22 : between(17, 23);
      const style = styleFor(district);
      if (low.has(id)) { tier(district, style, x, z, w, d, 0, between(9, 13), true); continue; }
      const y = plan ? plan.y : 24 + row * 4.4 + between(-4.5, 4.5) + Math.abs(col) * between(0, 3);
      // A wider foot under the taller towers, for a stepped outline.
      if (y > 40) tier(district, style, x, z, Math.min(27, w + 5), Math.min(27, d + 5), 0, y * between(0.4, 0.55), true);
      const s = tier(district, style, x, z, w, d, 0, y, true);
      const roof: Roof = { x, z, hw: w / 2 - 0.45, hd: d / 2 - 0.45, y, district, use: plan ? plan.use : 'plain', busy: false };
      roofs.push(roof);
      for (const [sx, sz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
        if (style === 'deco' || style === 'stone') gargoyle(district, x + sx * (w / 2 - 0.5), y + 0.75, z + sz * (d / 2 - 0.5), Math.atan2(sx, sz));
      }
      dressing.lamps[district].push(new THREE.Vector3(s.x0 + 0.3, y + 1.4, s.z0 + 0.3), new THREE.Vector3(s.x1 - 0.3, y + 1.4, s.z1 - 0.3));
      lamps[district].push(s.x0 + 0.3, y + 1.4, s.z0 + 0.3, s.x1 - 0.3, y + 1.4, s.z1 - 0.3);
      // A flag on the corners the player steers by, and on a few of the others.
      if (plan || (row * 3 + col + 9) % 4 === 0) {
        const fx = s.x1 - 0.35;
        const fz = s.z0 + 0.35;
        parts[district].push({ geometry: tube, color: 0x8b9097, at: [fx, y + 3.6, fz], scale: [0.06, 6, 0.06] }, { geometry: ball, color: 0xb48a3c, at: [fx, y + 6.7, fz], scale: [0.16, 0.16, 0.16] });
        dressing.flags.push({ x: fx, y: y + 5.9, z: fz, color: [0x7a2f2a, 0x2c5a6e, 0x46406e, 0xa07a34][district] });
      }
      if (plan) continue;
      if (random() < 0.42) {
        roof.busy = true;
        const crown = between(5, 9);
        tier(district, style, x, z, w - 10, d - 10, y, y + crown, true);
        stain(x, y, z, w - 10, d - 10);
        dressing.vents.push(new THREE.Vector3(x + (w - 10) / 2 - 1, y + crown + 0.4, z - (d - 10) / 2 + 1));
        if (random() < 0.6) {
          block(district, 0x5c6067, x, y + crown, z, 2.2, 2.2, 2.2, true);
          parts[district].push({ geometry: tube, color: 0x7f858d, at: [x, y + crown + 7, z], scale: [0.12, 10, 0.12] }, { geometry: spike, color: 0x7f858d, at: [x, y + crown + 3.4, z], scale: [0.8, 3, 0.8] });
          lamps[district].push(x, y + crown + 12, z);
        }
      } else {
        roof.busy = true;
        furnish(roof);
      }
    }
  }

  // ---- signs over the roofs, dark until the power is back --------------------
  const signs: Array<[string, string, number, number]> = [['MONARCH', '#ff5a4d', -1, 2], ['ACE CHEMICAL', '#7dff6a', 1, 1], ['GOTHAM GAZETTE', '#ffd27a', 1, 4], ['ICEBERG LOUNGE', '#6fd6ff', 0, 5], ['WAYNE', '#a9c8ff', -1, 7], ['AMBASSADOR', '#ff9ae0', 0, 8]];
  for (const [words, color, col, row] of signs) {
    const roof = roofs.find((r) => r.x === col * PITCH && r.z === rowZ(row));
    if (!roof || roof.use !== 'plain') continue;
    const picture = signTexture(kit, words, color);
    const material = gassed(new THREE.MeshStandardMaterial({ map: picture, emissive: 0xffffff, emissiveMap: picture, emissiveIntensity: 2.1, roughness: 0.5, side: THREE.DoubleSide }), uniforms, grids[roof.district]);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.25), material);
    const z = roof.z + roof.hd - 0.9;
    const y = roof.y + 5.4;
    sign.position.set(roof.x, y, z);
    scene.add(sign);
    for (const side of [-5, 0, 5]) block(roof.district, 0x3f444b, roof.x + side, roof.y, z - 0.2, 0.18, 7, 0.18);
    solids.add({ x0: roof.x - 6.5, x1: roof.x + 6.5, y0: y - 1.7, y1: y + 1.7, z0: z - 0.25, z1: z + 0.15 });
  }

  // ---- the skyline beyond, only to be looked at -----------------------------
  for (let row = -6; row <= 18; row += 1) {
    for (let col = -9; col <= 9; col += 1) {
      if (Math.abs(col) <= 2 && row >= 0 && row <= 10) continue;
      if (random() < 0.08) continue;
      const district = districtOf(Math.max(0, row));
      const away = Math.max(Math.abs(col) - 2, -row, row - 10, 0);
      const y = 20 + Math.max(0, Math.min(row, 12)) * 4 + random() * (16 + away * 7);
      const style = FACADES[Math.floor(random() * FACADES.length)];
      const w = between(18, 26);
      const x = col * PITCH;
      const z = row < 0 ? -row * PITCH : rowZ(row);
      tier(district, style, x, z, w, w, 0, y, false);
      if (random() < 0.5) tier(district, style, x, z, w * 0.62, w * 0.62, y, y + between(5, 16), false);
      if (random() < 0.4) lamps[district].push(x, y + 17, z);
    }
  }

  // ---- streets -------------------------------------------------------------
  const roadMap = streetTexture(kit, false);
  const roadGlow = streetTexture(kit, true);
  const white = new THREE.Color(1, 1, 1);
  grids.forEach((grid, district) => {
    const faces = new Faces();
    for (let row = -6; row <= 18; row += 1) {
      if (districtOf(Math.max(0, row)) !== district) continue;
      const z = row < 0 ? -row * PITCH : rowZ(row);
      const half = PITCH / 2;
      faces.quad([[-10 * PITCH - half, 0, z + half], [10 * PITCH + half, 0, z + half], [10 * PITCH + half, 0, z - half], [-10 * PITCH - half, 0, z - half]], [0, 1, 0], 0, 0, 21, 1, white);
      if (row > 0 && row % 3 === 0) faces.quad([[-10 * PITCH - half, 0, z + half + AVENUE], [10 * PITCH + half, 0, z + half + AVENUE], [10 * PITCH + half, 0, z + half], [-10 * PITCH - half, 0, z + half]], [0, 1, 0], 0, 0, 21, 0.1, white);
    }
    const road = new THREE.Mesh(faces.geometry(), gassed(new THREE.MeshStandardMaterial({ map: roadMap, emissive: 0xffffff, emissiveMap: roadGlow, emissiveIntensity: 1.2, bumpMap: roadMap, bumpScale: 1, vertexColors: true, roughness: 0.4, metalness: 0.1 }), uniforms, grid));
    road.receiveShadow = true;
    scene.add(road);
  });

  // ---- meshes --------------------------------------------------------------
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  facades.forEach((set) => set.forEach(({ faces, material }) => { if (!faces.empty) add(faces.geometry(), material); }));
  tops.forEach((faces) => add(faces.geometry(), felt));
  parts.forEach((list) => { if (list.length > 0) add(weld(list), plant); });

  // Lamps on the roofs and masts: points of light that come on with the power.
  const spark = glowTexture(kit);
  const lampLights = lamps.map((places, district) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(places, 3));
    const material = new THREE.PointsMaterial({ map: spark, color: district === 2 ? 0xbfd8ff : 0xffbe70, size: 5, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    scene.add(new THREE.Points(geometry, material));
    return material;
  });

  const start = roofs.find((r) => r.use === 'start') ?? roofs[0];
  const generators = roofs.filter((r) => r.use === 'generator').sort((a, b) => b.z - a.z);
  const signal = roofs.find((r) => r.use === 'signal') ?? roofs[roofs.length - 1];
  const breakers: City['breakers'] = [];
  BREAKERS.forEach((list, district) => {
    for (const [col, row] of list) {
      const roof = roofs.find((r) => r.x === col * PITCH && r.z === rowZ(row));
      if (roof) breakers.push({ roof, district });
    }
  });
  generators.forEach((r, i) => grids[i].origin.value.set(r.x, r.z));
  grids[3].origin.value.set(signal.x, signal.z);

  return {
    dressing, solids, roofs, ledges, uniforms, grids, start, generators, signal, breakers,
    update(dt, time) {
      uniforms.time.value = time;
      grids.forEach((grid, i) => {
        if (running[i]) grid.wave.value = Math.min(900, grid.wave.value + dt * (34 + Math.max(0, grid.wave.value) * 0.5));
        const share = Math.max(0, Math.min(1, grid.wave.value / 70));
        lampLights[i].opacity = share * 0.9;
      });
    },
    power(district) {
      if (running[district]) return;
      running[district] = true;
      grids[district].wave.value = 0;
    },
    reset() {
      running.fill(false);
      for (const grid of grids) grid.wave.value = -40;
      for (const material of lampLights) material.opacity = 0;
    },
  };
}
