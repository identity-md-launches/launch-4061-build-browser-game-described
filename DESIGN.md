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
| Old Gotham | 3 breakers, crank, hold 23 s with a second wave | Doormen and whirligigs |
| Diamond District | 3 breakers, crank, hold 28 s with a bigger second wave | All of them, 12% quicker |
| The GCPD tower | Break the Calliope's 3 boilers, then reach the lamp | The airship, humbugs, the fastest gas |

Mechanics, and how each leans on the others:

- **Gas** climbs all the time. Lighting a district drives it down 18 m. It ends a run that stalls,
  but gliding within 6 m of it fills the charge.
- **Charge and chain** (`nerve.ts`). Close passes by balloons, riding the gas, blows nobody saw,
  dodged whirligigs and broken boilers fill the charge and raise a score chain, up to 5 times. One
  hit breaks the chain.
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
whirligigs (one in the first district), one more doorman at each generator, tougher boilers,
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

Overlay elements are flat: a dark plate, no shadow. Depth comes from the world: fog, the gas
drowning the lower floors, one shadow-casting moon, a dark patch under the hero and a bloom pass
(skipped at low quality).

## Shapes

Overlay: circles for places and work, square brackets for a target, plain rectangles for plates.
World: buildings are stacked boxes with a cornice and a parapet. Corners carry gargoyles on stone
and deco towers.

## Components

- **Marker** (`Marker`, `overlay.ts`): a gold ring with a bolt (generator), a switch (breaker),
  organ pipes (the Calliope) or a bat (signal), and a distance. Hidden within 7 m.
- **Dial** (`OverlayState.dial`): a 48 px ring that fills while a machine is worked, with the
  prompt under it. The words follow the device: "Hold E", "Hold Power" or "Hold X".
- **Ledge ring and target brackets**: what Grapple and Strike will do if pressed now.
- **Note and chain** (`OverlayState.note`, `chain`, `fuse`): one line under the compass, with a bar
  for the chain's time. It gives way when a marker is there.
- **Hit arc** (`OverlayState.blow`): a red arc round the middle of the view.
- **Kit readouts**: objective; Health, Gas and Charge meters (the label reads "Charge: ready" when a
  pulse can be paid for); Batarangs, Districts lit and Score.
- **Lessons** (`teachOnce`, `run.ts`): each shows once a run, when the thing it is about happens.
- **Suspicion bar** (`OverlayState.eyes`): an exclamation mark over a goon or whirligig that fills up.
- **Powered surface** (`gassed(material, uniforms, grid)`, `surfaces.ts`): wrap any lit material
  in this to give it the gas, and pass a district's `grid` to make its glow wait for power.
- **Light shaft** (`beam`, `surfaces.ts`): torches and the Bat-Signal.
- **Figure** (`Figure`, `figure.ts`): the jointed body shared by the hero and the goons.

## Do and don't

- Do place overlay drawing from `hudRoom(layout)`, inside `keepClear`.
- Do put a plate behind any new words.
- Do honour `kit.reducedMotion`: it stops camera shake and sway, lightning, the wider lens at
  speed, and pulsing on the overlay.
- Don't use gold for decoration. The player reads it as "go here".
- Don't add a permanent light for each object. One roving lamp (`machines.ts`), one roving
  torch (`goons.ts`) and one flash (`pulse.ts`) light whatever matters now.
- To add a rooftop job: add a roof to `BREAKERS` in `city.ts`. The model, marker, goal count and
  progress follow from it.

## Validation record

### What was run

Stage 2, on the final source unless a row says otherwise.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passes, no findings |
| `npx tsc --noEmit` | No errors in `src` |
| Player who does nothing | Loses at 105 s (Vigilante) and 86 s (Dark Knight) |
| Scripted player using only the kit's inputs, stepping `update` directly | Vigilante won 3 of 3, in 202 to 213 s. Dark Knight won 2 of 3, in 209 and 248 s |
| The same player on the two builds before it (tuning, then wording and marker changes) | Vigilante won 7 of 7, in 189 to 255 s. Dark Knight won 4 of 7, in 208 to 231 s |
| 19 checks of single rules: every action, pulse, jump-start, door, late crew, close pass, gas, boilers, difficulty, restart | All pass |
| Random input, 10 runs on Dark Knight | Every run ended in a loss |
| Random input, 16 runs on Vigilante, on an earlier build | No invalid number, and progress never fell |
| Export under a subpath in Chromium: keyboard (Play, pulse key, pause, a fall, end screen, Play again) and touch at 390 by 844 and 844 by 390 (Play, Power) | No console error, no failed request, no sideways scroll |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | All pass but one, below |

The probe and browser runs used a copy of the export with its default quality set to low and its
pixel budget cut, because this machine has no GPU. The late crew, pulse, doorman, whirligig,
Calliope and win were looked at in staged 960 by 540 pictures at medium quality, and the late crew,
pulse and Calliope at 390 by 844 as well.

### Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked in the source and pictures | Danger is told by shape as well as colour. `pulse.ts`: flashes drop to a quarter with reduced motion, and the hit pause and shake stop. Not run: screen reader, native zoom, a real phone |
| Layout | Checked | Fixed: the Calliope's marker covered the boiler to aim at (`run.ts`, `bossMarker`). Open: a distance label can meet the target brackets when both are on one spot |
| Writing | Checked | Fixed: the briefing was over the probe's word limit (`index.ts`). Prompts name the key, button or pad in use |
| Typography | Checked | No new size: notes use the overlay's one style |
| Colors | Partly checked | Blue is used only for the player's own power. Words over the live view sit on plates and were not measured |
| UI | Checked | Fixed: a whirligig's light washed the whole view red when it held the player (`whirligigs.ts`) |

### Limits

- The probe's one failure is the kit's panel, which has a border and a shadow together
  (`src/platform/shell.css`). That file is protected, so it was left.
- Frame rate on a real graphics card was not measured.
- Nobody has listened to the sound.
- No person has played it through. The scripted player knows the route and reacts fast, so expect
  a person to take longer. A full run was scripted, not played in the browser.
- A controller was not tried in this stage. The kit's controller code did not change.

### The delivered `dist`

`dist` is the output of `npm run build` with one addition. The protected `index.html` has only a
placeholder title, so the export's `dist/index.html` was given a title, description, favicon and
`og:` tags by hand. They are written inline, with no image file. Rebuilding drops them. Many sites
that show link previews ignore an inline `og:image`, so add a hosted picture where the game is
published if previews matter.
