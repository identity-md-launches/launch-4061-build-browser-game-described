// The pulse: a shell of blue light that runs out from the hero, and the one
// spare lamp that answers every hit, burst and spark with a flash of its own.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export const PULSE_RANGE = 14;

export interface Pulse {
  /** Sends a shell out from a place, in a colour, to a distance. */
  fire(at: THREE.Vector3, color?: number, reach?: number): void;
  /** A short flash of light. */
  flash(at: THREE.Vector3, color: number, strength: number): void;
  update(dt: number): void;
  clear(): void;
}

export function buildPulse(kit: Kit, scene: THREE.Scene): Pulse {
  const uniforms = { uAge: { value: 1 }, uColor: { value: new THREE.Color(0.3, 0.72, 1.35) } };
  let span = PULSE_RANGE;
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 22), new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt;
      void main() {
        vec4 m = modelViewMatrix * vec4(position, 1.0);
        vNormalAt = normalMatrix * normal; vEye = -m.xyz; vAt = position;
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: `varying vec3 vNormalAt; varying vec3 vEye; varying vec3 vAt; uniform float uAge; uniform vec3 uColor;
      void main() {
        float side = 1.0 - abs(dot(normalize(vNormalAt), normalize(vEye)));
        float arcs = 0.55 + 0.45 * sin(atan(vAt.z, vAt.x) * 11.0 + vAt.y * 17.0 + uAge * 24.0);
        float light = pow(side, 2.6) * arcs * (1.0 - uAge) * 1.5;
        gl_FragColor = vec4(uColor * light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  shell.visible = false;
  shell.frustumCulled = false;
  shell.renderOrder = 7;
  scene.add(shell);
  const lamp = new THREE.PointLight(0xffffff, 0, 26, 1.5);
  scene.add(lamp);
  let age = 1;

  return {
    fire(at, color, reach = PULSE_RANGE) {
      age = 0;
      span = reach;
      if (color === undefined) uniforms.uColor.value.setRGB(0.3, 0.72, 1.35); else uniforms.uColor.value.setHex(color).multiplyScalar(kit.reducedMotion ? 0.5 : 1.2);
      shell.position.copy(at);
      shell.visible = true;
    },
    flash(at, color, strength) {
      // Less motion asks for no flashes; a dim answer is kept so a hit can still be seen.
      const wanted = strength * (kit.reducedMotion ? 0.25 : 1);
      if (wanted < lamp.intensity) return;
      lamp.position.copy(at);
      lamp.color.setHex(color);
      lamp.intensity = wanted;
    },
    update(dt) {
      lamp.intensity = lamp.intensity < 0.5 ? 0 : lamp.intensity * Math.max(0, 1 - dt * 7);
      if (age >= 1) { shell.visible = false; return; }
      age = Math.min(1, age + dt * (span > PULSE_RANGE ? 0.9 : 2.1));
      uniforms.uAge.value = age;
      shell.scale.setScalar(0.5 + span * (1 - (1 - age) * (1 - age)));
    },
    clear() { age = 1; shell.visible = false; lamp.intensity = 0; },
  };
}
