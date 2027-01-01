// Every picture in the game, drawn on a canvas in code: the four kinds of
// facade with their windows, roofing felt, streets, cloth, metal, the grin on
// the balloons and the bat.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seeded } from './physics';

type Pen = CanvasRenderingContext2D;

function draw(kit: Kit, width: number, height: number, paint: (pen: Pen) => void, color: boolean, repeat = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const pen = canvas.getContext('2d');
  if (pen) paint(pen);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  texture.anisotropy = kit.quality === 'low' ? 2 : 8;
  return texture;
}

function speckle(pen: Pen, w: number, h: number, amount: number, strength: number, random: () => number, size = 3): void {
  for (let i = 0; i < amount; i += 1) {
    const light = random() < 0.5;
    pen.fillStyle = light ? `rgba(255,255,255,${(random() * strength).toFixed(3)})` : `rgba(0,0,0,${(random() * strength).toFixed(3)})`;
    pen.fillRect(random() * w, random() * h, 1 + random() * size, 1 + random() * size);
  }
}

export type FacadeStyle = 'deco' | 'brick' | 'glass' | 'stone';
export const FACADES: FacadeStyle[] = ['deco', 'brick', 'glass', 'stone'];
/** One facade picture covers this many metres each way. */
export const FACADE_METRES = 32;

/** rough is how dull each part is: stone and brick are, the panes are not. */
export interface FacadeTextures { map: THREE.Texture; glow: THREE.Texture; bump: THREE.Texture; rough: THREE.Texture }

interface FacadeSpec {
  columns: number; floors: number;
  /** Window size as a share of its bay. */
  wide: number; tall: number;
  wall: string; trim: string; pane: string;
  /** Share of the windows with somebody home. */
  lit: number;
  lights: string[];
}

const SPECS: Record<FacadeStyle, FacadeSpec> = {
  deco: { columns: 12, floors: 8, wide: 0.46, tall: 0.72, wall: '#5a5652', trim: '#7d766c', pane: '#10151d', lit: 0.5, lights: ['#ffcf87', '#ffb968', '#ffe2ae'] },
  brick: { columns: 10, floors: 9, wide: 0.42, tall: 0.55, wall: '#5b3d34', trim: '#8a7a6a', pane: '#0f1319', lit: 0.45, lights: ['#ffc074', '#ffd9a0', '#ffa659'] },
  glass: { columns: 16, floors: 9, wide: 0.86, tall: 0.66, wall: '#2c333d', trim: '#3d4753', pane: '#0c1420', lit: 0.4, lights: ['#d6e8ff', '#ffe6bd', '#b9dcff'] },
  stone: { columns: 9, floors: 7, wide: 0.5, tall: 0.62, wall: '#67645e', trim: '#8b867c', pane: '#0e131a', lit: 0.5, lights: ['#ffd395', '#ffc67e', '#fff0cf'] },
};

export function facadeTextures(kit: Kit, style: FacadeStyle): FacadeTextures {
  const spec = SPECS[style];
  const size = kit.quality === 'low' ? 512 : 1024;
  const bayW = size / spec.columns;
  const bayH = size / spec.floors;
  const each = (paint: (x: number, y: number, w: number, h: number, column: number, floor: number) => void) => {
    for (let f = 0; f < spec.floors; f += 1) {
      for (let c = 0; c < spec.columns; c += 1) {
        const w = bayW * spec.wide;
        const h = bayH * spec.tall;
        paint(c * bayW + (bayW - w) / 2, f * bayH + (bayH - h) * 0.45, w, h, c, f);
      }
    }
  };
  const map = draw(kit, size, size, (pen) => {
    const random = seeded(11 + style.length * 7);
    pen.fillStyle = spec.wall;
    pen.fillRect(0, 0, size, size);
    if (style === 'brick') {
      const course = size / 128;
      for (let row = 0; row < 128; row += 1) {
        for (let k = 0; k < 40; k += 1) {
          const shade = random();
          pen.fillStyle = shade < 0.5 ? `rgba(0,0,0,${(shade * 0.35).toFixed(2)})` : `rgba(210,140,110,${((shade - 0.5) * 0.28).toFixed(2)})`;
          pen.fillRect((k + (row % 2) * 0.5) * (size / 40), row * course, size / 40 - 1, course - 1);
        }
      }
    }
    speckle(pen, size, size, 5000, 0.09, random);
    // Soot runs down from every floor.
    for (let i = 0; i < 130; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const run = pen.createLinearGradient(0, y, 0, y + bayH);
      run.addColorStop(0, 'rgba(0,0,0,0.24)');
      run.addColorStop(1, 'rgba(0,0,0,0)');
      pen.fillStyle = run;
      pen.fillRect(x, y, 2 + random() * 7, bayH);
    }
    if (style === 'deco') {
      for (let c = 0; c < spec.columns; c += 1) { pen.fillStyle = spec.trim; pen.fillRect(c * bayW - bayW * 0.1, 0, bayW * 0.2, size); }
    }
    for (let f = 0; f < spec.floors; f += 1) {
      pen.fillStyle = spec.trim;
      pen.fillRect(0, f * bayH + bayH * 0.93, size, bayH * (style === 'stone' ? 0.09 : 0.045));
    }
    each((x, y, w, h) => {
      pen.fillStyle = spec.trim;
      pen.fillRect(x - 3, y - 3, w + 6, h + 6);
      if (style === 'stone') { pen.beginPath(); pen.arc(x + w / 2, y, w / 2 + 3, Math.PI, 0); pen.fill(); }
      const pane = pen.createLinearGradient(x, y, x + w, y + h);
      pane.addColorStop(0, '#2a3546');
      pane.addColorStop(0.45, spec.pane);
      pane.addColorStop(1, '#080b10');
      pen.fillStyle = pane;
      pen.fillRect(x, y, w, h);
      if (style === 'stone') { pen.beginPath(); pen.arc(x + w / 2, y + 1, w / 2, Math.PI, 0); pen.fill(); }
      pen.fillStyle = spec.trim;
      pen.fillRect(x + w / 2 - 1, y, 2, h);
      if (style !== 'glass') pen.fillRect(x, y + h * 0.48, w, 2);
    });
  }, true);
  const glow = draw(kit, size, size, (pen) => {
    const random = seeded(29 + style.length * 13);
    pen.fillStyle = '#000000';
    pen.fillRect(0, 0, size, size);
    each((x, y, w, h) => {
      if (random() > spec.lit) return;
      const light = spec.lights[Math.floor(random() * spec.lights.length)];
      pen.globalAlpha = 0.45 + random() * 0.55;
      pen.fillStyle = light;
      pen.fillRect(x + 1, y + 1, w - 2, h - 2);
      // A blind half down, a figure or a lamp.
      pen.globalAlpha = 0.65;
      pen.fillStyle = '#000000';
      const inside = random();
      if (inside < 0.35) pen.fillRect(x, y, w, h * (0.15 + random() * 0.4));
      else if (inside < 0.5) { pen.beginPath(); pen.arc(x + w * 0.35, y + h * 0.6, w * 0.13, 0, Math.PI * 2); pen.fill(); pen.fillRect(x + w * 0.2, y + h * 0.7, w * 0.3, h * 0.3); }
      pen.fillRect(x + w / 2 - 1, y, 2, h);
    });
    pen.globalAlpha = 1;
  }, true);
  const bump = draw(kit, size / 2, size / 2, (pen) => {
    pen.scale(0.5, 0.5);
    const random = seeded(47);
    pen.fillStyle = '#909090';
    pen.fillRect(0, 0, size, size);
    speckle(pen, size, size, 4000, 0.15, random);
    if (style === 'brick') { pen.fillStyle = 'rgba(0,0,0,0.35)'; for (let row = 0; row < 128; row += 1) pen.fillRect(0, row * (size / 128), size, 2); }
    if (style === 'deco') { pen.fillStyle = '#e8e8e8'; for (let c = 0; c < spec.columns; c += 1) pen.fillRect(c * bayW - bayW * 0.1, 0, bayW * 0.2, size); }
    pen.fillStyle = '#f0f0f0';
    for (let f = 0; f < spec.floors; f += 1) pen.fillRect(0, f * bayH + bayH * 0.93, size, bayH * 0.06);
    each((x, y, w, h) => { pen.fillStyle = '#d0d0d0'; pen.fillRect(x - 4, y - 4, w + 8, h + 8); pen.fillStyle = '#1c1c1c'; pen.fillRect(x, y, w, h); });
  }, false);
  const dull: Record<FacadeStyle, string> = { deco: '#bcbcbc', brick: '#ececec', glass: '#787878', stone: '#d6d6d6' };
  const rough = draw(kit, size / 2, size / 2, (pen) => {
    pen.scale(0.5, 0.5);
    const random = seeded(71);
    pen.fillStyle = dull[style];
    pen.fillRect(0, 0, size, size);
    speckle(pen, size, size, 2500, 0.14, random, 5);
    each((x, y, w, h) => {
      const shade = Math.floor(52 + random() * 36);
      pen.fillStyle = `rgb(${shade},${shade},${shade})`;
      pen.fillRect(x, y, w, h);
    });
  }, false);
  return { map, glow, bump, rough };
}

/** Roofing felt: tar, patches, seams and gravel. The same drawing serves as its own relief. */
export function roofTexture(kit: Kit, relief: boolean): THREE.Texture {
  return draw(kit, 512, 512, (pen) => {
    const random = seeded(83);
    pen.fillStyle = relief ? '#808080' : '#4b4d52';
    pen.fillRect(0, 0, 512, 512);
    speckle(pen, 512, 512, 14000, relief ? 0.4 : 0.16, random, 2);
    for (let i = 0; i < 14; i += 1) {
      pen.fillStyle = relief ? 'rgba(190,190,190,0.35)' : 'rgba(18,20,25,0.35)';
      pen.fillRect(random() * 512, random() * 512, 30 + random() * 120, 30 + random() * 90);
    }
    pen.fillStyle = relief ? '#d8d8d8' : '#2f3136';
    for (let k = 0; k < 4; k += 1) { pen.fillRect(k * 128, 0, 5, 512); pen.fillRect(0, k * 128 + (k % 2) * 40, 512, 3); }
  }, !relief);
}

/** One block of street, 34 metres square: the building stands in the middle, the road runs round it. */
export function streetTexture(kit: Kit, lamps: boolean): THREE.Texture {
  return draw(kit, 512, 512, (pen) => {
    const random = seeded(61);
    pen.fillStyle = lamps ? '#000000' : '#15171b';
    pen.fillRect(0, 0, 512, 512);
    if (!lamps) {
      speckle(pen, 512, 512, 9000, 0.12, random, 2);
      pen.fillStyle = '#33353a';
      pen.fillRect(70, 70, 372, 372);
      pen.fillStyle = '#b8a35a';
      for (let i = 0; i < 16; i += 1) { pen.fillRect(i * 32, 0, 16, 3); pen.fillRect(0, i * 32, 3, 16); }
      return;
    }
    for (const [x, y] of [[80, 80], [432, 80], [80, 432], [432, 432], [256, 74], [256, 438], [74, 256], [438, 256]]) {
      const pool = pen.createRadialGradient(x, y, 0, x, y, 74);
      pool.addColorStop(0, 'rgba(255,205,130,1)');
      pool.addColorStop(0.15, 'rgba(255,170,85,0.55)');
      pool.addColorStop(1, 'rgba(255,150,60,0)');
      pen.fillStyle = pool;
      pen.fillRect(x - 74, y - 74, 148, 148);
    }
  }, true);
}

/** Woven cloth or scuffed metal, as relief and as a faint colour map. */
export function grainTexture(kit: Kit, kind: 'cloth' | 'metal'): THREE.Texture {
  return draw(kit, 256, 256, (pen) => {
    const random = seeded(kind === 'cloth' ? 5 : 9);
    pen.fillStyle = kind === 'cloth' ? '#d6d6d6' : '#c8c8c8';
    pen.fillRect(0, 0, 256, 256);
    if (kind === 'cloth') {
      for (let i = 0; i < 64; i += 1) {
        pen.fillStyle = `rgba(0,0,0,${(0.1 + random() * 0.14).toFixed(2)})`;
        pen.fillRect(0, i * 4, 256, 2);
        pen.fillRect(i * 4, 0, 2, 256);
      }
    } else {
      speckle(pen, 256, 256, 2600, 0.24, random, 2);
      for (let i = 0; i < 70; i += 1) {
        pen.strokeStyle = random() < 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.3)';
        pen.beginPath();
        const x = random() * 256;
        const y = random() * 256;
        pen.moveTo(x, y);
        pen.lineTo(x + (random() - 0.5) * 70, y + (random() - 0.5) * 20);
        pen.stroke();
      }
      for (let i = 0; i < 24; i += 1) { pen.fillStyle = 'rgba(96,48,20,0.25)'; pen.beginPath(); pen.arc(random() * 256, random() * 256, 3 + random() * 14, 0, Math.PI * 2); pen.fill(); }
    }
  }, true);
}

/** A grin and two eyes, repeated round a balloon. */
export function grinTexture(kit: Kit): THREE.Texture {
  return draw(kit, 512, 256, (pen) => {
    pen.fillStyle = '#e8e8e8';
    pen.fillRect(0, 0, 512, 256);
    for (const x of [128, 384]) {
      pen.fillStyle = '#101010';
      for (const side of [-1, 1]) {
        pen.beginPath();
        pen.moveTo(x + side * 14, 104);
        pen.lineTo(x + side * 46, 84);
        pen.lineTo(x + side * 40, 116);
        pen.closePath();
        pen.fill();
      }
      pen.beginPath();
      pen.moveTo(x - 62, 126);
      pen.quadraticCurveTo(x, 206, x + 62, 126);
      pen.quadraticCurveTo(x, 164, x - 62, 126);
      pen.fill();
      pen.fillStyle = '#f4f0d8';
      for (let i = -3; i <= 3; i += 1) pen.fillRect(x + i * 13 - 4, 152 - Math.abs(i) * 5, 8, 9);
    }
  }, true, false);
}

/** The bat, wings spread, centred at 0,0 and two units wide. */
export function batPath(pen: Pen): void {
  pen.beginPath();
  pen.moveTo(0, -0.2);
  pen.lineTo(0.05, -0.34);
  pen.lineTo(0.1, -0.2);
  pen.quadraticCurveTo(0.24, -0.16, 0.3, -0.36);
  pen.quadraticCurveTo(0.76, -0.38, 1, 0.02);
  pen.quadraticCurveTo(0.74, -0.02, 0.62, 0.16);
  pen.quadraticCurveTo(0.42, 0.06, 0.28, 0.24);
  pen.quadraticCurveTo(0.12, 0.2, 0, 0.42);
  pen.quadraticCurveTo(-0.12, 0.2, -0.28, 0.24);
  pen.quadraticCurveTo(-0.42, 0.06, -0.62, 0.16);
  pen.quadraticCurveTo(-0.74, -0.02, -1, 0.02);
  pen.quadraticCurveTo(-0.76, -0.38, -0.3, -0.36);
  pen.quadraticCurveTo(-0.24, -0.16, -0.1, -0.2);
  pen.lineTo(-0.05, -0.34);
  pen.closePath();
}

/** The disc of light on the clouds with the bat cut out of it. */
export function signalTexture(kit: Kit): THREE.Texture {
  return draw(kit, 512, 512, (pen) => {
    const disc = pen.createRadialGradient(256, 256, 40, 256, 256, 250);
    disc.addColorStop(0, 'rgba(255,248,214,1)');
    disc.addColorStop(0.72, 'rgba(255,238,180,0.92)');
    disc.addColorStop(0.86, 'rgba(255,224,150,0.35)');
    disc.addColorStop(1, 'rgba(255,220,140,0)');
    pen.fillStyle = disc;
    pen.fillRect(0, 0, 512, 512);
    pen.translate(256, 250);
    pen.scale(176, 176);
    pen.globalCompositeOperation = 'destination-out';
    pen.fillStyle = '#000000';
    batPath(pen);
    pen.fill();
  }, true, false);
}

/** The bat on the hero's chest. */
export function emblemTexture(kit: Kit): THREE.Texture {
  return draw(kit, 128, 64, (pen) => {
    pen.translate(64, 30);
    pen.scale(58, 58);
    pen.fillStyle = '#08090c';
    batPath(pen);
    pen.fill();
  }, true, false);
}

/** Light that dies away. Added light looks brighter than its number, so the curve is a steep one. */
function fall(light: CanvasGradient, peak: number, steep: number): void {
  for (let i = 0; i <= 10; i += 1) light.addColorStop(i / 10, `rgba(255,255,255,${(peak * Math.pow(1 - i / 10, steep)).toFixed(4)})`);
}

export function glowTexture(kit: Kit): THREE.Texture {
  return draw(kit, 128, 128, (pen) => {
    const light = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
    fall(light, 1, 3.6);
    pen.fillStyle = light;
    pen.fillRect(0, 0, 128, 128);
  }, true, false);
}

/** A soft square of shade, for the dark there is round the foot of anything that stands on a roof. */
export function shadeTexture(kit: Kit): THREE.Texture {
  return draw(kit, 64, 64, (pen) => {
    for (let i = 0; i < 16; i += 1) {
      pen.fillStyle = 'rgba(255,255,255,0.1)';
      pen.fillRect(i, i, 64 - i * 2, 64 - i * 2);
    }
  }, false, false);
}

/** One puff of steam: many soft blobs on top of each other. */
export function puffTexture(kit: Kit): THREE.Texture {
  return draw(kit, 128, 128, (pen) => {
    const random = seeded(19);
    for (let i = 0; i < 26; i += 1) {
      const a = random() * Math.PI * 2;
      const r = random() * 30;
      const x = 64 + Math.cos(a) * r;
      const y = 64 + Math.sin(a) * r;
      const blob = pen.createRadialGradient(x, y, 0, x, y, 14 + random() * 18);
      blob.addColorStop(0, 'rgba(255,255,255,0.2)');
      blob.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = blob;
      pen.fillRect(0, 0, 128, 128);
    }
  }, true, false);
}

/** A painted sign for a roof. The words are what the city would have. */
export function signTexture(kit: Kit, words: string, color: string): THREE.Texture {
  return draw(kit, 512, 128, (pen) => {
    pen.fillStyle = '#07080b';
    pen.fillRect(0, 0, 512, 128);
    pen.strokeStyle = color;
    pen.lineWidth = 6;
    pen.strokeRect(10, 10, 492, 108);
    pen.fillStyle = color;
    pen.font = '700 64px Georgia, serif';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText(words, 256, 68, 460);
  }, true, false);
}
