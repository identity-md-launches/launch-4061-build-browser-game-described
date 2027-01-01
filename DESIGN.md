# Gotham Blackout: design notes

How the finished game looks and lays itself out, taken from the source, so that another
screen, marker or district can be added without breaking it. The game lives in `src/game`.
The page around it (title, pause, settings, controls and end screens, meters, touch buttons)
belongs to the protected kit in `src/platform` and is described here only where the game
sets something in it.

## Overview

A night game for people who want five minutes of rooftop movement. Everything is dark blue
until the player earns light: a district's windows, signs, roof lamps and streets stay off
until its generator runs, and then the light spreads outward from that roof. Three colours
carry meaning and nothing else uses them at full strength: gold is where to go or what the
line will catch, red is danger or a machine without power, green is the Joker's gas. A fourth,
pale blue, is the player's own power: the pulse, the chain and what a batarang will hit.

## How a run goes

| Part | What it asks | What is new |
| --- | --- | --- |
| The Narrows | 2 breakers, crank, hold the roof 17 s | Lines, gliding, blows from the dark, charge |
| Old Gotham | 3 breakers, crank, hold 21 s with a second wave | Doormen and whirligigs |
| Diamond District | 3 breakers, crank, hold 24 s with a bigger second wave | All of them, 12% quicker |
| The GCPD tower | Break the Calliope's 3 boilers, then reach the lamp | The airship, humbugs, the fastest gas |

Mechanics, and how each leans on the others:

- **Gas** climbs all the time. Lighting a district drives it down 18 m. It ends a run that stalls,
  but gliding within 6 m of it fills the charge.
- **Charge and chain** (`nerve.ts`). Close passes by balloons, riding the gas, blows nobody saw,
  dodged whirligigs and broken boilers fill the charge and raise a score chain, up to 5 times. One
  hit breaks the chain.
- **One district at a time** (`dueNow`, `run.ts`). Breakers can be closed in any order, but only the first
  district without power can have its generator started, and none can while another is warming up.
  A later generator says which district to restore first.
- **Pulse** (`pulse.ts`, half the charge, 14 m). Dazes goons so one blow drops them, lowers a
  doorman's door, fells whirligigs, bursts humbugs and balloons and hurts open boilers.
- **Jump-start**. Strike while cranking spends the same half charge on 60% of the crank, so
  charge is either safety or speed.
- **Holding the roof**. A cranked generator has to warm up while a late crew parachutes in and
  goes for the machine rather than the player. Clearing them speeds it up.

| Opponent | How it behaves | How to beat it |
| --- | --- | --- |
| Bruiser | Closes in and swings | Unseen, or two blows |
| Gunman | Keeps away and shoots | One blow or a batarang |
| Doorman | A steel door stops anything from the front; one straight rush | Let him pass, drop on him, or pulse |
| Whirligig | Flying searchlight; wakes crews, then dives | Roll, break its view, batarang, kick, or pulse |
| Calliope | Shuttered while it plays and drops homing humbugs; opens for 5.4 s | Strike, kick or pulse the open boilers |

Dark Knight changes: hits hurt 35% more, gas climbs 20% faster, crews are 25% quicker, three more
whirligigs (one in the first district), one more doorman at each generator, boilers that take three
hits instead of two,
quicker humbugs and half the starting charge. Points are worth 25% more.

The doorman, whirligig, humbugs and Calliope are designs made for this game.

## Colors

Screen tokens, set in `src/game/index.ts` (`theme`) and used by the kit as CSS variables:

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#ffd15c` | Meter fills, the objective's bar, the dot by the tagline |
| `--ink` | `#eef2fa` | Text over the view |
| `--surface` | `#0a0f1a` | The shade behind the pause, settings and controls screens |

Overlay colours, in `src/game/overlay.ts`:

| Name | Value | Job |
| --- | --- | --- |
| `GOLD` | `#ffd15c` | Markers, compass pointers, the ledge ring, the work dial, a goon growing suspicious |
| `INK` | `rgba(238, 242, 250, 0.95)` | Words beside a marker or dial |
| plate | `rgba(6, 10, 18, 0.55 to 0.75)` | Behind every word and marker, so it reads over a lit window |
| `SPARK` | `#8fd0ff` | What a batarang will hit, the word for what was just done, the chain and its time |
| alarm | `#ff6a4a` | A goon or whirligig that is hunting (also a full bar, so it is not told by colour alone), and the arc on the side a blow came from |

World colours: fog and sky base `0x0b1322` (`sky.ts`), moonlight `0xa9c2ff`, gas
`rgb(0.075, 0.2, 0.05)` linear (`surfaces.ts`), lamps `0xffbe70` in the first two districts and
`0xbfd8ff` in the Diamond District (`city.ts`), a machine without power `0xff2a1a`, a running
generator `0xffc56a`, a closed breaker `0x54ff7a` (`machines.ts`). The travelling show's own
colours are in `carnival.ts`: `RUST` `0xb8482a`, `CREAM` `0xe9dcbd`, `BRASS` `0xb48a3c`, `PLUM` `0x54294a`.

## Typography

The kit's panels use Rubik, bundled in `src/platform/shell.css`. Its readouts over the view use
the system sans. The overlay uses one style only: `FONT`, 600 13px system sans, centred, for
compass letters, distances and prompts. Signs on roofs are Georgia bold, drawn into a texture
(`signTexture` in `textures.ts`). Add no further size to the overlay.

## Layout

The overlay never copies a size from the kit's stylesheet. `hudroom.ts` turns
`kit.hud.layout()` into boxes, read every frame, and `keepClear` clips drawing to them.

| Shape | When | Compass | Markers and dial |
| --- | --- | --- | --- |
| wide | desktop, tablet | in the top row, centred, up to 380 wide | the free area under the top row |
| upright | phone, 600 wide or less | under the objective and pause button, up to 300 wide | under the compass, above the kit's buttons and meters |
| short | phone on its side | in the gap of the top row if it is 180 or more | the free area, beside the buttons |

A place out of view gets the same marker on the edge of the free area with an arrow. If the free
area is under 60 by 40, only the screen edges are drawn. An upright phone gets a wider lens
(74 degrees instead of 62, `placeCamera` in `run.ts`).

## Elevation and depth

Overlay elements are flat: a dark plate, no shadow. Depth comes from the world, in this order:

- **Fog and gas** swallow the lower floors (`sky.ts`, `surfaces.ts`).
- **One shadow-casting moon** follows the player. Anything standing on a roof also has a dark patch
  under it (`stain` in `city.ts`, `life.ts`), which is all that is left at low quality.
- **Rain on every roof** (`gassed(..., wet)`, `surfaces.ts`): a dark film, pools that mirror lamps, and
  rings where drops land. Brightness on a surface is capped so a mirrored lamp never floods the bloom.
- **Reflections**: a small night made in code is `scene.environment`. A second one, with lit windows
  round the horizon, takes over when the first district gets its power.
- **Bloom, then grade** (`render` in `run.ts`, `grade.ts`): cold shadows, warm lights, darker corners,
  grain, and a sway in the picture while the gas is in him. Skipped at low quality.

## Life on the roofs

All in `life.ts` unless named. None of it has to be avoided.

| Thing | What it does |
| --- | --- |
| Wall fans | Still in the blackout. They spin up when their generator runs, and blow the gas down |
| Roof vents | Turn slowly in the wind, fast once there is power |
| Cables (`cables.ts`) | Run from each breaker to its generator. Light runs along them, blue once the breaker is closed and gold once the district is lit |
| Pigeons | Sit on the parapets and go up when somebody runs at them |
| Flags, steam | Move with the wind |
| Roof lamp | One warm light, at the nearest lamp of a lit district |
| Lightning, searchlights, rockets (`sky.ts`, `run.ts`) | A fork over the skyline; beams over lit districts; fireworks for a win |

What each quality draws. A change in Settings applies at once, in the middle of a run too:

| Quality | Moon shadow | Gas sheets | Rain | Particles | Post-processing |
| --- | --- | --- | --- | --- | --- |
| High | 2048 | 3 | 1500 drops | 2400 | 4 samples, bloom, grade |
| Medium | 1024 | 2 | 1500 drops | 2400 | 2 samples, bloom, grade |
| Low | none | 2 | 500 drops | 800 | none |

Texture sizes and the number of roof details are chosen once, when the page loads.

Rain splashes, breath, sparks and dust all share the one particle pool (`particles.ts`).

## Sound

Everything is made with Web Audio from `kit.audio.ctx` into `kit.audio.out`.

- **Weather** (`audio.ts`): wind, rain, single drops on tin, and now and then something far off in the
  city. Air rushes with speed.
- **Music** (`score.ts`): written for this game. Five short movements of four chords: the dark, one
  district, two, the last climb, and the win in the major. A horn carries the tune, low strings run and
  drums come in when he is hunted or a roof is held, and the Calliope has its own waltz.
- **Effects** sit on their own bus in front of the music, placed left or right and by distance. A
  limiter keeps the sum inside the scale.
- **Gas** closes a filter over everything, and a heartbeat comes in under 36% health.

## Shapes

Overlay: circles for places and work, square brackets for a target, plain rectangles for plates.
World: buildings are stacked boxes with a cornice and a parapet. Corners carry gargoyles on stone
and deco towers.

## Components

- **Marker** (`Marker`, `overlay.ts`): a gold ring with a bolt (generator), a switch (breaker),
  organ pipes (the Calliope) or a bat (signal), and a distance. Hidden within 7 m.
- **Dial** (`OverlayState.dial`): a 48 px ring that fills while a machine is worked, with the
  prompt under it. The words follow the device: "Hold E", "Hold Power" or "Hold X".
- **Ledge ring and target brackets**: what Grapple and Strike will do if pressed now. The ring is always
  whole. Its middle stays 31 px inside the clear area (`RING_IN`), which leaves 15 px round it.
- **Edge cue** (`edgeCue`): two chevrons, gold for a ledge and blue for a target, where the ring or
  brackets would be cut off. They point at what is past the edge.
- **Placing markers** (`drawOverlay`): each marker takes room for its ring, arrow and 22 px distance plate
  together, the nearest place first. One that would touch another moves in 7 px steps. If no spot holds
  both, it is drawn without its distance. Distances also keep off the ring, the brackets and the dial.
- **Note and chain** (`OverlayState.note`, `chain`, `fuse`): one line under the compass, with a bar
  for the chain's time. It moves down when a marker stands there. "No ledge in reach" uses it for
  about a second after a grapple that has nothing to catch, without the chain.
- **Hit arc** (`OverlayState.blow`): a red arc round the middle of the view.
- **Kit readouts**: objective; Health, Gas and Pulse meters (the kit keeps a meter's first label, so it
  reads "Pulse at 50%"; "Pulse ready" is said, with a sound, when the bar gets there); Batarangs,
  Districts lit and Score.
- **Lessons** (`teachOnce`, `run.ts`): each shows once a run, when the thing it is about happens.
  The first frame of play says how to cross on the gold ring, in the words of the device in use, and says
  it again until he has reached another roof. Landing there brings the glide lesson.
- **Suspicion bar** (`OverlayState.eyes`): an exclamation mark over a goon or whirligig that fills up.
- **Powered surface** (`gassed(material, uniforms, grid, wet)`, `surfaces.ts`): wrap any lit material
  in this to give it the gas, and pass a district's `grid` to make its glow wait for power.
- **Light shaft** (`beam`, `surfaces.ts`): torches and the Bat-Signal.
- **Figure** (`Figure`, `figure.ts`): the jointed body shared by the hero and the goons.

## Do and don't

- Do place overlay drawing from `hudRoom(layout)`, inside `keepClear`.
- Do put a plate behind any new words.
- Do honour `kit.reducedMotion`: it stops camera shake and sway, lightning, the wider lens at
  speed, grain and the sway of the picture in gas, pulsing on the overlay, the slow turn of the camera on the title
  and end screens, and the look up at the signal after a win. A lost run cuts to the city.
- Do take up `kit.quality` while the game runs (`suit`, `run.ts` and `sky.ts`), not only in `setup`.
- Do size anything drawn to a target in the drawing buffer's own pixels (`sizeTargets`, `run.ts`).
- Don't use gold for decoration. The player reads it as "go here".
- Don't add a permanent light for each object. One roving lamp (`machines.ts`), one roving
  torch (`goons.ts`), one roof lamp (`life.ts`) and one flash (`pulse.ts`) light whatever matters now.
- To add a rooftop job: add a roof to `BREAKERS` in `city.ts`. The model, marker, goal count and
  progress follow from it.

## Validation record

### Revision after review

A reviewer's findings were each run against the accepted build and against this one: the protected kit and
the game in Chromium, with the clock stepped by hand and drawing left out except where noted.

| Check | Accepted build | This build |
| --- | --- | --- |
| Post-processing targets, 390 by 844 at twice the pixels | 1560 by 3376 | 780 by 1688, the size of the drawing buffer |
| The same, 844 by 390 | 3376 by 1560 | 1688 by 780 |
| Camera turn in 600 steps on the title, Reduce motion on | 34.3 degrees | 0 |
| Camera turn on the win and for 300 steps after, Reduce motion on | not run | 0 and 0 |
| High to Medium, then Low, in one visit | shadow stays 2048, 3 gas sheets | 1024 and 2 sheets, then no shadow. The old map is released |
| Generator in Old Gotham before the Narrows | starts | refused: "Restore The Narrows first" |
| First words of play, each input | the story | how to cross on the gold ring |
| 1575 view directions in each of 5 layouts: times a distance lay over another or over a marker | 49 wide, 153 upright | 0 in every layout |
| The same: grapple ring cut off | 51 wide, 119 to 181 upright | 0, with both distances always drawn |
| Grapple with nothing in reach | no change on screen | "No ledge in reach" for 1.1 s |
| Quit to title while holding a generator | its starter plays on | silent |
| Whole run to the win with the player moved from job to job, Reduce motion off and on | not run | wins both times, progress never falls, no invalid number |

In the sideways layouts only this build was swept. Real frames of this build were drawn and looked at, at
half resolution, at 1280 by 720, 390 by 844 and 844 by 390, and after switching between all three
qualities. The particle pool was filled to the top on its own: 2400, 800 at once after the change to Low, and 2400 again. The table below is from
the earlier round, except the build, typecheck, export and design probe rows, which were run again.
The scripted player's win rates were not measured again: movement and opponents did not change.

One thing was left for the creator to decide. The description says to light three districts and reach the
Bat-Signal. This game also asks for the Calliope to be brought down in between, as the briefing says.

### What was run

Stage 3. The machine has no graphics card, so Chromium drew in software. "Scripted player" is a test
script that plays from the start to the end screen.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passes, no findings in 29 files |
| `npx tsc --noEmit` | No errors |
| Scripted player through the kit's own `Input` class, sending real key, pointer and controller events, Vigilante, final source | Won 7 of 12: keyboard 3 of 4, touch 2 of 4, controller 2 of 4. Wins took 209 to 287 s |
| The same on Dark Knight, final source | Lost 3 of 3, one of them at the Calliope |
| The same on Vigilante before the last two holds were shortened | Won 8 of 19, counting every finished run of that build. Its largest batch won 7 of 12 |
| Player who does nothing | Loses at 105 s (Vigilante) and 86 s (Dark Knight) |
| Random input, 5 runs | All lost. No invalid number, and progress never fell |
| Game code per step, no drawing | 0.49 ms on average over 1200 steps |
| Restarting three times | Same number of textures before and after |
| What is drawn, medium and high quality | 150 to 330 draw calls and 300,000 to 370,000 triangles, shadow pass included |
| Sound rendered offline | The bed is never silent: 0.04 RMS or more in every quarter second of nine states. Highest peak 0.98, no clipping, in all 42 effects |
| Export under a subpath at 1280 by 720, 390 by 844 and 844 by 390: title, Play, a few seconds of play | No console error, no request outside the page, no sideways scroll, and no overlay drawing on the kit's pieces |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 15 of 16 pass. The other is below |

The export and probe runs used copies of the export changed for this machine: fewer pixels, and low
quality. Medium and high quality were only seen in staged pictures. The probe's copy also drew about
one frame a second, because the probe has a three-minute limit. The start, a wet roof, a torch, a lit
district, the cables, the airship at 390 by 844 and the end of a won run were looked at in staged
pictures.

### Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked in the source and pictures | Fixed in the revision: camera turns under Reduce motion (`idle` in `run.ts`), a missed grapple that could only be heard (`missed` in `run.ts`). Fixed: new motion (grain, sway, lightning) follows reduced motion (`grade.ts:43`, `sky.ts:229`). Not run: screen reader, native zoom, a real phone |
| Layout | Checked in pictures | Fixed in the revision: distances over each other and a grapple ring cut off on phones (`drawOverlay` in `overlay.ts`). Open: the kit's meters touch its Roll button on an upright phone |
| Writing | Checked | Fixed in the revision: the briefing now opens with gliding and grappling, in 30 words instead of 45 (`index.ts:18`); the first words of play say how to cross |
| Typography | Checked | No new size or face |
| Colors | Partly checked | Gold on a lit cable means power has arrived, which bends the rule that gold is where to go. Contrast of words over the live view was not measured |
| UI | Checked | Fixed: a balloon at the lens hid the player (`balloons.ts:144`); mirrored moonlight washed out the view (`surfaces.ts:92`) |

Changed after playing: each boiler takes one hit less, because the last fight repeated itself. One wild
mouse jump as the browser takes hold of the pointer no longer throws the view at the sky. The second
and third holds are two and four seconds shorter, because most scripted losses came in the third. That
last change made no measured difference (7 of 12 before and after): the losses come early in the hold,
when four of the crew land together. If people find that fight too hard, `LATE` in `run.ts` is the
place to change it.

### Limits

- **Frame rate was not measured.** It needs a real graphics card. The kit lowers the resolution by
  itself if the rate stays low.
- Nobody has listened to the sound. Levels were measured, not taste.
- No person has played it. The scripted player knows the route, so expect a person to take longer.
- The full runs were stepped through the game's code, not played live in the exported page.
- On an upright phone the kit's meters end where its Roll button begins, and touch it by about a pixel.
  Both are placed by the protected `src/platform/shell.css`.
- The probe's one failure is the kit's panel, which has a border and a shadow together
  (`src/platform/shell.css`). That file is protected, so it was left.

### The delivered `dist`

`dist` is the output of `npm run build` with one addition. The protected `index.html` has only a
placeholder title, so the export's `dist/index.html` was given a title, description, favicon and
`og:` tags by hand. They are written inline, with no image file. Rebuilding drops them. Many sites
that show link previews ignore an inline `og:image`, so add a hosted picture where the game is
published if previews matter.
