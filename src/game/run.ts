// The rules of a run. Cross the roofs, clear or slip past the crews, throw
// each district's breakers, crank its generator back to life, and reach the Bat-Signal. The gas climbs the
// towers the whole time; every district that gets its power back starts its
// fans and drives the gas down, so standing still is the one way to be sure of
// losing.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { Balloons, type Balloon } from './balloons';
import { Batarangs } from './batarangs';
import { buildCity, DISTRICTS, type City } from './city';
import { Goons, type Goon, type GoonEvents, type Prey } from './goons';
import { buildHero, type HeroMode } from './hero';
import { buildMachines, type Breaker, type Machines } from './machines';
import { clearOverlay, drawOverlay, type Marker, type OverlayState } from './overlay';
import { Particles } from './particles';
import { clamp, turnTo } from './physics';
import { Player, REACH, ROLL_WAIT, RUN, GLIDE, type PlayerEvents } from './player';
import { buildSky, nightReflections } from './sky';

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
const GAS_CLIMB = [0.21, 0.25, 0.28, 1.05];
const GAS_DROP = 18;
const GAS_HARM = 0.075;
const BALLOON_HARM = 0.16;
const HEAL = 0.4;
const BREAKER_HEAL = 0.08;
/** What each part of the job is worth on the way to 1: a breaker, a generator, the signal. */
const BREAKER_SHARE = 1;
const GENERATOR_SHARE = 1.5;
const SIGNAL_SHARE = 1.5;

/** What a test of the game may look at besides what the kit asks for. */
export interface Session extends Game {
  readonly player: Player;
  readonly city: City;
  readonly machines: Machines;
  readonly goons: Goons;
  readonly balloons: Balloons;
}

const clockText = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export function createRun(kit: Kit): Session {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 900);
  kit.renderer.toneMappingExposure = 1.25;
  scene.environment = nightReflections(kit);
  scene.environmentIntensity = 0.32;

  const city = buildCity(kit, scene);
  const machines = buildMachines(kit, scene, city);
  const sky = buildSky(kit, scene, city.uniforms, machines.lamp);
  const particles = new Particles(kit.quality === 'low' ? 700 : 1800);
  scene.add(particles.points);
  const goons = new Goons(kit, scene, city, particles);
  const balloons = new Balloons(kit, scene, city, particles);
  const batarangs = new Batarangs(kit, scene, city.solids, particles);
  const hero = buildHero(kit, scene);
  const sound = createSound(kit);
  const player = new Player(city);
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
  let lesson = 0;
  let lessonAt = 0;
  let mark: Goon | Balloon | null = null;
  const markAt = new THREE.Vector3();
  let device: InputState['device'] = 'keyboard';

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
    return true;
  };

  const goonEvents: GoonEvents = {
    hurt(amount, fromX, fromZ) {
      if (!takeHit(amount)) return false;
      const p = player.body.position;
      const d = Math.hypot(p.x - fromX, p.z - fromZ) || 1;
      if (player.motion === 'ground') { player.body.velocity.x += ((p.x - fromX) / d) * 7; player.body.velocity.z += ((p.z - fromZ) / d) * 7; }
      particles.burst(p.x, p.y + 1.2, p.z, 10, 4, 0.3, 0.2, 2, 0.6, 0.4);
      return true;
    },
    sound: soundAt,
    downed(_goon, quiet) {
      downed += 1;
      if (quiet) silent += 1;
      score += Math.round((quiet ? 150 : 100) * pace);
    },
  };

  const burst = (balloon: Balloon, touched: boolean) => {
    balloons.pop(balloon);
    soundAt('pop', balloon.at);
    popped += 1;
    if (touched) {
      const p = player.body.position;
      if (takeHit(BALLOON_HARM)) { dizzy = 2.2; sound.play('laugh', 0.8); }
      if (player.motion !== 'ground') player.body.velocity.multiplyScalar(0.72);
      scratch.copy(p).sub(balloon.at).normalize();
      player.body.velocity.addScaledVector(scratch, 3);
    } else score += Math.round(25 * pace);
    goons.gas(balloon.at, 5, goonEvents);
  };

  const playerEvents: PlayerEvents = {
    jumped() { sound.play('jump'); },
    landed(speed) {
      const p = player.body.position;
      sound.play('land', clamp(speed / 20, 0.25, 1));
      if (speed > 9) {
        jolt(clamp(speed / 90, 0.08, 0.3));
        particles.burst(p.x, p.y + 0.15, p.z, 14, 3.5, 0.5, 0.35, 0.16, 0.18, 0.22);
        const under = goons.within(p, 2.4);
        if (under) { goons.hit(under, 2, p.x, p.z, goonEvents); jolt(0.25); }
      }
    },
    opened() { sound.play('cape'); },
    fired() { sound.play('grapple'); },
    caught(vaulted) {
      sound.play('catch');
      if (vaulted) { sound.play('vault'); const p = player.body.position; particles.burst(p.x, p.y, p.z, 18, 5, 0.45, 0.3, 0.25, 0.32, 0.45); }
    },
    missed() { sound.play('empty'); },
    rolled() { sound.play('gust'); },
  };

  /** What a batarang thrown now would go for. */
  const findMark = () => {
    camera.getWorldDirection(aimAt);
    mark = null;
    let best = 0.2;
    const p = player.body.position;
    const weigh = (at: THREE.Vector3, up: number, thing: Goon | Balloon, favour: number) => {
      const away = Math.hypot(at.x - p.x, at.y + up - p.y, at.z - p.z);
      if (away > THROW_REACH || away < 1.5) return;
      scratch.set(at.x, at.y + up, at.z).sub(camera.position).normalize();
      const off = Math.acos(clamp(scratch.dot(aimAt), -1, 1)) - favour + away * 0.0012;
      if (off >= best) return;
      if (city.solids.clear(p.x, p.y + 1.5, p.z, at.x, at.y + up, at.z) < 0.99) return;
      best = off;
      mark = thing;
      markAt.set(at.x, at.y + up, at.z);
    };
    for (const g of goons.list) if (goons.awake(g)) weigh(g.body.position, 1.2, g, 0.05);
    for (const b of balloons.list) if (!b.popped) weigh(b.at, 0, b, 0);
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
      return;
    }
    if (batarangsLeft <= 0) { sound.play('empty'); strikeWait = 0.15; return; }
    batarangsLeft -= 1;
    strike = 1;
    strikeWait = 0.26;
    sound.play('throw');
    chest.set(p.x, p.y + 1.5, p.z);
    if (mark) scratch.copy(markAt); else { camera.getWorldDirection(aimAt); scratch.copy(camera.position).addScaledVector(aimAt, 40); }
    if (player.motion === 'ground') player.facing = Math.atan2(scratch.x - p.x, scratch.z - p.z);
    const seek = mark === null ? null : 'home' in mark ? mark.at : markAt.clone();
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
    return false;
  };

  const breakersLeft = (district: number): number => machines.breakers.filter((b) => b.district === district && !b.thrown).length;

  const flip = (breaker: Breaker) => {
    breaker.thrown = true;
    breaker.charge = 1;
    health = Math.min(1, health + BREAKER_HEAL);
    score += Math.round(150 * pace);
    sound.play('switch');
    particles.burst(breaker.at.x, breaker.at.y + 1.6, breaker.at.z - 0.4, 26, 6, 0.6, 0.16, 1.2, 1.9, 2.6, -9);
    const left = breakersLeft(breaker.district);
    kit.hud.say(left > 0 ? `Breaker closed. ${left} more in ${DISTRICTS[breaker.district]}.` : `The breakers are closed. Crank the generator in ${DISTRICTS[breaker.district]}.`, 4);
  };

  const ignite = (index: number) => {
    const g = machines.generators[index];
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
      sky.signal = 1;
      sound.play('signal');
      kit.hud.say('All three districts have light. The Joker is letting all his gas go. Get to the Bat-Signal on the GCPD tower.', 7);
    } else {
      const next = machines.generators.findIndex((m) => !m.running);
      kit.hud.say(`${DISTRICTS[index]} has light, and its fans push the gas down. Next: ${DISTRICTS[next]}.`, 6);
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
    balloons.update(clock);
    machines.update(dt, clock, sky.signal, p);
    const struck = sky.flash;
    sky.update(dt, clock, camera, p, lit / 3);
    if (sky.flash > struck + 0.5) sound.play('thunder', 0.8);
    kit.renderer.getDrawingBufferSize(drawSize);
    particles.update(dt, drawSize.y, camera.fov);
  };

  const soundscape = (dt: number) => {
    const p = player.body.position;
    let danger = 0;
    for (const g of goons.list) if (goons.hunting(g)) danger = Math.max(danger, clamp(1.4 - g.body.position.distanceTo(p) / 34, 0, 1));
    let hum = 0;
    for (const g of machines.generators) if (g.running) hum = Math.max(hum, clamp(1 - Math.hypot(g.roof.x - p.x, g.roof.y - p.y, g.roof.z - p.z) / 24, 0, 1));
    const air = player.motion === 'ground' || over ? 0 : clamp(player.body.velocity.length() / 34, 0, 1);
    sound.update(dt, { air, danger: over ? 0 : danger, power: lit / 3, gas: clamp(1 - (p.y - city.uniforms.gas.value) / 14, 0, 1), hum });
  };

  const results = () => [
    { label: 'Time', value: clockText(time) },
    { label: 'Districts lit', value: `${lit} of 3` },
    { label: 'Goons downed', value: String(downed) },
    { label: 'Taken unseen', value: String(silent) },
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

  /** Short lessons, one at a time, each gone as soon as it is done. */
  const teach = (dt: number) => {
    lessonAt -= dt;
    if (lesson > 3 || lessonAt > 0 || lit > 0) return;
    const lines = [
      `The gas is climbing. Aim at a ledge and use the line: ${word('right mouse or G', 'Grapple', 'left trigger')}.`,
      `Jump off a roof and hold ${word('Space', 'Jump', 'A')} to glide. Look down to dive, up to climb.`,
      `Hold ${word('Space', 'Jump', 'A')} as the line pulls you in and you vault high over the ledge.`,
      `${word('Left mouse or F', 'Strike', 'Right trigger')} strikes up close and throws a batarang from afar. Burst balloons beside goons.`,
    ];
    kit.hud.say(lines[lesson], 6.5);
    lesson += 1;
    lessonAt = 9;
  };

  // ---- drawing, with a glow on everything bright ----------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let sizedAs = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.65, 0.85));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== sizedAs) { sizedAs = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const markers: Marker[] = machines.generators.map((g) => ({ at: new THREE.Vector3(g.roof.x, g.roof.y + 3.6, g.roof.z), kind: 'generator' }));
  const breakerMarkers: Marker[] = machines.breakers.map((b) => ({ at: new THREE.Vector3(b.at.x, b.at.y + 2.6, b.at.z), kind: 'breaker' }));
  const targets: Marker[] = [];
  const signalMarker: Marker = { at: machines.lamp.clone().add(new THREE.Vector3(0, 2, 0)), kind: 'signal' };

  const session: Session = {
    scene, camera, render, player, city, machines, goons, balloons,
    start(options: RunOptions) {
      const hard = options.difficulty === 'knight';
      pace = hard ? 1.25 : 1;
      harm = hard ? 1.35 : 1;
      climb = hard ? 1.2 : 1;
      city.reset();
      machines.reset();
      goons.reset();
      balloons.reset();
      batarangs.clear();
      particles.clear();
      sky.signal = 0;
      city.uniforms.gas.value = GAS_START;
      player.reset(start.x, start.y, start.z + 5);
      yaw = 0;
      pitch = 0.12;
      time = 0; score = 0; progress = 0; health = 1; safe = 0; hurt = 0; dizzy = 0; strike = 0; strikeWait = 0; shake = 0;
      batarangsLeft = MAX_BATARANGS; refill = 0; lit = 0; drain = 0; inGas = 0; downed = 0; silent = 0; popped = 0;
      over = false; won = false; cranking = false; working = false; alarmed = false; warned = false; lesson = 0; lessonAt = 6; mark = null;
      sound.crank(0);
      placeCamera(0, true);
      kit.hud.say('Gotham is dark and the Joker is laughing. Close the two breakers in the Narrows, then crank the generator.', 6);
    },

    update(dt: number, input: InputState) {
      if (over) return;
      device = input.device;
      clock += dt;
      time += dt;
      safe = Math.max(0, safe - dt);
      strikeWait = Math.max(0, strikeWait - dt);
      const p = player.body.position;
      const v = player.body.velocity;

      yaw -= input.look.x;
      pitch = clamp(pitch - input.look.y, -0.85, 1.15);

      // ---- the generator within reach
      let near = -1;
      machines.generators.forEach((g, i) => {
        if (!g.running && Math.hypot(g.roof.x - p.x, g.roof.z - p.z) < CRANK_REACH && Math.abs(p.y - g.roof.y) < 2.6) near = i;
      });
      const ready = near >= 0 && breakersLeft(near) === 0;
      cranking = ready && input.held('use') && player.motion === 'ground' && player.rolling <= 0 && hurt < 0.5;
      if (near >= 0) {
        const g = machines.generators[near];
        if (cranking) {
          g.charge = Math.min(1, g.charge + dt / CRANK_SECONDS);
          v.x *= Math.max(0, 1 - dt * 14);
          v.z *= Math.max(0, 1 - dt * 14);
          player.facing += turnTo(player.facing, Math.atan2(g.roof.x - p.x, g.roof.z - p.z)) * Math.min(1, dt * 10);
          if (!alarmed && g.charge > 0.2) { alarmed = true; goons.alarm(g.roof, goonEvents); }
          if (g.charge >= 1) { ignite(near); cranking = false; alarmed = false; }
        }
      } else alarmed = false;
      // Left alone, a half-cranked rotor winds down again.
      machines.generators.forEach((g, i) => { if (!g.running && !(cranking && i === near)) g.charge = Math.max(0, g.charge - dt * 0.14); });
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
      sound.crank(cranking ? machines.generators[near].charge + 0.02 : lever && pulling ? lever.charge * 0.5 + 0.02 : 0);
      working = cranking || (lever !== null && pulling);

      // ---- movement
      player.update(dt, input, yaw, pitch, camera, working ? 0 : dizzy > 0 ? 0.75 : 1, playerEvents);
      if (player.motion === 'ground' && Math.hypot(v.x, v.z) > 2) {
        stepAt -= dt * Math.hypot(v.x, v.z);
        if (stepAt <= 0) { stepAt = 2.5; sound.play('step'); }
      }
      placeCamera(dt, false);

      // ---- blows and batarangs
      if (batarangsLeft < MAX_BATARANGS) {
        refill += dt;
        if (refill >= BATARANG_WAIT) { refill = 0; batarangsLeft += 1; }
      } else refill = 0;
      findMark();
      if (input.pressed('primary') && !working) attack();
      batarangs.update(dt, meet);
      // Out of the sky at speed, feet first.
      if (player.motion === 'glide' || (player.motion === 'air' && v.length() > 12)) {
        const under = goons.within(p, 1.5);
        if (under) { goons.hit(under, 2, p.x - v.x, p.z - v.z, goonEvents); jolt(0.25); v.multiplyScalar(0.6); v.y = 5; player.motion = 'air'; strike = 1; }
      }

      // ---- what is against him
      const prey: Prey = { position: p, velocity: v, grounded: player.body.grounded };
      goons.update(dt, clock, prey, pace, 1, goonEvents);
      const touched = balloons.touching(p.x, p.y + 1, p.z, 0.65);
      if (touched) burst(touched, true);

      const gas = city.uniforms.gas;
      const fall = Math.min(drain, dt * 5);
      drain -= fall;
      gas.value = Math.max(GAS_START, gas.value - fall);
      if (fall <= 0) gas.value += GAS_CLIMB[lit] * climb * dt;
      const under = gas.value - (p.y + 0.7);
      inGas = clamp(inGas + (under > 0 ? dt * 2 : -dt * 1.5), 0, 1);
      if (under > 0 && !over) health = Math.max(0, health - GAS_HARM * harm * (1 + clamp(under / 6, 0, 2)) * dt);
      if (!warned && lit < 3 && p.y - gas.value < 5 && player.motion === 'ground') { warned = true; sound.play('warn'); kit.hud.say('The laughing gas is almost at your feet. Get higher.', 4); }

      // ---- how far, how well, and whether it is over
      const next = machines.generators.findIndex((g) => !g.running);
      targets.length = 0;
      if (next < 0) targets.push(signalMarker);
      else if (breakersLeft(next) === 0) targets.push(markers[next]);
      else machines.breakers.forEach((b, i) => { if (b.district === next && !b.thrown) targets.push(breakerMarkers[i]); });
      const goal = targets.reduce((least, m) => Math.min(least, m.at.distanceTo(p)), 120);
      const closed = machines.breakers.filter((b) => b.thrown).length;
      const whole = machines.breakers.length * BREAKER_SHARE + machines.generators.length * GENERATOR_SHARE + SIGNAL_SHARE;
      progress = Math.max(progress, Math.min(0.99, (closed * BREAKER_SHARE + lit * GENERATOR_SHARE + (1 - goal / 120) * 0.6) / whole));
      teach(dt);

      if (lit === 3 && Math.hypot(machines.lamp.x - p.x, machines.lamp.z - p.z) < 5 && Math.abs(p.y - city.signal.y) < 4) {
        won = true;
        over = true;
        progress = 1;
        score += Math.round((1000 + Math.max(0, 480 - time) * 4 + health * 500) * pace);
        sound.crank(0);
        sound.play('win');
      }
      animate(dt);
      soundscape(dt);

      // ---- readouts
      const hud = kit.hud;
      const toClose = next >= 0 ? breakersLeft(next) : 0;
      hud.objective(next < 0 ? 'Reach the Bat-Signal' : toClose > 0 ? `${DISTRICTS[next]}: close ${toClose} breaker${toClose > 1 ? 's' : ''}` : `${DISTRICTS[next]}: crank the generator`);
      hud.meter('health', 'Health', health);
      hud.meter('gas', 'Gas', clamp(1 - (p.y - gas.value) / 30, 0, 1));
      hud.counter('batarangs', 'Batarangs', String(batarangsLeft));
      hud.counter('lit', 'Districts lit', `${lit}/3`);
      hud.counter('score', 'Score', String(score));

      const state: OverlayState = {
        camera, from: p,
        markers: targets,
        ledge: player.aim && player.motion !== 'reel' ? ledgeAt.set(player.aim.x, player.aim.y, player.aim.z) : null,
        mark: mark ? markAt : null,
        eyes: goons.list.filter((g) => goons.awake(g) && (g.notice > 0.05 || goons.hunting(g)) && g.body.position.distanceTo(p) < 45).map((g) => ({ at: shown.set(g.body.position.x, g.body.position.y + 2.4, g.body.position.z).clone(), sure: g.notice, hunting: goons.hunting(g) })),
        dial: lever ? { at: shown.copy(lever.at).setY(lever.at.y + 2.4).clone(), charge: lever.charge, words: word('Hold E to close the breaker', 'Hold Power', 'Hold X to close the breaker') }
          : near < 0 ? null
            : ready ? { at: markers[near].at, charge: machines.generators[near].charge, words: word('Hold E to crank', 'Hold Power', 'Hold X to crank') }
              : { at: markers[near].at, charge: 0, words: `Close ${breakersLeft(near)} breaker${breakersLeft(near) > 1 ? 's' : ''} first` },
        health, hurt, gas: inGas, time: clock, calm: kit.reducedMotion,
      };
      drawOverlay(hud.canvas, hud.layout(), state);

      if (won) {
        kit.end({ won: true, title: 'Gotham has its lights back', reason: 'Three districts burn bright again, and the Bat-Signal is on the clouds for everyone to see.', results: results() });
      } else if (p.y < 1.6) {
        lose('The street took you', 'You fell between the towers. Keep a ledge in reach, or open the cape before you need it.', 'fall');
      } else if (health <= 0) {
        lose(inGas > 0.4 ? 'The last laugh' : 'The Joker wins the night', inGas > 0.4 ? 'The laughing gas climbed over you. Keep moving up, and light a district to drive it down.' : 'His goons and his balloons wore you down before the lights came back.', 'lose');
      }
    },

    idle(dt: number) {
      clock += dt;
      cranking = false;
      working = false;
      yaw += dt * 0.06;
      pitch += (0.1 - pitch) * Math.min(1, dt);
      player.aim = null;
      if (!player.body.grounded && !(over && player.body.position.y < 3)) {
        player.motion = 'air';
        player.body.velocity.x *= Math.max(0, 1 - dt * 3);
        player.body.velocity.z *= Math.max(0, 1 - dt * 3);
        player.body.velocity.y -= 22 * dt;
        city.solids.move(player.body, dt);
        if (player.body.position.y < 0) { player.body.position.y = 0; player.body.grounded = true; }
      } else { player.motion = 'ground'; player.body.velocity.set(0, 0, 0); }
      placeCamera(dt, false);
      goons.update(dt, clock, { position: scratch.set(0, -200, 0).clone(), velocity: player.body.velocity, grounded: true }, 1, 0, goonEvents);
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
        stats: { runSpeed: RUN, glideSpeed: GLIDE, grappleRange: REACH, maxBatarangs: MAX_BATARANGS, batarangs: batarangsLeft, blowDamage: 1, rollCooldown: ROLL_WAIT, hitsToFall: Math.ceil(1 / (0.17 * harm)), districtsLit: lit },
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
