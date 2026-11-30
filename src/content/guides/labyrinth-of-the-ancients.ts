import { addsAppear, cluster, FULL_PARTY, players, staging } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { ALLIANCE_NOTE, hideBehindCover } from './crystal-tower-visuals';
import { withVisuals } from './shared';

const researchedOn = '2026-11-30';
const stagingSpots = staging(FULL_PARTY);
const pad: Vec = [0, 15];
const padGroup = ['t2', 'h1', 'h2', 'd4'];
const padSpots = cluster(4, pad, 7);

const atomosLanes: DiagramDef = {
  arena: { shape: 'square', noCompass: true },
  steps: [
    { caption: 'Atomos: one party enters each lane' },
    { caption: 'Four hold this pad while four attack Atomos', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -31], facing: 180 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => {
      const assignment = padGroup.indexOf(id);
      const start: Vec = [-24 + (i % 4) * 16, 42 + (i >= 4 ? -10 : 0)];
      const attack: Vec = [-18 + i * 5, -16 + (i % 2) * 10];
      return [id, [start, assignment >= 0 ? padSpots[assignment]! : attack]];
    }))),
  ],
  effects: [
    { kind: 'tower', at: [0, 15], r: 14, tone: 'warn', steps: [0, 0] },
    { kind: 'puddle', at: [0, 15], r: 14, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [19, 13], to: [19, -18], steps: [1, 1] },
  ],
  alt: 'Each party takes one of the three lanes. Four players stand on the pad to make another lane’s Atomos vulnerable while the other four attack their own Atomos.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} One lane shown. Lane and pad sizes are schematic.`,
};

// The three pads are west, south and east. Sizes are enlarged for readability.
const flarePads: Vec[] = [[-34, 0], [0, 34], [34, 0]];
const flareSafeSpots = cluster(8, flarePads[1]!, 11);
const ancientFlare: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Ancient Flare: Phlegethon casts from the centre' },
    { caption: 'Return to your pad and stay beyond the barrier', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
      id, [stagingSpots[id]!, flareSafeSpots[i]!],
    ]))),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 21, tone: 'fire', resolve: 1 },
    ...flarePads.map((at) => ({ kind: 'tower' as const, at, r: 13, tone: 'safe' as const, resolve: 1 })),
    { kind: 'arrow', from: [14, 10], to: [13, 31], steps: [1, 1] },
  ],
  alt: 'When Phlegethon moves to the centre and casts Ancient Flare, all three parties return to their assigned outer platforms. Stay on your pad past the barrier until the cast resolves.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} The middle party is illustrated. Platform and barrier sizes are schematic.`,
};

const base: Guide = {
  dutyId: 'labyrinth-of-the-ancients',
  difficulty: 'normal',
  encounters: [
    {
      id: 'bone-dragon',
      name: 'Bone Dragon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Stay on raised ground and take down the skeletons when they revive and run for the dragon.',
      mechanics: [
        {
          id: 'platinals', name: 'Platinals', tell: 'Skeletons rise when Bone Dragon falls and run towards its body.',
          categories: ['adds', 'raidwide'], severity: 'high', summary: true,
          action: 'Kill the revived Platinals before they reach Bone Dragon. Use the raised paths to avoid the poison.',
          consequence: 'Each Platinal that reaches the dragon damages the whole raid. Several reaching it together can wipe the alliance.',
          roles: { tank: 'Separate the skeletons before they die so they do not rush the boss together.', healer: 'Prepare raid healing if several skeletons get through.', dps: 'Switch to the skeletons as soon as they revive.' },
          details: ['Bone Dragon revives twice. After the second revival, finish the boss.', 'Tank placement varies by data centre. Follow your group’s pull and keep the skeletons separated.'],
        },
      ],
      phases: [{ id: 'revivals', name: 'First two falls', order: 'fixed', sequence: [{ mechanic: 'platinals' }] }],
    },
    {
      id: 'atomos',
      name: 'Atomos',
      subtitle: 'Walk of Lament',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Check your party letter before entering. A usually takes the left lane, B the middle and C the right.',
      mechanics: [
        {
          id: 'platforms', name: 'Atomos platforms', tell: 'Three lanes each have an Atomos and a round platform near the entrance.',
          categories: ['arena', 'adds'], severity: 'lethal', summary: true,
          action: 'Keep four players on each lane’s pad. The other four attack their lane’s Atomos when its barrier drops.',
          consequence: 'A vacant pad leaves another lane’s Atomos invulnerable. A sealed lane with too few players can trigger a wipe.',
          roles: { tank: 'Pick up the adds and bring them within range of players on your pad.' },
          details: ['Wait for all three parties to arrive before crossing the start line.', 'A common split leaves healers and ranged players on the pad so melee can reach Atomos. Follow the group and keep the pad lit.'],
        },
      ],
      phases: [{
        id: 'three-lanes', name: 'Three lanes', order: 'fixed',
        sequence: [{ mechanic: 'platforms', note: 'Hold the pad while the other lanes still have targets.' }],
      }],
    },
    {
      id: 'thanatos',
      name: 'Thanatos',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Astral Realignment lets your party hit the boss. While waiting for the buff, protect the Magic Pots.',
      mechanics: [
        {
          id: 'astral-realignment', name: 'Astral Realignment', tell: 'A Magic Pot sends green beams to one party. Party A receives the first buff.',
          categories: ['debuff', 'adds'], severity: 'high', summary: true,
          action: 'Hit Thanatos while you have Astral Realignment. Otherwise, kill the adds attacking Magic Pots.',
          consequence: 'You cannot hurt Thanatos without the buff. If all Magic Pots die, the alliance loses its way to damage him.',
          roles: { tank: 'While unbuffed, intercept adds near the pots.', healer: 'Heal threatened Magic Pots on slower pulls.' },
          details: ['Wait for Party A to reach the room before pulling. Later parties can get the buff from the remaining pots if the fight lasts longer.'],
        },
      ],
      phases: [{
        id: 'pot-rotation', name: 'Magic Pot rotation', order: 'fixed',
        sequence: [{ mechanic: 'astral-realignment', note: 'Party A starts on Thanatos. Swap jobs when the buff moves to another party.' }],
      }],
    },
    {
      id: 'allagan-bomb',
      name: 'Allagan Bomb',
      subtitle: 'Walk of Fire',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Split across the three Vassagos. Kill the central Allagan Bomb after all three Vassagos fall.',
      mechanics: [
        {
          id: 'vassago', name: 'Vassagos, Allagan Napalm & Allagan Balloons', tell: 'Three sword-wielding Vassagos surround an Allagan Bomb. Smaller bombs spawn during the fight.',
          categories: ['adds', 'cleave'], severity: 'lethal', summary: true,
          action: 'Kill Allagan Napalm first, then Balloons before they reach the centre. Return to your party’s Vassago afterward.',
          consequence: 'Bomb adds reaching the centre make the Allagan Bomb grow toward a raid-wiping explosion.',
          roles: { tank: 'Pick up one Vassago per party and face its cleave away from the group.', dps: 'Switch to the small bombs as soon as they spawn.' },
          details: ['The usual split is A left, B north and C right. Follow your party and any waymarks.'],
        },
      ],
      phases: [{
        id: 'bomb-interception', name: 'Three Vassagos', order: 'variable',
        sequence: [{ mechanic: 'vassago' }, { note: 'Once all three Vassagos fall, finish the Allagan Bomb.' }],
      }],
    },
    {
      id: 'king-behemoth',
      name: 'King Behemoth',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Drop comets outside the boss ring, keep them intact and hide behind one for Ecliptic Meteor.',
      mechanics: [
        {
          id: 'ecliptic-meteor', name: 'Ecliptic Meteor', tell: 'King Behemoth rears up and starts a long cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Put an intact comet between you and King Behemoth before the cast ends.',
          consequence: 'Ecliptic Meteor kills exposed players.',
          details: ['Use a comet outside the boss’s targeting ring. Stay on the side of the comet farthest from King Behemoth.'],
        },
        {
          id: 'comet', name: 'Comet', tell: 'A green marker appears over a player.',
          categories: ['arena'], severity: 'high', summary: true,
          action: 'If marked, move just outside King Behemoth’s targeting ring and drop your comet there.',
          consequence: 'A comet under the boss cannot shield players from Ecliptic Meteor.',
        },
        {
          id: 'iron-giant', name: 'Iron Giant', tell: 'An Iron Giant appears near the edge of the arena.',
          categories: ['adds', 'cleave'], severity: 'high', summary: true,
          action: 'Kill the Iron Giant before its cleaves destroy your comets.',
          roles: { tank: 'A tank free of the boss should pick up the giant and face it away from players and comets.', dps: 'Switch to the Iron Giant while the tank turns it away.' },
        },
      ],
      phases: [{
        id: 'comet-cycle', name: 'Comet cycle', order: 'variable',
        sequence: [{ mechanic: 'iron-giant' }, { mechanic: 'comet' }, { mechanic: 'ecliptic-meteor', note: 'Use the comets already on the floor.' }],
      }],
    },
    {
      id: 'phlegethon',
      name: 'Phlegethon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Find your party’s outer pad before the pull. Return there whenever Phlegethon runs to the centre for Ancient Flare.',
      mechanics: [
        {
          id: 'ancient-flare', name: 'Ancient Flare', tell: 'The outer pads are uncovered and Phlegethon moves to the centre to cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Run to your party’s outer pad as soon as the cast starts. Stay behind the barrier until the blast resolves.',
          consequence: 'Insufficient players on any pad prevents the barrier from forming. The blast kills players still inside.',
          details: ['The usual split is A left, B middle and C right. Follow any waymarks.', 'Ancient Flare can happen again near the end. Return to the pad every time.'],
        },
        {
          id: 'iron-claws', name: 'Iron Claws', tell: 'An Iron Claws add appears and grabs a nearby player.',
          categories: ['adds'], severity: 'high', summary: true,
          action: 'Kill Iron Claws immediately to release the grabbed player, especially before Ancient Flare.',
          consequence: 'The trapped player cannot run to safety while grabbed.',
        },
      ],
      phases: [{
        id: 'flare-cycle', name: 'Ancient Flare cycle', order: 'variable',
        sequence: [{ mechanic: 'iron-claws' }, { mechanic: 'ancient-flare' }, { note: 'Defeat the Iron Giants at the pads after the blast, then return to the boss.' }],
      }],
    },
  ],
  sources: [
    { title: 'The Lodestone — The Labyrinth of the Ancients', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d9f4e986d0e/', supports: 'Official duty name, level, entry item level and party size.', accessed: researchedOn },
    { title: 'Salendrak — Labyrinth of the Ancients full run', url: 'https://www.youtube.com/watch?v=PMZf9pfXImU', supports: 'Matchmade fight examples and commentary for the lane split, comet cover and Ancient Flare.', accessed: researchedOn },
    { title: 'Console Games Wiki — The Labyrinth of the Ancients', url: 'https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients', supports: 'Encounter order, mechanic cues, add priorities and alliance assignments.', accessed: researchedOn },
    { title: 'Gamer Escape — Labyrinth of the Ancients', url: 'https://ffxiv.gamerescape.com/wiki/Labyrinth_of_the_Ancients', supports: 'Cross-check for Atomos pad occupancy, meteor cover and Phlegethon’s platforms.', accessed: researchedOn },
  ],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: 'Summary and Detailed coverage are partial: see the moveset inventory (src/content/movesets/) for uncovered mechanics. Patch-specific gameplay validation is pending.',
  },
};

export const labyrinthOfTheAncients = withVisuals(base, {
  platinals: addsAppear({
    // Skeleton placement and spacing vary with tank positioning.
    adds: [
      { id: 'platinal-left', label: 'Platinal', pos: [[-36, 8], [-23, 4]] },
      { id: 'platinal-right', label: 'Platinal', pos: [[33, 16], [22, 10]] },
    ],
    moves: { d1: [-21, 12], d2: [-21, -5], d3: [21, 1], d4: [24, 19] },
    captions: ['Platinals revive and rush Bone Dragon', 'Switch to the skeletons and stop them reaching the boss'],
    alt: 'When the dragon falls, Platinals revive and rush its body. Kill them before they reach it to prevent repeated alliance-wide hits.',
    note: `${ALLIANCE_NOTE} Skeleton count and routes illustrative.`,
  }),
  platforms: atomosLanes,
  'astral-realignment': {
    arena: { shape: 'circle' },
    steps: [
      { caption: 'Astral Realignment: a Magic Pot links to your party' },
      { caption: 'Attack Thanatos while your party has the buff', duration: 2400 },
    ],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      { kind: 'add', id: 'pot', label: 'Magic Pot', pos: [-33, -12] },
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }) => {
        const start = stagingSpots[id]!;
        const end: Vec = [start[0] * 0.8, start[1] * 0.8];
        return [id, [start, end]];
      }))),
    ],
    effects: FULL_PARTY.map(({ id }) => ({ kind: 'tether', from: 'pot', to: id, tone: 'safe', steps: [0, 0] })),
    alt: 'A Magic Pot grants Astral Realignment to a party. The buffed party can damage Thanatos. The other parties can defend the pots.',
    keyStep: 1,
    note: `${ALLIANCE_NOTE} The party with Astral Realignment is shown.`,
  },
  vassago: addsAppear({
    // One of the three party sectors is represented around the central Bomb.
    bossAt: [0, -23],
    adds: [
      { id: 'vassago', label: 'Vassago', pos: [-20, 16] },
      { id: 'napalm', label: 'Napalm', pos: [[31, 17], [22, 6]] },
      { id: 'balloon', label: 'Balloon', pos: [[18, 33], [12, 22]] },
    ],
    moves: { t1: [-30, 17], d1: [19, 16], d2: [30, 6], d3: [16, 3], d4: [27, -3] },
    captions: ['Napalm and Balloons head toward the Allagan Bomb', 'Kill Napalm first, then Balloons, then Vassago'],
    alt: 'Each party keeps a Vassago away from the others. DPS switch to Allagan Napalm and then Allagan Balloons before they reach the central Bomb.',
    note: `${ALLIANCE_NOTE} One Vassago sector shown. Add routes illustrative.`,
  }),
  'ecliptic-meteor': hideBehindCover(
    ['Ecliptic Meteor: King Behemoth rears up', 'Put an intact comet between you and the boss'],
    'comet',
    'King Behemoth casts Ecliptic Meteor. Hide directly behind an intact comet outside his targeting ring so the comet blocks the hit.',
  ),
  comet: {
    arena: { shape: 'circle' },
    steps: [{ caption: 'Comet: green marker on a player' }, { caption: 'Drop the comet outside the boss’s targeting ring' }],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      ...players(FULL_PARTY, { ...stagingSpots, d2: [[0, 11], [0, 30]] }),
    ],
    effects: [
      { kind: 'puddle', at: [0, 0], r: 11, tone: 'neutral' },
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 0] },
      { kind: 'arrow', from: [0, 14], to: [0, 25], steps: [1, 1] },
      { kind: 'puddle', at: [0, 30], r: 6, tone: 'neutral', steps: [1, 1], resolve: 1 },
    ],
    alt: 'A green marker targets a player for Comet. That player leaves the boss’s targeting ring before the comet lands so others can use it as cover.',
    keyStep: 1,
    note: ALLIANCE_NOTE,
  },
  'iron-giant': addsAppear({
    adds: [{ id: 'giant', label: 'Iron Giant', pos: [[32, -17], [35, -9]] }],
    moves: { t2: [43, -8], d1: [30, -20], d2: [25, -12], d3: [27, 1] },
    extra: [{ kind: 'puddle', at: [0, 33], r: 6, tone: 'neutral' }],
    captions: ['Iron Giant: an add approaches the comets', 'Turn the giant away from comets and kill it'],
    alt: 'A free tank intercepts the Iron Giant and faces it outwards. DPS kill it before its cleaves can destroy a comet.',
    note: ALLIANCE_NOTE,
  }),
  'ancient-flare': ancientFlare,
  'iron-claws': addsAppear({
    adds: [{ id: 'claws', label: 'Iron Claws', pos: [27, 13] }],
    moves: { d2: [18, 13], d3: [22, 23], d4: [32, 22] },
    tethers: [['claws', 'h1']],
    captions: ['Iron Claws grab and stun a nearby player', 'Kill the claws to free the player'],
    alt: 'An Iron Claws add grabs a nearby player. Switch to the claw and kill it so the grabbed player can move again.',
    note: ALLIANCE_NOTE,
  }),
});
