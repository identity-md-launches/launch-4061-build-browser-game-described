// The last touch on the picture, after the bloom: cold shadows and warm lights,
// darker corners, a little grain, and what the gas and a blow do to the eyes.
// Skipped with the rest of the post-processing at low quality.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

export interface Grade {
  pass: ShaderPass;
  /** woozy: 0 to 1, the laughing gas. hurt: 0 to 1. power: 0 to 1, how much of the city has light. */
  set(time: number, woozy: number, hurt: number, power: number, calm: boolean): void;
}

export function buildGrade(): Grade {
  const uniforms = {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 }, uWoozy: { value: 0 }, uHurt: { value: 0 }, uPower: { value: 0 }, uGrain: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uWoozy; uniform float uHurt; uniform float uPower; uniform float uGrain; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec2 out2 = vUv - 0.5;
        float edge = dot(out2, out2);
        vec2 at = vUv + vec2(sin(vUv.y * 11.0 + uTime * 2.6), cos(vUv.x * 9.0 + uTime * 2.1)) * 0.007 * uWoozy;
        vec3 color = texture2D(tDiffuse, at).rgb;
        float split = uHurt * 0.012 * edge + uWoozy * 0.004;
        if (split > 0.0002) { color.r = texture2D(tDiffuse, at + out2 * split * 2.0).r; color.b = texture2D(tDiffuse, at - out2 * split * 2.0).b; }
        float light = dot(color, vec3(0.299, 0.587, 0.114));
        // Shadows lean to blue, lights to gold, more so as the city wakes.
        color += mix(vec3(-0.012, 0.002, 0.02), vec3(0.03, 0.012, -0.02), smoothstep(0.08, 0.75, light)) * (0.7 + uPower * 0.6);
        color = mix(vec3(light), color, 1.1 + uPower * 0.06);
        color = mix(color, color * color * (3.0 - 2.0 * color), 0.16);
        color = mix(color, color * vec3(0.72, 1.12, 0.62), uWoozy * smoothstep(0.02, 0.4, edge));
        color *= 1.0 - smoothstep(0.14, 0.62, edge) * 0.36;
        color += (hash(vUv * 917.0 + fract(uTime) * 13.0) - 0.5) * 0.022 * uGrain;
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  return {
    pass: new ShaderPass(material),
    set(time, woozy, hurt, power, calm) {
      uniforms.uTime.value = calm ? 0 : time;
      uniforms.uWoozy.value = calm ? 0 : woozy;
      uniforms.uHurt.value = calm ? 0 : hurt;
      uniforms.uPower.value = power;
      uniforms.uGrain.value = calm ? 0 : 1;
    },
  };
}
