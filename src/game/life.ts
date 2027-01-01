// What makes the roofs feel lived on: flags in the wind, steam off the pipes,
// spinning vents, pigeons that go up when somebody runs at them, the dark
// round the foot of everything that stands there, rain hitting the roof, the
// fans that drive the gas down once a district has power, and the lamp that
// lights the roof you are on.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City } from './city';
import type { Particles } from './particles';
import { seeded } from './physics';
import { weld, type Part } from './shapes';
import { gassed } from './surfaces';
import { grainTexture, puffTexture, shadeTexture } from './textures';

export interface LifeView {
  at: THREE.Vector3;
  speed: number;
  /** Which districts have power. */
  powered: boolean[];
  /** The feet of everybody on a roof, and the height of that roof. */
  feet: Array<{ at: THREE.Vector3; floor: number }>;
}

export interface Life {
  update(dt: number, time: number, view: LifeView): void;
  reset(): void;
}

interface Bird { home: THREE.Vector3; turn: number; phase: number; reach: number; at: THREE.Vector3; facing: number }
interface Flock { birds: Bird[]; middle: THREE.Vector3; away: number }

const FEET = 40;
const smooth = (t: number): number => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };

export function buildLife(kit: Kit, scene: THREE.Scene, city: City, particles: Particles, flushed: (at: THREE.Vector3) => void): Life {
  const { dressing } = city;
  const random = seeded(404);
  const full = kit.quality !== 'low';
  const metal = grainTexture(kit, 'metal');
  const cloth = grainTexture(kit, 'cloth');
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tube = new THREE.CylinderGeometry(1, 1, 1, 14);
  const matrix = new THREE.Matrix4();
  const place = new THREE.Vector3();
  const spin = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const euler = new THREE.Euler();

  // ---- the dark round the foot of things -------------------------------------
  const shade = new THREE.MeshBasicMaterial({ map: shadeTexture(kit), color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  shade.alphaMap = shade.map;
  const flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const stains = new THREE.InstancedMesh(flat, shade, dressing.stains.length + city.generators.length + city.breakers.length + 1);
  let count = 0;
  const lay = (x: number, y: number, z: number, w: number, d: number) => {
    stains.setMatrixAt(count, matrix.compose(place.set(x, y + 0.03, z), spin.identity(), size.set(w, 1, d)));
    count += 1;
  };
  for (const s of dressing.stains) lay(s.x, s.y, s.z, s.w + 1.6, s.d + 1.6);
  for (const g of city.generators) lay(g.x, g.y, g.z, 7, 5);
  for (const { roof } of city.breakers) lay(roof.x, roof.y, roof.z - roof.hd + 0.6, 2.8, 1.9);
  lay(city.signal.x, city.signal.y, city.signal.z, 6.4, 6.4);
  stains.frustumCulled = false;
  scene.add(stains);
  const feet = new THREE.InstancedMesh(flat, shade, FEET);
  feet.frustumCulled = false;
  scene.add(feet);

  // ---- spinning vents ---------------------------------------------------------
  const vane: Part[] = [{ geometry: tube, color: 0x9aa1aa, at: [0, 0.62, 0], scale: [0.34, 0.08, 0.34] }];
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2;
    vane.push({ geometry: box, color: 0x8d949d, at: [Math.cos(a) * 0.4, 0.32, Math.sin(a) * 0.4], turn: [0, -a + 0.7, 0], scale: [0.04, 0.54, 0.24] });
  }
  const plated = gassed(new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 1, vertexColors: true, roughness: 0.36, metalness: 0.75, envMapIntensity: 2 }), city.uniforms);
  const turbines = new THREE.InstancedMesh(weld(vane), plated, Math.max(1, dressing.turbines.length));
  turbines.castShadow = true;
  turbines.frustumCulled = false;
  scene.add(turbines);

  // ---- the great fans on the generator towers --------------------------------
  // Two to a side, under the cornice. They stand still in the blackout, and once the
  // generator runs they are what pushes the gas back down the street.
  interface Fan { at: THREE.Vector3; turn: number; district: number; spin: number; speed: number }
  const fans: Fan[] = [];
  city.generators.forEach((g, district) => {
    for (const [nx, nz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      for (const side of [-1, 1]) {
        const out = (nx === 0 ? g.hd : g.hw) + 0.55;
        fans.push({ at: new THREE.Vector3(g.x + nx * out + nz * side * 5, g.y - 4.4, g.z + nz * out + nx * side * 5), turn: Math.atan2(nx, nz), district, spin: random() * 6, speed: 0 });
      }
    }
  });
  const ring = new THREE.TorusGeometry(1.75, 0.2, 8, 28);
  const cage: Part[] = [{ geometry: ring, color: 0x6c737c, at: [0, 0, 0.22] }, { geometry: tube, color: 0x15181d, at: [0, 0, 0.02], turn: [Math.PI / 2, 0, 0], scale: [1.75, 0.1, 1.75] }];
  for (let i = 0; i < 4; i += 1) cage.push({ geometry: box, color: 0x4b5058, at: [0, 0, 0.44], turn: [0, 0, (i * Math.PI) / 4], scale: [3.5, 0.05, 0.05] });
  const frames = new THREE.InstancedMesh(weld(cage), plated, fans.length);
  const blades: Part[] = [{ geometry: tube, color: 0xa8802a, at: [0, 0, 0.2], turn: [Math.PI / 2, 0, 0], scale: [0.34, 0.26, 0.34] }];
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    blades.push({ geometry: box, color: 0x969da6, at: [Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0.2], turn: [0.5, 0, a], scale: [1.3, 0.5, 0.05] });
  }
  const rotors = new THREE.InstancedMesh(weld(blades), plated, fans.length);
  fans.forEach((f, i) => frames.setMatrixAt(i, matrix.compose(f.at, spin.setFromEuler(euler.set(0, f.turn, 0)), size.set(1, 1, 1))));
  for (const mesh of [frames, rotors]) { mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); }

  // ---- flags --------------------------------------------------------------------
  const flagUniforms = { uWind: city.uniforms.time };
  const banner = (color: number): THREE.BufferGeometry => {
    const sheet = new THREE.PlaneGeometry(2.6, 1.4, 14, 5).translate(1.3, 0, 0);
    const tints = new Float32Array(sheet.attributes.position.count * 3);
    const base = new THREE.Color(color);
    for (let i = 0; i < sheet.attributes.position.count; i += 1) {
      // A pale band down the middle, and a fly edge that has seen some weather.
      const light = Math.abs(sheet.attributes.position.getY(i)) < 0.2 ? 1.9 : 1 - sheet.attributes.position.getX(i) * 0.09;
      tints[i * 3] = base.r * light;
      tints[i * 3 + 1] = base.g * light;
      tints[i * 3 + 2] = base.b * light;
    }
    sheet.setAttribute('color', new THREE.BufferAttribute(tints, 3));
    return sheet;
  };
  const canvas = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 1, vertexColors: true, roughness: 0.82, side: THREE.DoubleSide });
  canvas.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = flagUniforms.uWind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWind;')
      .replace('#include <beginnormal_vertex>', `
        float flagPhase = modelMatrix[3][0] * 0.7 + modelMatrix[3][2];
        float flagWave = position.x * 2.6 - uWind * 7.0 + position.y * 0.9 + flagPhase;
        vec3 objectNormal = normalize(vec3(-cos(flagWave) * 0.55 * min(1.0, position.x), 0.0, 1.0));`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = position;
        transformed.z += sin(flagWave) * 0.2 * min(1.0, position.x);
        transformed.y -= position.x * 0.14 + sin(uWind * 1.3 + flagPhase) * position.x * 0.05;`);
  };
  const banners = new Map<number, THREE.BufferGeometry>();
  dressing.flags.forEach((f, i) => {
    let sheet = banners.get(f.color);
    if (!sheet) { sheet = banner(f.color); banners.set(f.color, sheet); }
    const mesh = new THREE.Mesh(sheet, canvas);
    mesh.position.set(f.x, f.y, f.z);
    mesh.rotation.y = 0.45 + Math.sin(i * 2.4) * 0.25;
    mesh.castShadow = true;
    scene.add(mesh);
  });

  // ---- steam ----------------------------------------------------------------------
  const each = full ? 7 : 4;
  const puffs = dressing.vents.length * each;
  const sheet = new THREE.PlaneGeometry(1, 1);
  const steam = new THREE.InstancedBufferGeometry();
  steam.index = sheet.index;
  steam.setAttribute('position', sheet.attributes.position);
  steam.setAttribute('uv', sheet.attributes.uv);
  const from = new Float32Array(puffs * 4);
  dressing.vents.forEach((v, i) => { for (let k = 0; k < each; k += 1) from.set([v.x, v.y, v.z, k / each + i * 0.137], (i * each + k) * 4); });
  steam.setAttribute('aFrom', new THREE.InstancedBufferAttribute(from, 4));
  steam.instanceCount = puffs;
  const steamUniforms = { uTime: city.uniforms.time, uPuff: { value: puffTexture(kit) }, uTint: { value: new THREE.Color(0.09, 0.115, 0.17) } };
  const plume = new THREE.Mesh(steam, new THREE.ShaderMaterial({
    uniforms: steamUniforms, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 aFrom; uniform float uTime; varying vec2 vUv; varying float vShow;
      void main() {
        float age = fract(uTime * 0.17 + aFrom.w);
        float seed = floor(uTime * 0.17 + aFrom.w) + aFrom.w * 31.0;
        vec3 at = aFrom.xyz + vec3(age * age * 3.4 + sin(seed) * 0.5 * age, age * 6.2, -age * age * 1.8 + cos(seed * 1.7) * 0.5 * age);
        float c = cos(seed + age * 1.4); float s = sin(seed + age * 1.4);
        vec4 m = viewMatrix * vec4(at, 1.0);
        m.xy += mat2(c, s, -s, c) * position.xy * (0.8 + age * 4.2);
        vUv = uv;
        vShow = smoothstep(0.0, 0.12, age) * (1.0 - age) * (1.0 - age) * exp(-m.z * m.z * 0.00009) * smoothstep(1.5, 5.0, -m.z);
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: `uniform sampler2D uPuff; uniform vec3 uTint; varying vec2 vUv; varying float vShow;
      void main() {
        float a = texture2D(uPuff, vUv).a * vShow * 0.8;
        gl_FragColor = vec4(uTint, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  plume.frustumCulled = false;
  plume.renderOrder = 4;
  scene.add(plume);

  // ---- pigeons ----------------------------------------------------------------------
  const feather = new THREE.MeshStandardMaterial({ map: cloth, bumpMap: cloth, bumpScale: 0.6, vertexColors: true, roughness: 0.72 });
  const ball = new THREE.SphereGeometry(1, 9, 7);
  const birdBody = weld([
    { geometry: ball, color: 0x6c7482, at: [0, 0.14, 0], turn: [0.25, 0, 0], scale: [0.085, 0.09, 0.17] },
    { geometry: ball, color: 0x3e5a58, at: [0, 0.24, 0.13], scale: [0.05, 0.06, 0.055] },
    { geometry: new THREE.ConeGeometry(1, 1, 5), color: 0xc98a4a, at: [0, 0.235, 0.2], turn: [Math.PI / 2, 0, 0], scale: [0.016, 0.05, 0.016] },
    { geometry: box, color: 0x4a515d, at: [0, 0.12, -0.2], turn: [0.15, 0, 0], scale: [0.1, 0.02, 0.16] },
  ]);
  const wingSide = (side: number): THREE.BufferGeometry => weld([
    { geometry: box, color: 0x7d8694, at: [side * 0.13, 0, 0], scale: [0.26, 0.018, 0.17] },
    { geometry: box, color: 0x3b414c, at: [side * 0.3, 0, -0.03], turn: [0, side * 0.35, 0], scale: [0.2, 0.014, 0.12] },
  ]);
  const flocks: Flock[] = [];
  const roosts = city.roofs.filter((r, i) => r.use === 'start' || (r.use === 'plain' && i % (full ? 4 : 8) === 1));
  for (const roof of roosts) {
    const birds: Bird[] = [];
    const west = roof.use === 'start' ? -1 : random() < 0.5 ? 1 : -1;
    for (let i = 0; i < 8; i += 1) {
      const edge = i < 5;
      const x = edge ? roof.x + west * (roof.hw + 0.2) : roof.x + west * (roof.hw - 1 - random() * 2.4);
      const z = roof.z - roof.hd * 0.6 + i * 0.62 + random() * 0.35;
      const home = new THREE.Vector3(x, edge ? roof.y + 0.75 : roof.y, z);
      birds.push({ home, turn: random() * 6.28, phase: random() * 6.28, reach: 9 + random() * 9, at: home.clone(), facing: random() * 6.28 });
    }
    flocks.push({ birds, middle: birds[3].home.clone(), away: -1 });
  }
  const total = flocks.length * 8;
  const bodies = new THREE.InstancedMesh(birdBody, feather, total);
  const lefts = new THREE.InstancedMesh(wingSide(1), feather, total);
  const rights = new THREE.InstancedMesh(wingSide(-1), feather, total);
  for (const mesh of [bodies, lefts, rights]) { mesh.castShadow = true; mesh.frustumCulled = false; scene.add(mesh); }
  const GONE = 17;
  const whole = new THREE.Matrix4();
  const wing = new THREE.Matrix4();
  const before = new THREE.Vector3();
  const flyBirds = (dt: number, time: number, view: LifeView) => {
    let n = 0;
    for (const flock of flocks) {
      if (flock.away < 0 && flock.middle.distanceTo(view.at) < 5 + Math.min(6, view.speed * 0.45)) { flock.away = 0; flushed(flock.middle); }
      if (flock.away >= 0) { flock.away += dt; if (flock.away > GONE + 4 && flock.middle.distanceTo(view.at) > 16) flock.away = -1; else if (flock.away > GONE - 4 && flock.middle.distanceTo(view.at) < 16) flock.away = GONE - 4; }
      for (const b of flock.birds) {
        const t = flock.away;
        const aloft = t < 0 ? 0 : smooth((t - b.phase * 0.05) / 1.6) * (1 - smooth((t - GONE) / 4));
        before.copy(b.at);
        const a = b.turn + t * (0.55 + b.phase * 0.03);
        b.at.set(
          b.home.x + Math.cos(a) * b.reach * aloft + Math.sin(b.turn) * 9 * aloft,
          b.home.y + (10 + Math.sin(t * 0.7 + b.phase) * 2.5) * aloft,
          b.home.z + Math.sin(a) * b.reach * aloft + Math.cos(b.turn) * 9 * aloft,
        );
        const dx = b.at.x - before.x;
        const dz = b.at.z - before.z;
        if (Math.hypot(dx, dz) > 0.02) b.facing = Math.atan2(dx, dz); else if (aloft === 0 && Math.sin(time * 0.6 + b.phase * 5) > 0.995) b.facing += dt * 4;
        const peck = aloft > 0 ? 0 : Math.max(0, Math.sin(time * 2.2 + b.phase * 3) - 0.75) * 2.6;
        whole.compose(b.at, spin.setFromEuler(euler.set(peck + aloft * -0.15, b.facing, 0, 'YXZ')), size.setScalar(1.35));
        bodies.setMatrixAt(n, whole);
        const flap = aloft > 0 ? Math.sin(time * 26 + b.phase * 9) * 0.95 + 0.15 : 0;
        for (const [mesh, side] of [[lefts, 1], [rights, -1]] as Array<[THREE.InstancedMesh, number]>) {
          // Folded against the body on a perch, beating in the air.
          wing.compose(place.set(side * (aloft > 0 ? 0.06 : 0.075), 0.18, aloft > 0 ? 0 : -0.05), spin.setFromEuler(aloft > 0 ? euler.set(0, 0, side * flap, 'XYZ') : euler.set(0.3, side * 1.45, 0, 'YXZ')), size.set(aloft > 0 ? 1 : 0.7, 1, aloft > 0 ? 1 : 0.6));
          mesh.setMatrixAt(n, wing.premultiply(whole));
        }
        n += 1;
      }
    }
    for (const mesh of [bodies, lefts, rights]) mesh.instanceMatrix.needsUpdate = true;
  };

  // ---- the roof lamp nearest the player, once there is power for it --------------
  const lamp = new THREE.PointLight(0xffb566, 0, 34, 1.3);
  scene.add(lamp);

  return {
    update(dt, time, view) {
      // Spun by the wind in the blackout, and by their motors after it.
      dressing.turbines.forEach((t, i) => {
        turbines.setMatrixAt(i, matrix.compose(place.set(t.x, t.y, t.z), spin.setFromEuler(euler.set(0, time * (view.powered[t.district] ? 9 : 1.6 + (i % 3) * 0.7) + i, 0, 'XYZ')), size.setScalar(1.5)));
      });
      if (dressing.turbines.length > 0) turbines.instanceMatrix.needsUpdate = true;
      fans.forEach((f, i) => {
        f.speed += ((view.powered[f.district] ? 19 : 0) - f.speed) * Math.min(1, dt * 0.5);
        f.spin += (f.speed + Math.sin(time * 0.4 + i) * 0.14) * dt;
        rotors.setMatrixAt(i, matrix.compose(f.at, spin.setFromEuler(euler.set(0, f.turn, f.spin, 'YXZ')), size.set(1, 1, 1)));
        if (f.speed > 6 && f.at.distanceTo(view.at) < 90 && Math.random() < dt * 7) {
          const nx = Math.sin(f.turn);
          const nz = Math.cos(f.turn);
          particles.emit({ x: f.at.x + nx, y: f.at.y - 1 + Math.random() * 2, z: f.at.z + nz, vx: nx * 7, vy: -5 - Math.random() * 5, vz: nz * 7, life: 1, size: 0.9, r: 0.1, g: 0.13, b: 0.17, drag: 0.7 });
        }
      });
      rotors.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < FEET; i += 1) {
        const foot = view.feet[i];
        const up = foot ? foot.at.y - foot.floor : 0;
        const wide = foot && up < 14 && up > -0.5 ? 1.5 + up * 0.12 : 0.0001;
        feet.setMatrixAt(i, matrix.compose(foot ? place.set(foot.at.x, foot.floor + 0.045, foot.at.z) : place.set(0, -9, 0), spin.identity(), size.set(wide, 1, wide)));
      }
      feet.instanceMatrix.needsUpdate = true;

      flyBirds(dt, time, view);

      // Rain breaking on whatever is under it near the player.
      const drops = full ? 3 : 1;
      for (let i = 0; i < drops; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const r = 1 + Math.sqrt(Math.random()) * 13;
        const x = view.at.x + Math.cos(a) * r;
        const z = view.at.z + Math.sin(a) * r;
        const floor = city.solids.floor(x, z, view.at.y + 7);
        if (floor < view.at.y - 12 || floor < city.uniforms.gas.value) continue;
        for (let k = 0; k < 2; k += 1) particles.emit({ x, y: floor + 0.04, z, vx: (Math.random() - 0.5) * 1.6, vy: 1.4 + Math.random(), vz: (Math.random() - 0.5) * 1.6, life: 0.24, size: 0.055, r: 0.34, g: 0.44, b: 0.62, lift: -10 });
      }

      let least = 900;
      let on = false;
      dressing.lamps.forEach((list, district) => {
        for (const l of list) {
          const away = l.distanceTo(view.at);
          if (away < least) { least = away; on = view.powered[district]; if (away < 60) place.copy(l); }
        }
      });
      // Faded out with distance, so it is never seen to jump from one roof to the next.
      const wanted = on ? 62 * Math.max(0, Math.min(1, (22 - least) / 9)) : 0;
      if (wanted > 0) lamp.position.set(place.x, place.y + 1.6, place.z);
      lamp.intensity = wanted;
    },
    reset() {
      for (const flock of flocks) { flock.away = -1; for (const b of flock.birds) b.at.copy(b.home); }
      for (const f of fans) f.speed = 0;
    },
  };
}
