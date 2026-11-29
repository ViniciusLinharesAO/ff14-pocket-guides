# Diagram engine specification

Reference implementation: `src/diagram/` (`types.ts`, `geometry.ts`,
`ArenaSvg.tsx`, `Diagram.tsx`, `templates.ts`, `custom.tsx`) and the
"Diagrams" rules in `src/styles/global.css`. This file records the exact
behaviour so any agent can author against it — or rebuild it identically on a
branch that lacks it.

## Coordinates

- Arena space is 100 × 100 centred on `(0, 0)`: x −50 (west) … 50 (east),
  y −50 (north) … 50 (south). North is up.
- Angles are **degrees clockwise from north** (0 = N, 90 = E, 180 = S).
- Helpers: `polar(deg, r, origin?)`, `dirVec(deg)`, `angleTo(from, to)`.
- SVG `viewBox="-56 -56 112 112"` (6 units of margin for compass and hazard rim).

## Data model (`DiagramDef`)

```ts
{
  arena: { shape: 'circle' | 'square', edge?: 'wall' | 'deadly' | 'open',
           hazardSides?, wallSides?,          // square arenas: per-side drops / walls
           grid?: boolean,                    // 3×3 floor grid
           wedges?: { colors: ('red'|'blue')[], inner: number },
           noCompass?: boolean, scale?: PerStep<number> },   // arena shrink
  steps: { caption: string, duration?: number }[],   // default 2200 ms
  entities: (Boss | Player | Add)[],
  effects: Effect[],
  custom?: { id: string, params? },   // registered overlay (escape hatch)
  alt: string,
  keyStep?: number,
  note?: string,
}
```

- `PerStep<T>` = a value or an array indexed by step (last value holds).
  Positions are `Vec` or `Vec[]`; always read positions with `atStepVec`
  (a 2-number array is a single Vec, not two steps).
- Every entity/effect may have `steps: [from, to]` (inclusive). Omitted = all steps.
- Anchors (`at`, `from`, `on`, `dir` as string) may be an entity id; the
  shape then follows that entity while it moves.

Entities:

| kind | fields | drawing |
| --- | --- | --- |
| `boss` | `id, pos, facing?, size=7` | gold disc, dashed hitbox ring (size+1.5), crest, facing triangle when `facing` set |
| `player` | `id, role, label, pos, ko?` | role glyph scaled ×1.3 with label inside; `ko` → opacity 0.3 |
| `add` | `id, pos, label?, size=4` | purple diamond, label below |

Effects: `circle{at,r}`, `donut{at,inner,outer}`, `cone{at,dir,angle,r}`,
`line{from,dir,width,length}`, `half{at,dir}` (danger half faces `dir`),
`cell{cell:[c,r]}` (3×3 grid), `wedge{indices,ring}`, `tower{at,r}`,
`puddle{at,r}` (persistent ground), `knockback{at,r}` (ring + 8 arrows),
`tether{from,to}`, `arrow{from,to}` (movement hint), `raidwide{}`,
`marker{marker,on,r?}` with markers `stack | line-stack | spread |
proximity | flare | tankbuster | gaze | doom | target`.
All effects take `resolve?` and `tone?`.

## Animation model

- Playback loops over the steps; `timeToStep(def, elapsed)` → `(step, progress 0..1)`.
- **Movement:** an entity moves from its previous-step position to this
  step's over the first **45%** of the step (`MOVE_PORTION = 0.45`) with
  ease-in-out (`t<.5 ? 2t² : 1-(-2t+2)²/2`), then holds. Facing
  interpolates by shortest angle the same way. Step 0 never moves.
- **Phases** (from `resolve`): `step < resolve` → **telegraph**,
  `step === resolve` → **hit**, `step > resolve` → **after**; no `resolve`
  → **steady**. An effect entering on its first step fades in (0.35 s).
- **Durations:** 1800–2600 ms per step. Templates use 1900/2400 (2 steps)
  and 1900/2300/2300 (3 steps).
- **Player:** loops only while ≥15% visible (IntersectionObserver), rAF
  with dt capped at 64 ms. Clicking the stage toggles play/pause; controls:
  prev, play/pause, next, restart, one dot per step (dot fills with step
  progress). Keys: ←/→ step, Space/K toggle. Manual stepping parks at 70%
  of the step (after movement). Single-step diagrams are static: no
  controls, caption shown under the arena.
- **Manual / reduced motion:** when autoplay is off (user preference or
  `prefers-reduced-motion`), the diagram opens paused on `keyStep`.
- **Role focus:** the selected role's tokens get an accent outline (stroke 1);
  other roles drop to opacity 0.55. `role: 'any'` tokens are never dimmed.

## Render order

Hazard rim → floor → side walls/drops → (clipped to arena) floor decor
(guide ring at r/2 + N–S/E–W lines, or grid, or wedges) → ground effects →
custom overlay → rim → compass "N" → tethers/arrows → entities → markers.

## Visual constants

Effect styling (`--c` = tone colour):

| phase | fill | stroke |
| --- | --- | --- |
| telegraph | `--c` 18% | `--c` 0.6, dashed `1.6 1` |
| hit | `--c` 52%, flash from 85% over 0.6 s | `--c` 0.6 |
| after | as base, whole shape opacity 0.35 | |
| steady | `--c` 26% | `--c` 0.6 |

Specials: `safe` never dashes or flashes (20% fill). Raidwide: no stroke,
16% fill, pulsing opacity 0.6↔1 over 1.2 s on hit. Puddle: 40%, solid.
Tether: dashed `2 1.2`, width 0.9. Arrow: `--fx-warn`, dashed, width 0.9,
arrowhead marker. Tower: base ring 18% (45% on hit) + solid core at 35% radius.
Markers: area 18% fill (45% on hit), dashed while telegraphing, hidden after.
Marker colours: stack = warn, spread/flare/gaze/doom = poison,
proximity = danger, tankbuster/target = fire.

Palette (dark / light):

| token | dark | light |
| --- | --- | --- |
| `--tank` | `#5b8def` | `#3567d6` |
| `--healer` | `#47b36b` | `#2f8f50` |
| `--dps` | `#d65a5a` | `#c13f3f` |
| `--boss` | `#c9a24a` | `#b68a26` |
| `--fx-danger` | `#ff8a3d` | `#f07a22` |
| `--fx-safe` | `#4fd18b` | `#1fa860` |
| `--fx-warn` | `#f0cf55` | `#d8ad16` |
| `--fx-fire` | `#ff5d4a` | `#e34a36` |
| `--fx-ice` | `#5cb6ff` | `#2f8ce0` |
| `--fx-poison` | `#b67cff` | `#8b4fe0` |
| `--fx-neutral` | `#a5afc4` | — |
| `--arena-floor` | `#1b2335` | `#e7eaf2` |
| `--arena-rim` | `#3a4766` | `#b3bccf` |
| `--token-ink` (labels) | `#0d111b` | `#ffffff` |

Role glyphs (unscaled, then ×1.3):
tank `M -3.4 -3.2 L 0 -4.3 L 3.4 -3.2 L 3.4 0.4 Q 3.4 3 0 4.4 Q -3.4 3 -3.4 0.4 Z`,
healer circle r 3.6, DPS `M 0 -4.4 L 4.1 0 L 0 4.4 L -4.1 0 Z`;
labels 2.5 px bold. The same glyphs are reused as UI role icons.

## Accessibility

The SVG is `role="img"` with `aria-label` = `alt` + "Step n of N: caption".
The caption region is `aria-live="polite"`. Controls are real buttons with
labels; the step dots are a `tablist`. Colour is never the only cue (role
shapes, marker glyphs, dashed vs solid phases).

## Content validation

`validateContent` (run by `npm test`) fails when a mechanic has neither
`diagram` nor `visualPending`, or both. `src/content/content.test.ts` pins
the list of pending visuals, so adding one is a deliberate change.
