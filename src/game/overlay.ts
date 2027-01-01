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
  /** A word for what was just done, and how long ago. alone: it did not add to the chain, so the chain is not shown with it. */
  note: { words: string; age: number; alone?: boolean } | null;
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

/** How long a note stays up. */
export const NOTE_SECONDS = 1.7;
/** Half the height of the plate behind words. */
const PLATE = 11;
/** How far in from the edge of the clear area the middle of the ledge ring stays: its own 16, and 15 to spare. */
const RING_IN = 31;
/** Steps away from its true place a marker tries, to stand clear of the others. */
const STEP = 7;
const TRIES = 17;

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

/** The plate behind some words centred on a point, moved in from the edges of the box. */
function plate(pen: CanvasRenderingContext2D, words: string, x: number, y: number, box: Box): Box {
  pen.font = FONT;
  const half = pen.measureText(words).width / 2 + 7;
  const cx = Math.max(box.l + half, Math.min(box.r - half, x));
  const cy = Math.max(box.t + PLATE, Math.min(box.b - PLATE, y));
  return { l: cx - half, t: cy - PLATE, r: cx + half, b: cy + PLATE };
}

function write(pen: CanvasRenderingContext2D, words: string, at: Box, color = INK): void {
  pen.font = FONT;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillStyle = 'rgba(6, 10, 18, 0.72)';
  pen.fillRect(at.l, at.t, at.r - at.l, at.b - at.t);
  pen.fillStyle = color;
  pen.fillText(words, (at.l + at.r) / 2, (at.t + at.b) / 2 + 0.5);
}

const around = (x: number, y: number, reach: number): Box => ({ l: x - reach, t: y - reach, r: x + reach, b: y + reach });
const within = (a: Box, room: Box): boolean => a.l >= room.l && a.r <= room.r && a.t >= room.t && a.b <= room.b;
/** Whether a box comes within a few pixels of any in the list. */
const meets = (a: Box, list: Box[], apart = 3): boolean => list.some((b) => a.l < b.r + apart && a.r > b.l - apart && a.t < b.b + apart && a.b > b.t - apart);

/** Where a point is drawn so that it stays this far in from the edges, or in the middle if there is no room for that. */
function holdIn(spot: Spot, room: Box, inset: number): { x: number; y: number; moved: boolean } {
  const cx = (room.l + room.r) / 2;
  const cy = (room.t + room.b) / 2;
  const x = Math.max(Math.min(room.l + inset, cx), Math.min(Math.max(room.r - inset, cx), spot.x));
  const y = Math.max(Math.min(room.t + inset, cy), Math.min(Math.max(room.b - inset, cy), spot.y));
  return { x, y, moved: Math.abs(x - spot.x) > 0.5 || Math.abs(y - spot.y) > 0.5 };
}

/** Two chevrons at the edge of the clear area: what is aimed at is that way. */
function edgeCue(pen: CanvasRenderingContext2D, x: number, y: number, angle: number, color: string): void {
  pen.save();
  pen.translate(x, y);
  pen.rotate(angle);
  pen.beginPath();
  for (const back of [-7, 2]) { pen.moveTo(back, -9); pen.lineTo(back + 8, 0); pen.lineTo(back, 9); }
  pen.lineWidth = 7;
  pen.strokeStyle = 'rgba(6, 10, 18, 0.75)';
  pen.stroke();
  pen.lineWidth = 3;
  pen.strokeStyle = color;
  pen.stroke();
  pen.restore();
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

  // Everything that has to stay readable keeps to this: the clear area, under the compass.
  const zone: Box = { l: box.l, t: field.t - 14, r: box.r, b: box.b };
  /** What is already drawn, or is about to be: nothing is put on top of it. */
  const taken: Box[] = [];
  // The dial of the machine he is at comes first.
  let dial: { x: number; y: number; words: Box } | null = null;
  if (s.dial) {
    const spot = project(s.dial.at, s.camera, w, h);
    const x = Math.max(field.l + 10, Math.min(field.r - 10, spot.ahead ? spot.x : (field.l + field.r) / 2));
    const y = Math.max(field.t + 24, Math.min(field.b - 56, spot.y));
    dial = { x, y, words: plate(pen, s.dial.words, x, y + 44, box) };
    taken.push(around(x, y, 28), dial.words);
  }
  // Where the aiming marks are about to be drawn, so that no distance is written under one.
  const ring = s.ledge ? project(s.ledge, s.camera, w, h) : null;
  const ringAt = ring && ring.ahead ? holdIn(ring, zone, RING_IN) : null;
  const target = s.mark ? project(s.mark, s.camera, w, h) : null;
  const targetAt = target && target.ahead ? holdIn(target, zone, 18) : null;
  const aims: Box[] = [];
  for (const at of [ringAt, targetAt]) if (at) aims.push(around(at.x, at.y, 17));
  const noteX = (box.l + box.r) / 2;
  const noteY = field.t + 12;
  // ---- places to reach -----------------------------------------------------
  const places = s.markers.map((marker, i) => ({ marker, i, away: marker.at.distanceTo(s.from) })).filter((p) => p.away >= 7);
  // The nearest has first call on the room. Two as good as level keep their order, so they do not trade places as he walks.
  places.sort((a, b) => (Math.abs(a.away - b.away) < 3 ? a.i - b.i : a.away - b.away));
  for (const { marker, away } of places) {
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
    // The whole of it is placed at once, the ring with its distance: as near its true place as leaves it clear
    // of what is there already. Only when no such place is left is it drawn without its distance.
    const words = `${Math.round(away)} m`;
    const reach = inside ? 16 : 24;
    let put: { x: number; y: number; icon: Box; words: Box | null } | null = null;
    for (const worded of [true, false]) {
      for (let step = 0; step < TRIES * 4 && !put; step += 1) {
        const off = Math.ceil(step / 4) * STEP * (step % 2 === 0 ? 1 : -1);
        const upright = step % 4 < 2;
        const px = Math.max(zone.l + reach, Math.min(zone.r - reach, x + (upright ? 0 : off)));
        const py = Math.max(zone.t + reach, Math.min(zone.b - reach, y + (upright ? off : 0)));
        const icon = around(px, py, reach);
        if (!within(icon, zone) || meets(icon, taken)) continue;
        if (!worded) { put = { x: px, y: py, icon, words: null }; break; }
        for (const side of [30, -30]) {
          const under = plate(pen, words, px, py + side, zone);
          if (Math.abs((under.t + under.b) / 2 - py - side) > 1 || meets(under, taken) || meets(under, aims, 0)) continue;
          put = { x: px, y: py, icon, words: under };
          break;
        }
      }
      if (put) break;
    }
    if (!put) continue;
    ({ x, y } = put);
    taken.push(put.icon);
    if (put.words) taken.push(put.words);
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
    if (put.words) write(pen, words, put.words);
  }

  // ---- what was just done, and the chain it added to --------------------------
  {
    const fading = s.note ? Math.max(0, Math.min(1, (NOTE_SECONDS - s.note.age) * 3)) : 0;
    const chained = s.chain > 1 && !(s.note && fading > 0 && s.note.alone);
    const words = s.note && fading > 0 ? (chained ? `${s.note.words}  x${s.chain}` : s.note.words) : chained ? `Chain x${s.chain}` : '';
    if (words) {
      // Near the top of the view, and lower when a marker stands there.
      let at = plate(pen, words, noteX, noteY, box);
      for (let down = 0; down < 12; down += 1) {
        const lower = plate(pen, words, noteX, noteY + down * 10, zone);
        if (!meets({ ...lower, b: lower.b + 5 }, taken) && !meets(lower, aims)) { at = lower; break; }
      }
      pen.globalAlpha = chained ? 1 : fading;
      write(pen, words, at, SPARK);
      if (chained) { pen.fillStyle = SPARK; pen.fillRect(noteX - 30, at.b + 2, 60 * s.fuse, 3); }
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
  if (target && targetAt) {
    if (targetAt.moved) edgeCue(pen, targetAt.x, targetAt.y, Math.atan2(target.y - targetAt.y, target.x - targetAt.x), SPARK);
    else {
      pen.strokeStyle = SPARK;
      pen.lineWidth = 2;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pen.beginPath();
        pen.moveTo(target.x + sx * 15, target.y + sy * 8);
        pen.lineTo(target.x + sx * 15, target.y + sy * 15);
        pen.lineTo(target.x + sx * 8, target.y + sy * 15);
        pen.stroke();
      }
    }
  }
  if (ring && ringAt) {
    // The ring is whole or it is not drawn: a ledge past the edge gets an arrow to it instead.
    if (ringAt.moved) edgeCue(pen, ringAt.x, ringAt.y, Math.atan2(ring.y - ringAt.y, ring.x - ringAt.x), GOLD);
    else {
      const r = s.calm ? 12 : 12 + Math.sin(s.time * 6) * 1.5;
      pen.lineWidth = 5;
      pen.strokeStyle = 'rgba(6, 10, 18, 0.6)';
      pen.beginPath();
      pen.arc(ring.x, ring.y, r, 0, Math.PI * 2);
      pen.stroke();
      pen.lineWidth = 2.5;
      pen.strokeStyle = GOLD;
      pen.stroke();
      pen.fillStyle = GOLD;
      pen.beginPath();
      pen.arc(ring.x, ring.y, 3, 0, Math.PI * 2);
      pen.fill();
    }
  }

  // ---- the generator within reach ------------------------------------------
  if (s.dial && dial) {
    const { x, y } = dial;
    pen.lineWidth = 7;
    pen.strokeStyle = 'rgba(6, 10, 18, 0.75)';
    pen.beginPath();
    pen.arc(x, y, 24, 0, Math.PI * 2);
    pen.stroke();
    pen.strokeStyle = GOLD;
    pen.beginPath();
    pen.arc(x, y, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, s.dial.charge));
    pen.stroke();
    write(pen, s.dial.words, dial.words);
  }
  pen.restore();
}
