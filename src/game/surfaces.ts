// The city's materials. Every surface knows how high the laughing gas stands,
// and every lamp and window knows whether its district has power: when a
// generator starts, the light runs outward from it, street by street.
import * as THREE from 'three';

export interface Grid {
  /** Where the district's generator stands. */
  origin: { value: THREE.Vector2 };
  /** How far from it the light has run, in metres. Below zero: dark. */
  wave: { value: number };
}

export interface CityUniforms {
  gas: { value: number };
  gasColor: { value: THREE.Color };
  time: { value: number };
}

export function cityUniforms(): CityUniforms {
  return { gas: { value: 0 }, gasColor: { value: new THREE.Color(0.075, 0.2, 0.05) }, time: { value: 0 } };
}

/** Drowns whatever is under the gas in green. Laid over every lit surface of the city. */
export function gassed<T extends THREE.Material>(material: T, city: CityUniforms, grid: Grid | null = null): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGas = city.gas;
    shader.uniforms.uGasColor = city.gasColor;
    shader.uniforms.uTime = city.time;
    if (grid) {
      shader.uniforms.uOrigin = grid.origin;
      shader.uniforms.uWave = grid.wave;
    }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCity;')
      .replace('#include <project_vertex>', `
        #ifdef USE_INSTANCING
          vCity = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        #include <project_vertex>`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vCity;
        uniform float uGas;
        uniform vec3 uGasColor;
        uniform float uTime;
        ${grid ? 'uniform vec2 uOrigin; uniform float uWave;' : ''}`)
      .replace('#include <emissivemap_fragment>', grid ? `#include <emissivemap_fragment>
        {
          float away = distance(vCity.xz, uOrigin) + vCity.y * 0.25;
          float on = smoothstep(uWave + 1.0, uWave - 7.0, away);
          float edge = on * smoothstep(uWave - 26.0, uWave - 2.0, away);
          float stutter = 0.55 + 0.45 * sin(uTime * 41.0 + floor(vCity.y * 0.3) * 7.0 + floor(vCity.x * 0.2) * 3.0);
          float candle = 0.0;
          totalEmissiveRadiance *= mix(candle, mix(1.0, 2.6 * stutter, edge), on);
        }` : '#include <emissivemap_fragment>')
      .replace('#include <fog_fragment>', `#include <fog_fragment>
        {
          float swirl = sin(vCity.x * 0.09 + uTime * 0.31) * 1.3 + sin(vCity.z * 0.11 - uTime * 0.27) * 1.3;
          float sunk = smoothstep(uGas + 3.0 + swirl, uGas - 11.0 + swirl, vCity.y);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uGasColor, sunk * 0.93);
        }`);
  };
  material.customProgramCacheKey = () => (grid ? 'gotham-grid' : 'gotham-plain');
  return material;
}

export interface Beam {
  material: THREE.ShaderMaterial;
  color: { value: THREE.Color };
  strength: { value: number };
}

/** A shaft of light: bright where the picture coordinate v is 1, gone at 0, and soft at its sides. */
export function beam(color: number, strength: number, reach: number): Beam {
  const uniforms = { uColor: { value: new THREE.Color(color) }, uStrength: { value: strength }, uReach: { value: reach } };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
      void main() {
        vAlong = uv.y;
        vec4 m = modelViewMatrix * vec4(position, 1.0);
        vNormalAt = normalMatrix * normal;
        vEye = -m.xyz;
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: `uniform vec3 uColor; uniform float uStrength; uniform float uReach; varying float vAlong; varying vec3 vNormalAt; varying vec3 vEye;
      void main() {
        float side = abs(dot(normalize(vNormalAt), normalize(vEye)));
        float light = pow(clamp(vAlong, 0.0, 1.0), uReach) * smoothstep(0.02, 0.85, side) * uStrength;
        gl_FragColor = vec4(uColor * light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return { material, color: uniforms.uColor, strength: uniforms.uStrength };
}
