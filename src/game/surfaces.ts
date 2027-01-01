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

/** Rain lying on whatever faces up: a dark film, pools that shine like glass, and rings where drops land. */
const WET_TOOLS = `
  float wetHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float wetNoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(wetHash(i), wetHash(i + vec2(1.0, 0.0)), f.x), mix(wetHash(i + vec2(0.0, 1.0)), wetHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  vec2 wetRing(vec2 p, float t) {
    vec2 c = floor(p);
    float age = fract(t + wetHash(c));
    vec2 d = fract(p) - 0.5 - (vec2(wetHash(c + 3.1), wetHash(c + 7.7)) - 0.5) * 0.4;
    float r = length(d);
    float at = r - age * 0.3;
    return d / max(r, 0.001) * sin(at * 70.0) * smoothstep(0.07, 0.0, abs(at)) * (1.0 - age);
  }`;
const WET_SURFACE = `
  {
    float faceUp = smoothstep(0.8, 0.97, inverseTransformDirection(nonPerturbedNormal, viewMatrix).y);
    float lie = wetNoise(vCity.xz * 0.21) * 0.65 + wetNoise(vCity.xz * 0.77 + 9.0) * 0.35;
    float pool = smoothstep(0.46, 0.55, lie) * faceUp;
    float close = smoothstep(46.0, 14.0, length(vViewPosition));
    vec2 ring = (wetRing(vCity.xz * 1.5, uTime * 1.3) + wetRing(vCity.xz * 2.3 + 5.0, uTime * 1.7)) * close;
    normal = normalize(mix(normal, nonPerturbedNormal, pool * 0.94) + (viewMatrix * vec4(ring.x, 0.0, ring.y, 0.0)).xyz * pool * 0.3);
    diffuseColor.rgb *= mix(1.0, 0.86, faceUp) * mix(1.0, 0.45, pool);
    roughnessFactor = mix(roughnessFactor * mix(1.0, 0.72, faceUp), 0.17, pool);
  }`;

/**
 * Drowns whatever is under the gas in green. Laid over every lit surface of the city.
 * grid makes its glow wait for a district's power; wet leaves rain lying on it.
 */
export function gassed<T extends THREE.Material>(material: T, city: CityUniforms, grid: Grid | null = null, wet = false): T {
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
        ${grid ? 'uniform vec2 uOrigin; uniform float uWave;' : ''}
        ${wet ? WET_TOOLS : ''}`)
      .replace('#include <normal_fragment_maps>', wet ? `#include <normal_fragment_maps>\n${WET_SURFACE}` : '#include <normal_fragment_maps>')
      .replace('#include <emissivemap_fragment>', grid ? `#include <emissivemap_fragment>
        {
          float away = distance(vCity.xz, uOrigin) + vCity.y * 0.25;
          float on = smoothstep(uWave + 1.0, uWave - 7.0, away);
          float edge = on * smoothstep(uWave - 26.0, uWave - 2.0, away);
          float stutter = 0.55 + 0.45 * sin(uTime * 41.0 + floor(vCity.y * 0.3) * 7.0 + floor(vCity.x * 0.2) * 3.0);
          float candle = 0.0;
          totalEmissiveRadiance *= mix(candle, mix(1.0, 2.6 * stutter, edge), on);
        }` : '#include <emissivemap_fragment>')
      .replace('#include <fog_fragment>', `
        // A light mirrored in a pool or a pane is bright, but never so bright that the bloom floods the view.
        gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(${wet ? '1.15' : '2.6'}));
        #include <fog_fragment>
        {
          float swirl = sin(vCity.x * 0.09 + uTime * 0.31) * 1.3 + sin(vCity.z * 0.11 - uTime * 0.27) * 1.3;
          float sunk = smoothstep(uGas + 3.0 + swirl, uGas - 11.0 + swirl, vCity.y);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uGasColor, sunk * 0.93);
        }`);
  };
  material.customProgramCacheKey = () => `gotham-${grid ? 'grid' : 'plain'}-${wet ? 'wet' : 'dry'}`;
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
