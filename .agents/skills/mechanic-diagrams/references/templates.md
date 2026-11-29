# Template kit (`src/diagram/templates.ts`)

Every template returns a complete `DiagramDef` and accepts `party?`
(default `FULL_PARTY`), `alt`, `note?` and `arena?` (default circle).
Party presets: `LIGHT_PARTY` (T1, H1, D1, D2) and `FULL_PARTY`
(T1, T2, H1, H2, D1–D4). Helpers: `players(members, positions)`,
`ring(n, r, start?, origin?)`, `cluster(n, at, spread?)`,
`staging(party, origin?)` (main tank 13 north of the boss, everyone else on
an arc over the south half).

| Template | Use for | Steps | keyStep |
| --- | --- | --- | --- |
| `raidwide({caption})` | unavoidable party damage | 1 | — |
| `enrage({caption})` | hard enrage (all tokens KO) | 1 | — |
| `tankbuster({caption, shared?})` | single-target buster | 1 | — |
| `lookAway({caption})` | gaze from the boss | 1 | — |
| `lookAwayFrom({from, caption, addGaze?, label?})` | gaze from an add / moved boss | 1 | — |
| `frontalCone({captions, angle?, r?, tankbuster?})` | frontal cleave / cone buster | 2 | 1 |
| `sharedBuster({captions, angle?})` | both tanks share a buster | 2 | 1 |
| `inOrOut({shape:'circle'|'donut', r, captions})` | point-blank out / donut in | 2 | 1 |
| `sideCleave({dangerDir, captions})` | half-arena cleave | 2 | 1 |
| `stackOn({target, at?, captions})` | stack marker | 2 | 1 |
| `spreadOut({targets?, r?, captions})` | spread markers | 2 | 1 |
| `lineAt({target, captions, width?, from?})` | line aimed at a player (sidestep) | 2 | 1 |
| `circlesUnder({targets, r?, captions, noBoss?, tone?})` | baited circles under players | 2 | 1 |
| `proximityAway({at, captions})` | proximity (fall-off) AoE | 2 | 1 |
| `soakTowers({towers, assign, captions, bossAt?})` | towers with assignments | 2 | 1 |
| `addsAppear({adds, captions, moves?, tethers?, bossAt?, extra?})` | add spawns, pickups, switches | 2 | 1 |
| `cleanse({targets, captions, marker?})` | debuff a healer must cleanse | 2 | 1 |
| `tankSwap({captions, knockback?})` | buster → swap | 3 | 2 |
| `chased({target, captions, r?})` | chasing AoE kited away | 3 | 2 |
| `linesPattern({lines, captions, safe?, bossAt?, extraEntities?})` | parallel / sequenced lines | 2–3 | last |
| `sequenceCircles({circles, r, captions})` | ordered circles, move into the first | 3 | 2 |

Captions are tuples: `captions: [tell, response]` or
`[tell, middle, response]`.

## When no template fits

Write a `DiagramDef` by hand (see `examples.md`). Start from `staging()`
positions, keep one entry per step for every moving token, and reuse
`polar` / `ring` / `cluster` instead of raw numbers where it clarifies
intent. If the same hand-written pattern appears in a second duty, turn it
into a template here.

## Custom overlays (`src/diagram/custom.tsx`)

Register a component in `customOverlays` that draws in arena space and
receives `{ step, progress, params }`. Only for things the primitives cannot
express (e.g. `p1s-intemperance`: coloured crystal stacks per grid cell
breaking in order). Offset overlay glyphs so player tokens never cover them.
