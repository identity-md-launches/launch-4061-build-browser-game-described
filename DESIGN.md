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
line will catch, red is danger or a machine without power, green is the Joker's gas.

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
| batarang brackets | `#8fd0ff` | What a batarang will hit |
| alarm | `#ff6a4a` | A goon who is hunting (also a full bar, so it is not told by colour alone) |

World colours: fog and sky base `0x0b1322` (`sky.ts`), moonlight `0xa9c2ff`, gas
`rgb(0.075, 0.2, 0.05)` linear (`surfaces.ts`), lamps `0xffbe70` in the first two districts and
`0xbfd8ff` in the Diamond District (`city.ts`), a machine without power `0xff2a1a`, a running
generator `0xffc56a`, a closed breaker `0x54ff7a` (`machines.ts`).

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

- **Marker** (`Marker`, `overlay.ts`): a gold ring with a bolt (generator), a switch (breaker) or
  a bat (signal), and a distance. Hidden within 7 m.
- **Dial** (`OverlayState.dial`): a 48 px ring that fills while a machine is worked, with the
  prompt under it. The words follow the device: "Hold E", "Hold Power" or "Hold X".
- **Ledge ring and target brackets**: what Grapple and Strike will do if pressed now.
- **Suspicion bar** (`OverlayState.eyes`): an exclamation mark over a goon that fills up.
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
- Don't add a permanent light for each object. One roving lamp (`machines.ts`) and one roving
  torch (`goons.ts`) light whatever is nearest.
- To add a rooftop job: add a roof to `BREAKERS` in `city.ts`. The model, marker, goal count and
  progress follow from it.

## Validation record

### What was run

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passes, no findings |
| `npx tsc --noEmit` | No errors in `src` |
| Player who does nothing | Loses at 100 s (Vigilante) and 83 s (Dark Knight) |
| Scripted player through the real rules, stepping `update` directly | Won 3 of 4 runs of the final source in 131 to 139 s (two on Vigilante, one on Dark Knight). The other Dark Knight run lost to goons |
| Random input, 16 runs, before the last small edits | No invalid state; progress never went down; every run ended in a loss |
| Export under a subpath, driven in Chromium by keyboard, touch and a stubbed controller | Each played from Play to the end screen with no console error or failed request. Keyboard also covered pause and Play again |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | All checks pass but one, below |

The probe and the three input runs used a copy of the export with its default quality set to low
and its pixel budget cut, because this machine has no GPU and software drawing was too slow. Staged
moments (glide, goon, generator, breaker, lit district, finale) were looked at in 1280 by 720
pictures at medium quality, and play in 390 by 844 and 844 by 390 at the default quality.

### Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked | The title starts from the keyboard with Enter. States are shown by shape as well as colour. Not run: screen reader, native zoom, a real phone |
| Layout | Checked | Fixed: compass pointers covered the N (`overlay.ts`), now under the strip. No sideways scroll at 320, 390 or 1440 |
| Writing | Checked | Prompts name the key, button or pad for the device in use. Each loss says why and what to do next time |
| Typography | Checked | One overlay size. Four sizes on the title screen |
| Colors | Partly checked | Panel text passes the probe's contrast test. Words over the live 3D view sit on plates and were not measured |
| UI | Checked | Fixed: glows and beams had hard edges (`textures.ts`, `surfaces.ts`), and a lost run ended inside the gas (`run.ts`) |

### Limits

- The probe's one failure is the kit's panel, which has a border and a shadow together
  (`src/platform/shell.css`). That file is protected, so it was left.
- Frame rate on a real graphics card was not measured. A busy view draws about 240,000 triangles
  in about 230 calls.
- Sound was confirmed only as a signal at the output. Nobody has listened to it.
- How long a person takes was not measured. The scripted player knows the route.

### The delivered `dist`

`dist` is the output of `npm run build` with one addition. The protected `index.html` has only a
placeholder title, so the export's `dist/index.html` was given a title, description, favicon and
`og:` tags by hand. They are written inline, with no image file. Rebuilding drops them. Many sites
that show link previews ignore an inline `og:image`, so add a hosted picture where the game is
published if previews matter.
