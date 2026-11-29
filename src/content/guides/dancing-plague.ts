import {
  FULL_PARTY,
  addsAppear,
  circlesUnder,
  enrage,
  frontalCone,
  linesPattern,
  players,
  raidwide,
  ring,
  sequenceCircles,
  sharedBuster,
  spreadOut,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { ACCESSED, wiki, withTips, withVisuals, xivapi } from './shared';

const NORMAL_SRC = wiki('The_Dancing_Plague', 'Normal phases, rune mechanics, add phase, Being Mortal.');
const EX_SRC = wiki(
  'The_Dancing_Plague_(Extreme)',
  'Extreme phase rotations, Phantom Rune tells, tower/puddle assignments, add kill order, unsynced strategy.',
);

const divination = frontalCone({
  angle: 90,
  r: 42,
  tankbuster: true,
  captions: ['Divination Rune: cone tankbuster on the main tank', 'Everyone else stays out of the front'],
  alt: 'Titania fires a cone tankbuster at the main tank. The tank points her away from the group; everyone else stands behind or to the sides.',
});

const sabbath = raidwide({ caption: 'Bright Sabbath: unavoidable party-wide damage.' });

// ─────────────────────────── Normal ───────────────────────────

const POOLS: Vec[] = [
  [-8, -8],
  [8, -8],
  [-8, 8],
  [8, 8],
];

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

const mustardLines: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Mustardseed marks lines in front of him', duration: 2000 },
    { caption: 'Stand in the gaps between lines', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'mustard', pos: [0, -32], label: 'Mustardseed', size: 4 },
    // Gaps between lines are centred on x = -20, 0, 20 and outside |x| > 33.
    ...players(FULL_PARTY, {
      t1: [[-12, -2], [-20, 0]],
      t2: [[12, -2], [20, 0]],
      h1: [[-28, 14], [-20, 16]],
      h2: [[28, 14], [20, 16]],
      d1: [[-6, 10], [0, 4]],
      d2: [[8, 22], [0, 18]],
      d3: [[-30, 4], [-41, 8]],
      d4: [[30, 4], [41, 8]],
    }),
  ],
  effects: [-30, -10, 10, 30].map(
    (x): Effect => ({ kind: 'line', from: [x, -40], dir: 180, width: 6, length: 90, resolve: 1 }),
  ),
  alt: 'Mustardseed telegraphs several parallel line AoEs across the arena. Players stand in the gaps between them.',
  keyStep: 1,
  note: 'Line count and spacing illustrative',
  // Lines are illustrative: count and spacing not documented.
};

const rebukeNormal: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: "Puck's Rebuke: deadly blue circle in the centre", duration: 2000 },
    { caption: 'Stand just outside it before the push', duration: 2200 },
    { caption: 'Vines push everyone outward', duration: 2200 },
  ],
  entities: [
    { kind: 'add', id: 'puck', pos: [0, -38], label: 'Puck', size: 4 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 28), polar(i * 45, 12), polar(i * 45, 30)]])),
    ),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 8, tone: 'ice', resolve: 1 },
    { kind: 'knockback', at: [0, 0], r: 26, steps: [2, 2], resolve: 2, tone: 'warn' },
  ],
  alt: "Puck's Rebuke places a deadly blue circle in the middle and pushes everyone outward. Stand just outside the circle so the push does not carry you too far.",
  keyStep: 1,
  // Uncertain: knockback distance and whether the arena edge is lethal here are not documented.
};

const normalMechanics: Mechanic[] = [
  {
    id: 'divination-rune',
    name: 'Divination Rune',
    tell: 'Cone aimed at the main tank.',
    categories: ['tankbuster', 'cone'],
    severity: 'high',
    action: 'Stay out of her front unless you are tanking.',
    roles: { tank: 'Mitigate; point her away from the party.' },
    diagram: divination,
    summary: true,
  },
  {
    id: 'bright-sabbath',
    name: 'Bright Sabbath',
    categories: ['raidwide'],
    severity: 'moderate',
    action: 'Heal through party-wide damage.',
    diagram: sabbath,
    summary: true,
  },
  {
    id: 'phantom-rune',
    name: 'Phantom Rune',
    tell: 'A floor pattern appears.',
    categories: ['aoe', 'donut'],
    severity: 'high',
    action: 'Either get under Titania or move away from her, depending on the pattern.',
    summary: true,
    uncertain:
      'The Normal wiki page does not describe the visual tell. In Extreme, open wings = circle (move away) and spinning staff = donut (get under); confirm Normal uses the same tells before approval.',
  },
  {
    id: 'water-pools',
    name: 'Water Rune (pools)',
    tell: 'No cast bar. Four water pools spawn in the centre.',
    categories: ['puddle', 'adds'],
    severity: 'high',
    action: 'Put exactly one player in each pool.',
    consequence: 'Empty pools spawn Spirit of Dew adds that explode (Spring Shower) if not killed.',
    details: ['Standing in a pool for 5 seconds grants Fire Resistance — needed for Flame Rune.'],
    diagram: waterPools,
    summary: true,
    uncertain: 'Wiki calls this "Water Rune", but no action by that name exists in game data; the in-game label may differ.',
  },
  {
    id: 'flame-rune',
    name: 'Flame Rune',
    tell: 'About 15s after the pools: a fiery fist in the centre, then a marker on one player.',
    categories: ['stack', 'puddle'],
    severity: 'lethal',
    action: 'Marked player + a partner stack inside a pool.',
    consequence: 'If the marked player is not in a pool, the whole arena takes fire damage.',
    diagram: waterPools,
    summary: true,
  },
  {
    id: 'growth-rune',
    name: 'Growth Rune',
    tell: 'Star marker in the centre; roots spread toward it.',
    categories: ['line', 'debuff'],
    severity: 'moderate',
    action: 'Stay out of the root paths.',
    consequence: 'Stun and damage over time.',
    summary: true,
  },
  {
    id: 'frost-rune',
    name: 'Frost Rune',
    tell: 'Several circles appear in sequence.',
    categories: ['aoe'],
    severity: 'moderate',
    action: 'Circles go off in the order they appeared — move into spots that already went off.',
    details: ['Mist Rune follows immediately.'],
    summary: true,
  },
  {
    id: 'mist-rune',
    name: 'Mist Rune',
    tell: 'AoE markers on several players.',
    categories: ['spread'],
    severity: 'moderate',
    action: 'Spread out; do not overlap circles.',
    diagram: spreadOut({
      targets: ['h1', 'd1', 'd3', 't2'],
      captions: ['AoE markers on several players', 'Spread so circles do not overlap'],
      alt: 'Several players get AoE markers and spread apart so nobody takes two hits.',
    }),
    summary: true,
  },
  {
    id: 'puck',
    name: 'Puck — Hard Swipe',
    tell: 'Add phase (at 50%). Untelegraphed frontal arc on Puck\'s tank.',
    categories: ['adds', 'tankbuster', 'cone'],
    severity: 'lethal',
    action: 'Give Puck his own tank; nobody else in front of him.',
    consequence: 'Around 80k unmitigated.',
    roles: { tank: 'One tank on Puck, the other on Peaseblossom — keep their attacks apart.' },
    summary: true,
  },
  {
    id: 'peaseblossom',
    name: 'Peaseblossom — Peasebomb',
    tell: 'Ground AoE markers; slam on the current tank.',
    categories: ['adds', 'aoe'],
    severity: 'moderate',
    action: 'Dodge the ground markers. Separate tank from Puck\'s tank.',
    summary: true,
  },
  {
    id: 'mustardseed',
    name: 'Mustardseed — lines',
    tell: 'Line markers in front of Mustardseed. Does not need a tank.',
    categories: ['adds', 'line'],
    severity: 'moderate',
    action: 'Stand in the gaps between the lines.',
    diagram: mustardLines,
    summary: true,
    uncertain: 'Line count and spacing in the diagram are illustrative.',
  },
  {
    id: 'pucks-rebuke',
    name: "Puck's Rebuke",
    tell: 'Giant phase: vines point outward; a blue circle sits in the centre.',
    categories: ['knockback'],
    severity: 'lethal',
    action: 'Stand just outside the blue centre circle.',
    consequence: 'The blue centre circle is instant death.',
    diagram: rebukeNormal,
    summary: true,
  },
  {
    id: 'being-mortal',
    name: 'Being Mortal',
    tell: 'After the add phase. Damage scales with the "Titania\'s Power" gauge.',
    categories: ['raidwide', 'enrage'],
    severity: 'lethal',
    action: 'Kill the adds quickly so the gauge stays low.',
    consequence: 'A full gauge wipes the party.',
    roles: { dps: 'Prioritise the adds; the gauge fills while they live.' },
    summary: true,
  },
];

const normalBase: Guide = {
  dutyId: 'dancing-plague',
  difficulty: 'normal',
  encounters: [
    {
      id: 'titania',
      name: 'Titania',
      subtitle: 'Lightwarden',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'One player per water pool, stack Flame Rune in a pool, and burn the adds before Being Mortal.',
      mechanics: normalMechanics,
      phases: [
        {
          id: 'n-p1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'divination-rune' },
            { mechanic: 'bright-sabbath' },
            { mechanic: 'phantom-rune' },
            { mechanic: 'water-pools' },
            { mechanic: 'flame-rune' },
          ],
        },
        {
          id: 'n-p2',
          name: "Midsummer Night's Dream",
          trigger: 'At 70% HP',
          order: 'variable',
          sequence: [
            { note: 'Arena turns to grass.' },
            { mechanic: 'growth-rune' },
            { mechanic: 'frost-rune' },
            { mechanic: 'mist-rune' },
          ],
        },
        {
          id: 'n-adds',
          name: 'Add phase',
          trigger: 'At 50% HP',
          order: 'variable',
          sequence: [
            { mechanic: 'puck' },
            { mechanic: 'peaseblossom' },
            { mechanic: 'mustardseed' },
            { note: 'Kill order is the group\'s choice: Puck first eases tank damage; Mustardseed first reduces movement.' },
            { note: 'After the adds die they return as giants at north, east and west.' },
            { mechanic: 'pucks-rebuke' },
            { mechanic: 'being-mortal' },
          ],
        },
        {
          id: 'n-p3',
          name: 'Final phase',
          order: 'variable',
          sequence: [
            { note: 'Growth Runes cover most of the arena while pools and Phantom Rune return.' },
            { mechanic: 'flame-rune', note: 'Stack in the pool as before.' },
            { mechanic: 'frost-rune' },
            { mechanic: 'mist-rune' },
          ],
        },
      ],
    },
  ],
  sources: [NORMAL_SRC, xivapi],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    notes:
      'Normal-mode Phantom Rune tell and the "Water Rune" label need footage verification. Detailed order follows the wiki narrative, not a timed rotation.',
  },
};

// ─────────────────────────── Extreme ───────────────────────────

const phantomEx: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Open butterfly wings = circle', duration: 1800 },
    { caption: 'Run away from Titania', duration: 2200 },
    { caption: 'Spinning staff = donut', duration: 1800 },
    { caption: 'Get underneath her', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [polar(i * 45 + 20, 10), polar(i * 45 + 20, 36), polar(i * 45 + 20, 36), polar(i * 45 + 20, 6)]]),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 26, steps: [0, 1], resolve: 1 },
    { kind: 'donut', at: 'boss', inner: 10, outer: 60, steps: [2, 3], resolve: 3 },
  ],
  alt: 'Phantom Rune: if Titania opens her butterfly wings, a big circle hits around her, so run away. If she spins her staff, a donut hits everything except her centre, so get underneath her.',
  keyStep: 1,
};

const TOWER_R = 30;
const towerSpots = ring(8, TOWER_R, 0);
/** Tanks/melee on cardinals, healers/ranged on intercardinals. */
const towerAssign: Record<string, Vec> = {
  t1: towerSpots[0]!,
  d1: towerSpots[2]!,
  t2: towerSpots[4]!,
  d2: towerSpots[6]!,
  h1: towerSpots[7]!,
  d3: towerSpots[1]!,
  h2: towerSpots[5]!,
  d4: towerSpots[3]!,
};

const mistEx: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Eight water towers: four cardinal, four intercardinal', duration: 2200 },
    { caption: 'Everyone takes their assigned tower', duration: 2600 },
    { caption: 'Occupied towers become puddles (Fire Resistance Up)', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45 + 10, 12), towerAssign[m.id]!]])),
    ),
  ],
  effects: [
    ...towerSpots.map((p): Effect => ({ kind: 'tower', at: p, r: 6, steps: [0, 1], resolve: 1, tone: 'ice' })),
    ...towerSpots.map((p): Effect => ({ kind: 'puddle', at: p, r: 6, steps: [2, 2], tone: 'ice' })),
  ],
  alt: 'Mist Rune: eight towers. Tanks and melee take the cardinal towers, healers and ranged the intercardinal ones. Each occupied tower becomes a puddle that grants Fire Resistance Up.',
  keyStep: 1,
};

const flameEx: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Flame Rune: stack markers on both healers', duration: 2000 },
    { caption: 'Each light party stacks in one puddle, opposite each other', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [towerAssign.t1!, [-3, -31]],
      h1: [towerAssign.h1!, [3, -31]],
      d1: [towerAssign.d1!, [-3, -27]],
      d3: [towerAssign.d3!, [3, -27]],
      t2: [towerAssign.t2!, [-3, 31]],
      h2: [towerAssign.h2!, [3, 31]],
      d2: [towerAssign.d2!, [-3, 27]],
      d4: [towerAssign.d4!, [3, 27]],
    }),
  ],
  effects: [
    ...towerSpots.map((p): Effect => ({ kind: 'puddle', at: p, r: 6, tone: 'ice' })),
    { kind: 'marker', marker: 'stack', on: 'h1', resolve: 1, r: 7 },
    { kind: 'marker', marker: 'stack', on: 'h2', resolve: 1, r: 7 },
  ],
  alt: 'Flame Rune puts stack markers on both healers. Each light party gathers on its healer inside one of two opposite puddles.',
  keyStep: 1,
};

const SUPPORTS = ['t1', 't2', 'h1', 'h2'];
const DPS = ['d1', 'd2', 'd3', 'd4'];
const brambles: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Thorny vines tether each support to a DPS', duration: 2200 },
    { caption: 'Supports run north, DPS run south to break them', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(SUPPORTS.map((id, i) => [id, [[-9 + i * 6, -4], [-12 + i * 8, -36]]])),
      ...Object.fromEntries(DPS.map((id, i) => [id, [[-9 + i * 6, 4], [-12 + i * 8, 36]]])),
    }),
  ],
  effects: SUPPORTS.map((s, i): Effect => ({ kind: 'tether', from: s, to: DPS[i]!, steps: [0, 1], tone: 'safe' })),
  alt: 'Chain of Brambles tethers each support to a DPS. Supports run to one side and DPS to the opposite side to stretch and break the tethers.',
  keyStep: 1,
};


// ─────────────────────────── V2: a visual for every mechanic ───────────────────────────

const phantomNormal: DiagramDef = {
  ...phantomEx,
  steps: [
    { caption: 'Circle pattern', duration: 1800 },
    { caption: 'Move away from Titania', duration: 2200 },
    { caption: 'Donut pattern', duration: 1800 },
    { caption: 'Get underneath her', duration: 2200 },
  ],
  alt: 'Phantom Rune resolves either as a circle around Titania (move away) or a donut (get underneath her).',
  note: 'Normal-mode tell not confirmed — see Details.',
};

const radial = (centre: Vec, angles: number[], len = 120) =>
  angles.map((a) => ({ from: polar(a + 180, len / 2, centre), dir: a, width: 6, length: len }));

const growthNormal = linesPattern({
  lines: [0, 45, 90, 135].flatMap((a) => radial([0, 0], [a])),
  captions: ['Star marker in the centre', 'Roots spread along the lines — stand between them'],
  safe: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, polar(22 + i * 45, 26)])),
  bossAt: [0, -40],
  alt: 'Growth Rune: roots spread along straight lines through the centre. Players stand in the wedges between the lines.',
  note: 'Line layout illustrative.',
});

const frostNormal = sequenceCircles({
  circles: [polar(300, 22), polar(60, 22), [0, 24]],
  r: 15,
  captions: ['Circles appear one after another', 'The first one goes off', 'Move into it before the next ones resolve'],
  alt: 'Frost Rune circles resolve in the order they appeared. The party moves into the first circle once it has gone off.',
  note: 'Circle count and positions illustrative.',
});

const puckNormal = addsAppear({
  adds: [{ id: 'puck', pos: [0, -26], label: 'Puck' }],
  bossAt: null,
  moves: { t1: [0, -16], t2: [-30, 6] },
  captions: ['Add phase: Puck needs his own tank', 'Nobody else in front of Puck'],
  extra: [{ kind: 'cone', at: 'puck', dir: 180, angle: 100, r: 22, steps: [1, 1], resolve: 1 }],
  alt: "Puck's Hard Swipe is an untelegraphed frontal arc on his tank; everyone else stays out of his front.",
});

const peaseNormal = circlesUnder({
  targets: ['h1', 'd2', 'd3'],
  r: 8,
  captions: ['Peasebomb: ground markers under players', 'Step out of them'],
  alt: "Peaseblossom's Peasebomb places ground AoE markers under players, who step out.",
});

const thunderPass: DiagramDef = {
  arena: { shape: 'circle', edge: 'deadly' },
  steps: [
    { caption: 'Tether on a non-tank; 10y lightning hit', duration: 2200 },
    { caption: 'Another player takes the tether, away from the group', duration: 2600 },
    { caption: 'Next hit lands on the new holder', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6] },
    ...players(FULL_PARTY, {
      t1: [[0, -18]],
      t2: [[12, -10]],
      h1: [[-14, 14]],
      h2: [[14, 14]],
      d1: [[-30, 10], [-30, 10], [-30, 10]],
      d2: [[4, 22]],
      d3: [[-8, 24]],
      d4: [[20, 24], [30, 12], [32, 4]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'd1', steps: [0, 0], tone: 'warn' },
    { kind: 'circle', at: 'd1', r: 10, steps: [0, 0], resolve: 0, tone: 'warn' },
    { kind: 'tether', from: 'boss', to: 'd4', steps: [1, 2], tone: 'warn' },
    { kind: 'circle', at: 'd4', r: 10, steps: [2, 2], resolve: 2, tone: 'warn' },
  ],
  alt: 'Thunder Rune tethers a non-tank and hits a 10 yalm circle around them every 6 seconds. After a hit, a different player takes the tether away from the group, because a second hit with the debuff is fatal.',
  keyStep: 1,
};

const thunderUnsynced: DiagramDef = {
  ...thunderPass,
  steps: [
    { caption: 'Tank takes the tether', duration: 2200 },
    { caption: 'Tank holds it away from the party', duration: 2600 },
    { caption: 'Healer keeps the tank alive', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6] },
    ...players(FULL_PARTY, {
      t1: [[0, -18], [-28, -18], [-30, -16]],
      t2: [[12, -10]],
      h1: [[-14, 14], [-16, 6], [-16, 6]],
      h2: [[14, 14]],
      d1: [[4, 22]],
      d2: [[-4, 22]],
      d3: [[-8, 26]],
      d4: [[10, 26]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 't1', tone: 'warn' },
    { kind: 'circle', at: 't1', r: 10, steps: [2, 2], resolve: 2, tone: 'warn' },
    { kind: 'tether', from: 'h1', to: 't1', tone: 'safe', steps: [2, 2] },
  ],
  alt: 'Unsynced: the tank takes the Thunder Rune tether and keeps it away from the party while a healer keeps them alive.',
};


const SUP = ['t1', 't2', 'h1', 'h2'];
const DPSIDS = ['d1', 'd2', 'd3', 'd4'];

const biggerAdds: DiagramDef = {
  arena: { shape: 'circle', edge: 'deadly' },
  steps: [
    { caption: 'Vines cover two opposite corners; knockback from the centre', duration: 2400 },
    { caption: 'Supports and DPS stack on opposite sides', duration: 2400 },
    { caption: 'Knockback carries each group into a free corner', duration: 2400 },
  ],
  entities: [
    ...players(FULL_PARTY, {
      ...Object.fromEntries(SUP.map((id, i) => [id, [polar(300 + i * 8, 14), polar(315, 6 + i * 0.5), polar(315, 34 + i * 2)]])),
      ...Object.fromEntries(DPSIDS.map((id, i) => [id, [polar(120 + i * 8, 14), polar(135, 6 + i * 0.5), polar(135, 34 + i * 2)]])),
    }),
  ],
  effects: [
    { kind: 'cone', at: [0, 0], dir: 45, angle: 80, r: 60, tone: 'poison' },
    { kind: 'cone', at: [0, 0], dir: 225, angle: 80, r: 60, tone: 'poison' },
    { kind: 'knockback', at: [0, 0], r: 26, steps: [1, 2], resolve: 2, tone: 'warn' },
    ...SUP.map((s, i): Effect => ({ kind: 'tether', from: s, to: DPSIDS[i]!, tone: 'safe', steps: [0, 1] })),
  ],
  alt: "Puck's Rebuke with Chain of Brambles: vines cover two opposite corner quadrants and a knockback fires from the centre. Supports and DPS stack on opposite sides so the knockback pushes them into the two free corners, breaking the tethers.",
  note: 'Which diagonal the vines cover varies.',
  keyStep: 1,
};

const growthEx = linesPattern({
  lines: [...radial(polar(45, 30), [0, 45, 90, 135], 46), ...radial(polar(225, 30), [0, 45, 90, 135], 46)],
  captions: ['Growth Rune: two radial patterns on opposite corners', 'Stand in the uncovered corners'],
  safe: {
    ...Object.fromEntries(SUP.map((id, i) => [id, polar(315 + (i - 1.5) * 7, 32)])),
    ...Object.fromEntries(DPSIDS.map((id, i) => [id, polar(135 + (i - 1.5) * 7, 32)])),
  },
  bossAt: [0, 0],
  alt: 'Growth Rune fires eight-way line patterns from two opposite corners (or opposite cardinal edges). The party waits in the two areas not covered.',
  note: 'Corner variant shown.',
});

const frostEx = sequenceCircles({
  circles: [[0, 0], polar(0, 30), polar(72, 30), polar(144, 30), polar(216, 30), polar(288, 30)],
  r: 15,
  captions: ['Nine 15y circles appear from the centre outward', 'The centre circle goes off first', 'Move into the centre before the outer ones resolve'],
  alt: 'Frost Rune circles appear in sequence from the centre outward and resolve in the same order, so the party moves into the centre once it has gone off.',
  note: 'Six of the nine circles drawn for clarity.',
});

const exAdds = addsAppear({
  adds: [
    { id: 'mustard', pos: [0, -30], label: 'Mustardseed' },
    { id: 'puck', pos: [-30, 12], label: 'Puck' },
    { id: 'pease', pos: [30, 12], label: 'Peaseblossom' },
  ],
  bossAt: null,
  moves: { t1: [-24, 8], t2: [24, 8], d1: [-5, -22], d2: [5, -22], d3: [-9, -18], d4: [9, -18] },
  captions: ['Three adds spawn; Titania is invulnerable', 'Tanks split Puck and Peaseblossom; DPS kill Mustardseed first'],
  alt: 'In the add phase, the tanks take Puck and Peaseblossom apart from each other while DPS kill Mustardseed before Whispering Wind finishes.',
});

const puckEx = addsAppear({
  adds: [{ id: 'puck', pos: [-30, 12], label: 'Puck' }],
  bossAt: null,
  moves: { t1: [-22, 8], d1: [-36, 4], d2: [-24, 20] },
  captions: ['Puck: Pummel on his tank', 'Kill Puck second'],
  extra: [{ kind: 'marker', marker: 'tankbuster', on: 't1', steps: [1, 1] }],
  alt: "Puck's Pummel is a tankbuster that stacks Blunt Resistance Down on his tank; DPS kill Puck after Mustardseed.",
});

const peaseEx = spreadOut({
  targets: ['h1', 'h2', 'd2', 'd4'],
  r: 10,
  captions: ['Peasebomb: 10y circles on four non-tanks', 'Marked players spread'],
  alt: 'Peasebomb marks four random non-tanks with 10 yalm circles; they spread apart.',
});

const exMechanics: Mechanic[] = [
  { ...normalMechanics[0]!, roles: { tank: 'Mitigate and face her away from the party.', healer: 'Heal the tank through it.' } },
  { ...normalMechanics[1]! },
  {
    id: 'phantom-rune-ex',
    name: 'Phantom Rune',
    tell: 'Open butterfly wings = circle. Spinning staff = donut.',
    categories: ['aoe', 'donut', 'knockback'],
    severity: 'lethal',
    action: 'Wings: run away. Staff: get under her.',
    consequence: 'Circle inflicts Hysteria; donut deals extreme knockback and Vulnerability Up.',
    diagram: phantomEx,
    summary: true,
  },
  {
    id: 'mist-rune-ex',
    name: 'Mist Rune',
    tell: 'Eight watery towers with a 10-second countdown.',
    categories: ['tower', 'adds', 'puddle'],
    severity: 'high',
    action: 'Stand in your assigned tower: tanks/melee cardinals, healers/ranged corners.',
    consequence: 'Empty towers turn into Spirit of Dew adds.',
    diagram: mistEx,
    summary: true,
  },
  {
    id: 'flame-rune-ex',
    name: 'Flame Rune',
    tell: 'Always follows Mist Rune. Stack markers on both healers.',
    categories: ['stack', 'puddle'],
    severity: 'lethal',
    action: 'Light parties stack on their healer inside opposite puddles.',
    consequence: 'A stack outside a puddle fills the arena with fire. Applies Fire Resistance Down II and evaporates puddles.',
    roles: { healer: 'Stand in your group\'s puddle before it resolves.' },
    diagram: flameEx,
    summary: true,
    uncertain: 'Which pair of opposite puddles is used is a group decision; the diagram shows north/south.',
  },
  {
    id: 'chain-of-brambles',
    name: 'Chain of Brambles',
    tell: 'Thorny vines tether supports to DPS.',
    categories: ['tether'],
    severity: 'high',
    action: 'Supports and DPS stack apart, then run to opposite sides to break the tethers.',
    consequence: 'Every 3 seconds unbroken adds Vulnerability Up.',
    details: [
      'Stand close together before the tethers attach to shorten the run.',
      'North/south is suggested because later phases use opposite corners.',
      'Phase 2+ combines it with Growth Rune: run to the uncovered corners.',
    ],
    diagram: brambles,
    summary: true,
  },
  {
    id: 'thunder-rune',
    name: 'Thunder Rune',
    tell: 'A transferable tether on a random non-tank. Hits every 6 seconds.',
    categories: ['tether', 'aoe', 'debuff'],
    severity: 'lethal',
    action: 'Pass the tether to a different player after each hit, away from the group.',
    consequence: '10y lightning AoE + Lightning Resistance Down II (50s); a second hit with the debuff is fatal.',
    roles: { tank: 'Invulnerability can absorb several hits, but the tether still has to move on.' },
    details: ['Six hits in Phase 2, seven in Phase 4.'],
    summary: true,
    strategies: {
      unsynced: {
        action: 'Tank grabs the tether and pulls it away from the group; healer keeps the tank alive.',
        roles: {
          tank: 'Take the tether and hold it away from everyone.',
          healer: 'Focus the tank.',
          dps: 'If it lands on you, stack with the tank until it moves.',
        },
        details: ['Pre-marking the tank helps. Players report that jumping helps the tether transfer.'],
        diagram: thunderUnsynced,
      },
    },
  },
  {
    id: 'fae-light',
    name: 'Fae Light',
    tell: 'Cone tankbuster fired three times in a row.',
    categories: ['tankbuster', 'cone'],
    severity: 'high',
    action: 'Tanks share the cone; everyone else stays out of the front.',
    roles: { tank: 'Stack together and mitigate, or use invulnerability.' },
    summary: true,
  },
  {
    id: 'growth-rune-ex',
    name: 'Growth Rune',
    tell: 'Two eight-way radial line patterns over opposite corners or opposite cardinal edges.',
    categories: ['line', 'debuff'],
    severity: 'high',
    action: 'Stand in the uncovered area.',
    consequence: 'Bind and Bleeding.',
    summary: true,
  },
  {
    id: 'frost-rune-ex',
    name: 'Frost Rune',
    tell: 'Nine 15y circles appear one after another, from the centre outward.',
    categories: ['aoe'],
    severity: 'moderate',
    action: 'Follow the order: move into circles that already went off.',
    details: ['Some groups stay centre and take one hit for uptime.', 'Uplift always follows.'],
    summary: true,
  },
  {
    id: 'uplift',
    name: 'Uplift',
    tell: '8y circle on every player.',
    categories: ['spread'],
    severity: 'high',
    action: 'Spread out.',
    consequence: 'Arena edges are deadly in Phase 2: do not spread off the edge.',
    diagram: spreadOut({
      captions: ['Uplift: circle on every player', 'Spread out, away from the edge'],
      alt: 'Every player gets an 8 yalm circle; spread so nobody overlaps.',
    }),
    summary: true,
  },
  {
    id: 'mustardseed-ex',
    name: 'Mustardseed — Whispering Wind',
    tell: 'Add phase. 15-second cast from Mustardseed (no enmity, does not move).',
    categories: ['adds', 'enrage'],
    severity: 'lethal',
    action: 'Kill Mustardseed first.',
    consequence: 'Whispering Wind kills everyone if it finishes.',
    roles: { dps: 'Kill order: Mustardseed → Puck → Peaseblossom.' },
    details: ['Leafstorm: three thin cones toward a random player — stand in the safe lines between them.'],
    summary: true,
  },
  {
    id: 'puck-ex',
    name: 'Puck — Pummel',
    tell: 'Tankbuster that stacks Blunt Resistance Down.',
    categories: ['adds', 'tankbuster'],
    severity: 'high',
    action: 'One tank on Puck; kill him second.',
    details: ['Gentle Breeze: thin line at a random player — sidestep.', 'Keep the three adds apart: tethered adds gain Vulnerability Down.'],
    roles: { tank: 'Tanks split Puck and Peaseblossom.' },
    summary: true,
  },
  {
    id: 'peaseblossom-ex',
    name: 'Peaseblossom — Peasebomb',
    tell: '10y spread circles on four random non-tanks.',
    categories: ['adds', 'spread'],
    severity: 'moderate',
    action: 'Marked players spread out.',
    details: ['Hard Swipe is a standard tankbuster on Peaseblossom\'s tank.'],
    summary: true,
  },
  {
    id: 'bigger-adds',
    name: "Puck's Rebuke + Chain of Brambles",
    tell: 'Giant adds: knockback from the centre while vines cover two opposite corner quadrants.',
    categories: ['knockback', 'tether', 'line'],
    severity: 'lethal',
    action: 'Supports and DPS stack on opposite sides and ride the knockback into the two corners the vines do not face.',
    details: [
      "Puck's Breath (stack) + Peasebomb on two players: unmarked players stack, the two marked players go far apart.",
      'Big Mustardseed Leafstorm covers the arena with seven cones — dodge after landing.',
      'Once all three are giant they keep casting after death, so kill order no longer matters.',
    ],
    summary: true,
  },
  {
    id: 'being-mortal-ex',
    name: 'Being Mortal',
    tell: 'Cast when all three adds are dead.',
    categories: ['raidwide'],
    severity: 'high',
    action: 'Mitigate heavy party-wide damage; Phase 4 begins.',
    summary: true,
  },
  {
    id: 'bright-sabbath-enrage',
    name: 'Bright Sabbath (Enrage)',
    tell: 'After the final pair of Phantom Runes.',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Titania must die before this.',
    summary: false,
  },
];

const exBase: Guide = {
  dutyId: 'dancing-plague',
  difficulty: 'extreme',
  strategies: [
    {
      id: 'synced',
      name: 'Synced (standard)',
      description: 'Pass Thunder Rune between players; full mechanics. Clock-spot tower assignments and N/S Brambles split.',
      convention: true,
    },
    {
      id: 'unsynced',
      name: 'Unsynced farm',
      description: 'Overgeared groups: the tank holds Thunder Rune away from the party while everyone else ignores the tether.',
      convention: true,
    },
  ],
  defaultStrategy: 'synced',
  encounters: [
    {
      id: 'titania-ex',
      name: 'Titania',
      subtitle: 'Extreme',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Wings = out, staff = in. Fill all eight towers, stack Flame Rune in opposite puddles, pass Thunder Rune, and kill Mustardseed first.',
      mechanics: exMechanics,
      phases: [
        {
          id: 'ex-p1',
          name: 'Phase 1',
          order: 'fixed',
          sequence: [
            { mechanic: 'bright-sabbath' },
            { mechanic: 'phantom-rune-ex', note: 'Circle (wings).' },
            { mechanic: 'mist-rune-ex' },
            { mechanic: 'flame-rune-ex' },
            { mechanic: 'divination-rune' },
            { mechanic: 'chain-of-brambles' },
            { mechanic: 'phantom-rune-ex', note: 'Donut (staff).' },
          ],
        },
        {
          id: 'ex-p2',
          name: "Phase 2 — Midsummer Night's Dream",
          order: 'fixed',
          sequence: [
            { note: 'Arena becomes a forest; safety rails are gone — the edge is instant death.' },
            { mechanic: 'thunder-rune', note: 'Six hits.' },
            { mechanic: 'fae-light' },
            { mechanic: 'growth-rune-ex', note: 'Together with Chain of Brambles: break tethers into the uncovered corners.' },
            { mechanic: 'chain-of-brambles' },
            { mechanic: 'divination-rune' },
            { mechanic: 'frost-rune-ex' },
            { mechanic: 'uplift' },
            { mechanic: 'phantom-rune-ex' },
          ],
        },
        {
          id: 'ex-p3',
          name: 'Phase 3 — Adds',
          order: 'fixed',
          sequence: [
            { note: 'Titania becomes invulnerable; kill all three adds before her gauge fills.' },
            { mechanic: 'mustardseed-ex' },
            { mechanic: 'puck-ex' },
            { mechanic: 'peaseblossom-ex' },
            { mechanic: 'bigger-adds' },
            { mechanic: 'being-mortal-ex' },
          ],
        },
        {
          id: 'ex-p4',
          name: 'Phase 4',
          order: 'fixed',
          sequence: [
            { mechanic: 'mist-rune-ex', note: 'With Phantom Rune: dodge first, then take towers.' },
            { mechanic: 'flame-rune-ex', note: 'With Growth Rune on two cardinal edges: use the two centre puddles not next to the roots.' },
            { mechanic: 'phantom-rune-ex' },
            { mechanic: 'bright-sabbath' },
            { mechanic: 'fae-light' },
            { mechanic: 'frost-rune-ex' },
            { mechanic: 'uplift' },
            { mechanic: 'bright-sabbath' },
            { mechanic: 'thunder-rune', note: 'Seven hits.' },
            { mechanic: 'growth-rune-ex' },
            { mechanic: 'chain-of-brambles' },
            { mechanic: 'phantom-rune-ex', note: 'Final pair: circle and donut in random order.' },
            { mechanic: 'bright-sabbath-enrage' },
          ],
        },
      ],
    },
  ],
  sources: [EX_SRC, xivapi],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    notes: 'Phase rotations from a single community source. Unsynced strategy only changes Thunder Rune handling here.',
  },
};

export const titaniaNormal = withVisuals(normalBase, {
  'flame-rune': { ...waterPools, keyStep: 2 },
  'phantom-rune': phantomNormal,
  'growth-rune': growthNormal,
  'frost-rune': frostNormal,
  puck: puckNormal,
  peaseblossom: peaseNormal,
  'being-mortal': raidwide({
    caption: 'Being Mortal: damage scales with the gauge filled during the add phase.',
    alt: 'Being Mortal hits the whole party; the faster the adds die, the lower the damage.',
  }),
});

const titaniaExV = withVisuals(exBase, {
  'thunder-rune': thunderPass,
  'fae-light': sharedBuster({
    captions: ['Fae Light: cone tankbuster, three times', 'Both tanks stack in front and share it'],
    alt: 'Fae Light fires a shared cone tankbuster three times; both tanks stand together in front while everyone else stays behind.',
  }),
  'growth-rune-ex': growthEx,
  'frost-rune-ex': frostEx,
  'mustardseed-ex': exAdds,
  'puck-ex': puckEx,
  'peaseblossom-ex': peaseEx,
  'bigger-adds': biggerAdds,
  'being-mortal-ex': raidwide({
    caption: 'Being Mortal: heavy party-wide damage; Phase 4 begins.',
    alt: 'Being Mortal deals heavy damage to the whole party after the adds die.',
  }),
  'bright-sabbath-enrage': enrage({
    caption: 'Bright Sabbath (Enrage) after the final Phantom Runes.',
    alt: 'If Titania is still alive after the final pair of Phantom Runes, Bright Sabbath wipes the party.',
  }),
});

export const titaniaEx = withTips(titaniaExV, {
  'mist-rune-ex': {
    tank: 'Take a cardinal tower.',
    healer: 'Take an intercardinal (corner) tower.',
    dps: 'Melee: cardinal tower. Ranged: corner tower.',
  },
  'chain-of-brambles': {
    tank: "Supports group up, then run to the supports' side (north/south split).",
    healer: "Supports group up, then run to the supports' side (north/south split).",
    dps: 'Run to the opposite side from the supports.',
  },
  'being-mortal-ex': { healer: 'Mitigate and heal through high party-wide damage.' },
  'peaseblossom-ex': { tank: 'Hold Peaseblossom; Hard Swipe is a standard tankbuster.' },
});
