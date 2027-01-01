// The rules of a run. Cross the roofs, clear or slip past the crews, throw
// each district's breakers, crank its generator and hold the roof while it
// warms up, bring down the Calliope, and reach the Bat-Signal. The gas climbs
// the towers the whole time; every district that gets its power back starts
// its fans and drives the gas down, so standing still is the one way to be
// sure of losing.
//
// Cutting it fine pays: close passes and blows from the dark fill the charge
// (nerve.ts), and the charge buys a pulse or a jump-started generator.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { Balloons, type Balloon } from './balloons';
import { Batarangs } from './batarangs';
import { Calliope, type CalliopeEvents } from './calliope';
import { buildCables } from './cables';
import { buildCity, DISTRICTS, type City } from './city';
import { Goons, type Goon, type GoonEvents, type GoonKind, type Prey } from './goons';
import { buildGrade } from './grade';
import { buildHero, type HeroMode } from './hero';
import { buildLife } from './life';
import { buildMachines, type Breaker, type Machines } from './machines';
import { Nerve, PULSE_COST } from './nerve';
import { clearOverlay, drawOverlay, NOTE_SECONDS, type Marker, type OverlayState } from './overlay';
import { Particles } from './particles';
import { clamp, turnTo } from './physics';
import { Player, REACH, ROLL_WAIT, RUN, GLIDE, type PlayerEvents } from './player';
import { buildPulse, PULSE_RANGE } from './pulse';
import { buildSky, nightReflections } from './sky';
import { Whirligigs, type WhirligigEvents } from './whirligigs';

const CRANK_SECONDS = 4;
const CRANK_REACH = 4.2;
const BREAKER_SECONDS = 1.1;
const BREAKER_REACH = 2.4;
const BLOW_REACH = 2.9;
const THROW_REACH = 36;
const MAX_BATARANGS = 3;
const BATARANG_WAIT = 2.6;
const GAS_START = 4;
/** Metres the gas climbs each second, before anything is lit and after each district. The last is all the Joker has left. */
const GAS_CLIMB = [0.2, 0.22, 0.24, 0.5];
const GAS_DROP = 18;
const GAS_HARM = 0.075;
const BALLOON_HARM = 0.16;
const HEAL = 0.4;
const BREAKER_HEAL = 0.08;
/** What each part of the job is worth on the way to 1: a breaker, a generator, the signal. */
const BREAKER_SHARE = 1;
const GENERATOR_SHARE = 1.5;
const HOLD_SHARE = 1;
const BOILER_SHARE = 1;
const SIGNAL_SHARE = 1;
/** Seconds each district's generator has to be held while it warms up, and who comes to stop it. */
const WARM_SECONDS = [17, 21, 24];
const LATE: GoonKind[][] = [['bruiser', 'bruiser'], ['bruiser', 'doorman', 'gunman'], ['bruiser', 'doorman', 'gunman', 'bruiser']];
/** Who follows them once it is half warm. */
const SECOND: GoonKind[][] = [[], ['bruiser', 'bruiser'], ['doorman', 'gunman', 'bruiser']];
/** What one blow on the generator takes from its warming up. */
const WRECK = 0.034;
/** How far from the generator he can go before it stops warming. */
const HOLD_REACH = 19;
/** A pass this close beyond a balloon's skin, at speed, is worth something. */
const SKIM = 2.2;
const SKIM_SPEED = 11;
/** Metres above the gas that count as riding its edge. */
const GAS_EDGE = 6;
/** Seconds between the win and the end screen, to watch the signal come up. */
const TRIUMPH = 2.6;

/** What a test of the game may look at besides what the kit asks for. */
export interface Session extends Game {
  readonly player: Player;
  readonly city: City;
  readonly machines: Machines;
  readonly goons: Goons;
  readonly balloons: Balloons;
  readonly whirligigs: Whirligigs;
  readonly calliope: Calliope;
  readonly nerve: Nerve;
}

const clockText = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export function createRun(kit: Kit): Session {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 900);
  kit.renderer.toneMappingExposure = 1.42;
  // Two skies to reflect, one before any window is lit and one after: wet roofs and glass brighten with
  // the city. The second is made when the first district lights, so the title does not wait for it.
  const darkSky = nightReflections(kit, 0);
  let litSky: THREE.Texture | null = null;
  scene.environment = darkSky;
  scene.environmentIntensity = 0.5;

  const city = buildCity(kit, scene);
  const machines = buildMachines(kit, scene, city);
  const sky = buildSky(kit, scene, city.uniforms, machines.lamp);
  const particles = new Particles(2400);
  scene.add(particles.points);
  const goons = new Goons(kit, scene, city, particles);
  const balloons = new Balloons(kit, scene, city, particles);
  const batarangs = new Batarangs(kit, scene, city.solids, particles);
  const whirligigs = new Whirligigs(kit, scene, city, particles);
  const calliope = new Calliope(kit, scene, city, particles);
  const pulse = buildPulse(kit, scene);
  const nerve = new Nerve();
  const hero = buildHero(kit, scene);
  const sound = createSound(kit);
  const player = new Player(city);
  const cables = buildCables(kit, scene, city);
  const life = buildLife(kit, scene, city, particles, (at) => sound.play('flutter', nearness(at), sideOf(at)));
  const start = city.start;

  // ---- the state of a run --------------------------------------------------
  const focus = new THREE.Vector3();
  const shown = new THREE.Vector3();
  const chest = new THREE.Vector3();
  const ledgeAt = new THREE.Vector3();
  const aimAt = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const drawSize = new THREE.Vector2();
  let yaw = 0;
  let pitch = 0.12;
  let reachBack = 6;
  let shake = 0;
  let clock = 0;
  let time = 0;
  let pace = 1;
  let harm = 1;
  let climb = 1;
  let score = 0;
  let progress = 0;
  let health = 1;
  let safe = 0;
  let hurt = 0;
  let dizzy = 0;
  let strike = 0;
  let strikeWait = 0;
  let batarangsLeft = MAX_BATARANGS;
  let refill = 0;
  let lit = 0;
  let drain = 0;
  let inGas = 0;
  let downed = 0;
  let silent = 0;
  let popped = 0;
  let over = false;
  let won = false;
  let cranking = false;
  let working = false;
  let alarmed = false;
  let stepAt = 0;
  let warned = false;
  let hard = false;
  let lessonAt = 0;
  const taught = new Set<string>();
  /** The generator being held, or -1, and how far it has warmed. */
  let holding = -1;
  let warm = 0;
  let away = false;
  let followed = false;
  let triumph = 0;
  let freeze = 0;
  let note: OverlayState['note'] = null;
  /** A run is being played. False on the title, and after one is left through the pause screen. */
  let live = false;
  /** He has landed on a roof other than the one he starts on. */
  let crossed = false;
  /** The device the opening lesson was last worded for, or '' once it is over. */
  let opening: InputState['device'] | '' = '';
  let primed = false;
  let pulseDue = false;
  const blowAt = new THREE.Vector3();
  const skimmed = new Map<Balloon, number>();
  let riding = 0;
  let marked = false;
  /** The marked thing's own place, for a batarang to follow. null for a goon. */
  let markLive: THREE.Vector3 | null = null;
  const markAt = new THREE.Vector3();
  let device: InputState['device'] = 'keyboard';
  let rocketIn = 0;
  let hung = '';

  const jolt = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };
  const nearness = (at: THREE.Vector3): number => clamp(1.15 - at.distanceTo(player.body.position) / 55, 0, 1);
  const sideOf = (at: THREE.Vector3): number => {
    const dx = at.x - camera.position.x;
    const dz = at.z - camera.position.z;
    return (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / (Math.hypot(dx, dz) || 1);
  };
  const soundAt = (name: SoundName, at: THREE.Vector3) => sound.play(name, nearness(at), sideOf(at));
  const word = (keyboard: string, touch: string, pad: string): string => (device === 'touch' ? touch : device === 'gamepad' ? pad : keyboard);

  const takeHit = (amount: number): boolean => {
    if (over || safe > 0 || player.rolling > 0) return false;
    health = Math.max(0, health - amount * harm);
    safe = 0.9;
    hurt = 1;
    sound.play('hurt');
    jolt(0.35);
    if (nerve.chain > 1) { sound.play('break'); nerve.broken(); }
    pulse.flash(chest.copy(player.body.position).setY(player.body.position.y + 1.6), 0xff4a30, 90);
    return true;
  };

  const tell = (words: string) => { note = { words, age: 0 }; };

  // The player can change the quality at any time, from the title or in the middle of a run.
  let suited: Kit['quality'] | '' = '';
  const suit = () => {
    if (kit.quality === suited) return;
    suited = kit.quality;
    sky.suit(suited);
    particles.limit(suited === 'low' ? 800 : 2400);
  };
  suit();
  /** A bold thing done: charge, chain, points and a word for it. */
  const bold = (words: string, charge: number, points: number) => {
    nerve.earn(charge);
    score += Math.round(points * nerve.chain * pace);
    tell(words);
    sound.play('skim', 0.9);
  };
  /** A lesson, once a run, when it is needed. Waits its turn behind the last one. */
  const teachOnce = (id: string, words: string, seconds = 6): boolean => {
    if (taught.has(id) || lessonAt > 0) return false;
    taught.add(id);
    kit.hud.say(words, seconds);
    lessonAt = seconds + 0.6;
    return true;
  };
  /** News always gets through, and pushes lessons back. */
  const news = (words: string, seconds: number) => { kit.hud.say(words, seconds); lessonAt = Math.max(lessonAt, seconds); };

  const goonEvents: GoonEvents = {
    hurt(amount, fromX, fromZ) {
      if (!takeHit(amount)) return false;
      blowAt.set(fromX, player.body.position.y + 1, fromZ);
      const p = player.body.position;
      const d = Math.hypot(p.x - fromX, p.z - fromZ) || 1;
      if (player.motion === 'ground') { player.body.velocity.x += ((p.x - fromX) / d) * 7; player.body.velocity.z += ((p.z - fromZ) / d) * 7; }
      particles.burst(p.x, p.y + 1.2, p.z, 10, 4, 0.3, 0.2, 2, 0.6, 0.4);
      return true;
    },
    sound: soundAt,
    downed(goon, quiet) {
      downed += 1;
      pulse.flash(chest.copy(goon.body.position).setY(goon.body.position.y + 1.8), 0xffd9a0, 110);
      if (!kit.reducedMotion) freeze = 0.09;
      if (quiet) { silent += 1; bold('Unseen', 0.2, 150); } else { nerve.trickle(0.06); score += Math.round(100 * nerve.chain * pace); }
    },
    blocked(goon) {
      const p = player.body.position;
      const g = goon.body.position;
      pulse.flash(chest.set(g.x, g.y + 1.6, g.z), 0xfff0c0, 60);
      if (Math.hypot(g.x - p.x, g.z - p.z) < 4) {
        const d = Math.hypot(g.x - p.x, g.z - p.z) || 1;
        player.body.velocity.x = -((g.x - p.x) / d) * 7;
        player.body.velocity.z = -((g.z - p.z) / d) * 7;
      }
      jolt(0.15);
      teachOnce('door', `The door stops blows from the front. Let the doorman charge past, drop on him, or pulse him with ${word('E', 'Power', 'X')}.`, 7);
    },
    wrecked() {
      if (holding < 0) return;
      warm = Math.max(0, warm - WRECK);
      jolt(0.12);
      tell('Generator hit');
      const g = machines.generators[holding];
      pulse.flash(chest.set(g.roof.x, g.roof.y + 3, g.roof.z), 0xff7a3a, 80);
      teachOnce('wreck', 'They are breaking the generator. Knock them off it.', 5);
    },
  };

  const burst = (balloon: Balloon, touched: boolean) => {
    balloons.pop(balloon);
    soundAt('pop', balloon.at);
    popped += 1;
    if (touched) {
      const p = player.body.position;
      if (takeHit(BALLOON_HARM)) { blowAt.copy(balloon.at); dizzy = 2.2; sound.play('laugh', 0.8); }
      if (player.motion !== 'ground') player.body.velocity.multiplyScalar(0.72);
      scratch.copy(p).sub(balloon.at).normalize();
      player.body.velocity.addScaledVector(scratch, 3);
    } else score += Math.round(25 * nerve.chain * pace);
    pulse.flash(balloon.at, 0x8cff6a, 60);
    goons.gas(balloon.at, 5, goonEvents);
  };

  const whirlEvents: WhirligigEvents = {
    spotted(w) {
      soundAt('whirr', w.at);
      goons.rouse(player.body.position, 24);
      teachOnce('whirl', 'A whirligig has you in its light and is waking the crews. Break its view, or knock it down.', 6);
    },
    diving(w) {
      soundAt('swoop', w.at);
      teachOnce('swoop', `It is coming down at you. ${word('Shift', 'Roll', 'B')} rolls out of the way.`, 5);
    },
    struck(w) {
      if (!takeHit(0.15)) return;
      blowAt.copy(w.at);
      player.bounce(2);
      player.body.velocity.addScaledVector(w.velocity, 0.25);
    },
    dodged() { if (!over) bold('Dodged', 0.15, 80); },
    downed(w, crashed) {
      soundAt('crash', w.at);
      pulse.flash(w.at, 0xffa860, 160);
      if (!crashed) score += Math.round(150 * nerve.chain * pace);
      nerve.trickle(0.12);
    },
  };

  const calliopeEvents: CalliopeEvents = {
    arrived() { news('The Calliope. Its boilers are shuttered while it plays. Keep moving, and burst the humbugs before they reach you.', 6); },
    vents(open) {
      if (!open) { soundAt('clang', calliope.at); return; }
      sound.play('steam', Math.max(0.5, nearness(calliope.at)), sideOf(calliope.at));
      teachOnce('vent', `It is letting off steam. ${word('Left mouse or F', 'Strike', 'Right trigger')} at the open boilers, or fly into one.`, 5.5);
    },
    dropped(at) { soundAt('chute', at); },
    burst(at, touched) {
      soundAt('pop', at);
      pulse.flash(at, 0xff8a50, 60);
      if (touched && takeHit(0.13)) { blowAt.copy(at); dizzy = 1.4; } else if (!touched) score += Math.round(20 * nerve.chain * pace);
    },
    broke(left, at) {
      sound.play('boiler');
      jolt(0.35);
      if (!kit.reducedMotion) freeze = 0.14;
      pulse.flash(at, 0xffa050, 320);
      bold('Boiler broken', 0.3, 400);
      if (left > 0) news(left === 1 ? 'One boiler left, and it is angrier.' : 'Two boilers left.', 4);
    },
    fell() {
      sound.play('topple');
      sky.flash = kit.reducedMotion ? 0 : 1;
      jolt(0.5);
      drain = GAS_DROP;
      health = Math.min(1, health + 0.25);
      news('The Calliope is going down, and the gas with it. The Bat-Signal is yours: get to the lamp.', 7);
    },
  };

  /** The charge let go at once: everything near him with a wire or a wick in it stops. */
  const discharge = () => {
    const p = player.body.position;
    if (!nerve.spend()) { sound.play('empty'); tell(`Pulse needs ${PULSE_COST * 100}%, now ${Math.floor(nerve.charge * 100)}%`); return; }
    chest.set(p.x, p.y + 1.1, p.z);
    pulse.fire(chest);
    pulse.flash(chest, 0x7cc4ff, 260);
    sound.play('pulse');
    jolt(0.22);
    strike = 1;
    let caught = goons.daze(p, PULSE_RANGE);
    for (const w of whirligigs.list) if (whirligigs.flying(w) && w.at.distanceTo(p) < PULSE_RANGE + 4) { whirligigs.down(w, whirlEvents); caught += 1; }
    for (const h of calliope.humbugs) if (h.life > 0 && h.at.distanceTo(p) < PULSE_RANGE) { calliope.burst(h, false, calliopeEvents); caught += 1; }
    for (const b of balloons.list) if (!b.popped && b.at.distanceTo(p) < PULSE_RANGE * 0.7 && b.at.distanceTo(p) > 3) burst(b, false);
    for (const b of calliope.boilers) if (calliope.open && b.health > 0 && b.at.distanceTo(p) < PULSE_RANGE + 4) calliope.hit(b, 1, calliopeEvents);
    tell(caught > 0 ? `Pulse caught ${caught}` : 'Pulse');
    if (caught > 0) teachOnce('dazed', 'Dazed crews go down in one blow.', 4);
  };

  const playerEvents: PlayerEvents = {
    jumped() { sound.play('jump'); const p = player.body.position; particles.burst(p.x, p.y + 0.1, p.z, 8, 2.4, 0.35, 0.3, 0.12, 0.15, 0.2); },
    landed(speed) {
      const p = player.body.position;
      sound.play('land', clamp(speed / 20, 0.25, 1));
      if (speed > 9) {
        jolt(clamp(speed / 90, 0.08, 0.3));
        particles.burst(p.x, p.y + 0.15, p.z, 14, 3.5, 0.5, 0.35, 0.16, 0.18, 0.22);
        const under = goons.within(p, 2.4);
        if (under) { goons.hit(under, 2, p.x, p.z, goonEvents); jolt(0.25); tell('Drop'); nerve.trickle(0.1); }
      }
    },
    opened() {
      sound.play('cape');
      const p = player.body.position;
      const v = player.body.velocity;
      for (let i = 0; i < 14; i += 1) particles.emit({ x: p.x + (Math.random() - 0.5) * 3.4, y: p.y + 1.2, z: p.z + (Math.random() - 0.5) * 3.4, vx: -v.x * 0.2, vy: 3 + Math.random() * 3, vz: -v.z * 0.2, life: 0.3, size: 0.07, r: 0.2, g: 0.26, b: 0.38 });
    },
    fired() { sound.play('grapple'); },
    caught(vaulted) {
      sound.play('catch');
      const at = player.body.position;
      particles.burst(at.x, at.y + 0.4, at.z, 12, 5, 0.35, 0.12, 2.2, 1.7, 0.9, -9);
      if (vaulted) { sound.play('vault'); const p = player.body.position; particles.burst(p.x, p.y, p.z, 18, 5, 0.45, 0.3, 0.25, 0.32, 0.45); }
    },
    missed() {
      sound.play('empty');
      note = { words: 'No ledge in reach', age: 0.6, alone: true };
      if (kit.reducedMotion) return;
      // The line goes out a little way and drops.
      camera.getWorldDirection(aimAt);
      const from = hero.hand;
      for (let i = 0; i < 14; i += 1) { const v = 5 + i * 1.1; particles.emit({ x: from.x, y: from.y, z: from.z, vx: aimAt.x * v, vy: aimAt.y * v + 1, vz: aimAt.z * v, life: 0.45, size: 0.11, r: 0.9, g: 1.1, b: 1.5, lift: -16, drag: 1.5 }); }
    },
    rolled() { sound.play('gust'); const p = player.body.position; if (player.body.grounded) particles.burst(p.x, p.y + 0.15, p.z, 14, 4, 0.45, 0.4, 0.13, 0.16, 0.21); },
  };

  /** What a batarang thrown now would go for. */
  const findMark = () => {
    camera.getWorldDirection(aimAt);
    marked = false;
    markLive = null;
    let best = 0.2;
    const p = player.body.position;
    const weigh = (at: THREE.Vector3, up: number, follow: boolean, favour: number) => {
      const away = Math.hypot(at.x - p.x, at.y + up - p.y, at.z - p.z);
      if (away > THROW_REACH || away < 1.5) return;
      scratch.set(at.x, at.y + up, at.z).sub(camera.position).normalize();
      const off = Math.acos(clamp(scratch.dot(aimAt), -1, 1)) - favour + away * 0.0012;
      if (off >= best) return;
      if (city.solids.clear(p.x, p.y + 1.5, p.z, at.x, at.y + up, at.z) < 0.99) return;
      best = off;
      marked = true;
      markLive = follow ? at : null;
      markAt.set(at.x, at.y + up, at.z);
    };
    for (const g of goons.list) if (goons.awake(g)) weigh(g.body.position, 1.2, false, 0.05);
    for (const b of balloons.list) if (!b.popped) weigh(b.at, 0, true, 0);
    for (const w of whirligigs.list) if (whirligigs.flying(w)) weigh(w.at, 0, true, 0.09);
    for (const h of calliope.humbugs) if (h.life > 0) weigh(h.at, 0, true, calliope.open ? -0.05 : 0.08);
    if (calliope.open) for (const b of calliope.boilers) if (b.health > 0) weigh(b.at, 0, true, 0.12);
  };

  const attack = () => {
    if (strikeWait > 0) return;
    const p = player.body.position;
    const close = player.motion === 'reel' ? null : goons.within(p, BLOW_REACH);
    if (close) {
      strike = 1;
      strikeWait = 0.36;
      const g = close.body.position;
      player.facing = Math.atan2(g.x - p.x, g.z - p.z);
      const d = Math.hypot(g.x - p.x, g.z - p.z) || 1;
      if (d > 1.2) { player.body.velocity.x += ((g.x - p.x) / d) * 6; player.body.velocity.z += ((g.z - p.z) / d) * 6; }
      sound.play('swing');
      goons.hit(close, 1, p.x, p.z, goonEvents);
      jolt(0.12);
      pulse.flash(chest.set((g.x + p.x) / 2, p.y + 1.6, (g.z + p.z) / 2), 0xffe6b8, 55);
      return;
    }
    if (batarangsLeft <= 0) { sound.play('empty'); strikeWait = 0.15; return; }
    batarangsLeft -= 1;
    strike = 1;
    strikeWait = 0.26;
    sound.play('throw');
    chest.set(p.x, p.y + 1.5, p.z);
    if (marked) scratch.copy(markAt); else { camera.getWorldDirection(aimAt); scratch.copy(camera.position).addScaledVector(aimAt, 40); }
    if (player.motion === 'ground') player.facing = Math.atan2(scratch.x - p.x, scratch.z - p.z);
    const seek = marked ? markLive ?? markAt.clone() : null;
    batarangs.throw(chest, scratch, seek);
  };

  const meet = (at: THREE.Vector3): boolean => {
    for (const g of goons.list) {
      if (!goons.awake(g)) continue;
      const b = g.body.position;
      if (Math.hypot(at.x - b.x, at.z - b.z) < 0.75 && at.y > b.y - 0.1 && at.y < b.y + 2.2) { goons.hit(g, 1, at.x, at.z, goonEvents); return true; }
    }
    const balloon = balloons.touching(at.x, at.y, at.z, 0.2);
    if (balloon) { burst(balloon, false); return true; }
    const whirl = whirligigs.within(at, 1.5);
    if (whirl) { whirligigs.down(whirl, whirlEvents); tell('Whirligig down'); return true; }
    const humbug = calliope.humbugAt(at, 0.4);
    if (humbug) { calliope.burst(humbug, false, calliopeEvents); return true; }
    const boiler = calliope.boilerWithin(at, 1.7);
    if (boiler) {
      if (!calliope.hit(boiler, 1, calliopeEvents)) { soundAt('clang', at); teachOnce('shut', 'Shuttered. Wait for it to let off steam.', 4); } else { soundAt('thud', at); pulse.flash(at, 0xffa050, 120); }
      return true;
    }
    return false;
  };

  const breakersLeft = (district: number): number => machines.breakers.filter((b) => b.district === district && !b.thrown).length;
  /** The district being restored: the first without power, or -1. Only its generator can be started. */
  const dueNow = (): number => machines.generators.findIndex((g) => !g.running);

  const flip = (breaker: Breaker) => {
    breaker.thrown = true;
    breaker.charge = 1;
    health = Math.min(1, health + BREAKER_HEAL);
    nerve.trickle(0.15);
    score += Math.round(150 * pace);
    pulse.flash(chest.copy(breaker.at).setY(breaker.at.y + 2), 0x9cc8ff, 120);
    sound.play('switch');
    particles.burst(breaker.at.x, breaker.at.y + 1.6, breaker.at.z - 0.4, 26, 6, 0.6, 0.16, 1.2, 1.9, 2.6, -9);
    const left = breakersLeft(breaker.district);
    const here = DISTRICTS[breaker.district];
    const due = dueNow();
    news(left > 0 ? `Breaker closed. ${left} more in ${here}.` : breaker.district === due ? `The breakers are closed. Crank the generator in ${here}.` : `The breakers in ${here} are closed. Restore ${DISTRICTS[due]} first.`, 4);
  };

  /** The rotor has caught. Now it has to warm up, and everybody heard it. */
  const beginHold = (index: number) => {
    const g = machines.generators[index];
    holding = index;
    warm = 0;
    away = false;
    followed = SECOND[index].length === 0;
    g.charge = 1;
    sound.play('surge');
    jolt(0.25);
    particles.burst(g.roof.x, g.roof.y + 2, g.roof.z, 50, 8, 0.8, 0.2, 2.4, 1.6, 0.6, -6);
    pulse.flash(chest.set(g.roof.x, g.roof.y + 4, g.roof.z), 0xffc06a, 200);
    const crew = LATE[index].slice();
    if (hard) crew.push('doorman');
    goons.send(g.roof, crew, goonEvents);
    news('It has caught, but it needs time to warm up. A late crew is dropping in to wreck it: hold the roof.', 6);
  };

  const ignite = (index: number) => {
    const g = machines.generators[index];
    holding = -1;
    goons.scatter();
    chest.set(g.roof.x, g.roof.y + 5, g.roof.z);
    pulse.fire(chest, 0xffa850, 90);
    pulse.flash(chest, 0xffd08a, 420);
    g.running = true;
    g.charge = 1;
    lit += 1;
    city.power(index);
    health = Math.min(1, health + HEAL);
    batarangsLeft = MAX_BATARANGS;
    drain = GAS_DROP;
    warned = false;
    score += Math.round(500 * pace);
    sound.play('ignite');
    jolt(0.3);
    particles.burst(g.roof.x, g.roof.y + 2, g.roof.z, 90, 11, 1.1, 0.24, 2.4, 1.6, 0.6, -6);
    if (lit === machines.generators.length) {
      city.power(3);
      sky.signal = 0.07;
      sound.play('signal');
      calliope.begin(hard);
      news('All three districts have light. The Calliope is coming down over the GCPD tower with the last of the gas. Get up there.', 7);
    } else {
      const next = dueNow();
      news(`${DISTRICTS[index]} has light, and its fans push the gas down. Next: ${DISTRICTS[next]}.`, 6);
    }
  };

  // ---- the camera ----------------------------------------------------------
  const placeCamera = (dt: number, snap: boolean) => {
    const p = player.body.position;
    const v = player.body.velocity;
    scratch.set(p.x, p.y + 1.55, p.z);
    // A lost run ends on the city, not down in the murk he fell into.
    if (over && !won) scratch.y = Math.max(scratch.y, city.uniforms.gas.value + 16);
    if (snap) focus.copy(scratch);
    else {
      const k = 1 - Math.exp(-dt * (player.motion === 'reel' ? 11 : 16));
      focus.x += (scratch.x - focus.x) * k;
      focus.z += (scratch.z - focus.z) * k;
      focus.y += (scratch.y - focus.y) * (1 - Math.exp(-dt * (player.motion === 'ground' ? 9 : 14)));
    }
    const speed = v.length();
    const flying = player.motion === 'glide' || player.motion === 'reel';
    const back = flying ? 7.6 : 5.4;
    // Looking up keeps the camera over his shoulder instead of under his feet.
    const orbit = pitch < 0 ? pitch * 0.3 : pitch;
    const sway = kit.reducedMotion ? 0 : dizzy * 0.05;
    const yawNow = yaw + Math.sin(clock * 3.1) * sway;
    const flat = Math.cos(orbit);
    const side = flying ? 0 : 0.55;
    const dx = Math.sin(yawNow) * flat * back + Math.cos(yawNow) * side;
    const dy = Math.sin(orbit) * back + 0.35;
    const dz = Math.cos(yawNow) * flat * back - Math.sin(yawNow) * side;
    const open = city.solids.clear(focus.x, focus.y, focus.z, focus.x + dx, focus.y + dy, focus.z + dz, 0.28);
    // In at once when something is in the way, out again gently.
    reachBack = snap ? open : open < reachBack ? open : reachBack + (open - reachBack) * (1 - Math.exp(-dt * 5));
    camera.position.set(focus.x + dx * reachBack, focus.y + dy * reachBack, focus.z + dz * reachBack);
    if (shake > 0.002) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 8);
    }
    camera.rotation.set(-pitch + 0.02, yawNow, (kit.reducedMotion ? 0 : player.bank * 0.09) + Math.sin(clock * 2.3) * sway * 0.8, 'YXZ');
    // An upright phone sees little to the sides, so it gets a wider lens.
    const fov = (camera.aspect < 0.8 ? 74 : 62) + (kit.reducedMotion ? 0 : clamp((speed - 12) / 24, 0, 1) * 15);
    if (Math.abs(fov - camera.fov) > 0.02) { camera.fov += (fov - camera.fov) * (snap ? 1 : 1 - Math.exp(-dt * 4)); camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld(true);
  };

  // ---- everything that moves, played or not ---------------------------------
  const animate = (dt: number) => {
    suit();
    const p = player.body.position;
    const v = player.body.velocity;
    const speed = Math.hypot(v.x, v.z);
    hurt = Math.max(0, hurt - dt * 2.4);
    dizzy = Math.max(0, dizzy - dt);
    strike = Math.max(0, strike - dt * 4.2);
    let mode: HeroMode = player.motion;
    if (over && !won) mode = 'down'; else if (working) mode = 'crank';
    hero.group.position.copy(p);
    hero.group.rotation.y = player.facing;
    hero.update(dt, { mode, run: player.motion === 'ground' ? clamp(speed / RUN, 0, 1) : 0, bank: player.bank, dive: player.dive, rising: v.y > 0, dash: player.rolling > 0, strike, hurt, time: clock });
    pulse.update(dt);
    if (note) { note.age += dt; if (note.age > NOTE_SECONDS) note = null; }
    if (player.hooked) hero.line(ledgeAt.set(player.hooked.x, player.hooked.y, player.hooked.z)); else hero.line(null);
    hero.shade(city.solids.floor(p.x, p.z, p.y + 0.3));

    // Wind past him in a dive, sparks at the running generators, gas curling over the edges.
    if (player.motion !== 'ground' && v.length() > 15 && !over) {
      for (let i = 0; i < 2; i += 1) {
        const r = 2 + Math.random() * 3;
        const a = Math.random() * Math.PI * 2;
        particles.emit({ x: p.x + Math.cos(a) * r + v.x * 0.25, y: p.y + 1 + Math.sin(a) * r + v.y * 0.25, z: p.z + Math.cos(a + 1) * r + v.z * 0.25, vx: 0, vy: 0, vz: 0, life: 0.4, size: 0.07, r: 0.35, g: 0.42, b: 0.6 });
      }
    }
    for (const g of machines.generators) {
      if ((g.running || g.charge > 0.05) && Math.random() < dt * (g.running ? 5 : 30)) {
        particles.emit({ x: g.roof.x + 1 + (Math.random() - 0.5), y: g.roof.y + 1.8, z: g.roof.z + (Math.random() - 0.5) * 1.6, vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 3, vz: (Math.random() - 0.5) * 5, life: 0.7, size: 0.12, r: 2.4, g: 1.5, b: 0.5, lift: -12 });
      }
    }
    if (Math.random() < dt * 14) {
      const a = Math.random() * Math.PI * 2;
      const r = 6 + Math.random() * 26;
      particles.emit({ x: p.x + Math.cos(a) * r, y: city.uniforms.gas.value + 0.5, z: p.z + Math.sin(a) * r, vx: 0.4, vy: 1.1, vz: 0.2, life: 3.4, size: 1.6, r: 0.05, g: 0.13, b: 0.03 });
    }
    city.update(dt, clock);
    balloons.update(clock, camera.position);
    machines.update(dt, clock, sky.signal, p);
    const powered = machines.generators.map((g) => g.running);
    cables.update(dt, clock, machines.breakers, powered);
    life.update(dt, clock, {
      at: p, speed: v.length(), powered: [...powered, lit === 3],
      feet: goons.list.filter((g) => g.figure.group.visible).map((g) => ({ at: g.body.position, floor: g.roof.y })),
    });
    // What the wet roofs and the glass reflect changes with every district.
    const stage = `${lit}`;
    if (stage !== hung) { hung = stage; if (lit > 0 && !litSky) litSky = nightReflections(kit, 0.7); scene.environment = lit > 0 && litSky ? litSky : darkSky; scene.environmentIntensity = 0.5 + lit * 0.05; }
    if (sky.party > 0) {
      sky.party -= dt;
      rocketIn -= dt;
      if (rocketIn <= 0) {
        rocketIn = 0.24 + Math.random() * 0.3;
        const a = yaw + (Math.random() - 0.5) * 1.5;
        const far = 42 + Math.random() * 34;
        const x = camera.position.x - Math.sin(a) * far;
        const z = camera.position.z - Math.cos(a) * far;
        const y = camera.position.y + far * (0.12 + Math.random() * 0.3);
        const [r, g, b] = [[2.6, 1.5, 0.5], [0.6, 1.5, 2.8], [2.6, 0.6, 0.7], [2.2, 2, 1.6]][Math.floor(Math.random() * 4)];
        particles.burst(x, y, z, 80, 24, 2, 1.5, r * 0.6, g * 0.6, b * 0.6, -6);
        particles.burst(x, y, z, 6, 2, 0.35, 3, r, g, b);
        sound.play('rocket', 0.5 + Math.random() * 0.3, Math.random() * 1.6 - 0.8);
      }
    }
    const struck = sky.flash;
    sky.update(dt, clock, camera, p, lit / 3);
    if (sky.flash > struck + 0.5) sound.play('thunder', 0.8);
    kit.renderer.getDrawingBufferSize(drawSize);
    particles.update(dt, drawSize.y, camera.fov);
  };

  const soundscape = (dt: number) => {
    const p = player.body.position;
    // Nothing is after him on the title or the end screen.
    const quiet = over || !live;
    let danger = 0;
    for (const g of goons.list) if (goons.hunting(g)) danger = Math.max(danger, clamp(1.4 - g.body.position.distanceTo(p) / 34, 0, 1));
    for (const w of whirligigs.list) if (whirligigs.hunting(w)) danger = Math.max(danger, clamp(1.4 - w.at.distanceTo(p) / 40, 0, 0.8));
    const organ = quiet || !calliope.flying ? 0 : (calliope.mind === 'vent' ? 0.12 : 1) * clamp(1.5 - calliope.at.distanceTo(p) / 90, 0.15, 1);
    const push = quiet ? 0 : holding >= 0 ? 0.75 : calliope.flying ? 0.7 : 0;
    let hum = 0;
    for (const g of machines.generators) if (g.running) hum = Math.max(hum, clamp(1 - Math.hypot(g.roof.x - p.x, g.roof.y - p.y, g.roof.z - p.z) / 24, 0, 1));
    const air = player.motion === 'ground' || over ? 0 : clamp(player.body.velocity.length() / 34, 0, 1);
    sound.update(dt, { air, danger: quiet ? 0 : danger, power: lit / 3, gas: clamp(1 - (p.y - city.uniforms.gas.value) / 14, 0, 1), hum, organ, push, health: live ? health : 1, woozy: Math.max(inGas, Math.min(1, dizzy)), stage: lit, over, won });
  };

  const results = () => [
    { label: 'Time', value: clockText(time) },
    { label: 'Districts lit', value: `${lit} of 3` },
    { label: 'Goons downed', value: `${downed}, ${silent} unseen` },
    { label: 'Best chain', value: `x${nerve.best}` },
    { label: 'Balloons burst', value: String(popped) },
  ];

  const lose = (title: string, reason: string, noise: SoundName) => {
    if (over) return;
    over = true;
    health = 0;
    sound.crank(0);
    sound.play(noise);
    if (noise !== 'lose') sound.play('lose');
    player.release();
    kit.end({ won: false, title, reason, results: results() });
  };

  /** The way off the first roof, from the first frame of play, in the words of whatever he is playing with. */
  const openingLesson = () => {
    opening = device;
    kit.hud.say(`Aim at the gold ring and ${word('press G', 'tap Grapple', 'press the left trigger')} to cross`, 7);
    lessonAt = 7.6;
  };

  /** Each lesson comes up when the thing it is about does, one at a time. */
  const teach = (dt: number) => {
    lessonAt = Math.max(0, lessonAt - dt);
    const ready = nerve.charge >= PULSE_COST;
    if (ready && !primed) { pulseDue = true; sound.play('refill'); }
    if (!ready) pulseDue = false;
    primed = ready;
    const p = player.body.position;
    if (!crossed && player.body.grounded && p.y > 3 && (Math.abs(p.x - start.x) > start.hw + 0.5 || Math.abs(p.z - start.z) > start.hd + 0.5)) {
      // The first roof reached: the opening lesson is learned, and the next one takes its place.
      crossed = true;
      if (opening) { opening = ''; lessonAt = 0; }
      teachOnce('glide', `Jump off a roof and hold ${word('Space', 'Jump', 'A')} to glide. Look down to dive, up to climb.`);
    }
    if (lessonAt > 0) return;
    // Still on the first roof: say it again.
    if (opening) { if (player.motion === 'ground') openingLesson(); return; }
    if (pulseDue) {
      pulseDue = false;
      if (!teachOnce('pulse', `Pulse ready. ${word('E', 'Power', 'X')} dazes everyone near. Strike while cranking spends it to jump-start a generator.`, 6)) news('Pulse ready', 2);
      return;
    }
    if (player.motion === 'reel' && taught.has('glide') && teachOnce('vault', `Hold ${word('Space', 'Jump', 'A')} as the line pulls you in and you vault high over the ledge.`)) return;
    if (holding >= 0) return;
    const watcher = goons.within(p, 16);
    if (watcher && !goons.hunting(watcher) && teachOnce('unseen', `Stay out of the torchlight and a goon goes down in one blow: ${word('left mouse or F', 'Strike', 'right trigger')}. From afar it throws a batarang.`, 6.5)) return;
    if (time > 24 && player.motion === 'glide' && teachOnce('skim', 'Glide close past balloons, or low over the gas, to charge your pulse. Do not touch them.', 6)) return;
  };

  /** Close passes: beside a balloon, and along the top of the gas. */
  const daring = (dt: number) => {
    const p = player.body.position;
    const speed = player.body.velocity.length();
    for (const [balloon, left] of skimmed) if (left - dt <= 0) skimmed.delete(balloon); else skimmed.set(balloon, left - dt);
    if (player.motion !== 'glide' && player.motion !== 'air') { riding = 0; return; }
    if (speed < SKIM_SPEED) return;
    for (const b of balloons.list) {
      if (b.popped || skimmed.has(b)) continue;
      const gap = Math.hypot(b.at.x - p.x, b.at.y - p.y - 1, b.at.z - p.z) - b.size;
      if (gap > SKIM || gap < 0.65) continue;
      // Only once he is past it: the reward is for getting through, not for heading in.
      if ((b.at.x - p.x) * player.body.velocity.x + (b.at.z - p.z) * player.body.velocity.z > 0) continue;
      skimmed.set(b, 5);
      bold('Close pass', 0.13, 40);
      particles.burst(p.x, p.y + 1, p.z, 10, 5, 0.4, 0.16, 0.5, 1.1, 2.2);
      break;
    }
    const above = p.y - city.uniforms.gas.value;
    if (above > 0 && above < GAS_EDGE && player.motion === 'glide') {
      nerve.trickle(dt * 0.2);
      riding += dt;
      if (riding > 0.8) { riding = -0.6; bold('Riding the gas', 0.05, 40); }
      particles.emit({ x: p.x + (Math.random() - 0.5) * 2, y: city.uniforms.gas.value + 1, z: p.z + (Math.random() - 0.5) * 2, vx: 0, vy: 3, vz: 0, life: 0.8, size: 0.7, r: 0.2, g: 0.6, b: 0.14 });
    } else riding = Math.min(0, riding + dt);
  };

  // ---- drawing, with a glow on everything bright ----------------------------
  let composer: EffectComposer | null = null;
  const grade = buildGrade();
  const sized = new THREE.Vector2();
  let sizedAs = '';
  const samplesFor = (): number => (kit.quality === 'high' ? 4 : 2);
  /**
   * The targets and passes at the drawing buffer's own size. Not by the composer's setSize, which takes the
   * size of the view and multiplies it by the pixel ratio it was made with: the kit changes that ratio as it runs.
   */
  const sizeTargets = (made: EffectComposer, width: number, height: number) => {
    for (const target of [made.renderTarget1, made.renderTarget2]) {
      if (target.samples !== samplesFor()) { target.samples = samplesFor(); target.dispose(); }
      target.setSize(width, height);
    }
    for (const pass of made.passes) pass.setSize(width, height);
  };
  const render = (renderer: THREE.WebGLRenderer) => {
    suit();
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: samplesFor() });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.5, 0.62, 0.9));
      composer.addPass(new OutputPass());
      composer.addPass(grade.pass);
    }
    const key = `${sized.x}x${sized.y}x${samplesFor()}`;
    if (key !== sizedAs) { sizedAs = key; sizeTargets(composer, sized.x, sized.y); }
    grade.set(clock, Math.min(1, Math.max(inGas * 0.8, dizzy * 0.6)), hurt, lit / 3, kit.reducedMotion);
    composer.render();
  };

  /** Everything that has half seen him, or is after him. */
  const watchers = (p: THREE.Vector3): OverlayState['eyes'] => {
    const eyes: OverlayState['eyes'] = [];
    for (const w of whirligigs.list) {
      if (!whirligigs.flying(w) || w.at.distanceTo(p) > 60) continue;
      const hunting = whirligigs.hunting(w);
      if (hunting || w.notice > 0.05) eyes.push({ at: w.at.clone().setY(w.at.y + 1.9), sure: w.notice, hunting });
    }
    for (const g of goons.list) {
      const at = g.body.position;
      if (!goons.awake(g) || at.distanceTo(p) > 45) continue;
      const hunting = goons.hunting(g);
      if (hunting || g.notice > 0.05) eyes.push({ at: at.clone().setY(at.y + 2.4), sure: g.notice, hunting });
    }
    return eyes;
  };

  const markers: Marker[] = machines.generators.map((g) => ({ at: new THREE.Vector3(g.roof.x, g.roof.y + 3.6, g.roof.z), kind: 'generator' }));
  const breakerMarkers: Marker[] = machines.breakers.map((b) => ({ at: new THREE.Vector3(b.at.x, b.at.y + 2.6, b.at.z), kind: 'breaker' }));
  const targets: Marker[] = [];
  const signalMarker: Marker = { at: machines.lamp.clone().add(new THREE.Vector3(0, 2, 0)), kind: 'signal' };
  const bossMarker: Marker = { at: new THREE.Vector3(), kind: 'boss' };

  const session: Session = {
    scene, camera, render, player, city, machines, goons, balloons, whirligigs, calliope, nerve,
    start(options: RunOptions) {
      hard = options.difficulty === 'knight';
      pace = hard ? 1.25 : 1;
      harm = hard ? 1.35 : 1;
      climb = hard ? 1.2 : 1;
      city.reset();
      machines.reset();
      goons.reset();
      balloons.reset();
      batarangs.clear();
      particles.clear();
      whirligigs.reset(hard);
      calliope.reset();
      pulse.clear();
      nerve.reset(hard ? 0.2 : 0.4);
      skimmed.clear();
      taught.clear();
      holding = -1; warm = 0; away = false; triumph = 0; freeze = 0; note = null; riding = 0; marked = false;
      sky.signal = 0;
      sky.party = 0;
      life.reset();
      city.uniforms.gas.value = GAS_START;
      player.reset(start.x, start.y, start.z + 5);
      yaw = 0;
      pitch = 0.12;
      time = 0; score = 0; progress = 0; health = 1; safe = 0; hurt = 0; dizzy = 0; strike = 0; strikeWait = 0; shake = 0;
      batarangsLeft = MAX_BATARANGS; refill = 0; lit = 0; drain = 0; inGas = 0; downed = 0; silent = 0; popped = 0;
      over = false; won = false; cranking = false; working = false; alarmed = false; warned = false; lessonAt = 0;
      live = true; crossed = false; opening = ''; primed = false; pulseDue = false;
      sound.crank(0);
      placeCamera(0, true);
    },

    update(dt: number, input: InputState) {
      if (over) return;
      device = input.device;
      // The first frame of play, or he has picked up something else to play with since.
      if (time === 0 || (opening && opening !== device)) openingLesson();
      time += dt;
      // A heavy blow holds the moment for a few frames.
      if (freeze > 0) { freeze -= dt; dt *= 0.25; }
      clock += dt;
      nerve.update(dt);
      safe = Math.max(0, safe - dt);
      strikeWait = Math.max(0, strikeWait - dt);
      const p = player.body.position;
      const v = player.body.velocity;

      // A browser can report one wild jump as it takes hold of the mouse: that is not the player looking.
      if (time > 0.35) {
        yaw -= clamp(input.look.x, -0.6, 0.6);
        pitch = clamp(pitch - clamp(input.look.y, -0.45, 0.45), -0.85, 1.15);
      }

      // ---- the generator within reach
      let near = -1;
      machines.generators.forEach((g, i) => {
        if (!g.running && Math.hypot(g.roof.x - p.x, g.roof.z - p.z) < CRANK_REACH && Math.abs(p.y - g.roof.y) < 2.6) near = i;
      });
      // One district at a time: while one generator warms up, or an earlier one is dark, no other will start.
      const ready = near >= 0 && holding < 0 && near === dueNow() && breakersLeft(near) === 0;
      cranking = ready && input.held('use') && player.motion === 'ground' && player.rolling <= 0 && hurt < 0.5;
      if (near >= 0) {
        const g = machines.generators[near];
        if (cranking) {
          g.charge = Math.min(1, g.charge + dt / CRANK_SECONDS);
          v.x *= Math.max(0, 1 - dt * 14);
          v.z *= Math.max(0, 1 - dt * 14);
          player.facing += turnTo(player.facing, Math.atan2(g.roof.x - p.x, g.roof.z - p.z)) * Math.min(1, dt * 10);
          if (!alarmed && g.charge > 0.2) { alarmed = true; goons.alarm(g.roof, goonEvents); }
          if (input.pressed('primary')) {
            chest.set(g.roof.x, g.roof.y + 2.4, g.roof.z);
            if (nerve.spend()) { g.charge = Math.min(1, g.charge + 0.6); sound.play('zap'); tell('Jump-start'); pulse.flash(chest, 0x7cc4ff, 200); particles.burst(chest.x, chest.y, chest.z, 40, 8, 0.6, 0.18, 0.6, 1.3, 2.8, -8); } else { sound.play('empty'); tell('Not enough charge'); }
          }
          if (g.charge >= 1) { beginHold(near); cranking = false; alarmed = false; }
        }
      } else alarmed = false;
      // Left alone, a half-cranked rotor winds down again.
      machines.generators.forEach((g, i) => { if (!g.running && i !== holding && !(cranking && i === near)) g.charge = Math.max(0, g.charge - dt * 0.14); });
      let lever: Breaker | null = null;
      for (const b of machines.breakers) if (!b.thrown && b.at.distanceTo(p) < BREAKER_REACH) lever = b;
      const pulling = lever !== null && input.held('use') && player.motion === 'ground' && player.rolling <= 0 && hurt < 0.5;
      for (const b of machines.breakers) if (!b.thrown && !(pulling && b === lever)) b.charge = Math.max(0, b.charge - dt * 2);
      if (lever && pulling) {
        lever.charge = Math.min(1, lever.charge + dt / BREAKER_SECONDS);
        v.x *= Math.max(0, 1 - dt * 14);
        v.z *= Math.max(0, 1 - dt * 14);
        player.facing += turnTo(player.facing, Math.PI) * Math.min(1, dt * 10);
        if (lever.charge >= 1) { flip(lever); lever = null; }
      }
      // ---- the generator being held
      if (holding >= 0) {
        const g = machines.generators[holding];
        away = Math.hypot(g.roof.x - p.x, g.roof.z - p.z) > HOLD_REACH || Math.abs(p.y - g.roof.y) > 14;
        if (!away) warm = Math.min(1, warm + dt / WARM_SECONDS[holding]);
        // With nobody left to stop it, it takes at once.
        if (!away && followed && goons.lateLeft === 0 && warm > 0.25) warm = Math.min(1, warm + dt * 0.12);
        if (!followed && warm >= 0.5) {
          followed = true;
          goons.send(g.roof, SECOND[holding], goonEvents);
          news('Half warm, and more of them on the way down.', 4);
        }
        if (Math.random() < dt * (4 + warm * 22)) particles.emit({ x: g.roof.x + (Math.random() - 0.5) * 3, y: g.roof.y + 2.2, z: g.roof.z + (Math.random() - 0.5) * 2, vx: (Math.random() - 0.5) * 4, vy: 4 + warm * 4, vz: (Math.random() - 0.5) * 4, life: 0.8, size: 0.13, r: 2.4, g: 1.6, b: 0.6, lift: -9 });
        if (warm >= 1) ignite(holding);
      }
      if (input.pressed('use') && !ready && !lever && triumph <= 0) discharge();
      sound.crank(holding >= 0 ? 0.35 + warm * 0.65 : cranking ? machines.generators[near].charge + 0.02 : lever && pulling ? lever.charge * 0.5 + 0.02 : 0);
      working = cranking || (lever !== null && pulling);

      // ---- movement
      player.update(dt, input, yaw, pitch, camera, working ? 0 : dizzy > 0 ? 0.75 : 1, playerEvents);
      if (player.motion === 'ground' && Math.hypot(v.x, v.z) > 2) {
        stepAt -= dt * Math.hypot(v.x, v.z);
        if (stepAt <= 0) { stepAt = 2.5; sound.play('step'); }
      }
      if (triumph > 0 && !kit.reducedMotion) {
        // Look up at what he has done.
        yaw += turnTo(yaw, -0.22) * Math.min(1, dt * 2.6);
        pitch += (-0.42 - pitch) * Math.min(1, dt * 2.6);
      }
      placeCamera(dt, false);

      // ---- blows and batarangs
      if (batarangsLeft < MAX_BATARANGS) {
        refill += dt;
        if (refill >= BATARANG_WAIT) { refill = 0; batarangsLeft += 1; sound.play('refill', 0.8); }
      } else refill = 0;
      findMark();
      if (input.pressed('primary') && !working && triumph <= 0) attack();
      batarangs.update(dt, meet);
      // Straight into something in the air: a kick, and a bounce off it.
      if ((player.motion === 'glide' || player.motion === 'air') && v.length() > 12) {
        const whirl = whirligigs.within(chest.set(p.x, p.y + 0.8, p.z), 2.3);
        if (whirl && whirl.mind !== 'swoop') { whirligigs.down(whirl, whirlEvents); player.bounce(12); strike = 1; bold('Kicked down', 0.2, 100); jolt(0.25); }
        const boiler = calliope.boilerWithin(chest, 2.7);
        if (boiler) {
          if (calliope.hit(boiler, 2, calliopeEvents)) { strike = 1; tell('Boiler kicked'); } else soundAt('clang', boiler.at);
          player.bounce(13);
          jolt(0.25);
        }
      }
      // Out of the sky at speed, feet first.
      if (player.motion === 'glide' || (player.motion === 'air' && v.length() > 12)) {
        const under = goons.within(p, 1.5);
        if (under) { goons.hit(under, 2, p.x - v.x, p.z - v.z, goonEvents); jolt(0.25); v.multiplyScalar(0.6); v.y = 5; player.motion = 'air'; strike = 1; tell('Dive kick'); nerve.trickle(0.12); }
      }

      // ---- what is against him
      const prey: Prey = { position: p, velocity: v, grounded: player.body.grounded };
      // The crews get quicker with every district that is lit.
      const press = pace * (1 + lit * 0.06);
      goons.update(dt, clock, prey, press, 1, goonEvents);
      whirligigs.update(dt, clock, prey, press, whirlEvents);
      calliope.update(dt, clock, prey, calliopeEvents);
      daring(dt);
      const touched = balloons.touching(p.x, p.y + 1, p.z, 0.65);
      if (touched) burst(touched, true);

      const gas = city.uniforms.gas;
      const fall = Math.min(drain, dt * 5);
      drain -= fall;
      gas.value = Math.max(GAS_START, gas.value - fall);
      // Once the Calliope is down there is nothing left to feed it.
      if (fall <= 0 && calliope.mind !== 'falling' && calliope.mind !== 'gone') gas.value += GAS_CLIMB[lit] * climb * dt;
      const under = gas.value - (p.y + 0.7);
      inGas = clamp(inGas + (under > 0 ? dt * 2 : -dt * 1.5), 0, 1);
      if (under > 0 && !over) health = Math.max(0, health - GAS_HARM * harm * (1 + clamp(under / 6, 0, 2)) * dt);
      if (!warned && lit < 3 && p.y - gas.value < 5 && player.motion === 'ground') { warned = true; sound.play('warn'); news('The laughing gas is almost at your feet. Get higher.', 4); }

      // ---- how far, how well, and whether it is over
      const next = dueNow();
      targets.length = 0;
      // Over the gondola, clear of the boilers he has to aim at.
      bossMarker.at.copy(calliope.at).setY(calliope.at.y + 9);
      if (next < 0) targets.push(calliope.flying ? bossMarker : signalMarker);
      else if (next === holding) targets.push(markers[next]);
      else if (breakersLeft(next) === 0) targets.push(markers[next]);
      else machines.breakers.forEach((b, i) => { if (b.district === next && !b.thrown) targets.push(breakerMarkers[i]); });
      const goal = targets.reduce((least, m) => Math.min(least, m.at.distanceTo(p)), 120);
      const closed = machines.breakers.filter((b) => b.thrown).length;
      const whole = machines.breakers.length * BREAKER_SHARE + machines.generators.length * (GENERATOR_SHARE + HOLD_SHARE) + 3 * BOILER_SHARE + SIGNAL_SHARE;
      const held = lit * (GENERATOR_SHARE + HOLD_SHARE) + (holding >= 0 ? GENERATOR_SHARE + warm * HOLD_SHARE : 0) + (next < 0 ? (3 - calliope.left) * BOILER_SHARE : 0);
      progress = Math.max(progress, Math.min(0.99, (closed * BREAKER_SHARE + held + (1 - goal / 120) * 0.6) / whole));
      teach(dt);

      if (triumph <= 0 && lit === 3 && calliope.left === 0 && !calliope.flying && health > 0 && Math.hypot(machines.lamp.x - p.x, machines.lamp.z - p.z) < 5 && Math.abs(p.y - city.signal.y) < 4) {
        triumph = TRIUMPH;
        safe = 99;
        progress = 1;
        sky.signal = 1;
        score += Math.round((1000 + Math.max(0, 600 - time) * 4 + health * 500) * pace);
        sound.play('win');
        sky.party = 14;
        pulse.fire(chest.copy(machines.lamp), 0xffd98a, 110);
        sound.play('ignite', 0.7);
        pulse.flash(chest.copy(machines.lamp).setY(machines.lamp.y + 2), 0xfff0c0, 420);
        particles.burst(machines.lamp.x, machines.lamp.y + 1, machines.lamp.z, 60, 9, 1.2, 0.22, 2.4, 2, 1.1, -4);
      }
      if (triumph > 0) {
        triumph -= dt;
        health = Math.max(health, 0.01);
        if (triumph <= 0) { won = true; over = true; sound.crank(0); }
      }
      animate(dt);
      soundscape(dt);

      // ---- readouts
      const hud = kit.hud;
      const toClose = next >= 0 ? breakersLeft(next) : 0;
      hud.objective(triumph > 0 || won ? 'The Bat-Signal is lit'
        : next < 0 ? (calliope.mind === 'arrive' ? 'Climb to the GCPD tower' : calliope.flying ? `Break the Calliope's boilers: ${calliope.left} left` : 'Reach the Bat-Signal')
          : next === holding ? (away ? 'Go back and hold the generator roof' : `Hold the roof: ${Math.floor(warm * 100)}%`)
            : toClose > 0 ? `${DISTRICTS[next]}: close ${toClose} breaker${toClose > 1 ? 's' : ''}` : `${DISTRICTS[next]}: crank the generator`);
      hud.meter('health', 'Health', health);
      hud.meter('gas', 'Gas', clamp(1 - (p.y - gas.value) / 30, 0, 1));
      // The kit keeps the label it is first given, so this one says where the bar has to reach.
      hud.meter('charge', `Pulse at ${PULSE_COST * 100}%`, nerve.charge);
      hud.counter('batarangs', 'Batarangs', String(batarangsLeft));
      hud.counter('lit', 'Districts lit', `${lit}/3`);
      hud.counter('score', 'Score', String(score));

      const state: OverlayState = {
        camera, from: p,
        markers: targets,
        ledge: player.aim && player.motion !== 'reel' ? ledgeAt.set(player.aim.x, player.aim.y, player.aim.z) : null,
        mark: marked ? markAt : null,
        note, chain: nerve.chain, fuse: nerve.fuse, blow: hurt > 0 ? blowAt : null,
        eyes: watchers(p),
        dial: lever ? { at: shown.copy(lever.at).setY(lever.at.y + 2.4).clone(), charge: lever.charge, words: word('Hold E to close the breaker', 'Hold Power', 'Hold X to close the breaker') }
          : near < 0 || machines.generators[near].running ? null
            : near === holding ? { at: markers[near].at, charge: warm, words: 'Warming up. Keep them off it' }
            : ready ? { at: markers[near].at, charge: machines.generators[near].charge, words: cranking && nerve.charge >= PULSE_COST ? word('Click or F: jump-start', 'Strike: jump-start', 'Right trigger: jump-start') : word('Hold E to crank', 'Hold Power', 'Hold X to crank') }
            : near !== next ? { at: markers[near].at, charge: 0, words: `Restore ${DISTRICTS[next]} first` }
              : { at: markers[near].at, charge: 0, words: `Close ${breakersLeft(near)} breaker${breakersLeft(near) > 1 ? 's' : ''} first` },
        health, hurt, gas: inGas, time: clock, calm: kit.reducedMotion, graded: kit.quality !== 'low',
      };
      drawOverlay(hud.canvas, hud.layout(), state);

      if (won) {
        kit.end({ won: true, title: 'Gotham has its lights back', reason: 'Three districts burn bright, the Calliope is scrap in the street, and the Bat-Signal is on the clouds.', results: results() });
      } else if (p.y < 1.6 && triumph <= 0) {
        lose('The street took you', 'You fell between the towers. Keep a ledge in reach, or open the cape before you need it.', 'fall');
      } else if (health <= 0) {
        lose(inGas > 0.4 ? 'The last laugh' : 'The Joker wins the night', inGas > 0.4 ? 'The laughing gas climbed over you. Keep moving up, and light a district to drive it down.' : 'His goons and his balloons wore you down before the lights came back.', 'lose');
      }
    },

    idle(dt: number) {
      clock += dt;
      cranking = false;
      working = false;
      if (live) {
        live = false;
        sound.crank(0);
        // Left through the pause screen: nothing of that run goes on behind the title.
        if (!over) {
          holding = -1; warm = 0; inGas = 0; dizzy = 0; hurt = 0;
          for (const g of machines.generators) if (!g.running) g.charge = 0;
          calliope.reset();
        }
      }
      if (!kit.reducedMotion) { yaw += dt * 0.06; pitch += (0.1 - pitch) * Math.min(1, dt); }
      player.aim = null;
      if (!player.body.grounded && !(over && player.body.position.y < 3)) {
        player.motion = 'air';
        player.body.velocity.x *= Math.max(0, 1 - dt * 3);
        player.body.velocity.z *= Math.max(0, 1 - dt * 3);
        player.body.velocity.y -= 22 * dt;
        city.solids.move(player.body, dt);
        if (player.body.position.y < 0) { player.body.position.y = 0; player.body.grounded = true; }
      } else { player.motion = 'ground'; player.body.velocity.set(0, 0, 0); }
      // With less motion asked for, a lost run cuts to the city instead of climbing to it.
      placeCamera(dt, kit.reducedMotion);
      const nobody: Prey = { position: scratch.set(0, -200, 0).clone(), velocity: player.body.velocity, grounded: true };
      goons.update(dt, clock, nobody, 1, 0, goonEvents);
      calliope.update(dt, clock, nobody, calliopeEvents);
      whirligigs.update(dt, clock, { position: player.body.position.clone().setY(player.body.position.y - 90), velocity: player.body.velocity, grounded: true }, 1, whirlEvents);
      batarangs.update(dt, () => false);
      animate(dt);
      soundscape(dt);
      clearOverlay(kit.hud.canvas);
    },

    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: { runSpeed: RUN, glideSpeed: GLIDE, grappleRange: REACH, maxBatarangs: MAX_BATARANGS, batarangs: batarangsLeft, blowDamage: 1, rollCooldown: ROLL_WAIT, hitsToFall: Math.ceil(1 / (0.17 * harm)), districtsLit: lit, charge: Math.round(nerve.charge * 100), pulseCost: PULSE_COST * 100, pulseRange: PULSE_RANGE, chain: nerve.chain },
      };
    },
  };

  city.uniforms.gas.value = GAS_START;
  player.reset(start.x, start.y + 0.75, start.z - start.hd + 0.2);
  yaw = 0.55;
  pitch = 0.1;
  placeCamera(0, true);
  return session;
}
