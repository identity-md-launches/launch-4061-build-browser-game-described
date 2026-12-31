// All the sound, made from oscillators and noise: wind and rain, a dark pad
// that grows brighter as the city gets its light back, low strings and drums
// when somebody is after you, and every effect. It all goes to the kit's
// output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'jump' | 'land' | 'cape' | 'grapple' | 'catch' | 'vault' | 'throw' | 'empty' | 'swing' | 'thud' | 'ko' | 'pop' | 'laugh' | 'hurt'
  | 'switch' | 'spotted' | 'shot' | 'ignite' | 'signal' | 'win' | 'lose' | 'fall' | 'step' | 'thunder' | 'gust' | 'warn'
  | 'pulse' | 'zap' | 'skim' | 'clang' | 'chute' | 'whirr' | 'swoop' | 'crash' | 'steam' | 'boiler' | 'topple' | 'surge' | 'break';

export interface SoundState {
  /** Speed through the air, 0 to 1. */
  air: number;
  /** Somebody is hunting him, 0 to 1. */
  danger: number;
  /** How many districts are lit, 0 to 1. */
  power: number;
  /** How close the gas is, 0 to 1. */
  gas: number;
  /** Nearness of a running generator, 0 to 1. */
  hum: number;
  /** The Calliope is playing, 0 to 1. */
  organ: number;
  /** A roof is being held or the last fight is on, 0 to 1: the drums push. */
  push: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** near is 0 to 1, side -1 (left) to 1 (right). */
  play(name: SoundName, near?: number, side?: number): void;
  /** The generator turning over: 0 is silent. */
  crank(progress: number): void;
}

const ROOT = 73.42;
const note = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);
const CHORDS: number[][] = [[0, 7, 12, 15], [-4, 8, 12, 15], [-7, 5, 8, 12], [-5, 7, 11, 14]];
const BELLS: number[][] = [[24, 27, 31, 36], [24, 27, 32, 36], [24, 29, 32, 36], [23, 26, 31, 35]];

/** The Calliope's own tune: a lopsided waltz, in steps above the chord's root. -1 is a rest. */
const TUNE = [24, -1, 27, 31, -1, 30, 27, -1, 24, 23, -1, 26, 29, -1, 32, 31, 30, -1, 27, -1, 26, 24, -1, -1];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const press = ctx.createDynamicsCompressor();
  press.threshold.value = -16;
  press.ratio.value = 4;
  press.connect(out);
  const dry = ctx.createGain();
  dry.connect(press);

  const seconds = 3;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.4);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  reverb.connect(wet).connect(press);
  const send = ctx.createGain();
  send.connect(reverb);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;
  /** A steady band of noise. */
  const bed = (type: BiquadFilterType, frequency: number, q: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start(0, Math.random());
    return { filter, gain };
  };
  const wind = bed('bandpass', 420, 0.8);
  const rain = bed('highpass', 5200, 0.3);
  const rush = bed('bandpass', 900, 0.6);
  const hiss = bed('bandpass', 2600, 1.1);

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 260;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(send);
  const voices = CHORDS[0].map((n) => [-6, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  const motor = (type: OscillatorType, frequency: number, cutoff: number): { osc: OscillatorNode; gain: GainNode } => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    osc.connect(filter).connect(gain).connect(dry);
    osc.start();
    return { osc, gain };
  };
  const hum = motor('sawtooth', 60, 420);
  const starter = motor('square', 40, 900);

  let place: AudioNode = dry;
  let level = 1;
  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo = 0.3, attack = 0.008) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * level), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(place);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(send); }
    osc.start(start);
    osc.stop(start + length + 0.05);
  };
  const hush = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo = 0.2, attack = 0.01, q = 0.8) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * level), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter).connect(gain).connect(place);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(send); }
    source.start(start, Math.random());
    source.stop(start + length + 0.05);
  };
  /** One "ha": a buzz through two mouth shapes. */
  const ha = (start: number, pitch: number, peak: number) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch * 1.15, start);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.8, start + 0.13);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * level), start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
    for (const [frequency, amount] of [[820, 1], [1450, 0.6]]) {
      const mouth = ctx.createBiquadFilter();
      mouth.type = 'bandpass';
      mouth.frequency.value = frequency;
      mouth.Q.value = 6;
      const part = ctx.createGain();
      part.gain.value = amount;
      osc.connect(mouth).connect(part).connect(gain);
    }
    gain.connect(place);
    gain.connect(send);
    osc.start(start);
    osc.stop(start + 0.18);
    hush('bandpass', 1500, 900, start, 0.06, peak * 0.25, 0.2, 0.006);
  };

  let clock = 0;
  let chord = 0;
  let chordAt = 0;
  let beatAt = 0;
  let beat = 0;

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      wind.filter.frequency.setTargetAtTime(360 + Math.sin(clock * 0.13) * 130 + Math.sin(clock * 0.41) * 80, now, 0.4);
      wind.gain.gain.setTargetAtTime(0.13 + Math.sin(clock * 0.21) * 0.05, now, 0.4);
      rain.gain.gain.setTargetAtTime(0.018, now, 0.8);
      rush.gain.gain.setTargetAtTime(state.air * state.air * 0.42, now, 0.12);
      rush.filter.frequency.setTargetAtTime(500 + state.air * 1300, now, 0.12);
      hiss.gain.gain.setTargetAtTime(state.gas * 0.06 * (0.7 + 0.3 * Math.sin(clock * 5)), now, 0.2);
      padFilter.frequency.setTargetAtTime(240 + state.power * 1100 + state.danger * 260, now, 0.9);
      padGain.gain.setTargetAtTime(0.06 + state.power * 0.025, now, 1);
      hum.gain.gain.setTargetAtTime(state.hum * 0.09, now, 0.3);

      if (now >= chordAt) {
        chordAt = now + 7.2;
        chord = (chord + 1) % CHORDS.length;
        voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(CHORDS[chord][v]), now, 0.5)));
      }
      if (beatAt < now - 1) beatAt = now;
      while (beatAt < now + 0.15) {
        place = dry;
        level = 1;
        const strong = beat % 4 === 0;
        // Low strings keep walking; drums join them when the goons do.
        const pulse = 0.05 + state.danger * 0.12;
        tone('sawtooth', note(CHORDS[chord][0] + (beat % 8 === 6 ? 3 : 0)), note(CHORDS[chord][0]), beatAt, 0.2, pulse * (strong ? 1.2 : 0.7), 0.25, 0.012);
        if (state.danger > 0.25) {
          if (strong) tone('sine', 118, 44, beatAt, 0.32, 0.42 * state.danger, 0.2);
          if (beat % 8 === 4 || beat % 8 === 7) hush('bandpass', 1700, 700, beatAt, 0.12, 0.16 * state.danger, 0.4);
        }
        if (Math.random() < 0.05 + state.power * 0.28) {
          const list = BELLS[chord];
          const n = note(list[Math.floor(Math.random() * list.length)]);
          tone('triangle', n, n, beatAt, 1.6, 0.03 + state.power * 0.02, 0.9);
        }
        if (state.push > 0.05) {
          tone('sine', strong ? 96 : 150, strong ? 40 : 70, beatAt, strong ? 0.26 : 0.12, (strong ? 0.4 : 0.16) * state.push, 0.15);
          if (beat % 2 === 1) hush('highpass', 5200, 7000, beatAt, 0.05, 0.09 * state.push, 0.1, 0.003);
          if (beat % 8 === 0) tone('sawtooth', note(CHORDS[chord][2]), note(CHORDS[chord][2]), beatAt, 0.7, 0.05 * state.push, 0.5, 0.03);
        }
        if (state.organ > 0.02) {
          const step = TUNE[beat % TUNE.length];
          if (step >= 0) for (const [up, share] of [[0, 1], [12, 0.4], [19, 0.16]]) tone('sine', note(step + up) * 1.004, note(step + up), beatAt, 0.21, 0.085 * share * state.organ, 0.5, 0.018);
          if (beat % 6 === 0) tone('triangle', note(CHORDS[chord][0] + 12), note(CHORDS[chord][0] + 12), beatAt, 0.22, 0.12 * state.organ, 0.3, 0.01);
          else if (beat % 2 === 0) for (const n of [CHORDS[chord][1], CHORDS[chord][3]]) tone('square', note(n + 12), note(n + 12), beatAt, 0.1, 0.02 * state.organ, 0.3, 0.01);
        }
        beat += 1;
        beatAt += 0.225;
      }
    },
    crank(progress) {
      const now = ctx.currentTime;
      starter.gain.gain.setTargetAtTime(progress > 0 ? 0.05 + progress * 0.05 : 0, now, 0.05);
      starter.osc.frequency.setTargetAtTime(34 + progress * 70 + Math.sin(clock * 34) * 5, now, 0.03);
    },
    play(name, near = 1, side = 0) {
      if (near <= 0.02) return;
      const now = ctx.currentTime + 0.004;
      level = near;
      const pan = ctx.createStereoPanner();
      pan.pan.value = Math.max(-0.85, Math.min(0.85, side));
      pan.connect(dry);
      place = pan;
      if (name === 'jump') {
        hush('bandpass', 500, 1500, now, 0.16, 0.16, 0.1);
      } else if (name === 'land') {
        tone('sine', 110, 42, now, 0.2, 0.4, 0.1);
        hush('lowpass', 700, 160, now, 0.16, 0.34, 0.15);
      } else if (name === 'step') {
        hush('lowpass', 620, 220, now, 0.06, 0.13, 0.05, 0.004);
      } else if (name === 'cape') {
        hush('lowpass', 300, 1400, now, 0.12, 0.45, 0.15, 0.03);
        hush('lowpass', 1200, 260, now + 0.1, 0.22, 0.4, 0.2);
      } else if (name === 'grapple') {
        hush('highpass', 1500, 5200, now, 0.1, 0.26, 0.3, 0.003);
        tone('square', 540, 130, now, 0.09, 0.09, 0.2);
        tone('sawtooth', 190, 520, now + 0.05, 0.5, 0.05, 0.1);
      } else if (name === 'catch') {
        tone('triangle', 1750, 1650, now, 0.3, 0.13, 0.7, 0.002);
        tone('triangle', 2620, 2580, now, 0.22, 0.07, 0.6, 0.002);
      } else if (name === 'vault') {
        hush('bandpass', 350, 2400, now, 0.42, 0.42, 0.3, 0.05);
      } else if (name === 'gust') {
        hush('bandpass', 260, 900, now, 0.3, 0.34, 0.1, 0.05);
      } else if (name === 'throw') {
        for (let i = 0; i < 4; i += 1) hush('bandpass', 2400, 3600, now + i * 0.055, 0.05, 0.2 - i * 0.035, 0.2, 0.01, 3);
      } else if (name === 'empty') {
        tone('square', 150, 110, now, 0.09, 0.05, 0);
      } else if (name === 'swing') {
        hush('bandpass', 700, 1900, now, 0.16, 0.24, 0.1, 0.03, 1.4);
      } else if (name === 'thud') {
        tone('sine', 170, 58, now, 0.16, 0.45, 0.15);
        hush('lowpass', 1500, 300, now, 0.1, 0.4, 0.15, 0.003);
      } else if (name === 'ko') {
        tone('sine', 150, 38, now, 0.34, 0.6, 0.3);
        hush('lowpass', 2300, 260, now, 0.2, 0.55, 0.3, 0.003);
        tone('triangle', 880, 420, now, 0.18, 0.08, 0.6);
      } else if (name === 'pop') {
        hush('highpass', 900, 3000, now, 0.07, 0.7, 0.5, 0.002);
        tone('sine', 420, 90, now, 0.09, 0.4, 0.2, 0.002);
        hush('bandpass', 3200, 1300, now + 0.04, 1.1, 0.2, 0.3, 0.03);
      } else if (name === 'laugh') {
        const pitch = 210 + Math.random() * 120;
        for (let i = 0; i < 7; i += 1) ha(now + i * 0.16 + (i > 3 ? 0.09 : 0), pitch * (1.18 - i * 0.045), 0.42);
      } else if (name === 'hurt') {
        tone('square', 130, 52, now, 0.24, 0.2, 0.2);
        hush('lowpass', 900, 150, now, 0.26, 0.55, 0.2);
      } else if (name === 'spotted') {
        tone('sawtooth', note(23), note(23), now, 0.5, 0.11, 0.7, 0.01);
        tone('sawtooth', note(24), note(24), now, 0.5, 0.11, 0.7, 0.01);
        tone('sawtooth', note(30), note(30), now + 0.09, 0.45, 0.09, 0.7, 0.01);
      } else if (name === 'shot') {
        hush('lowpass', 3800, 300, now, 0.16, 0.62, 0.5, 0.002);
        tone('sine', 230, 50, now, 0.12, 0.4, 0.2, 0.002);
      } else if (name === 'switch') {
        tone('square', 210, 70, now, 0.1, 0.24, 0.3, 0.002);
        hush('lowpass', 2600, 400, now, 0.12, 0.6, 0.4, 0.002);
        tone('sawtooth', 100, 100, now + 0.08, 0.7, 0.09, 0.4, 0.02);
        tone('triangle', note(24), note(24), now + 0.12, 0.9, 0.1, 0.9);
        tone('triangle', note(31), note(31), now + 0.24, 1.1, 0.1, 0.9);
      } else if (name === 'pulse') {
        tone('sine', 190, 34, now, 0.7, 0.75, 0.4, 0.004);
        tone('sawtooth', 1500, 90, now, 0.4, 0.11, 0.6, 0.004);
        hush('bandpass', 4200, 300, now, 0.6, 0.5, 0.5, 0.004);
      } else if (name === 'zap') {
        for (let i = 0; i < 5; i += 1) tone('square', 120 + Math.random() * 500, 70, now + i * 0.045, 0.06, 0.13, 0.4, 0.002);
        tone('sawtooth', 80, 420, now, 0.5, 0.14, 0.3, 0.02);
      } else if (name === 'skim') {
        hush('bandpass', 900, 4200, now, 0.2, 0.2, 0.3, 0.05, 2);
        tone('triangle', note(31), note(31), now, 0.3, 0.09, 0.8, 0.004);
        tone('triangle', note(36), note(36), now + 0.07, 0.4, 0.09, 0.9, 0.004);
      } else if (name === 'clang') {
        for (const [f, l] of [[523, 0.9], [811, 0.7], [1274, 0.5], [1933, 0.3]]) tone('triangle', f, f * 0.99, now, l, 0.15, 0.6, 0.002);
        hush('highpass', 2500, 1800, now, 0.06, 0.45, 0.2, 0.002);
      } else if (name === 'chute') {
        hush('lowpass', 240, 1100, now, 0.3, 0.36, 0.4, 0.06);
        tone('triangle', note(26), note(19), now, 0.7, 0.07, 0.6, 0.04);
      } else if (name === 'whirr') {
        tone('sawtooth', 190, 560, now, 0.6, 0.1, 0.4, 0.05);
        tone('square', 1240, 1240, now, 0.1, 0.06, 0.4);
        tone('square', 1240, 1240, now + 0.17, 0.1, 0.06, 0.4);
      } else if (name === 'swoop') {
        tone('sawtooth', 780, 170, now, 1.1, 0.13, 0.4, 0.06);
        hush('bandpass', 2600, 500, now, 1.1, 0.34, 0.3, 0.15);
      } else if (name === 'crash') {
        hush('lowpass', 3000, 200, now, 0.5, 0.7, 0.4, 0.002);
        for (let i = 0; i < 6; i += 1) tone('triangle', 400 + Math.random() * 1400, 200, now + i * 0.06, 0.24, 0.07, 0.5, 0.002);
        tone('sine', 120, 36, now, 0.5, 0.5, 0.3);
      } else if (name === 'steam') {
        hush('highpass', 1800, 3400, now, 1.5, 0.34, 0.4, 0.08);
        tone('sine', note(31), note(36), now, 0.9, 0.12, 0.7, 0.1);
        tone('sine', note(31) * 1.03, note(36) * 1.03, now, 0.9, 0.09, 0.7, 0.1);
      } else if (name === 'boiler') {
        tone('sine', 130, 28, now, 0.9, 0.85, 0.5, 0.003);
        hush('lowpass', 4200, 140, now, 1, 0.85, 0.6, 0.003);
        tone('triangle', 700, 180, now, 0.7, 0.16, 0.6, 0.003);
      } else if (name === 'topple') {
        for (let i = 0; i < 14; i += 1) tone('sine', note(36 - i * 1.7), note(34 - i * 2), now + i * 0.15, 0.4, 0.1, 0.6, 0.02);
        for (let i = 0; i < 6; i += 1) hush('lowpass', 1700, 90, now + i * 0.42 + Math.random() * 0.1, 1.1, 0.65, 0.6, 0.004);
        tone('sine', 64, 24, now, 3.2, 0.7, 0.4, 0.1);
      } else if (name === 'surge') {
        tone('sawtooth', note(0), note(12), now, 1.4, 0.13, 0.5, 0.3);
        for (const n of [12, 13, 19]) tone('sawtooth', note(n), note(n), now + 0.15, 0.9, 0.06, 0.8, 0.02);
        tone('sine', 90, 36, now, 0.6, 0.6, 0.3);
      } else if (name === 'break') {
        tone('triangle', note(31), note(19), now, 0.4, 0.08, 0.5);
      } else if (name === 'warn') {
        tone('triangle', note(19), note(18), now, 0.5, 0.12, 0.6);
        tone('triangle', note(19), note(18), now + 0.3, 0.5, 0.12, 0.6);
      } else if (name === 'ignite') {
        tone('sine', 60, 34, now, 1.6, 0.8, 0.3);
        hush('lowpass', 180, 1600, now, 1.5, 0.45, 0.4, 0.5);
        tone('sawtooth', 40, 120, now, 1.7, 0.16, 0.3, 0.4);
        [0, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), now + 0.35 + i * 0.13, 2.4, 0.1, 1));
        for (let i = 0; i < 9; i += 1) tone('square', 95 + Math.random() * 40, 60, now + 0.5 + i * 0.17, 0.05, 0.06, 0.6);
      } else if (name === 'signal') {
        tone('sine', 52, 48, now, 2.6, 0.7, 0.5, 0.05);
        [0, 3, 7, 12, 15].forEach((n) => tone('sawtooth', note(n), note(n), now + 0.1, 3, 0.05, 1, 0.5));
      } else if (name === 'win') {
        [[0, 7, 12], [3, 10, 15], [5, 12, 17], [7, 14, 19, 23]].forEach((set, i) => set.forEach((n) => {
          tone('sawtooth', note(n + 12), note(n + 12), now + i * 0.42, i === 3 ? 3.2 : 0.7, 0.055, 0.9, 0.03);
          tone('triangle', note(n + 24), note(n + 24), now + i * 0.42, i === 3 ? 3.2 : 0.7, 0.06, 0.9, 0.02);
        }));
      } else if (name === 'lose') {
        [12, 8, 3, 0].forEach((n, i) => tone('sawtooth', note(n), note(n - 0.4), now + i * 0.38, 1.7, 0.09, 0.9, 0.04));
        for (let i = 0; i < 9; i += 1) ha(now + 1 + i * 0.17, 300 - i * 13, 0.3);
      } else if (name === 'fall') {
        hush('bandpass', 1600, 260, now, 0.9, 0.5, 0.4, 0.05);
        tone('sine', 70, 26, now + 0.75, 0.6, 0.8, 0.4);
      } else if (name === 'thunder') {
        hush('lowpass', 260, 60, now, 3.4, 0.6, 0.7, 0.12);
        tone('sine', 48, 28, now, 2.4, 0.3, 0.4, 0.2);
      }
      place = dry;
      level = 1;
    },
  };
}
