---
name: mechanic-diagrams
description: Required house standard for FF14 Pocket Guides mechanic visuals. Use this skill whenever you create, edit, review or fix anything in src/content/guides/ or src/diagram/ - adding or updating a duty or boss guide, adding a mechanic, writing a DiagramDef or template, or changing arena diagrams, role tokens, AoE telegraphs, safe zones, movement, step captions or the looping animation and playback controls. Also use when asked for a diagram, visual, animation or arena for a mechanic (PT-BR - diagrama, animacao, visual da mecanica). Defines the always-draw-the-full-party rule (4-player T1 H1 D1 D2; 8-player and alliance T1 T2 H1 H2 D1-D4), the telegraph-hit-after animation model, colours, accuracy rules and the verification checklist.
---

# Mechanic diagrams

Every documented mechanic in a guide gets a **functional** diagram: a small,
schematic arena that shows the tell, the danger, where players go and when it
resolves. This skill is the house standard for drawing them so every guide
looks and moves the same way.

Read before starting:

- `docs/ux-guidelines.md` (token standard, playback rules) and `docs/content-guidelines.md` (sourcing).
- [references/engine.md](references/engine.md) — data model, animation model and exact visual constants.
- [references/templates.md](references/templates.md) — the template kit and which one fits which mechanic.
- [references/examples.md](references/examples.md) — worked examples (static, two-step, three-step, hand-written).

If `src/diagram/` exists, it is the reference implementation: reuse it, never
fork it. If you are on a branch without it, implement the engine to match
`references/engine.md` exactly (same coordinates, timings, phases, colours,
token shapes) rather than inventing a new look.

## Rule 1: always draw the full party

Every diagram shows **every member of the duty's party**, with the real
composition — never a lone token or a partial group, even when only one
player is targeted. The others are what show where it is safe, who is
not involved and who must move.

| Duty | Tokens (exactly these) |
| --- | --- |
| 4-player (dungeons) | `LIGHT_PARTY`: T1, H1, D1, D2 |
| 8-player (trials, raids, ultimates) | `FULL_PARTY`: T1, T2, H1, H2, D1, D2, D3, D4 |
| 24-player alliance raids | one `FULL_PARTY` + note "One 8-player party of the 24-player alliance shown" |

- Each token needs a position at every step; uninvolved players hold a
  sensible spot (usually `staging()`) that is itself safe.
- When assignments are random (debuffs, markers), spread roles across the
  groups and keep the group sizes the mechanic implies.
- Players who die in a failure illustration stay on the arena with `ko`.
- `npm test` enforces this: `validateDiagram` fails when a token is missing,
  extra, or has the wrong role for its label. Never work around it.

## Workflow

1. **Read the mechanic's sources first.** Write down what is actually stated:
   shape (circle, cone, line, donut, half, tower…), who is targeted, where it
   is safe, order and number of hits. Geometry the source does not give is
   *unknown*, not something to make up.
2. **Pick the lightest form that explains the action** (see "Choosing a form").
3. **Compose from a template** in `src/diagram/templates.ts`; drop to a
   hand-written `DiagramDef` only when no template fits; use a `custom`
   overlay only when the primitives cannot show it (promote it to a primitive
   when a second encounter needs it).
4. **Attach it** with `withVisuals(guide, { 'encounter/mechanic': def })` in
   the guide file. Unknown ids throw, so typos fail tests.
5. **Verify in the browser** on the review gallery (`#/review`) and in the
   real guide card: step through every frame, check the role focus and the
   paused (manual) frame. Then run `npm run check`.

## Choosing a form

| Mechanic | Form | Steps |
| --- | --- | --- |
| Raidwide, single tankbuster, gaze/look away, enrage, persistent debuff | Static | 1 |
| Tell → response (in/out, cleave, stack, spread, line, towers, adds) | Animated | 2 |
| Sequences, chases, swaps, knockback-then-dodge, multi-hit orders | Animated | 3 (rarely 4+) |

Step 0 is always the **tell** (telegraph visible, players in neutral
staging). The step where the effect goes off is its `resolve`. Set `keyStep`
to the step that shows the **correct response** (usually the resolve step):
manual playback and reduced motion open on it, so a paused diagram still
answers "what do I do".

## Visual language (do not vary)

- **Arena:** circle unless the encounter is square/grid; `edge: 'deadly'`
  only when falling off kills; walls/drops per side for ship-like arenas.
- **Players:** tank = blue shield, healer = green circle, DPS = red diamond,
  labelled T1/T2, H1/H2, D1–D4 (light party: T1, H1, D1, D2). Shape, not only
  colour, carries the role. Never use "T"/"H" without a number.
- **Full party in every frame** (Rule 1).
- **Boss:** gold disc at the centre facing north (main tank north of it)
  unless the mechanic needs otherwise; show `facing` whenever direction
  matters. Adds are purple diamonds with a short label.
- **Tones:** `danger` (orange) is the default AoE; `fire`/`ice`/`poison`
  only when the element is part of the tell; `warn` (yellow) for towers,
  knockbacks and spawn rings; `safe` (green) for safe zones and helpful
  tethers; `neutral` for inert things. Never pick a tone that blends with a
  coloured floor (e.g. red wedges → use `danger`, not `fire`).
- **Phases:** dashed + faint while telegraphing, bright flash on the resolve
  step, faded afterwards. Markers (stack, spread, tankbuster, gaze, doom…)
  sit on the targeted entity and disappear after resolving.
- **Movement:** positions are per step; the engine eases them over the first
  45% of the step and holds. Use dashed `arrow` effects to point out the
  movement that matters, not for every token.

## Accuracy rules

- At the resolve step **no player who is meant to survive may stand inside
  a danger shape.** Check every token against every shape. Sidestep
  perpendicular to a line, never along it.
- Draw only what sources support. When count, spacing or size is not
  documented, draw a representative version **and say so** in `note`
  (e.g. "Line count and spacing illustrative"), plus a code comment.
- If even a representative drawing would mislead, do not draw: set
  `visualPending: '<why>'` on the mechanic instead. Never set both.
- Use exact in-game names in captions (verify spelling, e.g. via XIVAPI).
- Role-specific responsibilities in the drawing (who soaks, who swaps,
  who cleanses) must come from the sources, like the role tips.

## Writing captions, alt and notes

- **Caption** per step: ≤ ~60 characters, present tense, names the mechanic
  on the tell step: `Divination Rune: cone tankbuster on the main tank`,
  then the action: `Everyone else stays out of the front`.
- **alt:** one or two full sentences that describe the mechanic *and* the
  correct response without the picture.
- **note:** only for scope or illustrative geometry; short; shown under the
  diagram.

## Done checklist

- [ ] Every mechanic in the guide has `diagram` or `visualPending` (tests enforce it).
- [ ] Form matches the table; step 0 is the tell; `resolve` and `keyStep` set.
- [ ] The full party is drawn (4 or 8 tokens, correct labels and roles) at every step.
- [ ] No surviving player inside a danger shape at resolve; tokens do not hide overlays.
- [ ] Undocumented geometry is flagged in `note`; nothing invented.
- [ ] Captions, alt and note written as above.
- [ ] Checked in `#/review` and the guide card (autoplay, manual step, role focus, light/dark, 390 px width).
- [ ] `npm run check` passes.
