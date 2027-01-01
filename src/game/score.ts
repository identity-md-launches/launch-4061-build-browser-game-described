// The music: written for this game and played as it goes. A slow minor
// procession with a horn call over it. Each district that gets its light back
// moves it to a warmer set of chords and adds a voice; being hunted brings
// strings and drums; the steam organ has a waltz of its own that takes over
// while it plays; and the win turns the whole thing to the major.

export interface ScoreState {
  danger: number;
  /** Districts lit, 0 to 3. */
  stage: number;
  organ: number;
  push: number;
  over: boolean;
  won: boolean;
}

export interface Score { update(state: ScoreState): void }

const ROOT = 73.42;
/** The pitch this many half steps above the low D everything is built on. */
export const note = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);

const STEP = 0.225;
/** Steps to a chord, and four chords to a round. */
const LONG = 16;

interface Movement { chords: number[][]; horn: number[]; bells: number[] }

/** -1 is a rest. Horn lines run 64 steps, two to an entry, so 32 entries. */
const R = -1;
const MOVEMENTS: Movement[] = [
  { // In the dark: D minor, B flat, G minor, A.
    chords: [[0, 7, 12, 15], [-4, 8, 12, 15], [-7, 5, 10, 14], [-5, 7, 11, 16]],
    horn: [12, R, R, 15, 14, R, 12, R, 8, R, R, 12, 15, R, R, R, 17, R, 15, R, 14, R, 10, R, 11, R, R, R, 7, R, R, R],
    bells: [24, 27, 31, 36],
  },
  { // One district: D minor, F, C, G minor.
    chords: [[0, 7, 12, 15], [3, 7, 10, 15], [-2, 5, 10, 14], [-7, 5, 10, 14]],
    horn: [12, R, 14, R, 15, R, R, R, 19, R, R, 15, 10, R, R, R, 14, R, 17, R, 14, R, 10, R, 10, R, 12, R, 14, R, R, R],
    bells: [27, 31, 34, 39],
  },
  { // Two: B flat, F, C, D minor.
    chords: [[-4, 8, 12, 15], [3, 7, 10, 15], [-2, 5, 10, 14], [0, 7, 12, 15]],
    horn: [15, R, R, 20, 19, R, 15, R, 22, R, R, 19, 15, R, R, R, 17, R, 14, R, 17, R, 22, R, 19, R, R, R, 24, R, R, R],
    bells: [27, 31, 36, 39],
  },
  { // The last climb: D minor, E flat, G minor, A.
    chords: [[0, 7, 12, 15], [1, 8, 13, 17], [-7, 5, 10, 14], [-5, 7, 11, 16]],
    horn: [24, R, 24, R, 22, R, 19, R, 20, R, R, 17, 13, R, R, R, 22, R, 19, R, 17, R, 14, R, 16, R, 19, R, 23, R, R, R],
    bells: [24, 25, 31, 36],
  },
  { // Morning: D major, B minor, G, A.
    chords: [[0, 7, 12, 16], [-3, 9, 12, 16], [-7, 5, 9, 12], [-5, 7, 11, 14]],
    horn: [12, R, 16, R, 19, R, R, R, 21, R, 19, R, 16, R, R, R, 17, R, 21, R, 24, R, R, R, 23, R, 19, R, 24, R, R, R],
    bells: [28, 31, 36, 40],
  },
];
/** Low strings under a chase, over sixteen steps: threes against the beat. */
const DRIVE = [0, 0, 12, 0, 0, 12, 0, 0, 10, 0, 0, 12, 0, 7, 8, 7];
/** The organ's lopsided waltz, in steps above the low D. */
const WALTZ = [24, -1, 27, 31, -1, 30, 27, -1, 24, 23, -1, 26, 29, -1, 32, 31, 30, -1, 27, -1, 26, 24, -1, -1];

export function createScore(ctx: AudioContext, dry: AudioNode, send: AudioNode): Score {
  const hold = (type: BiquadFilterType, frequency: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    filter.connect(gain);
    gain.connect(dry);
    gain.connect(send);
    return { filter, gain };
  };
  const pad = hold('lowpass', 260);
  // A second, higher layer: nobody hears it until there are lights to hear it by.
  const choir = hold('bandpass', 900);
  choir.filter.Q.value = 0.7;
  const voices = MOVEMENTS[0].chords[0].map((n) => {
    const low = [-6, 5].map((cents) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = note(n);
      osc.detune.value = cents;
      osc.connect(pad.filter);
      osc.start();
      return osc;
    });
    const high = ctx.createOscillator();
    high.type = 'triangle';
    high.frequency.value = note(n + 24);
    high.connect(choir.filter);
    high.start();
    return { low, high };
  });
  const sub = ctx.createOscillator();
  sub.frequency.value = note(-12);
  const subGain = ctx.createGain();
  subGain.gain.value = 0;
  sub.connect(subGain).connect(dry);
  sub.start();

  const pluck = (type: OscillatorType, pitch: number, to: number, at: number, length: number, peak: number, echo: number, attack: number, cutoff = 0) => {
    if (peak < 0.0008) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, at);
    if (to !== pitch) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    if (cutoff > 0) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff * 0.5, at);
      filter.frequency.linearRampToValueAtTime(cutoff, at + attack * 1.5);
      filter.frequency.linearRampToValueAtTime(cutoff * 0.5, at + length);
      osc.connect(filter).connect(gain);
    } else osc.connect(gain);
    gain.connect(dry);
    const e = ctx.createGain();
    e.gain.value = echo;
    gain.connect(e).connect(send);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const grains = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = grains.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const brush = (type: BiquadFilterType, frequency: number, at: number, length: number, peak: number) => {
    if (peak < 0.0008) return;
    const source = ctx.createBufferSource();
    source.buffer = grains;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain).connect(dry);
    source.start(at, Math.random() * 0.8);
    source.stop(at + length + 0.02);
  };

  let step = 0;
  let at = 0;
  let act = MOVEMENTS[0];
  let chord = act.chords[0];

  return {
    update(state) {
      const now = ctx.currentTime;
      const stage = Math.max(0, Math.min(3, state.stage));
      const share = stage / 3;
      const quiet = 1 - state.organ * 0.75;
      pad.filter.frequency.setTargetAtTime(280 + share * 900 + state.danger * 260, now, 0.9);
      pad.gain.gain.setTargetAtTime((0.04 + share * 0.018) * quiet, now, 0.8);
      choir.gain.gain.setTargetAtTime((state.won ? 0.05 : share * 0.034) * quiet, now, 1.4);
      subGain.gain.setTargetAtTime((0.042 + state.push * 0.03) * quiet, now, 0.8);
      if (at < now - 0.6) at = now + 0.02;
      while (at < now + 0.16) {
        const place = step % LONG;
        if (place === 0) {
          // A new movement only ever starts on a new round.
          if (step % (LONG * 4) === 0) act = state.won ? MOVEMENTS[4] : MOVEMENTS[state.over ? 0 : stage];
          chord = act.chords[Math.floor(step / LONG) % 4];
          chord.forEach((n, v) => {
            for (const osc of voices[v].low) osc.frequency.setTargetAtTime(note(n), at, 0.12);
            voices[v].high.frequency.setTargetAtTime(note(n + 24), at, 0.2);
          });
          sub.frequency.setTargetAtTime(note(chord[0]) / 2, at, 0.1);
        }
        const base = chord[0];
        const chase = Math.max(state.danger, state.push * 0.8) * quiet;

        // Low strings walk all the time, and run when somebody is after him.
        if (chase > 0.2) pluck('sawtooth', note(base + DRIVE[place]), note(base + DRIVE[place]), at, 0.17, 0.05 + chase * 0.085, 0.2, 0.01, 700 + chase * 900);
        else if (place % 4 === 0 || place % 8 === 6) pluck('sawtooth', note(base + (place === 14 ? 7 : 0)), note(base), at, 0.42, 0.085 * quiet, 0.35, 0.015, 520);

        // The horn call: long in the dark, silent while he is hunted.
        const line = Math.floor((step % 64) / 2);
        const round = Math.floor(step / 64) % 2;
        if (step % 2 === 0 && act.horn[line] !== R && (round === 1 || stage > 1 || state.won) && chase < 0.45 && state.organ < 0.1) {
          let rest = 1;
          while (rest < 4 && act.horn[(line + rest) % 32] === R) rest += 1;
          const length = rest * STEP * 2 * 1.05;
          pluck('sawtooth', note(act.horn[line]) * 0.997, note(act.horn[line]), at, length, 0.05 + share * 0.02, 0.8, 0.09, 900 + share * 500);
          pluck('sawtooth', note(act.horn[line]) * 1.004, note(act.horn[line]) * 1.002, at, length, 0.04 + share * 0.02, 0.8, 0.12, 800 + share * 500);
        }

        // Bells: a few in the dark, a pattern once there are windows for them to be.
        const bell = act.bells[(place * 3 + Math.floor(step / LONG)) % 4];
        if (stage === 0 ? Math.random() < 0.045 : place % 4 === 2 || (stage > 1 && place % 8 === 5)) pluck('triangle', note(bell), note(bell), at, 1.5, (0.022 + share * 0.02) * quiet, 0.9, 0.006);

        if (state.danger > 0.22) {
          if (place % 8 === 0 || place % 8 === 3) pluck('sine', 124, 42, at, 0.34, 0.42 * state.danger * quiet, 0.2, 0.005);
          if (place % 8 === 4) brush('bandpass', 1500, at, 0.16, 0.24 * state.danger * quiet);
        }
        if (state.push > 0.05) {
          const strong = place % 4 === 0;
          pluck('sine', strong ? 98 : 152, strong ? 40 : 70, at, strong ? 0.28 : 0.12, (strong ? 0.38 : place % 2 === 1 ? 0.1 : 0.2) * state.push, 0.15, 0.004);
          if (place % 2 === 1) brush('highpass', 6000, at, 0.05, 0.075 * state.push);
          if (place % 8 === 0) pluck('sawtooth', note(chord[2]), note(chord[2]), at, 0.8, 0.055 * state.push * quiet, 0.5, 0.04, 1400);
        } else if (stage > 0 && !state.over && place % 2 === 0) brush('highpass', 7200, at, 0.04, 0.012 + share * 0.014);
        if (state.won && place % 8 === 0) pluck('sine', 110, 46, at, 0.4, 0.3, 0.4, 0.006);

        if (state.organ > 0.02) {
          const top = WALTZ[step % WALTZ.length];
          if (top >= 0) for (const [up, part] of [[0, 1], [12, 0.4], [19, 0.16]]) pluck('sine', note(top + up) * 1.004, note(top + up), at, 0.21, 0.085 * part * state.organ, 0.5, 0.018);
          if (step % 6 === 0) pluck('triangle', note(base + 12), note(base + 12), at, 0.22, 0.12 * state.organ, 0.3, 0.01);
          else if (step % 2 === 0) for (const n of [chord[1], chord[3]]) pluck('square', note(n + 12), note(n + 12), at, 0.1, 0.02 * state.organ, 0.3, 0.01);
        }
        step += 1;
        at += STEP;
      }
    },
  };
}
