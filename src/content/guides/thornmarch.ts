import {
  FULL_PARTY,
  addsAppear,
  chased,
  frontalCone,
  inOrOut,
  lineAt,
  players,
  raidwide,
  ring,
  soakTowers,
  spreadOut,
  staging,
  tankbuster,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-11-30';

const CW_SRC = {
  title: 'Console Games Wiki — Thornmarch (Hard)',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Thornmarch_(Hard)',
  supports: 'Post-Patch 6.2 Phase 1 Mogglesguard waves and Phase 2 Good King’s Decree sequence.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Thornmarch (Hard) combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/arr/thornmarch-hard.html',
  supports: 'Action IDs, enemy list, Rhythmetic Fever, Toxicosis, and Vulnerability Up.',
  accessed: ACCESSED,
};

const TH_SRC = {
  title: 'Thonky — Thornmarch (Hard) Trial Guide',
  url: 'https://www.thonky.com/final-fantasy-xiv/duties/thornmarch-hard',
  supports: 'Phase 1 waves, dual Mog Stone IV stack markers, Pom Stone III, and Moogle-Go-Round.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action and Status sheets',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=29188,29192,29193,29194,29195,29196,29199,29201,29202,29204,29206,29207,29208,29209,29210,29212,29213,29214,29215,29216,29217,29619&fields=Name,Cast100ms,EffectRange,CastType,XAxisModifier,Omen',
  supports: 'Verified English spellings, cast times, effect ranges, Omen shapes, and dispel flags.',
  accessed: ACCESSED,
};

// ─────────────────────────── Diagrams ───────────────────────────

const twinPomMeteor: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Twin Pom Meteor: shared tank stack marker on MT', duration: 1900 },
    { caption: 'Both tanks stack north; everyone else stays clear', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(
        Object.entries(staging(FULL_PARTY)).map(([id, p]) => [id, [p, p]]),
      ),
      t1: [
        [0, -13],
        [-3, -15],
      ],
      t2: [
        [14, -6],
        [3, -15],
      ],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, -15], r: 9, tone: 'fire', resolve: 1 },
    { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1 },
    { kind: 'marker', marker: 'stack', on: 't2', resolve: 1, r: 7 },
    { kind: 'arrow', from: [14, -6], to: [5, -13], steps: [0, 1] },
  ],
  alt: 'Good King Moggle Mog XII places a shared tankbuster stack marker on a tank. Both tanks stack together north with mitigation while healers and DPS stay behind the boss.',
  keyStep: 1,
};

const pomMeteor = soakTowers({
  towers: [
    { at: [22, -12], r: 6 },
    { at: [20, 18], r: 6 },
    { at: [-20, 18], r: 6 },
    { at: [-22, -12], r: 6 },
  ],
  assign: { t2: 0, h1: 1, d3: 2, d4: 3 },
  bossAt: [0, -26],
  captions: [
    'Pom Meteor: four moogle-head towers appear',
    'One player stands in each tower to soak it',
  ],
  alt: 'Four Pom Meteor circles spawn around the arena. At least one player must stand inside each circle before the falling moogle heads hit to prevent Big Explosion raidwide damage.',
  note: 'Tower positions illustrative.',
});

const moogleGoRound: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Moogle-Go-Round: three large overlapping circles telegraph', duration: 1900 },
    { caption: 'Wait south while the King’s north circle fires first', duration: 2300 },
    { caption: 'Move north into the cleared space before the others hit', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    { kind: 'add', id: 'kupdi', pos: [-22, 4], label: 'Kupdi Koop', size: 3.6 },
    { kind: 'add', id: 'kupta', pos: [22, 4], label: 'Kupta Kapa', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -2], [-5, 20], [-5, -24]],
      t2: [[8, 4], [5, 20], [5, -24]],
      h1: [[-10, 14], [-10, 25], [-10, -29]],
      h2: [[10, 14], [10, 25], [10, -29]],
      d1: [[-4, 18], [-4, 30], [-4, -34]],
      d2: [[4, 18], [4, 30], [4, -34]],
      d3: [[-15, 22], [-15, 28], [-15, -25]],
      d4: [[15, 22], [15, 28], [15, -25]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 25, resolve: 1, steps: [0, 2] },
    { kind: 'circle', at: 'kupdi', r: 25, resolve: 2, steps: [0, 2] },
    { kind: 'circle', at: 'kupta', r: 25, resolve: 2, steps: [0, 2] },
    { kind: 'arrow', from: [0, 20], to: [0, -18], steps: [1, 2] },
  ],
  alt: 'Three overlapping Moogle-Go-Round circles cover the arena in sequence. Stand inside a later circle while the first one goes off, then step into the resolved area before the remaining circles detonate.',
  keyStep: 2,
  note: 'Circle positions and order illustrative.',
};

const pomStoneIII: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Pom Stone III: center circle + outer ring telegraph first', duration: 1900 },
    { caption: 'Wait in the middle safe ring as center and outer hit', duration: 2300 },
    { caption: 'Move into the center before the middle ring explodes', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34], facing: 180 },
    { kind: 'add', id: 'kupli', pos: [18, -32], label: 'Kupli Kipp', size: 3.4 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [
          m.id,
          [
            ring(FULL_PARTY.length, 23, 20)[i]!,
            ring(FULL_PARTY.length, 23, 20)[i]!,
            ring(FULL_PARTY.length, 7, 0)[i]!,
          ],
        ]),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 14, resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: [0, 0], inner: 33, outer: 52, resolve: 1, steps: [0, 1] },
    { kind: 'donut', at: [0, 0], inner: 14, outer: 33, resolve: 2, steps: [0, 2] },
    { kind: 'arrow', from: [0, 23], to: [0, 8], steps: [1, 2] },
  ],
  alt: 'Pom Stone III hits the center and outer edge first, then the middle ring. Wait in the middle ring while the center and outer ring explode, then move immediately into the center.',
  keyStep: 2,
};

const moggledayNightFever: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Moggleday Night Fever: wide 120° cone aimed at party', duration: 1900 },
    { caption: 'Move behind or to the far sides to avoid dancing', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -4], facing: 180 },
    { kind: 'add', id: 'puksi', pos: [0, -24], label: 'Puksi Piko', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [-22, -30]],
      t2: [[14, -6], [22, -30]],
      h1: [[-16, 12], [-34, -18]],
      h2: [[16, 12], [34, -18]],
      d1: [[-8, 18], [-28, -26]],
      d2: [[8, 18], [28, -26]],
      d3: [[-18, 22], [-38, -26]],
      d4: [[18, 22], [38, -26]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'puksi', dir: 180, angle: 120, r: 46, resolve: 1 }],
  alt: 'Puksi Piko aims Moggleday Night Fever, a wide 120-degree cone, at a random player. Step outside the cone to avoid Rhythmetic Fever, an un-Esuna-able dancing DoT.',
  keyStep: 1,
};

const mogStoneIV: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Mog Stone IV: two stack markers appear simultaneously', duration: 1900 },
    { caption: 'Split into two separate stacks of four players', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[-12, -16], [-23, 12]],
      h1: [[-18, 14], [-20, 16]],
      d1: [[-4, 18], [-17, 12]],
      d3: [[-24, 6], [-20, 20]],
      t2: [[12, -16], [23, 12]],
      h2: [[18, 14], [20, 16]],
      d2: [[4, 18], [17, 12]],
      d4: [[24, 6], [20, 20]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h1', resolve: 1, r: 7 },
    { kind: 'marker', marker: 'stack', on: 'd2', resolve: 1, r: 7 },
  ],
  alt: 'Mog Stone IV marks two random players with stack markers at the same time. The two marked players separate and the rest of the party splits evenly between both stacks.',
  keyStep: 1,
};

const mograinOfDeath = spreadOut({
  r: 8,
  captions: [
    'Mograin of Death: spread markers follow every player',
    'Spread apart so your circles do not overlap',
  ],
  alt: 'Mograin of Death places chasing circle AoE markers on players. Spread around the arena so the circles do not overlap allies.',
});

const mogComet = chased({
  target: 'd3',
  r: 7,
  captions: [
    'Mog Comet: chasing circles lock onto random players',
    'Run away from the group as comets follow you',
    'Keep moving until the last comet lands',
  ],
  alt: 'Mog Comet targets random players with a series of chasing circle AoEs. Keep moving along the edge away from teammates until the sequence ends.',
});

const mogCreation = lineAt({
  target: 'h2',
  width: 10,
  captions: [
    'Mog Creation: line AoE targets a random player',
    'Sidestep out of the line before it fires',
  ],
  alt: 'Good King Moggle Mog XII aims Mog Creation, a straight-line AoE, at a random player immediately after Mog Stone IV. Sidestep out of the line.',
});

const pomBog: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Pom Bog: poison circle telegraphs in the center', duration: 1900 },
    { caption: 'Move clear and stay out of the lingering poison puddle', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -20], facing: 180 },
    { kind: 'add', id: 'pako', pos: [0, -2], label: 'Pukna Pako', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -30], [0, -32]],
      t2: [[12, -16], [18, -18]],
      h1: [[-14, 10], [-24, 14]],
      h2: [[14, 10], [24, 14]],
      d1: [[-10, -2], [-18, 22]],
      d2: [[10, -2], [18, 22]],
      d3: [[-16, -10], [-26, 2]],
      d4: [[16, -10], [26, 2]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 13, tone: 'poison', resolve: 1, steps: [0, 1] },
    { kind: 'puddle', at: [0, 0], r: 13, tone: 'poison', steps: [1, 1] },
  ],
  alt: 'Pukna Pako casts Pom Bog in the middle of the arena, leaving a lingering poison puddle that inflicts un-Esuna-able Toxicosis. Move outside the circle and avoid the puddle.',
  keyStep: 1,
};

const mementoMoogle = raidwide({
  caption: 'Memento Moogle / Pom Holy: heavy raidwide magic damage',
  alt: 'Memento Moogle and Pom Holy deal unavoidable arena-wide damage. Group up for shields and AoE heals.',
});

const singleTankbusters = tankbuster({
  caption: 'Moogle Thrust / 1000-kuponze Charge: heavy tankbuster on MT',
  alt: 'Pukna Pako casts Moogle Thrust in Phase 1 and Good King Moggle Mog XII casts 1000-kuponze Charge in Phase 2, both heavy single-target hits on the main tank.',
});

const mogglesguardPhase1 = addsAppear({
  adds: [
    { id: 'kupdi', pos: [0, -24], label: 'Kupdi Koop' },
    { id: 'kupqu', pos: [-22, -16], label: 'Kupqu Kogi' },
    { id: 'kupli', pos: [22, -16], label: 'Kupli Kipp' },
  ],
  bossAt: null,
  moves: {
    t1: [0, -34],
    t2: [12, -26],
    d1: [-33, -16],
    d2: [33, -16],
    d4: [-8, 12],
  },
  captions: [
    'Phase 1: Mogglesguard spawn in four sequential waves',
    'Burn each wave down; no kill order required',
  ],
  alt: 'In Phase 1, the seven Mogglesguard appear in four waves before Good King Moggle Mog XII enters. Defeat each wave in turn while dodging their preview mechanics.',
  note: 'Representative wave layout; waves spawn sequentially.',
});

const kuponzeSwipe = frontalCone({
  angle: 90,
  r: 30,
  captions: [
    '1000-kuponze Swipe: frontal cone aimed at a player',
    'Move out of the cone to avoid Vulnerability Up',
  ],
  alt: 'Ruffletuft Kupta Kapa telegraphs 1000-kuponze Swipe, a 90-degree cone AoE. Step out of the cone to avoid damage and Vulnerability Up.',
});

const spinningMogshield = inOrOut({
  shape: 'circle',
  r: 14,
  captions: [
    'Spinning Mogshield: point-blank circle around Kupdi Koop',
    'Step outside the circle before it resolves',
  ],
  alt: 'Whiskerwall Kupdi Koop casts Spinning Mogshield, a small circle AoE centered on himself. Step out of melee range or out of the orange telegraph.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'twin-pom-meteor',
    name: 'Twin Pom Meteor',
    tell: 'Dual tankbuster stack marker on the main tank during Second Decree',
    categories: ['tankbuster', 'stack'],
    severity: 'lethal',
    action: 'Both tanks stack together with mitigation; everyone else stays out.',
    consequence: 'A lone tank takes lethal damage, or non-tanks in the stack are killed.',
    details: [
      'Cast by Good King Moggle Mog XII near the end of Second Decree.',
      'This is the first shared tankbuster stack marker many new players see in the MSQ.',
    ],
    summary: true,
  },
  {
    id: 'pom-meteor',
    name: 'Pom Meteor',
    tell: 'Four red meteor circles with descending moogle heads',
    categories: ['tower', 'raidwide'],
    severity: 'lethal',
    action: 'Put at least one player inside each of the four circles before impact.',
    consequence: 'Any unsoaked meteor triggers Big Explosion, dealing heavy or lethal raidwide damage.',
    details: [
      'Circles glow brighter once occupied by a player.',
      'Appears in Wave 4 of Phase 1 and again during Third Decree in Phase 2.',
      'In Third Decree, Mog Comet chases random players right afterward — soak your tower, then move.',
    ],
    summary: true,
  },
  {
    id: 'moogle-go-round',
    name: 'Moogle-Go-Round',
    tell: 'Three huge overlapping circles cast in sequence across the arena',
    categories: ['aoe', 'debuff'],
    severity: 'high',
    action: 'Wait near a later circle while the first fires, then run into the cleared space.',
    consequence: 'High damage and stacking Vulnerability Up (60s).',
    details: [
      'Cast by Good King Moggle Mog XII, Kupdi Koop, and Kupta Kapa during Second Decree.',
      'Immediately followed by Puksi Piko aiming Moggleday Night Fever into the safe spot.',
    ],
    summary: true,
  },
  {
    id: 'pom-stone-iii',
    name: 'Pom Stone III',
    tell: 'Concentric center circle and outer ring telegraphs, followed by a middle ring',
    categories: ['aoe', 'donut'],
    severity: 'high',
    action: 'Wait in the middle safe ring, then step into the center as soon as it resolves.',
    consequence: 'Heavy damage from overlapping ring explosions.',
    details: [
      'Cast by Furryfoot Kupli Kipp during Third Decree.',
      'The center 10y circle and outer 20–30y ring explode first; the 10–20y middle ring explodes second.',
    ],
    summary: true,
  },
  {
    id: 'moggleday-night-fever',
    name: 'Moggleday Night Fever',
    tell: 'Wide 120° cone AoE aimed at a random player by Puksi Piko',
    categories: ['cone', 'debuff'],
    severity: 'high',
    action: 'Sidestep or move behind Puksi Piko before the cone locks in.',
    consequence: 'Inflicts Rhythmetic Fever (12s): forces helpless dancing plus DoT damage (cannot be Esuna’d).',
    details: [
      'Seen in Wave 3 of Phase 1 and right after Moogle-Go-Round in Second Decree.',
      'Check where untargetable Puksi Piko spawns during Second Decree so you do not get trapped after dodging Moogle-Go-Round.',
    ],
    summary: true,
  },
  {
    id: 'mog-stone-iv',
    name: 'Mog Stone IV',
    tell: 'Two simultaneous yellow stack markers on two random players',
    categories: ['stack'],
    severity: 'high',
    action: 'Marked players separate; everyone else splits evenly into both stacks.',
    consequence: 'Overlapping stacks double-hit players; an empty stack can kill the marked target.',
    details: [
      'Cast during First Decree (followed immediately by Mograin of Death spreads) and Third Decree (followed immediately by Mog Creation).',
    ],
    summary: true,
  },
  {
    id: 'mograin-of-death',
    name: 'Mograin of Death',
    tell: 'Purple spread circles following every player',
    categories: ['spread'],
    severity: 'moderate',
    action: 'Spread out cleanly so your circle does not overlap allies.',
    consequence: 'Overlapping AoEs deal lethal burst damage.',
    details: [
      'Previewed by Woolywart Kupqu Kogi in Phase 1 Wave 2.',
      'In First Decree, fires right after the Mog Stone IV stacks — separate immediately after stacking.',
    ],
    summary: true,
  },
  {
    id: 'mog-comet',
    name: 'Mog Comet',
    tell: 'Chasing circle AoEs under random players during Third Decree',
    categories: ['aoe', 'debuff'],
    severity: 'moderate',
    action: 'Keep moving away from the party as comets drop behind you.',
    consequence: 'Standing in impacts inflicts damage and Vulnerability Up.',
    details: [
      'Overlaps with Pom Meteor towers in Third Decree.',
    ],
    summary: true,
  },
  {
    id: 'mog-creation',
    name: 'Mog Creation',
    tell: 'Straight-line AoE aimed at a random player right after Mog Stone IV',
    categories: ['line'],
    severity: 'moderate',
    action: 'Sidestep perpendicular to the line telegraph.',
    consequence: 'Moderate-to-high magic damage to anyone caught in the line.',
    details: [
      'Fires immediately after Mog Stone IV resolves in Third Decree.',
    ],
    summary: true,
  },
  {
    id: 'pom-bog',
    name: 'Pom Bog',
    tell: 'Center circle telegraph by Pukna Pako during First Decree',
    categories: ['puddle', 'debuff'],
    severity: 'moderate',
    action: 'Step out of the center circle and stay clear of the poison puddle.',
    consequence: 'Standing in the puddle inflicts Toxicosis, an un-Esuna-able poison DoT.',
    details: [
      'Pukna Pako spawns in the middle at the start of First Decree.',
    ],
    summary: true,
  },
  {
    id: 'memento-moogle',
    name: 'Memento Moogle & Pom Holy',
    tell: 'Phase transition cast and recurring raidwide AoE',
    categories: ['raidwide'],
    severity: 'moderate',
    action: 'Group up for shields and AoE healing.',
    consequence: 'Heavy unavoidable party-wide magic damage.',
    details: [
      'Memento Moogle marks the transition from Phase 1 into Phase 2 as the King appears.',
      'Good King’s Decree cycles First, Second, and Third Decrees in Phase 2, ending each cycle with Pom Holy.',
    ],
    summary: true,
  },
  {
    id: 'tankbusters',
    name: 'Moogle Thrust & 1000-kuponze Charge',
    tell: 'Single-target tankbuster cast (Pukna Pako in Phase 1; the King in Phase 2)',
    categories: ['tankbuster'],
    severity: 'moderate',
    action: 'Mitigate the tankbuster hit and top off the main tank.',
    consequence: 'Heavy single-target damage on the main tank.',
    details: [
      'Moogle Thrust is cast by Pukna Pako in Wave 4; 1000-kuponze Charge is cast by Good King Moggle Mog XII at the end of Third Decree.',
    ],
    summary: true,
  },
  {
    id: 'mogglesguard-phase1',
    name: 'Mogglesguard Waves (Phase 1)',
    tell: 'Seven Mogglesguard appear in four sequential waves',
    categories: ['adds'],
    severity: 'moderate',
    action: 'Burn down each wave as it spawns; no kill order is required.',
    consequence: 'Wave mechanics overlap if adds linger, and Furryfoot Kupli Kipp casts Pom Cure to heal allies.',
    details: [
      'Patch 6.2 removed the old strict kill order. Phase 1 now serves as a tutorial for Phase 2.',
      'Wave 1: Whiskerwall Kupdi Koop (PLD). Wave 2: Woolywart Kupqu Kogi (ARC) + Ruffletuft Kupta Kapa (WAR).',
      'Wave 3: Furryfoot Kupli Kipp (WHM, casts Pom Cure & Pom Holy) + Puksi Piko (BRD). Wave 4: Pukla Puki (BLM) + Pukna Pako (ROG).',
    ],
    summary: true,
  },
  {
    id: '1000-kuponze-swipe',
    name: '1000-kuponze Swipe',
    tell: '90° frontal cone telegraph by Ruffletuft Kupta Kapa',
    categories: ['cone', 'debuff'],
    severity: 'moderate',
    action: 'Step out of the cone before the 5s cast finishes.',
    consequence: 'Deals moderate damage and applies Vulnerability Up.',
    details: [
      'Ruffletuft Kupta Kapa spawns in Wave 2 alongside Woolywart Kupqu Kogi.',
    ],
    summary: false,
  },
  {
    id: 'spinning-mogshield',
    name: 'Spinning Mogshield',
    tell: 'Small 6y orange circle around Whiskerwall Kupdi Koop',
    categories: ['aoe'],
    severity: 'low',
    action: 'Step out of the small circle around Kupdi Koop.',
    consequence: 'Minor point-blank damage.',
    details: [
      'Whiskerwall Kupdi Koop opens the fight alone in Wave 1.',
    ],
    summary: false,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'thornmarch',
  difficulty: 'hard',
  encounters: [
    {
      id: 'good-king-moggle-mog-xii',
      name: 'Good King Moggle Mog XII',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Post-Patch 6.2 rework: defeat four quick Mogglesguard waves (no kill order needed), then burn Good King Moggle Mog XII through three Decrees — split into two stacks for Mog Stone IV, soak all four Pom Meteor towers, and have both tanks share Twin Pom Meteor.',
      mechanics,
      phases: [
        {
          id: 'phase-1-waves',
          name: 'Phase 1 — Mogglesguard Waves',
          trigger: 'Pull to all 7 Mogglesguard defeated',
          order: 'fixed',
          sequence: [
            { mechanic: 'mogglesguard-phase1', note: 'Wave 1: Whiskerwall Kupdi Koop (PLD)' },
            { mechanic: 'spinning-mogshield' },
            { mechanic: 'mogglesguard-phase1', note: 'Wave 2: Woolywart Kupqu Kogi (ARC) & Ruffletuft Kupta Kapa (WAR)' },
            { mechanic: '1000-kuponze-swipe' },
            { mechanic: 'mograin-of-death' },
            { mechanic: 'mogglesguard-phase1', note: 'Wave 3: Furryfoot Kupli Kipp (WHM, casts Pom Cure) & Puksi Piko (BRD)' },
            { mechanic: 'moggleday-night-fever' },
            { mechanic: 'memento-moogle', note: 'Kupli Kipp casts Pom Holy' },
            { mechanic: 'mogglesguard-phase1', note: 'Wave 4: Pukla Puki (BLM) & Pukna Pako (ROG)' },
            { mechanic: 'pom-meteor' },
            { mechanic: 'tankbusters', note: 'Pukna Pako casts Moogle Thrust' },
          ],
        },
        {
          id: 'phase-2-decree-1',
          name: 'Phase 2 — First Decree',
          trigger: 'Good King Moggle Mog XII arrives',
          order: 'fixed',
          sequence: [
            { mechanic: 'memento-moogle', note: 'Memento Moogle raidwide → Good King’s Decree' },
            { mechanic: 'pom-bog', note: 'Pukna Pako places poison puddle in the center' },
            { mechanic: 'mog-stone-iv', note: 'Dual stack markers — split into two groups' },
            { mechanic: 'mograin-of-death', note: 'Spread immediately after Mog Stone IV' },
            { mechanic: 'memento-moogle', note: 'Pom Holy raidwide' },
          ],
        },
        {
          id: 'phase-2-decree-2',
          name: 'Phase 2 — Second Decree',
          order: 'fixed',
          sequence: [
            { mechanic: 'moogle-go-round', note: 'Three overlapping arena circles' },
            { mechanic: 'moggleday-night-fever', note: 'Puksi Piko cones toward the safe area' },
            { mechanic: 'twin-pom-meteor', note: 'Shared tankbuster stack' },
            { mechanic: 'memento-moogle', note: 'Pom Holy raidwide' },
          ],
        },
        {
          id: 'phase-2-decree-3',
          name: 'Phase 2 — Third Decree',
          order: 'fixed',
          sequence: [
            { mechanic: 'pom-meteor', note: 'Four meteor towers spawn' },
            { mechanic: 'mog-comet', note: 'Chasing comets overlap with tower soak' },
            { mechanic: 'pom-stone-iii', note: 'Middle safe ring → center safe' },
            { mechanic: 'mog-stone-iv', note: 'Dual stack markers' },
            { mechanic: 'mog-creation', note: 'Line AoE immediately after the stacks' },
            { mechanic: 'memento-moogle', note: 'Pom Holy raidwide' },
            { mechanic: 'tankbusters', note: '1000-kuponze Charge, then repeats from First Decree' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, TH_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia, Thonky, and XIVAPI v2 for the post-Patch 6.2 rework; moveset inventory independently audited with 0 remaining gaps. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'twin-pom-meteor': {
    tank: 'Stand together in the tank stack marker and pop mitigation.',
    healer: 'Top off both tanks after Twin Pom Meteor; watch for non-tanks clipped inside.',
    dps: 'Stay completely clear of the two tanks during Twin Pom Meteor.',
  },
  'pom-meteor': {
    tank: 'Take a nearby tower if melee range lets you keep uptime.',
    dps: 'Spread around the arena to claim any empty red meteor circles quickly.',
  },
  'mog-stone-iv': {
    healer: 'Keep the party topped through Mog Stone IV + the immediate Mograin of Death / Mog Creation follow-up.',
  },
  'mogglesguard-phase1': {
    tank: 'Pick up each new Mogglesguard wave cleanly; pull them together for AoE.',
  },
  tankbusters: {
    tank: 'Use a defensive cooldown for Moogle Thrust (Phase 1) and 1000-kuponze Charge (Phase 2).',
    healer: 'Spot-heal the main tank after Moogle Thrust and 1000-kuponze Charge.',
  },
});

export const thornmarch: Guide = withVisuals(withRoleTips, {
  'twin-pom-meteor': twinPomMeteor,
  'pom-meteor': pomMeteor,
  'moogle-go-round': moogleGoRound,
  'pom-stone-iii': pomStoneIII,
  'moggleday-night-fever': moggledayNightFever,
  'mog-stone-iv': mogStoneIV,
  'mograin-of-death': mograinOfDeath,
  'mog-comet': mogComet,
  'mog-creation': mogCreation,
  'pom-bog': pomBog,
  'memento-moogle': mementoMoogle,
  tankbusters: singleTankbusters,
  'mogglesguard-phase1': mogglesguardPhase1,
  '1000-kuponze-swipe': kuponzeSwipe,
  'spinning-mogshield': spinningMogshield,
});
