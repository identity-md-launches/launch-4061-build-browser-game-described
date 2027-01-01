// Everything over and under the roofs: the clouds, the moon, the rain, the
// rising gas, and the Bat-Signal's beam when the city has power again.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { beam as lightShaft, type CityUniforms } from './surfaces';
import { glowTexture, signalTexture } from './textures';

const NOISE = `
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }`;

export interface Sky {
  moon: THREE.DirectionalLight;
  update(dt: number, time: number, camera: THREE.PerspectiveCamera, focus: THREE.Vector3, power: number): void;
  /** 0 dark to 1 the signal at full strength. */
  signal: number;
  flash: number;
  /** Rockets over the city for this many seconds: the end of the night. */
  party: number;
  /** Takes up the player's quality setting: the moon's shadow map, the gas sheets and the rain. */
  suit(quality: Kit['quality']): void;
}

export const FOG_COLOR = 0x0b1322;
/** Moonlight comes over the player's left shoulder, so the walls ahead are never flat black. */
const MOONLIGHT = new THREE.Vector3(-0.6, 0.62, 0.5).normalize();

export function buildSky(kit: Kit, scene: THREE.Scene, city: CityUniforms, lamp: THREE.Vector3): Sky {
  scene.fog = new THREE.FogExp2(FOG_COLOR, 0.0052);
  scene.background = new THREE.Color(FOG_COLOR);

  const skyUniforms = { uTime: { value: 0 }, uPower: { value: 0 }, uFlash: { value: 0 }, uMoon: { value: new THREE.Vector3(-0.5, 0.42, -0.76).normalize() } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(840, 32, 20), new THREE.ShaderMaterial({
    uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir; uniform float uTime; uniform float uPower; uniform float uFlash; uniform vec3 uMoon; ${NOISE}
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 low = vec3(0.014, 0.026, 0.052) + vec3(0.11, 0.055, 0.02) * uPower;
        vec3 color = mix(low, vec3(0.006, 0.011, 0.028), smoothstep(0.0, 0.55, h));
        vec2 at = d.xz / (h + 0.22) * 1.5 + uTime * 0.006;
        float cloud = smoothstep(0.42, 0.85, fbm(at * 1.7));
        float near = max(0.0, dot(d, uMoon));
        float moon = smoothstep(0.99905, 0.9993, near);
        // Seas and craters, and a limb that falls away, so it is a face and not a lamp.
        float seas = smoothstep(0.35, 0.7, noise(d.xy * 46.0 + 3.0)) * 0.42 + noise(d.xy * 150.0) * 0.2;
        float limb = 0.55 + 0.45 * smoothstep(0.99905, 0.99965, near);
        color += vec3(0.72, 0.78, 0.9) * moon * (1.0 - cloud * 0.8) * (1.0 - seas) * limb * 1.05;
        // A few stars where the cloud is thin.
        vec2 cell = floor(d.xz / (h + 0.3) * 150.0);
        float star = step(0.9965, hash(cell)) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(cell + 4.0) * 40.0));
        color += vec3(0.5, 0.58, 0.75) * star * (1.0 - cloud) * smoothstep(0.12, 0.4, h) * (1.0 - moon);
        color += vec3(0.16, 0.2, 0.3) * (pow(near, 60.0) * 0.8 + pow(near, 9.0) * 0.22) * (0.35 + cloud);
        color += cloud * (vec3(0.02, 0.028, 0.046) + vec3(0.07, 0.04, 0.018) * uPower) * smoothstep(-0.02, 0.25, d.y);
        color += vec3(0.4, 0.46, 0.62) * uFlash * (0.25 + cloud);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  dome.frustumCulled = false;
  dome.renderOrder = 1; // after everything solid, so only the sky that shows is worked out
  scene.add(dome);

  const moon = new THREE.DirectionalLight(0xa9c2ff, 2.7);
  moon.castShadow = true;
  moon.shadow.camera.left = -52;
  moon.shadow.camera.right = 52;
  moon.shadow.camera.top = 52;
  moon.shadow.camera.bottom = -52;
  moon.shadow.camera.near = 10;
  moon.shadow.camera.far = 260;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.06;
  scene.add(moon, moon.target);
  const fill = new THREE.HemisphereLight(0x6b84b0, 0x1c2618, 1.7);
  scene.add(fill);

  // The gas: slow sheets, the upper one thin.
  const gasUniforms = { uTime: city.time, uCentre: { value: new THREE.Vector2() } };
  const sheets = [0, 1, 2].map((k) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: { ...gasUniforms, uThin: { value: k * 0.16 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vAt; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xz; vec4 m = viewMatrix * w; vFar = length(m.xyz); gl_Position = projectionMatrix * m; }',
      fragmentShader: `varying vec2 vAt; varying float vFar; uniform float uTime; uniform float uThin; ${NOISE}
        void main() {
          float a = fbm(vAt * 0.035 + vec2(uTime * 0.05, -uTime * 0.035) + uThin * 9.0);
          float b = fbm(vAt * 0.09 - vec2(uTime * 0.07, uTime * 0.05) + a * 2.0);
          float puff = smoothstep(0.24 + uThin, 0.82, a * 0.6 + b * 0.55);
          vec3 color = mix(vec3(0.04, 0.13, 0.03), vec3(0.24, 0.5, 0.12), puff);
          float fade = exp(-vFar * vFar * 0.000022);
          gl_FragColor = vec4(mix(vec3(0.005, 0.012, 0.024), color, fade), (0.25 + puff * 0.65 - uThin * 0.9) * smoothstep(0.3, 5.0, vFar));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = 2 + k;
    scene.add(mesh);
    return mesh;
  });

  // Rain: short lines that fall and wrap round the camera.
  const drops = 1500;
  const at = new Float32Array(drops * 6);
  const end = new Float32Array(drops * 2);
  for (let i = 0; i < drops; i += 1) {
    const x = Math.random() * 50;
    const y = Math.random() * 40;
    const z = Math.random() * 50;
    at.set([x, y, z, x, y, z], i * 6);
    end[i * 2 + 1] = 1;
  }
  const rainGeometry = new THREE.BufferGeometry();
  rainGeometry.setAttribute('position', new THREE.BufferAttribute(at, 3));
  rainGeometry.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  const rainUniforms = { uTime: city.time, uEye: { value: new THREE.Vector3() } };
  const rain = new THREE.LineSegments(rainGeometry, new THREE.ShaderMaterial({
    uniforms: rainUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aEnd; uniform float uTime; uniform vec3 uEye; varying float vFade;
      void main() {
        vec3 fall = vec3(-3.0, -26.0, 1.5);
        vec3 box = vec3(50.0, 40.0, 50.0);
        vec3 p = mod(position + fall * uTime - uEye, box) - box * 0.5 + uEye;
        p -= fall * aEnd * 0.026;
        vec4 m = viewMatrix * vec4(p, 1.0);
        vFade = smoothstep(26.0, 4.0, -m.z) * smoothstep(0.6, 2.5, -m.z);
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: 'varying float vFade; void main() { gl_FragColor = vec4(vec3(0.32, 0.4, 0.55) * vFade * 0.3, 1.0); }',
  }));
  rain.frustumCulled = false;
  rain.renderOrder = 6;
  scene.add(rain);

  // The Bat-Signal: a beam from the lamp and the bat on the clouds.
  const target = new THREE.Vector3(lamp.x + 34, 172, lamp.z - 150);
  const reach = target.distanceTo(lamp);
  const shaft = lightShaft(0xffeebb, 0, 1.1);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(30, 1.3, reach, 32, 1, true).translate(0, reach / 2, 0), shaft.material);
  // The bright end of the picture belongs at the lamp.
  const uv = beam.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setY(i, 1 - uv.getY(i));
  beam.position.copy(lamp);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), target.clone().sub(lamp).normalize());
  beam.renderOrder = 4;
  beam.frustumCulled = false;
  scene.add(beam);
  const discMaterial = new THREE.MeshBasicMaterial({ map: signalTexture(kit), color: 0xfff0c4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(74, 74), discMaterial);
  disc.position.copy(target);
  disc.renderOrder = 4;
  scene.add(disc);
  const haloMaterial = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xffe9b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const halo = new THREE.Sprite(haloMaterial);
  halo.position.copy(lamp);
  halo.scale.setScalar(12);
  scene.add(halo);

  // Forked lightning: a ribbon drawn afresh for every strike, far out over the skyline.
  const FORKS = 46;
  const boltAt = new THREE.BufferAttribute(new Float32Array(FORKS * 18), 3);
  const boltGeometry = new THREE.BufferGeometry();
  boltGeometry.setAttribute('position', boltAt);
  const boltMaterial = new THREE.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const bolt = new THREE.Mesh(boltGeometry, boltMaterial);
  bolt.frustumCulled = false;
  bolt.visible = false;
  scene.add(bolt);
  const fork = (camera: THREE.PerspectiveCamera) => {
    const angle = camera.rotation.y + (Math.random() - 0.5) * 1.1;
    const cx = camera.position.x - Math.sin(angle) * 430;
    const cz = camera.position.z - Math.cos(angle) * 430;
    const sx = Math.cos(angle);
    const sz = -Math.sin(angle);
    let piece = 0;
    const run = (along: number, y: number, thick: number, steps: number, lean: number) => {
      for (let i = 0; i < steps && piece < FORKS; i += 1) {
        const next = along + (Math.random() - 0.5) * 24 + lean;
        const low = y - 9 - Math.random() * 8;
        const o = piece * 6;
        const put = (k: number, a: number, h: number) => boltAt.setXYZ(o + k, cx + sx * a, h, cz + sz * a);
        put(0, along - thick, y); put(1, next - thick, low); put(2, next + thick, low);
        put(3, along - thick, y); put(4, next + thick, low); put(5, along + thick, y);
        piece += 1;
        if (steps > 14 && Math.random() < 0.28) run(next, low, thick * 0.45, 5, (Math.random() < 0.5 ? -1 : 1) * 9);
        along = next;
        y = low;
        thick *= 0.96;
      }
    };
    run((Math.random() - 0.5) * 60, 270, 1.5, 22, 0);
    while (piece < FORKS) { for (let k = 0; k < 6; k += 1) boltAt.setXYZ(piece * 6 + k, cx, -50, cz); piece += 1; }
    boltAt.needsUpdate = true;
  };

  // Searchlights over the districts that have power, sweeping the cloud.
  const SPOTS: Array<[number, number, number]> = [[-120, -40, 0.33], [128, -190, 0.6], [-136, -260, 1], [118, -345, 1]];
  const searchers = SPOTS.map(([x, z, need], i) => {
    const light = lightShaft(i % 2 === 0 ? 0xbfd4ff : 0xffe2b0, 0, 1.3);
    const cone = new THREE.CylinderGeometry(13, 0.8, 230, 18, 1, true).translate(0, 115, 0);
    const across = cone.attributes.uv;
    for (let k = 0; k < across.count; k += 1) across.setY(k, 1 - across.getY(k));
    const mesh = new THREE.Mesh(cone, light.material);
    mesh.position.set(x, 24, z);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, light, need, phase: i * 1.7 };
  });

  let shown = 0;
  let boltFor = 0;
  let strike = 14;
  const suit = (quality: Kit['quality']) => {
    const size = quality === 'high' ? 2048 : 1024;
    if (moon.shadow.mapSize.x !== size) {
      moon.shadow.mapSize.set(size, size);
      // The old map goes, and the renderer makes one of the new size.
      moon.shadow.dispose();
      moon.shadow.map = null;
    }
    // The kit draws no shadows at low: without this, surfaces would keep the last ones drawn.
    moon.castShadow = quality !== 'low';
    sheets[2].visible = quality === 'high';
    rainGeometry.setDrawRange(0, (quality === 'low' ? 500 : drops) * 2);
  };
  suit(kit.quality);

  const sky: Sky = {
    suit,
    moon,
    signal: 0,
    flash: 0,
    party: 0,
    update(dt, time, camera, focus, power) {
      skyUniforms.uTime.value = time;
      skyUniforms.uPower.value += (power - skyUniforms.uPower.value) * Math.min(1, dt * 0.6);
      strike -= dt;
      if (strike <= 0) { strike = 16 + Math.random() * 22; if (!kit.reducedMotion) { sky.flash = 1; fork(camera); boltFor = 0.34; } }
      boltFor = Math.max(0, boltFor - dt);
      bolt.visible = boltFor > 0;
      boltMaterial.opacity = boltFor > 0 ? (0.5 + 0.5 * Math.sin(boltFor * 90)) * Math.min(1, boltFor * 6) : 0;
      for (const s of searchers) {
        const want = power >= s.need ? 0.11 : 0;
        s.light.strength.value += (want - s.light.strength.value) * Math.min(1, dt * 0.8);
        s.mesh.visible = s.light.strength.value > 0.003;
        s.mesh.rotation.set(Math.sin(time * 0.21 + s.phase) * 0.42, 0, Math.cos(time * 0.17 + s.phase * 2) * 0.42);
      }
      sky.flash = Math.max(0, sky.flash - dt * 2.2);
      const flicker = sky.flash * (0.6 + 0.4 * Math.sin(time * 50));
      skyUniforms.uFlash.value = flicker;
      fill.intensity = 1.7 + flicker * 1.6 + power * 0.25;
      dome.position.copy(camera.position);
      moon.target.position.set(Math.round(focus.x / 2) * 2, Math.round(focus.y / 2) * 2, Math.round(focus.z / 2) * 2);
      moon.position.copy(moon.target.position).addScaledVector(MOONLIGHT, 130);
      sheets.forEach((sheet, k) => { sheet.position.set(focus.x, city.gas.value + (k - 1) * 1.3, focus.z); });
      rainUniforms.uEye.value.copy(camera.position);
      shown += (sky.signal - shown) * Math.min(1, dt * 1.6);
      shaft.strength.value = shown * 0.3;
      discMaterial.opacity = shown * 0.75;
      haloMaterial.opacity = shown * 0.8;
      beam.visible = shown > 0.01;
      disc.visible = beam.visible;
      halo.visible = beam.visible;
      disc.quaternion.copy(camera.quaternion);
    },
  };
  return sky;
}

/**
 * A small night to reflect: dark below, blue above, the moon, and round the horizon the windows of
 * however much of the city has power (0 to 1).
 */
export function nightReflections(kit: Kit, power: number): THREE.Texture {
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const size = kit.quality === 'high' ? 128 : 64;
  const made = generator.fromScene(smallNight(power), 0.03, 0.1, 60, { size }).texture;
  generator.dispose();
  return made;
}

function smallNight(power: number): THREE.Scene {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const colors = new Float32Array(dome.attributes.position.count * 3);
  for (let i = 0; i < dome.attributes.position.count; i += 1) {
    const t = Math.min(1, Math.max(0, dome.attributes.position.getY(i) / 40 + 0.5));
    colors[i * 3] = 0.02 + t * 0.09;
    colors[i * 3 + 1] = 0.032 + t * 0.13;
    colors[i * 3 + 2] = 0.04 + t * 0.25;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const blob = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(-9, 10, -13, 3, 4, 5.5, 9);
  blob(8, 2, 13, 3, 2.4, 1.5, 0.7);
  blob(0, -14, 4, 5, 0.1, 0.5, 0.05);
  for (let i = 0; i < 26; i += 1) {
    const a = (i / 26) * Math.PI * 2;
    const glow = 0.12 + power * (1.6 + Math.sin(i * 5.1) * 1.1);
    blob(Math.cos(a) * 17, 0.6 + Math.sin(i * 3.7) * 1.7, Math.sin(a) * 17, 0.75, glow, glow * (i % 5 === 0 ? 0.95 : 0.64), glow * (i % 5 === 0 ? 1.1 : 0.3));
  }
  return scene;
}
