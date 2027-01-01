// The lines strung from each breaker to its district's generator. Dead cable
// in the blackout; once the breaker is closed, light runs along it towards the
// machine, so a line that glows is a line to follow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City } from './city';
import type { Breaker } from './machines';
import { weld, type Part } from './shapes';
import { gassed } from './surfaces';
import { grainTexture } from './textures';

export interface Cables {
  update(dt: number, time: number, breakers: Breaker[], running: boolean[]): void;
}

const mergeInto = (parts: Part[], geometry: THREE.BufferGeometry, color: number) => { parts.push({ geometry, color }); };

export function buildCables(kit: Kit, scene: THREE.Scene, city: City): Cables {
  const metal = grainTexture(kit, 'metal');
  const dead: Part[] = [];
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tube = new THREE.CylinderGeometry(1, 1.25, 1, 8);
  const bell = new THREE.CylinderGeometry(0.6, 1, 1, 10);
  const live = city.breakers.map(({ roof, district }) => {
    const g = city.generators[district];
    const foot = new THREE.Vector3(roof.x + 1.5, roof.y, roof.z - roof.hd + 0.35);
    const head = new THREE.Vector3(g.x - 3.1 + (roof.x > g.x ? 6.2 : 0), g.y, g.z);
    // Masts as tall as they have to be for the line to clear the towers between.
    let tall = 6;
    let curve = new THREE.QuadraticBezierCurve3();
    for (; tall < 24; tall += 2) {
      const a = new THREE.Vector3(foot.x, foot.y + tall, foot.z);
      const b = new THREE.Vector3(head.x, head.y + tall * 0.7 + 1.5, head.z);
      const low = a.clone().lerp(b, 0.5);
      low.y -= 2 + a.distanceTo(b) * 0.035;
      curve = new THREE.QuadraticBezierCurve3(a, low, b);
      let open = true;
      const points = curve.getPoints(12);
      for (let i = 1; i < 12 && open; i += 1) open = city.solids.clear(points[i].x, points[i].y, points[i].z, points[i + 1].x, points[i + 1].y, points[i + 1].z, 0.3) >= 1;
      if (open) break;
    }
    for (const [at, end] of [[foot, curve.v0], [head, curve.v2]]) {
      const high = end.y - at.y;
      dead.push(
        { geometry: tube, color: 0x5d646d, at: [at.x, at.y + high / 2, at.z], scale: [0.09, high, 0.09] },
        { geometry: box, color: 0x4b5058, at: [at.x, end.y - 0.35, at.z], scale: [0.9, 0.09, 0.09] },
        { geometry: bell, color: 0x8a5a3a, at: [at.x, end.y - 0.12, at.z], scale: [0.13, 0.26, 0.13] },
        { geometry: box, color: 0x3b4048, at: [at.x, at.y + 0.12, at.z], scale: [0.5, 0.24, 0.5] },
      );
    }
    mergeInto(dead, new THREE.TubeGeometry(curve, 26, 0.045, 5), 0x23262c);
    const uniforms = { uTime: { value: 0 }, uOn: { value: 0 }, uColor: { value: new THREE.Color(0.45, 0.85, 1.5) } };
    const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.055, 5), new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying float vAlong; varying float vFar; void main() { vAlong = uv.x; vec4 m = modelViewMatrix * vec4(position, 1.0); vFar = -m.z; gl_Position = projectionMatrix * m; }',
      fragmentShader: `uniform float uTime; uniform float uOn; uniform vec3 uColor; varying float vAlong; varying float vFar;
        void main() {
          float run = fract(vAlong * 3.0 - uTime * 0.85);
          float light = (0.1 + pow(run, 9.0) * 1.7) * step(vAlong, uOn) * exp(-vFar * 0.005);
          gl_FragColor = vec4(uColor * light, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    glow.renderOrder = 4;
    glow.visible = false;
    scene.add(glow);
    return { glow, uniforms, district };
  });
  const lines = new THREE.Mesh(weld(dead), gassed(new THREE.MeshStandardMaterial({ map: metal, bumpMap: metal, bumpScale: 0.8, vertexColors: true, roughness: 0.6, metalness: 0.35 }), city.uniforms));
  lines.castShadow = true;
  scene.add(lines);

  return {
    update(dt, time, breakers, running) {
      live.forEach((line, i) => {
        const on = breakers[i].thrown;
        const u = line.uniforms;
        u.uOn.value = on ? Math.min(1.01, u.uOn.value + dt * 0.7) : 0;
        u.uTime.value = time;
        // Blue while it waits for the generator, warm once the district has its light.
        if (running[line.district]) u.uColor.value.setRGB(1.3, 0.8, 0.36); else u.uColor.value.setRGB(0.45, 0.85, 1.5);
        line.glow.visible = on;
      });
    },
  };
}
