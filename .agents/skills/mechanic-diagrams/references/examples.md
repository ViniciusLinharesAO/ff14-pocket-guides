# Worked examples

Taken from `src/content/guides/dancing-plague.ts` (the guide content is still
a draft awaiting maintainer review; the *diagram technique* is the standard).

## Static: raidwide

```ts
const sabbath = raidwide({ caption: 'Bright Sabbath: unavoidable party-wide damage.' });
```

One frame, the party grouped for heals, raidwide tint pulsing. No controls.

## Two steps from a template: cone tankbuster

```ts
const divination = frontalCone({
  angle: 90,
  r: 42,
  tankbuster: true,
  captions: ['Divination Rune: cone tankbuster on the main tank', 'Everyone else stays out of the front'],
  alt: 'Titania fires a cone tankbuster at the main tank. The tank points her away from the group; everyone else stands behind or to the sides.',
});
```

Step 0: dashed cone + buster marker, party loosely in front.
Step 1 (resolve, keyStep): cone flashes; non-tanks have moved behind.

## Hand-written, three steps: pools then a stack

```ts
const POOLS: Vec[] = [[-8, -8], [8, -8], [-8, 8], [8, 8]];

const waterPools: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Four water pools appear in the centre', duration: 2000 },
    { caption: 'One player stands in each pool', duration: 2400 },
    { caption: 'Flame Rune: marked player + partner stack in a pool', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -26], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16], [0, -16]],
      t2: [[-14, -16], POOLS[0]!, POOLS[0]!],
      d1: [[14, -16], POOLS[1]!, POOLS[1]!],
      h1: [[-18, 14], POOLS[2]!, POOLS[2]!],
      d2: [[18, 14], POOLS[3]!, POOLS[3]!],
      h2: [[-24, 22], [-24, 22], [-10, 11]],
      d3: [[0, 26], [0, 26], [10, 11]],
      d4: [[24, 22], [24, 22], [10, 5]],
    }),
  ],
  effects: [
    ...POOLS.map((p): Effect => ({ kind: 'puddle', at: p, r: 5, tone: 'ice' })),
    { kind: 'marker', marker: 'stack', on: 'd2', steps: [2, 2], resolve: 2, r: 6 },
  ],
  alt: 'Four water pools in the centre each need one player to stop Spirit of Dew adds. When Flame Rune marks a player, they and a partner stack while standing in a pool.',
  keyStep: 1,
};
```

Notes: one position per step for every token; the marker only exists on the
step it matters; `keyStep: 1` because "one player per pool" is the core job.

## Telegraph → hit → knockback

```ts
const rebuke: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: "Puck's Rebuke: deadly blue circle in the centre", duration: 2000 },
    { caption: 'Stand just outside it before the push', duration: 2200 },
    { caption: 'Vines push everyone outward', duration: 2200 },
  ],
  entities: [
    { kind: 'add', id: 'puck', pos: [0, -38], label: 'Puck', size: 4 },
    ...players(FULL_PARTY, Object.fromEntries(
      FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 28), polar(i * 45, 12), polar(i * 45, 30)]]),
    )),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 8, tone: 'ice', resolve: 1 },
    { kind: 'knockback', at: [0, 0], r: 26, steps: [2, 2], resolve: 2, tone: 'warn' },
  ],
  alt: "Puck's Rebuke places a deadly blue circle in the middle and pushes everyone outward. Stand just outside the circle so the push does not carry you too far.",
  keyStep: 1,
  // Uncertain: knockback distance and whether the arena edge is lethal are not documented.
};
```

## Illustrative geometry

(Template form of the hand-written Mustardseed diagram.)

```ts
linesPattern({
  lines: [-30, -10, 10, 30].map((x) => ({ from: [x, -40] as Vec, dir: 180, width: 6 })),
  captions: ['Mustardseed marks lines in front of him', 'Stand in the gaps between lines'],
  // Every token gets a gap: staging spots could sit inside a line.
  safe: {
    t1: [-20, 0], t2: [20, 0], h1: [-20, 16], h2: [20, 16],
    d1: [0, 4], d2: [0, 18], d3: [-41, 8], d4: [41, 8],
  },
  note: 'Line count and spacing illustrative',
  alt: 'Mustardseed telegraphs several parallel line AoEs. Players stand in the gaps between them.',
});
```

## Alliance scope

```ts
raidwide({ caption: '…', note: 'One 8-player party of the 24-player alliance shown' });
```

## Not drawable yet

```ts
{
  id: 'wormhole',
  // …
  visualPending: 'Sources do not describe the AoE shapes precisely enough to draw them accurately.',
}
```

## Attaching

```ts
export const guide = withVisuals(baseGuide, {
  'titania/divination-rune': divination,
  'titania/bright-sabbath': sabbath,
  'flame-rune': { ...waterPools, keyStep: 2 },   // unique mechanic id also works
});
```
