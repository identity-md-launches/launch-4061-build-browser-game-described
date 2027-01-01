// What is drawn over the view on the kit's HUD canvas: a compass, a marker for
// each place to reach, the ring that shows what the line will catch, the
// brackets on what a batarang will hit, the dial of a machine being worked,
// and the edges of the screen when he is hurt or in the gas.
//
// Everything is placed from the kit's own layout (hudroom.ts), so it keeps to
// the free part of a wide view, an upright phone and a phone on its side.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { hudRoom, keepClear, type Box } from './hudroom';
import { batPath } from './textures';

export interface Marker { at: THREE.Vector3; kind: 'generator' | 'breaker' | 'signal' | 'boss' }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  from: THREE.Vector3;
  markers: Marker[];
  /** The ledge the line would catch, or null. */
  ledge: THREE.Vector3 | null;
  /** What a batarang would hit, or null. */
  mark: THREE.Vector3 | null;
  /** Goons who have half seen him: where, and how sure they are. */
  eyes: Array<{ at: THREE.Vector3; sure: number; hunting: boolean }>;
  /** A machine within reach: how far along it is and what to press. */
  dial: { at: THREE.Vector3; charge: number; words: string } | null;
  /** A word for what was just done, and how long ago. */
  note: { words: string; age: number } | null;
  /** The chain, and the share of its time that is left. */
  chain: number;
  fuse: number;
  /** Where the last blow came from, in the world. */
  blow: THREE.Vector3 | null;
  health: number;
  hurt: number;
  gas: number;
  time: number;
  calm: boolean;
  /** The picture already has its dark corners from grade.ts. */
  graded: boolean;
}

const FONT = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
const GOLD = '#ffd15c';
const SPARK = '#8fd0ff';
const INK = 'rgba(238, 242, 250, 0.95)';
const view = new THREE.Vector3();
const forward = new THREE.Vector3();

interface Spot { x: number; y: number; ahead: boolean; dx: number; dy: number }

function project(at: THREE.Vector3, camera: THREE.PerspectiveCamera, w: number, h: number): Spot {
  view.copy(at).applyMatrix4(camera.matrixWorldInverse);
  const ahead = view.z < -0.1;
  const depth = Math.max(0.1, Math.abs(view.z));
  const tan = Math.tan((camera.fov * Math.PI) / 360);
  const dx = view.x / (depth * tan * camera.aspect);
  const dy = -view.y / (depth * tan);
  return { x: w / 2 + (dx * w) / 2, y: h / 2 + (dy * h) / 2, ahead, dx: view.x, dy: ahead ? -view.y : Math.abs(view.y) + 1 };
}

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const pen = canvas.getContext('2d');
  if (pen) pen.clearRect(0, 0, canvas.width, canvas.height);
}

function label(pen: CanvasRenderingContext2D, words: string, x: number, y: number, box: Box, color = INK): void {
  pen.font = FONT;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  const half = pen.measureText(words).width / 2 + 7;
  const cx = Math.max(box.l + half, Math.min(box.r - half, x));
  const cy = Math.max(box.t + 11, Math.min(box.b - 11, y));
  pen.fillStyle = 'rgba(6, 10, 18, 0.72)';
  pen.fillRect(cx - half, cy - 11, half * 2, 22);
  pen.fillStyle = color;
  pen.fillText(words, cx, cy + 0.5);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const pen = canvas.getContext('2d');
  if (!pen) return;
  const w = canvas.width;
  const h = canvas.height;
  pen.clearRect(0, 0, w, h);

  const rim = (inner: number, color: string, amount: number) => {
    if (amount <= 0.01) return;
    const edge = pen.createRadialGradient(w / 2, h / 2, Math.min(w, h) * inner, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    edge.addColorStop(0, `rgba(${color}, 0)`);
    edge.addColorStop(1, `rgba(${color}, ${Math.min(0.85, amount).toFixed(3)})`);
    pen.fillStyle = edge;
    pen.fillRect(0, 0, w, h);
  };
  if (!s.graded) rim(0.4, '0, 0, 0', 0.42);
  rim(0.22, '70, 190, 50', s.gas * 0.7);
  const throb = s.calm ? 0.8 : 0.7 + 0.3 * Math.sin(s.time * 5);
  rim(0.3, '200, 24, 24', (Math.max(0, 0.4 - s.health) / 0.4) * 0.45 * throb + (s.calm ? s.hurt * 0.2 : s.hurt * 0.5));

  const room = hudRoom(layout);
  const box = room.clear;
  if (box.r - box.l < 60 || box.b - box.t < 40) return;
  pen.save();
  keepClear(pen, layout);

  // ---- the compass ---------------------------------------------------------
  s.camera.getWorldDirection(forward);
  const heading = Math.atan2(forward.x, -forward.z);
  const gap = room.slot.r - room.slot.l;
  const inRow = room.shape !== 'upright' && gap >= 180;
  const strip = Math.min(room.shape === 'wide' ? 380 : 300, inRow ? gap : box.r - box.l);
  // Centred on the view where the top row allows it.
  const middle = inRow ? Math.max(room.slot.l + strip / 2, Math.min(room.slot.r - strip / 2, w / 2)) : (box.l + box.r) / 2;
  const line = inRow ? room.slot.t + 13 : box.t + 13;
  if (!room.tight || inRow) {
    pen.fillStyle = 'rgba(6, 10, 18, 0.55)';
    pen.fillRect(middle - strip / 2, line - 11, strip, 22);
    const place = (bearing: number): number | null => {
      let d = (bearing - heading) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return Math.abs(d) > 1.7 ? null : middle + (d / 1.7) * (strip / 2 - 10);
    };
    pen.font = FONT;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    const points: Array<[string, number]> = [['N', 0], ['E', Math.PI / 2], ['S', Math.PI], ['W', -Math.PI / 2]];
    for (const [letter, bearing] of points) {
      const x = place(bearing);
      if (x !== null) { pen.fillStyle = 'rgba(200, 212, 232, 0.85)'; pen.fillText(letter, x, line); }
      const tick = place(bearing + Math.PI / 4);
      if (tick !== null) { pen.fillStyle = 'rgba(200, 212, 232, 0.4)'; pen.fillRect(tick - 0.5, line - 4, 1, 8); }
    }
    for (const marker of s.markers) {
      const x = place(Math.atan2(marker.at.x - s.camera.position.x, -(marker.at.z - s.camera.position.z)));
      if (x === null) continue;
      pen.fillStyle = GOLD;
      pen.beginPath();
      pen.moveTo(x, line + 10);
      pen.lineTo(x - 6, line + 19);
      pen.lineTo(x + 6, line + 19);
      pen.closePath();
      pen.fill();
    }
  }
  const field: Box = { l: box.l + 24, r: box.r - 24, t: (inRow ? box.t : line + 22) + 14, b: box.b - 16 };
  if (field.r - field.l < 40 || field.b - field.t < 30) { pen.restore(); return; }

  let crowded = false;
  const taken: Array<{ x: number; y: number }> = [];
  // Where the aiming marks are about to be drawn, so that no distance is written under one.
  const aims: Spot[] = [];
  for (const at of [s.ledge, s.mark]) if (at) { const spot = project(at, s.camera, w, h); if (spot.ahead) aims.push(spot); }
  const noteX = (box.l + box.r) / 2;
  const noteY = field.t + 12;
  // ---- places to reach -----------------------------------------------------
  for (const marker of s.markers) {
    const away = marker.at.distanceTo(s.from);
    if (away < 7) continue;
    const spot = project(marker.at, s.camera, w, h);
    let { x, y } = spot;
    const inside = spot.ahead && x > field.l && x < field.r && y > field.t && y < field.b;
    let angle = 0;
    if (!inside) {
      angle = Math.atan2(spot.dy, spot.dx);
      const cx = (field.l + field.r) / 2;
      const cy = (field.t + field.b) / 2;
      const scale = 1 / Math.max(Math.abs(Math.cos(angle)) / ((field.r - field.l) / 2), Math.abs(Math.sin(angle)) / ((field.b - field.t) / 2));
      x = cx + Math.cos(angle) * scale;
      y = cy + Math.sin(angle) * scale;
    }
    // Two in nearly the same direction stand one above the other, never on top of each other.
    for (let turn = 0; turn < taken.length; turn += 1) {
      const other = taken.find((o) => Math.abs(o.x - x) < 52 && Math.abs(o.y - y) < 54);
      if (!other) break;
      y = other.y + 54 < field.b ? other.y + 54 : other.y - 54;
    }
    taken.push({ x, y });
    if (Math.abs(x - noteX) < 130 && Math.abs(y - noteY) < 58) crowded = true;
    pen.save();
    pen.translate(x, y);
    pen.fillStyle = 'rgba(6, 10, 18, 0.72)';
    pen.beginPath();
    pen.arc(0, 0, 15, 0, Math.PI * 2);
    pen.fill();
    pen.strokeStyle = GOLD;
    pen.lineWidth = 2;
    pen.stroke();
    pen.fillStyle = GOLD;
    if (!inside) {
      pen.save();
      pen.rotate(angle);
      pen.beginPath();
      pen.moveTo(24, 0);
      pen.lineTo(17, -6);
      pen.lineTo(17, 6);
      pen.closePath();
      pen.fill();
      pen.restore();
    }
    if (marker.kind === 'breaker') { pen.fillRect(-5, -7, 10, 14); pen.fillStyle = '#0a0f1a'; pen.fillRect(-1.5, -4, 3, 5); } else if (marker.kind === 'signal') { pen.scale(11, 11); batPath(pen); pen.fill(); } else if (marker.kind === 'boss') {
      // Three organ pipes.
      for (const [px, tall] of [[-6, 9], [-1.5, 14], [3, 11]]) pen.fillRect(px, 7 - tall, 3, tall);
    } else {
      pen.beginPath();
      for (const [px, py] of [[2, -9], [-6, 2], [-1, 2], [-2, 9], [6, -2], [1, -2]]) pen.lineTo(px, py);
      pen.closePath();
      pen.fill();
    }
    pen.restore();
    const covered = aims.some((a) => Math.abs(a.x - x) < 44 && Math.abs(a.y - y - 28) < 26) && y - 40 > field.t;
    label(pen, `${Math.round(away)} m`, x, y + (covered || y > field.b - 30 ? -28 : 28), box);
  }

  // ---- what was just done, and the chain it added to --------------------------
  if (!crowded) {
    const fading = s.note ? Math.max(0, Math.min(1, (1.7 - s.note.age) * 3)) : 0;
    const words = s.note && fading > 0 ? (s.chain > 1 ? `${s.note.words}  x${s.chain}` : s.note.words) : s.chain > 1 ? `Chain x${s.chain}` : '';
    if (words) {
      pen.globalAlpha = s.note && s.chain <= 1 ? fading : 1;
      label(pen, words, noteX, noteY, box, SPARK);
      if (s.chain > 1) { pen.fillStyle = SPARK; pen.fillRect(noteX - 30, noteY + 13, 60 * s.fuse, 3); }
      pen.globalAlpha = 1;
    }
  }

  // ---- which way the blow came from -----------------------------------------
  if (s.blow && s.hurt > 0.02) {
    const spot = project(s.blow, s.camera, w, h);
    const angle = Math.atan2(spot.dy, spot.dx);
    pen.globalAlpha = Math.min(1, s.hurt * 1.4);
    pen.strokeStyle = '#ff6a4a';
    pen.lineWidth = 6;
    pen.beginPath();
    pen.arc(w / 2, h / 2, Math.min(w, h) * 0.17, angle - 0.42, angle + 0.42);
    pen.stroke();
    pen.globalAlpha = 1;
  }

  // ---- goons who have noticed something -------------------------------------
  for (const eye of s.eyes) {
    const spot = project(eye.at, s.camera, w, h);
    if (!spot.ahead || spot.x < box.l + 8 || spot.x > box.r - 8 || spot.y < field.t || spot.y > box.b - 10) continue;
    pen.fillStyle = 'rgba(6, 10, 18, 0.7)';
    pen.fillRect(spot.x - 7, spot.y - 22, 14, 22);
    pen.fillStyle = eye.hunting ? '#ff6a4a' : GOLD;
    const full = eye.hunting ? 1 : eye.sure;
    pen.fillRect(spot.x - 2.5, spot.y - 6 - 13 * full, 5, 13 * full);
    pen.fillRect(spot.x - 2.5, spot.y - 4, 5, 3);
  }

  // ---- aim -----------------------------------------------------------------
  if (s.mark) {
    const spot = project(s.mark, s.camera, w, h);
    if (spot.ahead) {
      pen.strokeStyle = SPARK;
      pen.lineWidth = 2;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pen.beginPath();
        pen.moveTo(spot.x + sx * 15, spot.y + sy * 8);
        pen.lineTo(spot.x + sx * 15, spot.y + sy * 15);
        pen.lineTo(spot.x + sx * 8, spot.y + sy * 15);
        pen.stroke();
      }
    }
  }
  if (s.ledge) {
    const spot = project(s.ledge, s.camera, w, h);
    if (spot.ahead) {
      const r = s.calm ? 12 : 12 + Math.sin(s.time * 6) * 1.5;
      pen.lineWidth = 5;
      pen.strokeStyle = 'rgba(6, 10, 18, 0.6)';
      pen.beginPath();
      pen.arc(spot.x, spot.y, r, 0, Math.PI * 2);
      pen.stroke();
      pen.lineWidth = 2.5;
      pen.strokeStyle = GOLD;
      pen.stroke();
      pen.fillStyle = GOLD;
      pen.beginPath();
      pen.arc(spot.x, spot.y, 3, 0, Math.PI * 2);
      pen.fill();
    }
  }

  // ---- the generator within reach ------------------------------------------
  if (s.dial) {
    const spot = project(s.dial.at, s.camera, w, h);
    const x = Math.max(field.l + 10, Math.min(field.r - 10, spot.ahead ? spot.x : (field.l + field.r) / 2));
    const y = Math.max(field.t + 24, Math.min(field.b - 56, spot.y));
    pen.lineWidth = 7;
    pen.strokeStyle = 'rgba(6, 10, 18, 0.75)';
    pen.beginPath();
    pen.arc(x, y, 24, 0, Math.PI * 2);
    pen.stroke();
    pen.strokeStyle = GOLD;
    pen.beginPath();
    pen.arc(x, y, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, s.dial.charge));
    pen.stroke();
    label(pen, s.dial.words, x, y + 44, box);
  }
  pen.restore();
}
