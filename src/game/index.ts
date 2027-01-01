// Gotham Blackout. Batman crosses the roofs of a city without light: glide
// from tower to tower, catch ledges with the line, bring three districts'
// generators back to life, and reach the Bat-Signal before the Joker's gas or his goons stop
// him.
//
// The rules of a run are in run.ts and the movement in player.ts. The city is
// laid out in city.ts and lit in surfaces.ts; life.ts moves what lives on its
// roofs, cables.ts strings them together, sky.ts has the weather, the gas and
// the signal, and grade.ts the last touch on the picture. Effects are in
// audio.ts and the music in score.ts. The goons, balloons, batarangs and machines have a file each,
// as do the whirligigs, the Calliope, the charge (nerve.ts), the pulse, the hero, the sound, the textures and what is drawn over the view.
import type { GameDefinition } from '../platform/kit/types';
import { createRun } from './run';

export const gameDefinition: GameDefinition = {
  title: 'Gotham Blackout',
  tagline: 'Three generators. One signal. No light but yours.',
  briefing: 'The Joker has cut the power, and his laughing gas is climbing the towers. In each of three districts close the breakers, crank the generator and hold its roof until the lights come on. Then bring down his airship, the Calliope, and reach the Bat-Signal.',
  theme: { accent: '#ffd15c', ink: '#eef2fa', surface: '#0a0f1a' },
  actions: { primary: 'Strike', secondary: 'Grapple', jump: 'Jump', dash: 'Roll', use: 'Power' },
  options: [
    { id: 'difficulty', label: 'Difficulty', choices: [{ id: 'vigilante', label: 'Vigilante' }, { id: 'knight', label: 'Dark Knight' }] },
  ],
  setup: createRun,
};
