import { voidArkInterludeSources } from '../movesets/void-ark';
import { forwardPortVentilator } from './mhach-interludes';
import {
  FULL_PARTY,
  addsAppear,
  cluster,
  frontalCone,
  inOrOut,
  linesPattern,
  lookAway,
  players,
  raidwide,
  ring,
  soakTowers,
  stackOn,
  staging,
  tankbuster,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { wiki, withTips, withVisuals, xivapi } from './shared';

/**
 * The Void Ark is a 24-player alliance raid. Diagrams show one 8-player party
 * as a stand-in for the alliance; positions illustrate the response rather
 * than every player in the raid.
 */

const ACCESSED = '2026-11-30';

const SRC = {
  ...wiki(
    'The_Void_Ark',
    'Boss order, abilities, debuffs, add phases, and raised platform mechanics.',
  ),
  accessed: ACCESSED,
};

const XIV = { ...xivapi, accessed: ACCESSED };

const AK = {
  title: 'Akurōsia — The Void Ark combat data',
  url: 'https://ffxivguide.akurosia.org/hw/the-void-ark.html',
  supports: 'Extracted skill IDs, enemy list, Feeding Call, Hydrocannon, Mean Thrash, Malaise/Bile Bombardment, and Flame Wreath.',
  accessed: ACCESSED,
};

const FN = {
  title: 'Final Fantasy Wiki — The Void Ark',
  url: 'https://finalfantasy.fandom.com/wiki/The_Void_Ark',
  supports: 'Encounter flow and add mechanics corroboration.',
  accessed: ACCESSED,
};

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';

// ─────────────────────────── Cetus ───────────────────────────

const electricWhorl = inOrOut({
  shape: 'donut',
  r: 14,
  captions: [
    'Electric Whorl: large ring AoE outside Cetus’s hitbox',
    'Get inside Cetus’s hitbox before it fires',
  ],
  alt: 'Electric Whorl hits everywhere outside Cetus’s hitbox. Move directly inside the boss’s hitbox so the donut misses you.',
  note: ALLIANCE,
});

const expulsion = inOrOut({
  shape: 'circle',
  r: 18,
  captions: [
    'Expulsion: circle AoE around Cetus with knockback',
    'Run out past the circle edge to avoid Windburn',
  ],
  alt: 'Expulsion blasts a circle around Cetus, knocking players back and inflicting Windburn. Move outside the circle before it resolves.',
  note: ALLIANCE,
});

const HYDROP_POS: Vec[] = [polar(45, 29), polar(135, 29), polar(225, 29), polar(315, 29)];

const hydrocore: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Barrier traps 1 party inside; 4 Hydrospheres spawn outside', duration: 2200 },
    { caption: 'Outside parties burn Hydrospheres first, then Hydrocore', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'core', pos: [0, 0], label: 'Hydrocore', size: 4.5 },
    ...HYDROP_POS.map((pos, i) => ({
      kind: 'add' as const,
      id: `hs${i + 1}`,
      pos,
      label: i === 0 ? 'Hydrosphere' : undefined,
      size: 3.4,
    })),
    ...players(FULL_PARTY, {
      t1: [[0, -24], [14, -30]],
      t2: [[-22, -16], polar(315, 25)],
      h1: [[-18, 22], polar(225, 25)],
      h2: [[18, 22], polar(135, 25)],
      d1: [[14, -24], [32, -18]],
      d2: [[-14, 26], polar(225, 28)],
      d3: [[24, 14], polar(135, 28)],
      d4: [[-26, -8], polar(315, 28)],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'core', r: 16, tone: 'warn', steps: [0, 1] },
    ...HYDROP_POS.map(
      (_, i): Effect => ({ kind: 'tether', from: `hs${i + 1}`, to: 'core', tone: 'danger', steps: [0, 1] }),
    ),
    { kind: 'arrow', from: [12, -23], to: polar(45, 30), steps: [1, 1] },
    { kind: 'arrow', from: [-16, 24], to: polar(225, 30), steps: [1, 1] },
  ],
  alt: 'Cetus becomes untargetable and traps one party inside a central barrier with the Hydrocore while pushing the other two parties outside with four tethered Hydrospheres. Outside players kill the Hydrospheres to strip Vulnerability Down from the Hydrocore.',
  keyStep: 1,
  note: `${ALLIANCE} One outside party illustrated; one party fights inside the barrier.`,
};

const HYBODUS_POS: Vec[] = [
  [-22, -14],
  [-24, 6],
  [-16, 22],
];

const symbiosisHydrobomb: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Symbiosis: kill 3 Hybodus; Cetus chases green target', duration: 2000 },
    { caption: 'Chased player kites Hydrobombs along the far edge', duration: 2200 },
    { caption: 'Group kills remaining Hybodus away from the bombs', duration: 2200 },
  ],
  entities: [
    {
      kind: 'boss',
      id: 'boss',
      pos: [
        [8, -14],
        [20, -4],
        [24, 14],
      ],
      facing: [130, 150, 165],
    },
    ...HYBODUS_POS.map((pos, i) => ({
      kind: 'add' as const,
      id: `hy${i + 1}`,
      pos,
      label: i === 0 ? 'Hybodus' : undefined,
      size: 3.4,
    })),
    ...players(FULL_PARTY, {
      t1: [
        [-22, -23],
        [-22, -23],
        [-22, -23],
      ],
      t2: [
        [-32, 6],
        [-32, 6],
        [-32, 6],
      ],
      h1: [
        [-6, 12],
        [-6, 12],
        [-6, 12],
      ],
      h2: [
        [-10, 0],
        [-10, 0],
        [-10, 0],
      ],
      d1: [
        [-12, -14],
        [-12, -14],
        [-12, -14],
      ],
      d2: [
        [-14, 14],
        [-14, 14],
        [-14, 14],
      ],
      d3: [
        [26, -12],
        [34, 6],
        [32, 26],
      ],
      d4: [
        [-16, 30],
        [-16, 30],
        [-16, 30],
      ],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 2] },
    { kind: 'circle', at: [14, -10], r: 8, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [24, 6], r: 8, tone: 'danger', steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [26, -10], to: [33, 22], steps: [1, 2] },
  ],
  alt: 'Cetus summons three Hybodus adds and chases one player marked with a green crosshair, dropping knockback Hydrobomb circles behind it. The chased player kites Cetus along the edge while everyone else burns the Hybodus adds.',
  keyStep: 1,
  note: ALLIANCE,
};

const IMMERSION_SPOTS: Vec[] = [
  [-12, 14],
  [14, 14],
  [0, 24],
];

const immersion: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Immersion: raidwide hit plus water orbs over players', duration: 1900 },
    { caption: 'Step out once puddles drop to avoid Dropsy', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -14],
        [0, -14],
      ],
      t2: [
        [10, -10],
        [10, -10],
      ],
      h1: [
        [-18, 6],
        [-22, 6],
      ],
      h2: [
        [14, 14],
        [26, 18],
      ],
      d1: [
        [-12, 14],
        [-22, 20],
      ],
      d2: [
        [20, 4],
        [24, 4],
      ],
      d3: [
        [-6, 16],
        [-6, 12],
      ],
      d4: [
        [0, 24],
        [10, 28],
      ],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'h2', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    ...IMMERSION_SPOTS.map((p): Effect => ({ kind: 'puddle', at: p, r: 5.5, tone: 'ice', steps: [1, 1] })),
  ],
  alt: 'Immersion deals raidwide damage and marks players with water orbs that drop small Dropsy puddles. Step out of the puddles once they land.',
  keyStep: 1,
  note: ALLIANCE,
};

const bodySlam: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Body Slam: target circle appears under a random player', duration: 1900 },
    { caption: 'Step clear before Cetus leaps and slams down', duration: 2200 },
  ],
  entities: [
    {
      kind: 'boss',
      id: 'boss',
      pos: [
        [0, 0],
        [12, 16],
      ],
      facing: 140,
    },
    ...players(FULL_PARTY, {
      t1: [
        [0, -14],
        [0, -14],
      ],
      t2: [
        [10, -10],
        [10, -10],
      ],
      h1: [
        [-18, 8],
        [-18, 8],
      ],
      h2: [
        [-8, 16],
        [-10, 20],
      ],
      d1: [
        [-14, -4],
        [-14, -4],
      ],
      d2: [
        [12, 16],
        [29, 20],
      ],
      d3: [
        [20, 4],
        [26, 2],
      ],
      d4: [
        [2, 20],
        [-4, 28],
      ],
    }),
  ],
  effects: [{ kind: 'circle', at: [12, 16], r: 12, resolve: 1 }],
  alt: 'Body Slam places a circle telegraph under a random player; step out before Cetus jumps onto it.',
  keyStep: 1,
  note: ALLIANCE,
};

const electricSwipe: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Electric Swipe: narrow cone from Cetus’s rear', duration: 1800 },
    { caption: 'Flank to either side to avoid Electrocution', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -14],
        [0, -14],
      ],
      t2: [
        [12, -8],
        [12, -8],
      ],
      h1: [
        [-6, 18],
        [-20, 14],
      ],
      h2: [
        [6, 18],
        [20, 14],
      ],
      d1: [
        [-3, 12],
        [-16, 6],
      ],
      d2: [
        [3, 12],
        [16, 6],
      ],
      d3: [
        [-8, 25],
        [-22, 22],
      ],
      d4: [
        [8, 25],
        [22, 22],
      ],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 56, r: 42, resolve: 1 }],
  alt: 'Electric Swipe fires a narrow cone from Cetus’s tail, dealing damage and Electrocution. Sidestep to the boss’s flanks.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Irminsul & Sawtooth ───────────────────────────

const STOMP_CLUSTER = cluster(8, [-16, 26], 8.2);

const shockwaveStomp: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Shockwave Stomp: Irminsul shields up while Sawtooth charges', duration: 2200 },
    { caption: 'Hide directly behind Irminsul to survive the 30,000 slam', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [10, -24], facing: 215 },
    { kind: 'add', id: 'irminsul', pos: [-4, 2], label: 'Irminsul', size: 4.4 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [staging(FULL_PARTY)[m.id]!, STOMP_CLUSTER[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-16, 26], r: 13, tone: 'safe', steps: [0, 1] },
    { kind: 'arrow', from: [12, -8], to: [-8, 16], steps: [0, 1] },
    { kind: 'arrow', from: [18, 14], to: [-4, 22], steps: [0, 1] },
  ],
  alt: 'Irminsul turns invincible and puts up a barrier while Sawtooth charges Shockwave Stomp. Everyone must stand directly behind Irminsul on the side opposite Sawtooth to block the lethal raidwide slam.',
  keyStep: 1,
  note: ALLIANCE,
};

const resistancesLifeTether: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Life Tether equalizes HP; swap targets if your attacks bounce off' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [20, -2], facing: 180 },
    { kind: 'add', id: 'irminsul', pos: [-20, -2], label: 'Irminsul', size: 4.5 },
    ...players(FULL_PARTY, {
      t1: [20, -15],
      t2: [-20, -15],
      h1: [-6, 24],
      h2: [6, 24],
      d1: [14, 18],
      d2: [28, 18],
      d3: [-28, 18],
      d4: [-14, 18],
    }),
  ],
  effects: [{ kind: 'tether', from: 'boss', to: 'irminsul', tone: 'safe' }],
  alt: 'Irminsul and Sawtooth share HP through Life Tether. One gains Ranged Resistance and the other Magic Resistance; casters, healers, and ranged DPS switch to whichever boss does not resist their damage.',
  note: ALLIANCE,
};

const MUCUS_A: Vec = [-22, 14];
const MUCUS_B: Vec = [22, 14];
const MUCUS_C: Vec = [0, 30];

const mucusBombSpray: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Mucus Bomb: spread 3 green circles; stay off Sawtooth for Spray', duration: 2000 },
    { caption: 'Affected players are Seized and tethered together', duration: 2200 },
    { caption: 'Unseized allies walk through every mucus tether to break it', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -25],
        [0, -25],
        [0, -25],
      ],
      t2: [
        [14, -18],
        [14, -18],
        [14, -18],
      ],
      h1: [
        [-14, -16],
        [-14, -16],
        [-4, 14],
      ],
      h2: [MUCUS_B, MUCUS_B, MUCUS_B],
      d1: [MUCUS_A, MUCUS_A, MUCUS_A],
      d2: [
        [-12, 2],
        [-8, 6],
        [14, 24],
      ],
      d3: [
        [12, 2],
        [8, 6],
        [-14, 24],
      ],
      d4: [MUCUS_C, MUCUS_C, MUCUS_C],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 9, tone: 'warn', steps: [0, 0] },
    { kind: 'marker', marker: 'spread', on: 'd1', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'marker', marker: 'spread', on: 'h2', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'marker', marker: 'spread', on: 'd4', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'tether', from: 'd1', to: 'h2', tone: 'danger', steps: [1, 1] },
    { kind: 'tether', from: 'h2', to: 'd4', tone: 'danger', steps: [1, 1] },
    { kind: 'tether', from: 'd4', to: 'd1', tone: 'danger', steps: [1, 1] },
    { kind: 'arrow', from: [-8, 6], to: [12, 22], steps: [1, 2] },
    { kind: 'arrow', from: [8, 6], to: [-12, 22], steps: [1, 2] },
    { kind: 'tether', from: 'd1', to: 'h2', tone: 'safe', steps: [2, 2] },
  ],
  alt: 'Mucus Bomb marks three players with green circles and tethers anyone hit with Seized; untelegraphed Mucus Spray does the same around Sawtooth. Free players must run through the tethers to dispel Seized.',
  keyStep: 2,
  note: ALLIANCE,
};

const KEDS: Vec[] = [
  [-22, 12],
  [0, 22],
  [22, 12],
];

const sawtoothFeeds: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Kill Ark Keds; Sawtooth marks rumbling dirt AoEs underneath', duration: 2000 },
    { caption: 'Step out of dirt AoEs to avoid Devour and Parasite', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    ...KEDS.map((pos, i) => ({
      kind: 'add' as const,
      id: `ked${i + 1}`,
      pos,
      label: i === 0 ? 'Ark Ked' : undefined,
      size: 3.1,
    })),
    ...players(FULL_PARTY, {
      t1: [
        [0, -26],
        [0, -26],
      ],
      t2: [
        [14, -18],
        [14, -18],
      ],
      h1: [
        [-14, -4],
        [-14, -4],
      ],
      h2: [
        [14, -4],
        [14, -4],
      ],
      d1: [
        [-18, 4],
        [-34, -2],
      ],
      d2: [
        [18, 4],
        [34, -2],
      ],
      d3: [
        [-8, 18],
        [-12, 36],
      ],
      d4: [
        [8, 18],
        [12, 36],
      ],
    }),
  ],
  effects: KEDS.map((at): Effect => ({ kind: 'circle', at, r: 11, resolve: 1 })),
  alt: 'Ark Ked adds spawn and Sawtooth drops large rumbling dirt AoEs beneath them. Step out of the circles so you are not Devoured and infected with Parasite.',
  keyStep: 1,
  note: ALLIANCE,
};

const whiteBreath = frontalCone({
  angle: 110,
  r: 42,
  captions: [
    'White Breath: wide cone in front of Sawtooth',
    'Stay behind or to the flanks; tank absorbs the front',
  ],
  alt: 'Sawtooth blasts a wide White Breath cone forward. Non-tanks stay behind or beside the boss.',
  note: ALLIANCE,
});

const pulseOfTheVoid = inOrOut({
  shape: 'circle',
  r: 16,
  captions: [
    'Pulse of the Void: circle around Irminsul',
    'Step out of the circle to avoid Poison',
  ],
  alt: 'Irminsul emits Pulse of the Void around itself, dealing light damage and Poison. Step clear of the circle.',
  note: ALLIANCE,
});

// ─────────────────────────── Cuchulainn ───────────────────────────

const PLATFORMS: Vec[] = [polar(45, 29), polar(135, 29), polar(225, 29), polar(315, 29)];
const PLAT_DOCKS: Vec[] = [
  [18, -22],
  [24, -18],
  [18, 18],
  [24, 22],
  [-24, 18],
  [-18, 22],
  [-24, -18],
  [-18, -22],
];

const bileBelow: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Bile Below: lower floor floods after the 2nd Foobar wave', duration: 2000 },
    { caption: 'Stand on any of the four raised corner platforms to survive', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [staging(FULL_PARTY)[m.id]!, PLAT_DOCKS[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'raidwide', tone: 'poison', resolve: 1 },
    ...PLATFORMS.map((at): Effect => ({ kind: 'puddle', at, r: 8, tone: 'safe', steps: [0, 1] })),
    { kind: 'arrow', from: [8, 16], to: [19, 19], steps: [0, 1] },
    { kind: 'arrow', from: [-8, 16], to: [-19, 19], steps: [0, 1] },
  ],
  alt: 'Bile Below floods the entire lower floor of Cuchulainn’s room with an instant-kill poison tide. Climb onto any of the four raised platforms to survive.',
  keyStep: 1,
  note: ALLIANCE,
};

const ORBS = ring(8, 30, 22);

const blackLung = soakTowers({
  towers: ORBS.map((at) => ({ at, r: 5.5, tone: 'warn' })),
  assign: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, i])),
  bossAt: [0, 0],
  captions: [
    'Black Lung: 8 Black Phlegm orbs spawn around the arena',
    'Walk through every orb to pop them before Grand Corruption',
  ],
  alt: 'Black Lung inflicts an extra Bleeding stack and spawns eight Black Phlegm orbs. Players must run into every orb to defuse them before they explode with Grand Corruption.',
  note: `${ALLIANCE} Orb positions illustrative.`,
});

const pestilence: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Pestilence: Cuchulainn sprays bile across the entire room', duration: 2000 },
    { caption: 'Move onto the four raised platforms to reduce damage', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [staging(FULL_PARTY)[m.id]!, PLAT_DOCKS[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 1 },
    ...PLATFORMS.map((at): Effect => ({ kind: 'puddle', at, r: 8, tone: 'safe', steps: [0, 1] })),
  ],
  alt: 'Pestilence deals heavy roomwide damage that is greatly reduced while standing on the four raised platforms.',
  keyStep: 1,
  note: ALLIANCE,
};

const voidPactDevour: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Void Pact: Foobars spawn at portals; Beckon pulls inside a cone', duration: 2200 },
    { caption: 'Kill Foobars and stay out of the Beckon cone to prevent Devour', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 45 },
    { kind: 'add', id: 'fb1', pos: [20, -20], label: 'Foobar', size: 3.4 },
    { kind: 'add', id: 'fb2', pos: [-20, -20], label: 'Foobar', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -14],
        [0, -14],
      ],
      t2: [
        [24, 0],
        [30, 0],
      ],
      h1: [
        [-18, 12],
        [-18, 12],
      ],
      h2: [
        [18, 12],
        [18, 12],
      ],
      d1: [
        [-6, -24],
        [-8, -24],
      ],
      d2: [
        [-30, -20],
        [-30, -20],
      ],
      d3: [
        [6, 20],
        [26, 12],
      ],
      d4: [
        [-6, 20],
        [-26, -6],
      ],
    }),
  ],
  effects: [
    ...PLATFORMS.map((at): Effect => ({ kind: 'puddle', at, r: 7, tone: 'neutral', steps: [0, 1] })),
    { kind: 'cone', at: 'boss', dir: 45, angle: 40, r: 44, tone: 'warn', resolve: 1 },
  ],
  alt: 'Void Pact portals over the raised platforms spawn Foobar adds. Cuchulainn aims a Beckon cone to yank Foobars and players forward and Devour the adds; kill Foobars fast and step out of Beckon.',
  keyStep: 1,
  note: ALLIANCE,
};

const corrosiveBile = frontalCone({
  angle: 90,
  r: 42,
  captions: [
    'Corrosive Bile: untelegraphed lingering frontal cone',
    'Get behind Cuchulainn as soon as he turns',
  ],
  alt: 'Corrosive Bile fires an untelegraphed cone in front of Cuchulainn that lingers and applies Poison stacks. Move behind him immediately.',
  note: ALLIANCE,
});

const idolOfImpurity = addsAppear({
  adds: ring(4, 24, 45).map((pos, i) => ({
    id: `gyr${i + 1}`,
    pos,
    label: i === 0 ? 'Gyrtower' : undefined,
  })),
  moves: {
    d1: [27, -18],
    d2: [26, 18],
    d3: [-26, 18],
    d4: [-26, -18],
  },
  captions: [
    'Idol of Impurity: four Gyrtowers add extra Bleeding stacks',
    'Burn down all four Gyrtowers immediately',
  ],
  alt: 'Four Gyrtowers appear around Cuchulainn, stacking additional Bleeding damage over time on the raid until destroyed.',
  note: ALLIANCE,
});

const flailingTentacles = linesPattern({
  lines: [45, 135, 225, 315].map((dir) => ({ from: [0, 0] as Vec, dir, width: 8, length: 50, step: 1 })),
  safe: {
    t1: [0, -18],
    t2: [20, 0],
    h1: [-20, 0],
    h2: [32, 0],
    d1: [-5, 24],
    d2: [5, 24],
    d3: [-32, 0],
    d4: [0, 34],
  },
  captions: [
    'Flailing Tentacles: four diagonal tentacle slams',
    'Stand in the safe cardinal gaps between diagonals',
  ],
  alt: 'Cuchulainn slams four tentacles diagonally relative to his facing, inflicting Concussion. Stand in the cardinal safe gaps.',
  note: ALLIANCE,
});

// ─────────────────────────── Echidna ───────────────────────────

const petrifaction = lookAway({
  caption: 'Petrifaction: turn away before the cast finishes to avoid Petrification.',
  alt: 'Echidna casts Petrifaction with a gaze icon. Look away from her before the cast completes.',
  note: ALLIANCE,
});

const addPhaseSplit: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Echidna splits into 3 (immune to Provoke): tethered when close', duration: 2200 },
    { caption: 'Each alliance tank pulls one apart to break Vulnerability Down', duration: 2500 },
  ],
  entities: [
    {
      kind: 'add',
      id: 'echidna',
      pos: [
        [0, -14],
        [0, -32],
      ],
      label: 'Echidna',
      size: 4,
    },
    {
      kind: 'add',
      id: 'sinister',
      pos: [
        [-14, 10],
        [-28, 22],
      ],
      label: 'Sinister',
      size: 3.6,
    },
    {
      kind: 'add',
      id: 'dexter',
      pos: [
        [14, 10],
        [28, 22],
      ],
      label: 'Dexter',
      size: 3.6,
    },
    ...players(FULL_PARTY, {
      t1: [
        [0, -24],
        [0, -40],
      ],
      t2: [
        [12, -20],
        [10, -32],
      ],
      h1: [
        [-14, -2],
        [-14, -14],
      ],
      h2: [
        [14, -2],
        [14, -14],
      ],
      d1: [
        [-12, -2],
        [-12, -20],
      ],
      d2: [
        [12, -2],
        [12, -18],
      ],
      d3: [
        [-22, 4],
        [-24, 10],
      ],
      d4: [
        [22, 4],
        [24, 10],
      ],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'echidna', to: 'sinister', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'echidna', to: 'dexter', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'sinister', to: 'dexter', tone: 'danger', steps: [0, 0] },
    { kind: 'circle', at: 'sinister', r: 8, tone: 'warn', steps: [1, 1] },
    { kind: 'circle', at: 'dexter', r: 8, tone: 'warn', steps: [1, 1] },
    { kind: 'arrow', from: [0, -14], to: [0, -28], steps: [1, 1] },
    { kind: 'arrow', from: [-14, 10], to: [-24, 20], steps: [1, 1] },
    { kind: 'arrow', from: [14, 10], to: [24, 20], steps: [1, 1] },
  ],
  alt: 'Echidna separates into Echidna (Tank A), Sinister (Tank B), and Dexter (Tank C), all immune to Provoke. Tanks pull them to opposite sides of the arena so they do not tether and gain Vulnerability Down, while melee watch Serpentine Strike around Sinister and Dexter.',
  keyStep: 1,
  note: `${ALLIANCE} Three alliance tanks hold one add each; Provoke has no effect.`,
};

const demonicDescent = stackOn({
  target: 'h2',
  at: [0, 14],
  captions: [
    'Demonic Descent: stack marker (or scattered circles)',
    'Stack tightly on the marker, or dodge out if circles appear',
  ],
  alt: 'When Echidna vanishes for Demonic Descent, she either marks one player to stack on or drops large circles around the arena.',
  note: ALLIANCE,
});

const abyssalReaper = inOrOut({
  shape: 'circle',
  r: 17,
  captions: [
    'Abyssal Reaper: watch the cast bar — no ground indicator',
    'Get out of melee before the knockback circle hits',
  ],
  alt: 'Abyssal Reaper is an untelegraphed point-blank circle around Echidna that knocks players back and applies Vulnerability Up. Watch her cast bar and run out.',
  note: ALLIANCE,
});

const sickleSlash: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Sickle Slash: two wide AoEs hit Echidna’s left and right', duration: 1900 },
    { caption: 'Stand straight down the centre lane between both slashes', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -14],
        [0, -14],
      ],
      t2: [
        [14, -10],
        [0, -26],
      ],
      h1: [
        [-22, 10],
        [-5, 20],
      ],
      h2: [
        [22, 10],
        [5, 20],
      ],
      d1: [
        [-14, 6],
        [-5, 10],
      ],
      d2: [
        [14, 6],
        [5, 10],
      ],
      d3: [
        [-18, 22],
        [-5, 31],
      ],
      d4: [
        [18, 22],
        [5, 31],
      ],
    }),
  ],
  effects: [
    { kind: 'line', from: [-27, -50], dir: 180, width: 32, length: 100, resolve: 1 },
    { kind: 'line', from: [27, -50], dir: 180, width: 32, length: 100, resolve: 1 },
  ],
  alt: 'Sickle Slash fills the left and right sides of Echidna, leaving a narrow safe lane straight down the centre.',
  keyStep: 1,
  note: ALLIANCE,
};

const sickleStrike = tankbuster({
  caption: 'Sickle Strike: tankbuster on the main tank — mitigate.',
  alt: 'Sickle Strike hits the main tank hard. Mitigate and stay out of front unless tanking.',
  note: ALLIANCE,
});

const gehenna = raidwide({
  caption: 'Gehenna: raidwide hit when Echidna reforms after adds.',
  alt: 'Once all three adds are defeated, Echidna reforms and deals raidwide Gehenna damage.',
  note: ALLIANCE,
});

const bloodguards: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Two Bloodguard adds spawn beside Echidna', duration: 1900 },
    { caption: 'Tanks face outward; sidestep 3s Deathstrike 60y line AoEs', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'bg1', pos: [-22, 2], label: 'Bloodguard', size: 3.6 },
    { kind: 'add', id: 'bg2', pos: [22, 2], size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -10], [22, -8]],
      h1: [[-12, 16], [-12, 16]],
      h2: [[12, 16], [12, 16]],
      d1: [[-10, -8], [-20, -8]],
      d2: [[10, 10], [12, -4]],
      d3: [[-14, 24], [-12, -4]],
      d4: [[0, 26], [0, 28]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'bg1', dir: 270, width: 6, length: 28, resolve: 1 },
    { kind: 'line', from: 'bg2', dir: 90, width: 6, length: 28, resolve: 1 },
  ],
  alt: 'Echidna periodically summons two Bloodguard adds that cast Deathstrike, a 60y line AoE. Off-tanks pick them up faced outward while players dodge the line lanes.',
  keyStep: 1,
  note: ALLIANCE,
};

const hydrocannon: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Hydrocannon: instant 22y frontal line cleave toward main tank', duration: 1800 },
    { caption: 'Main tank aims Cetus north away from raid; everyone stays behind', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [14, 4]],
      h1: [[-16, 10], [-16, 14]],
      h2: [[16, 10], [16, 14]],
      d1: [[-8, 12], [-8, 14]],
      d2: [[8, 12], [8, 14]],
      d3: [[-14, 22], [-14, 24]],
      d4: [[14, 22], [14, 24]],
    }),
  ],
  effects: [
    { kind: 'line', from: [0, 0], dir: 0, width: 10, length: 44, resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 },
  ],
  alt: 'Hydrocannon fires an instant straight-line cleave toward Cetus’s main tank. Keep Cetus faced away and stay out of the front line.',
  keyStep: 1,
  note: ALLIANCE,
};

const meanThrash: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Mean Thrash: 2.5s rear cone behind Sawtooth', duration: 1800 },
    { caption: 'Step off Sawtooth’s rear to avoid knockback', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [0, -13]],
      t2: [[12, -8], [12, -8]],
      h1: [[-6, 16], [-20, 10]],
      h2: [[6, 16], [20, 10]],
      d1: [[-4, 11], [-16, 2]],
      d2: [[4, 11], [16, 2]],
      d3: [[-7, 22], [-22, 20]],
      d4: [[7, 22], [22, 20]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 72, r: 24, resolve: 1 }],
  alt: 'Sawtooth winds up Mean Thrash, a rear knockback cone. Flank to the sides to stay out of the rear cone.',
  keyStep: 1,
  note: ALLIANCE,
};

const BILE_SPOTS: Vec[] = [
  [-6, 14],
  [-15, 0],
  [14, 6],
];

const malaiseBileBombardment: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Malaise & Bile Bombardment: 8y targets drop poison puddles', duration: 2000 },
    { caption: 'Bait puddles off the 4 corner platforms and step out cleanly', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -4], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -17], [0, -17]],
      t2: [[12, -10], [12, -10]],
      h1: [[-6, 28], [-6, 30]],
      h2: [[14, 6], [28, 4]],
      d1: [[-6, 14], [4, 24]],
      d2: [[14, 20], [14, 22]],
      d3: [[-15, 0], [-28, 0]],
      d4: [[-16, 26], [-16, 26]],
    }),
  ],
  effects: [
    ...PLATFORMS.map((at): Effect => ({ kind: 'puddle', at, r: 7, tone: 'neutral', steps: [0, 1] })),
    ...BILE_SPOTS.map((at): Effect => ({ kind: 'circle', at, r: 7, tone: 'danger', steps: [0, 0], resolve: 0 })),
    ...BILE_SPOTS.map((at): Effect => ({ kind: 'puddle', at, r: 6.5, tone: 'poison', steps: [1, 1] })),
  ],
  alt: 'Malaise and Bile Bombardment drop lingering poison puddles under targeted players. Keep them off the four raised corner platforms so Bile Below and Pestilence safe spots stay clear.',
  keyStep: 1,
  note: ALLIANCE,
};

const nemesisBurst = inOrOut({
  shape: 'circle',
  r: 14,
  captions: [
    'Nemesis Burst: instant 6y circular knockback around Echidna (Phase 2)',
    'Step just outside melee range or use knockback immunity',
  ],
  alt: 'In Phase 2, Echidna fires Nemesis Burst, an instant 6y knockback AoE around herself. Keep at max melee or use Arm’s Length / Surecast.',
  note: ALLIANCE,
});

const flameWreath: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Flame Wreath: 6s 18y fire AoE on top aggro (can be stunned)', duration: 2000 },
    { caption: 'Bait near edge or pull boss clear of the burning puddle', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, -24], [0, 2]], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -35], [0, -8]],
      t2: [[10, -16], [10, -6]],
      h1: [[-14, 12], [-14, 16]],
      h2: [[14, 12], [14, 16]],
      d1: [[-6, 14], [-6, 18]],
      d2: [[6, 14], [6, 18]],
      d3: [[-16, 24], [-16, 26]],
      d4: [[16, 24], [16, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -24], r: 14, tone: 'fire', steps: [0, 0], resolve: 0 },
    { kind: 'puddle', at: [0, -24], r: 13, tone: 'fire', steps: [1, 1] },
  ],
  alt: 'Flame Wreath targets top aggro with an 18y fire circle that leaves a burning puddle; stun it if unresisted or bait it near the edge and pull Echidna out.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'void-ark',
  difficulty: 'normal',
  encounters: [
    {
      id: 'cetus',
      name: 'Cetus',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'First boss of The Void Ark. Watch for hitbox in/out casts (Electric Whorl vs Expulsion), kite Hydrobombs while killing Hybodus adds, and clear the outside Hydrospheres during Hydrocore.',
      mechanics: [
        {
          id: 'electric-whorl',
          name: 'Electric Whorl',
          tell: 'Cast bar + wide donut ring around Cetus',
          categories: ['donut', 'debuff'],
          severity: 'high',
          action: 'Get inside Cetus’s hitbox; the ring around the boss deals Electrocution.',
          consequence: 'Moderate lightning damage and Electrocution DoT.',
          summary: true,
          details: ['The boss’s target ring and underneath him are completely safe.'],
        },
        {
          id: 'expulsion',
          name: 'Expulsion',
          tell: 'Cast bar + circle centered on Cetus',
          categories: ['aoe', 'knockback', 'debuff'],
          severity: 'high',
          action: 'Get outside Cetus’s melee circle to avoid strong knockback and Windburn.',
          consequence: 'Knockback across the deck plus Windburn DoT.',
          summary: true,
          details: ['Knockback immunity (Arm’s Length / Surecast) prevents the pushback if you get clipped, though stepping out is cleanest.'],
        },
        {
          id: 'hydrocore',
          name: 'Feeding Call & Hydrocore',
          tell: 'Feeding Call stuns the raid, traps 1 party inside a barrier, and spawns 4 outer Hydrospheres',
          categories: ['adds', 'enrage'],
          severity: 'lethal',
          action: 'Outside parties burn the 4 Hydrospheres first to strip Vulnerability Down; inside party kills Hydrocore before Throttle / Hydroburst.',
          consequence: 'Barrier-trapped players suffer Throttle countdown and Hydroburst wipes the raid if Hydrocore survives too long.',
          summary: true,
          details: [
            'Inside players cannot cross the barrier and heal through Hydrocore’s Water casts while burning it.',
            'Once the Hydrocore dies, Cetus drops back in with Body Slam.',
          ],
        },
        {
          id: 'symbiosis-hydrobomb',
          name: 'Symbiosis, Hybodus Pup & Hydrobomb',
          tell: '3 Hybodus & Hybodus Pups spawn; green crosshair chases one player',
          categories: ['adds', 'aoe', 'knockback'],
          severity: 'high',
          action: 'Hydrobomb target kites edge while group kills Hybodus; Pup Bite and Run targets move closer to shorten the line charge.',
          consequence: 'Hydrobombs dropped in the raid knock players back; wide Bite and Run charges cut across the group.',
          summary: true,
          details: [
            'Cetus becomes untargetable during Symbiosis until all three Hybodus die, then returns with Body Slam.',
            'Hybodus Pups mark players for 15s Bite and Run charges — stand nearer the Pup and aim it away from allies.',
          ],
        },
        {
          id: 'immersion',
          name: 'Immersion',
          tell: 'Cast bar + blue water orbs above several players',
          categories: ['raidwide', 'puddle', 'debuff'],
          severity: 'moderate',
          action: 'Heal the raidwide hit, then step out of the water puddles that drop.',
          consequence: 'Standing in puddles inflicts Dropsy.',
          summary: false,
        },
        {
          id: 'body-slam',
          name: 'Body Slam',
          tell: 'Targeted orange circle under one player',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Move out of the circle before Cetus leaps down.',
          summary: false,
        },
        {
          id: 'electric-swipe',
          name: 'Electric Swipe',
          tell: 'Narrow rear cone telegraph',
          categories: ['cone', 'debuff'],
          severity: 'moderate',
          action: 'Step off Cetus’s rear to avoid Electrocution.',
          summary: false,
        },
        {
          id: 'hydrocannon',
          name: 'Hydrocannon',
          tell: 'Instant 22y frontal line cleave toward main tank (no cast bar)',
          categories: ['line', 'cleave'],
          severity: 'moderate',
          action: 'Main tank aims Cetus north away from allies; everyone else stays off the front line.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Open deck & adds',
          order: 'variable',
          sequence: [
            { mechanic: 'hydrocannon' },
            { mechanic: 'electric-swipe' },
            { mechanic: 'body-slam' },
            { mechanic: 'immersion' },
            { mechanic: 'electric-whorl' },
            { mechanic: 'expulsion' },
            { mechanic: 'symbiosis-hydrobomb', note: '3 Hybodus & Pups + Hydrobomb chase' },
            { mechanic: 'hydrocore', note: 'Feeding Call splits 1 party inside, 2 outside' },
          ],
        },
      ],
    },
    forwardPortVentilator,
    {
      id: 'irminsul-sawtooth',
      name: 'Irminsul & Sawtooth',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Twin bosses bound by Life Tether, each starting with either Ranged Resistance or Magic Resistance. Watch Irminsul’s shield for Shockwave Stomp and break Mucus Bomb tethers.',
      mechanics: [
        {
          id: 'shockwave-stomp',
          name: 'Shockwave Stomp',
          tell: 'Irminsul gains Invincibility and shields up while Sawtooth charges',
          categories: ['aoe', 'arena'],
          severity: 'lethal',
          action: 'Hide directly behind Irminsul (opposite Sawtooth) until the slam finishes.',
          consequence: 'Deals 30,000 damage to anyone not shielded behind Irminsul.',
          summary: true,
          details: [
            'Check Sawtooth’s position — stand on the far side of Irminsul directly in its shadow.',
          ],
        },
        {
          id: 'resistances-life-tether',
          name: 'Resistances (Void Wall / Ward) & Life Tether',
          tell: 'Ranged / Magic Resistance buffs (swap via Void Wall & Void Ward); green tether between bosses',
          categories: ['tether', 'debuff'],
          severity: 'high',
          action: 'Hold Sawtooth apart from Irminsul; attack whichever boss does not resist your job whenever buffs swap.',
          consequence: 'Resisted hits deal zero damage; keeping bosses together gives Damage Up when Sawtooth touches Pulse of the Void.',
          summary: true,
          details: [
            'Void Wall and Void Ward swap Ranged Resistance and Magic Resistance mid-fight — watch your damage numbers and swap.',
          ],
        },
        {
          id: 'mucus-bomb-spray',
          name: 'Mucus Bomb & Mucus Spray',
          tell: '3 large green-yellow spread circles (Bomb); untelegraphed close ring on Sawtooth (Spray)',
          categories: ['spread', 'tether', 'debuff'],
          severity: 'high',
          action: 'Spread green circles away from others; free players run through mucus tethers to cleanse Seized.',
          consequence: 'Anyone inside is Seized (cannot move or act for 20s) until every tether on them is cut.',
          summary: true,
          details: ['Cutting a tether frees the victim immediately without needing Esuna.'],
        },
        {
          id: 'sawtooth-feeds',
          name: 'Ambush (Sawtooth Feeds), Unwilling Host & Rootstorm',
          tell: 'Ark Keds spawn with Ambush dirt AoEs (or under players if dead), followed by Rootstorm',
          categories: ['adds', 'aoe', 'debuff', 'enrage'],
          severity: 'lethal',
          action: 'Burn Ark Keds, dodge Ambush dirt circles, and stay clear of Parasite-headed allies (Unwilling Host) for 15s.',
          consequence: 'Devoured players spawn Unwilling Host infection cones; feeding fills Irminsul to 100% growth for lethal Rootstorm enrage.',
          summary: true,
          details: [
            'If Ark Keds die before Ambush finishes, dirt AoEs target random players instead — keep moving out.',
            'Rootstorm expels Devoured players with Unwilling Host; stay away from allies with plant-parasite heads so they cannot cone-infect you.',
          ],
        },
        {
          id: 'white-breath',
          name: 'White Breath',
          tell: 'Wide frontal cone from Sawtooth',
          categories: ['cone', 'cleave'],
          severity: 'moderate',
          action: 'Keep out of Sawtooth’s front cone.',
          summary: false,
        },
        {
          id: 'mean-thrash',
          name: 'Mean Thrash',
          tell: '2.5s rear cone behind Sawtooth',
          categories: ['cone', 'knockback'],
          severity: 'moderate',
          action: 'Move to Sawtooth’s flanks so the rear knockback cone misses.',
          summary: false,
        },
        {
          id: 'pulse-of-the-void',
          name: 'Pulse of the Void',
          tell: 'Circle AoE around Irminsul',
          categories: ['aoe', 'debuff'],
          severity: 'moderate',
          action: 'Step out of Irminsul’s circle to avoid Poison.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'twin-fight',
          name: 'Twin encounter',
          order: 'variable',
          sequence: [
            { mechanic: 'resistances-life-tether', note: 'Watch mid-fight Void Wall / Void Ward swaps' },
            { mechanic: 'white-breath' },
            { mechanic: 'mean-thrash' },
            { mechanic: 'pulse-of-the-void' },
            { mechanic: 'mucus-bomb-spray' },
            { mechanic: 'shockwave-stomp', note: 'Hide behind Irminsul' },
            { mechanic: 'sawtooth-feeds', note: 'Avoid Unwilling Host players after Rootstorm' },
          ],
        },
      ],
    },
    {
      id: 'cuchulainn',
      name: 'Cuchulainn',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Everyone carries permanent Bleeding throughout the fight. Kill Foobars before Beckon feeds them to the boss, pop Black Phlegm orbs, and climb the four raised corner platforms for Bile Below and Pestilence.',
      mechanics: [
        {
          id: 'bile-below',
          name: 'Bile Below',
          tell: 'Lower floor turns green immediately after the 2nd Foobar wave',
          categories: ['arena', 'aoe'],
          severity: 'lethal',
          action: 'Climb onto any of the four raised corner platforms immediately.',
          consequence: 'Instant-kill to everyone left on the lower floor.',
          summary: true,
        },
        {
          id: 'black-lung',
          name: 'Black Lung & Permanent Bleeding',
          tell: 'Permanent Bleeding active from pull; Black Lung spawns 8 Black Phlegm orbs + another stack',
          categories: ['tower', 'debuff'],
          severity: 'high',
          action: 'Healers manage steady permanent Bleeding; players touch every Black Phlegm orb (Corruption) to pop them safely.',
          consequence: 'Unpopped orbs cast Grand Corruption: raidwide damage, Bind, Out of the Action, and Magic Vulnerability Up.',
          summary: true,
          details: [
            'Everyone carries uncleansable permanent Bleeding throughout the fight; Gyrtowers and Black Lung add stacks.',
            'Popping an orb triggers Corruption (moderate 5y damage), so don’t soak multiple orbs at low HP.',
          ],
        },
        {
          id: 'pestilence',
          name: 'Pestilence',
          tell: 'Cast bar after Void Pact / Foobars',
          categories: ['raidwide', 'arena'],
          severity: 'lethal',
          action: 'Move onto any of the four raised platforms to cut the raidwide vomit damage.',
          consequence: 'Heavy (lethal if a Foobar was Devoured) damage to anyone left on the main floor.',
          summary: true,
        },
        {
          id: 'void-pact-devour',
          name: 'Void Pact (Planar Fissures), Beckon & Expel',
          tell: 'Planar Fissures over platforms spawn Foobars; Cuchulainn aims a Beckon cone at an add',
          categories: ['adds', 'cone'],
          severity: 'high',
          action: 'Burn Foobars fast and stay out of the Beckon cone (players Devoured get ejected behind via Expel).',
          consequence: 'Devoured Foobars empower Pestilence to lethal damage; Devoured players take Expel + Terror.',
          summary: true,
          details: [
            'Cuchulainn puts up Physical Stoneskin and Magical Stoneskin during Void Pact — focus Foobars while Planar Fissures stay active.',
          ],
        },
        {
          id: 'corrosive-bile',
          name: 'Corrosive Bile',
          tell: 'Cast bar (no ground telegraph) in front of Cuchulainn',
          categories: ['cone', 'cleave', 'debuff'],
          severity: 'high',
          action: 'Get behind Cuchulainn as soon as he casts; the bile lingers and stacks Poison every second.',
          consequence: 'Heavy ticking cone damage plus stacking Poison.',
          summary: true,
        },
        {
          id: 'idol-of-impurity',
          name: 'Idol of Impurity',
          tell: '4 Gyrtower adds spawn in the arena',
          categories: ['adds', 'debuff'],
          severity: 'moderate',
          action: 'Kill all four Gyrtowers quickly to stop the extra Bleeding stacks.',
          summary: false,
        },
        {
          id: 'flailing-tentacles',
          name: 'Flailing Tentacles',
          tell: 'Lifts 4 tentacles before slamming diagonals relative to facing',
          categories: ['line', 'debuff'],
          severity: 'moderate',
          action: 'Stand in the cardinal gaps relative to Cuchulainn to avoid Concussion.',
          summary: false,
        },
        {
          id: 'malaise-bile-bombardment',
          name: 'Malaise & Bile Bombardment',
          tell: 'Targeted 8y circle AoEs under players dropping lingering poison puddles',
          categories: ['aoe', 'puddle'],
          severity: 'moderate',
          action: 'Bait Bile Bombardment off the 4 raised corner platforms and step out of the poison puddles.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'main',
          name: 'Main & platform cycles',
          order: 'variable',
          sequence: [
            { mechanic: 'corrosive-bile' },
            { mechanic: 'malaise-bile-bombardment', note: 'Keep poison puddles off the 4 corner platforms' },
            { mechanic: 'flailing-tentacles' },
            { mechanic: 'idol-of-impurity' },
            { mechanic: 'void-pact-devour', note: '2 waves of Foobar adds' },
            { mechanic: 'bile-below', note: 'Instant-kill floor after 2nd Foobar wave' },
            { mechanic: 'pestilence', note: 'Stand on raised platforms' },
            { mechanic: 'black-lung', note: 'Pop all 8 Black Phlegm orbs' },
          ],
        },
      ],
    },
    {
      id: 'echidna',
      name: 'Echidna',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Final boss. Watch for Abyssal Reaper on the cast bar, turn away for Petrifaction, and have each alliance tank pull one of the three split adds (Provoke does not work).',
      mechanics: [
        {
          id: 'petrifaction',
          name: 'Petrifaction',
          tell: 'Cast bar + gaze eye marker',
          categories: ['gaze', 'debuff'],
          severity: 'high',
          action: 'Look away from Echidna before the cast finishes.',
          consequence: 'Petrification plus a Vulnerability Up stack.',
          summary: true,
        },
        {
          id: 'add-phase-split',
          name: 'Tri-Split Adds (Sinister & Dexter)',
          tell: 'Echidna separates into Echidna (Tank A), Sinister (Tank B), and Dexter (Tank C)',
          categories: ['adds', 'tether'],
          severity: 'high',
          action: 'Tanks pull each add far apart to break tethers; note all three ignore Provoke.',
          consequence: 'Close adds tether and stack Vulnerability Down; Serpentine Strike hits nearby players with Magic Vulnerability Up.',
          summary: true,
          details: [
            'Echidna auto-aggros Party A’s tank, Sinister targets Party B’s tank, and Dexter targets Party C’s tank.',
            'Step slightly out when Sinister or Dexter winds up Serpentine Strike.',
          ],
        },
        {
          id: 'demonic-descent',
          name: 'Demonic Descent & Bloody Harvest',
          tell: 'Echidna jumps away for either Demonic Descent (stack) or Bloody Harvest (12y ground circles)',
          categories: ['stack', 'aoe'],
          severity: 'high',
          action: 'Stack tight on Demonic Descent; dodge out of all Bloody Harvest 12y circles to avoid Vulnerability Up.',
          consequence: 'Split stack kills solo victims; Bloody Harvest hits apply Vulnerability Up.',
          summary: true,
        },
        {
          id: 'abyssal-reaper',
          name: 'Abyssal Reaper',
          tell: 'Cast bar only (no ground telegraph)',
          categories: ['aoe', 'knockback', 'debuff'],
          severity: 'high',
          action: 'Step out of melee range as soon as you see Abyssal Reaper casting.',
          consequence: 'Circular knockback plus Vulnerability Up.',
          summary: true,
        },
        {
          id: 'sickle-slash',
          name: 'Sickle Slash',
          tell: 'Twin wide rectangles flanking Echidna’s left and right',
          categories: ['line', 'cleave'],
          severity: 'moderate',
          action: 'Move into the narrow centre lane directly in front or behind Echidna.',
          summary: true,
        },
        {
          id: 'sickle-strike',
          name: 'Sickle Strike',
          tell: 'Tankbuster cast bar',
          categories: ['tankbuster'],
          severity: 'moderate',
          action: 'Main tank mitigates; healers spot-heal.',
          summary: false,
        },
        {
          id: 'gehenna',
          name: 'Gehenna',
          tell: 'Reforms after all 3 split adds die (or wipe enrage if Tri-Split stalls)',
          categories: ['raidwide', 'enrage'],
          severity: 'lethal',
          action: 'Burn Echidna, Sinister, and Dexter promptly, then group up for Gehenna raidwide heals.',
          consequence: 'Failing to defeat the three split adds in time wipes the raid with Gehenna.',
          summary: true,
        },
        {
          id: 'nemesis-burst',
          name: 'Nemesis Burst',
          tell: 'Instant 6y point-blank circle knockback in Phase 2 (often follows Abyssal Reaper)',
          categories: ['aoe', 'knockback'],
          severity: 'moderate',
          action: 'Step just outside 6y melee range or use knockback immunity when active.',
          summary: false,
        },
        {
          id: 'flame-wreath',
          name: 'Flame Wreath',
          tell: '6s 18y fire circle cast on top aggro during/after split phase',
          categories: ['aoe', 'puddle'],
          severity: 'moderate',
          action: 'Stun Flame Wreath if possible, or have the tank bait it near an edge and pull Echidna out of the burning puddle.',
          summary: false,
        },
        {
          id: 'bloodguards',
          name: 'Bloodguards & Deathstrike',
          tell: 'Pair of Bloodguard adds spawn and cast 3s 60y Deathstrike lines',
          categories: ['adds', 'line'],
          severity: 'low',
          action: 'Off-tanks face both Bloodguards outward while everyone sidesteps Deathstrike lines and burns them down.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'sickle-strike' },
            { mechanic: 'sickle-slash' },
            { mechanic: 'abyssal-reaper', note: 'Watch cast bar — no ground AoE' },
            { mechanic: 'demonic-descent' },
            { mechanic: 'petrifaction' },
          ],
        },
        {
          id: 'adds',
          name: 'Split add phase',
          trigger: 'Mid-fight separation',
          order: 'fixed',
          sequence: [
            { mechanic: 'add-phase-split', note: 'Separate Echidna (A), Sinister (B), Dexter (C)' },
            { mechanic: 'flame-wreath' },
            { mechanic: 'gehenna', note: 'Raidwide once all three adds fall (or wipe enrage)' },
          ],
        },
        {
          id: 'p2',
          name: 'Reformed phase',
          order: 'variable',
          sequence: [
            { mechanic: 'bloodguards' },
            { mechanic: 'abyssal-reaper' },
            { mechanic: 'nemesis-burst' },
            { mechanic: 'petrifaction' },
            { mechanic: 'demonic-descent' },
          ],
        },
      ],
    },
  ],
  sources: [SRC, AK, FN, XIV, ...voidArkInterludeSources],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes: 'Researched from Console Games Wiki, Akurosia, Fandom, and XIVAPI v2; independently audited boss movesets. The Forward Port Ventilator is approved by the maintainer, with pending coverage for Poison Dust, Venom Puff, Wallop and Clearout.',
  },
};

const withRoleTips = withTips(guide, {
  'cetus/hydrocannon': {
    tank: 'Keep Cetus aimed away from the alliance — Hydrocannon fires instantaneously.',
    healer: 'Watch for sudden MT damage spikes from Hydrocannon + autos.',
  },
  'cetus/hydrocore': {
    dps: 'Outside: kill the 4 Hydrospheres before swapping. Inside: burn Hydrocore before Throttle kills you.',
    tank: 'Hold any Hybodus / Hydrocore aggro inside or on the deck.',
  },
  'cetus/symbiosis-hydrobomb': {
    tank: 'Pick up the 3 Hybodus adds cleanly away from the kited Hydrobombs.',
  },
  'irminsul-sawtooth/resistances-life-tether': {
    tank: 'Hold Sawtooth and Irminsul apart so Sawtooth avoids Pulse of the Void Damage Up stacks.',
    dps: 'Check Ranged vs Magic Resistance at pull and swap targets whenever Void Wall / Void Ward swaps them.',
    healer: 'Casters/healers must switch targets if their boss gains Magic Resistance.',
  },
  'irminsul-sawtooth/mucus-bomb-spray': {
    healer: 'Priority goes to breaking tethers with your feet, not Esuna.',
  },
  'cuchulainn/corrosive-bile': {
    tank: 'Wait out Corrosive Bile from the flank once Cuchulainn locks facing.',
  },
  'cuchulainn/flailing-tentacles': {
    healer: 'Esuna the Concussion DoT from anyone clipped by a tentacle line.',
  },
  'echidna/add-phase-split': {
    tank: 'Alliance A tank holds Echidna, B takes Sinister, C takes Dexter — Provoke fails, so pull them apart immediately.',
    healer: 'Shield tanks while adds are close and top up any Magic Vulnerability Up from Serpentine Strike.',
  },
  'echidna/sickle-strike': {
    tank: 'Use a cooldown for Sickle Strike.',
    healer: 'Top up the main tank after Sickle Strike.',
  },
  'echidna/flame-wreath': {
    tank: 'Stun Flame Wreath if possible, or pull Echidna clear of the burning puddle.',
  },
  'echidna/bloodguards': {
    tank: 'Pick up both Bloodguard minions and face their Deathstrike lines outward.',
  },
});

export const voidArk: Guide = withVisuals(withRoleTips, {
  'cetus/electric-whorl': electricWhorl,
  'cetus/expulsion': expulsion,
  'cetus/hydrocore': hydrocore,
  'cetus/symbiosis-hydrobomb': symbiosisHydrobomb,
  'cetus/immersion': immersion,
  'cetus/body-slam': bodySlam,
  'cetus/electric-swipe': electricSwipe,
  'cetus/hydrocannon': hydrocannon,
  'irminsul-sawtooth/shockwave-stomp': shockwaveStomp,
  'irminsul-sawtooth/resistances-life-tether': resistancesLifeTether,
  'irminsul-sawtooth/mucus-bomb-spray': mucusBombSpray,
  'irminsul-sawtooth/sawtooth-feeds': sawtoothFeeds,
  'irminsul-sawtooth/white-breath': whiteBreath,
  'irminsul-sawtooth/mean-thrash': meanThrash,
  'irminsul-sawtooth/pulse-of-the-void': pulseOfTheVoid,
  'cuchulainn/bile-below': bileBelow,
  'cuchulainn/black-lung': blackLung,
  'cuchulainn/pestilence': pestilence,
  'cuchulainn/void-pact-devour': voidPactDevour,
  'cuchulainn/corrosive-bile': corrosiveBile,
  'cuchulainn/idol-of-impurity': idolOfImpurity,
  'cuchulainn/flailing-tentacles': flailingTentacles,
  'cuchulainn/malaise-bile-bombardment': malaiseBileBombardment,
  'echidna/petrifaction': petrifaction,
  'echidna/add-phase-split': addPhaseSplit,
  'echidna/demonic-descent': demonicDescent,
  'echidna/abyssal-reaper': abyssalReaper,
  'echidna/sickle-slash': sickleSlash,
  'echidna/sickle-strike': sickleStrike,
  'echidna/gehenna': gehenna,
  'echidna/nemesis-burst': nemesisBurst,
  'echidna/flame-wreath': flameWreath,
  'echidna/bloodguards': bloodguards,
});
