import {
  FULL_PARTY,
  frontalCone,
  inOrOut,
  players,
  ring,
  staging,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-11-30';

const CW_SRC = {
  title: 'Console Games Wiki — A Relic Reborn: The Chimera',
  url: 'https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn:_The_Chimera',
  supports: 'Dhorme Chimera abilities, Esuna-able debuffs, Blue Mage spells, and legacy cave-pull positioning.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — A Relic Reborn: the Chimera combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/arr/a-relic-reborn-the-chimera.html',
  supports: 'Action IDs, Cacophony orb add, and status effect durations.',
  accessed: ACCESSED,
};

const G8_SRC = {
  title: 'Game8 JP — ドルムキマイラ討伐戦',
  url: 'https://game8.jp/ff14/688193',
  supports: 'Interruptibility of Voice casts and Ice/Lightning Charge escalation.',
  accessed: ACCESSED,
};

const RK_SRC = {
  title: 'FF14予習室 — ドルムキマイラ討伐戦',
  url: 'https://ru-eka.com/archives/7575',
  supports: 'Cacophony overhead marker and charged Voice behavior.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action and Status sheets',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=1102,1103,1104,1105,1106,1107,1108,1282,1283,1284,1285,1336,1337,1338,1339,1340,1342&fields=Name,Cast100ms,EffectRange,CastType,Omen,Unknown15',
  supports: 'Verified English spellings, cast times, effect ranges, interrupt flags (Unknown15), and Esuna dispel flags.',
  accessed: ACCESSED,
};

// ─────────────────────────── Diagrams ───────────────────────────

const ramsVoice: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: "The Ram's Voice: point-blank ice blast (interrupt or get out)", duration: 1900 },
    { caption: 'Move outside melee range (or interrupt when Ice-charged)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [
          m.id,
          [
            staging(FULL_PARTY)[m.id]!,
            ring(FULL_PARTY.length, 32, 0)[i]!,
          ],
        ]),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 22, tone: 'ice', resolve: 1 },
    { kind: 'arrow', from: [0, -13], to: [0, -28], steps: [0, 1] },
  ],
  alt: "The Ram's Voice blasts a large ice circle around Dhorme Chimera (expanding arena-wide under Ice Charge). Interrupt with Interject or Head Graze, stun, or run out of range if uncharged.",
  keyStep: 1,
  note: 'Uncharged circle shown; Ice Charge makes this arena-wide (interrupt/stun required).',
};

const dragonsVoice = inOrOut({
  shape: 'donut',
  r: 13,
  captions: [
    "The Dragon's Voice: huge lightning donut (get in or interrupt)",
    'Stack inside melee range to dodge Paralysis',
  ],
  alt: "The Dragon's Voice hits everywhere outside Dhorme Chimera's melee range with heavy lightning damage and Paralysis. Run inside the boss's hitbox, or interrupt with Interject/Head Graze.",
});

const cacophony: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Cacophony: lightning orb spawns tethered to a marked player', duration: 1900 },
    { caption: 'Targeted player kites the orb away from the party', duration: 2300 },
    { caption: 'Chaotic Chorus pops away from teammates', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -8], facing: 0 },
    {
      kind: 'add',
      id: 'orb',
      pos: [
        [24, 6],
        [4, 16],
        [-22, 16],
      ],
      label: 'Cacophony',
      size: 3.4,
    },
    ...players(FULL_PARTY, {
      t1: [[0, -21], [0, -21], [0, -21]],
      t2: [[14, -14], [14, -14], [14, -14]],
      h1: [[-16, 4], [-10, -2], [-6, -2]],
      h2: [[16, 4], [18, 4], [18, 4]],
      d1: [[-8, 10], [-2, 6], [2, 6]],
      d2: [[8, 10], [12, 8], [14, 8]],
      d3: [[0, 18], [-22, 20], [-36, 20]],
      d4: [[18, 16], [22, 14], [24, 14]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1] },
    { kind: 'tether', from: 'orb', to: 'd3', tone: 'danger', steps: [0, 1] },
    { kind: 'circle', at: [-22, 16], r: 10, tone: 'danger', resolve: 2, steps: [1, 2] },
    { kind: 'arrow', from: [0, 18], to: [-30, 20], steps: [0, 2] },
  ],
  alt: 'Cacophony spawns a chasing lightning orb tethered to a marked player. That player kites the orb away from the party so Chaotic Chorus explodes without splashing Paralysis onto allies.',
  keyStep: 2,
};

const ramsKeeper: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: "The Ram's Keeper: ice circle targets a random player", duration: 1900 },
    { caption: 'Step out and avoid the lingering ice puddle', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -4], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [0, -16]],
      t2: [[14, -10], [14, -10]],
      h1: [[22, 16], [34, 2]],
      h2: [[4, 16], [4, 16]],
      d1: [[-14, 10], [-14, 10]],
      d2: [[0, 22], [0, 22]],
      d3: [[-22, 14], [-22, 14]],
      d4: [[-8, 18], [-8, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [22, 16], r: 9, tone: 'ice', resolve: 1 },
    { kind: 'puddle', at: [22, 16], r: 9, tone: 'ice', steps: [1, 1] },
  ],
  alt: "The Ram's Keeper drops an ice circle under a random player, leaving a lingering icy patch that inflicts Frostbite and Heavy. Move out immediately.",
  keyStep: 1,
};

const frontalBreaths = frontalCone({
  angle: 120,
  r: 30,
  captions: [
    "Ram's / Dragon's / Lion's Breath: 120° frontal cleave cones",
    'Tank faces the Chimera away; everyone else stays behind flanks',
  ],
  alt: "Dhorme Chimera fires three frontal cone attacks (The Dragon's Breath, The Ram's Breath, and instant The Lion's Breath). Point the boss away from the party; only tanks should stay in front.",
});

const scorpionsSting: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: "The Scorpion's Sting: rear cone triggered behind boss", duration: 1900 },
    { caption: 'Melee and ranged stay on the flanks, not directly behind', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -8], [16, -8]],
      h1: [[-18, 12], [-22, -4]],
      h2: [[18, 12], [22, -4]],
      d1: [[-4, 14], [-16, 2]],
      d2: [[4, 14], [16, 2]],
      d3: [[-12, 22], [-28, 4]],
      d4: [[12, 22], [28, 4]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 28, tone: 'poison', resolve: 1 }],
  alt: "Standing directly behind Dhorme Chimera baits The Scorpion's Sting, a 90-degree rear cone that inflicts Poison. Fight from the flanks instead.",
  keyStep: 1,
};

const charges: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    {
      caption: 'Gelid / Static Charge: heads glow; Breaths turn instant & Voices empower',
    },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [0, -15],
      t2: [16, -6],
      h1: [-24, -4],
      h2: [24, -4],
      d1: [-16, 4],
      d2: [16, 4],
      d3: [-26, 8],
      d4: [26, 8],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 120, r: 24, tone: 'warn', resolve: 0 },
    { kind: 'marker', marker: 'target', on: 't1', resolve: 0 },
  ],
  alt: "Gelid Charge (Ice) and Static Charge (Lightning) make the Chimera's corresponding head glow, turn Breaths instant, enlarge Cacophony, speed up Dragon's Voice, and expand Ram's Voice arena-wide. Cleanse Frostbite, Paralysis, Heavy, and Poison with Esuna.",
};

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'rams-voice',
    name: "The Ram's Voice",
    tell: "Cast bar (3.0s normal; 2.5s when Ice-charged); boss's ram head glows",
    categories: ['aoe', 'debuff'],
    severity: 'lethal',
    action: 'Interrupt with Interject or Head Graze (or stun); otherwise run out if uncharged.',
    consequence: 'Heavy ice damage and Esuna-able Frostbite; under Ice Charge it expands to 50y arena-wide.',
    details: [
      'Uncharged (3.0s, 6y): melee and tanks can run out of the circle, or interrupt/stun it.',
      'Ice-charged (2.5s, 50y): hits the entire arena — it cannot be outranged, so interrupt or stun immediately.',
      'Blue Mages can learn this spell from Dhorme Chimera.',
    ],
    summary: true,
  },
  {
    id: 'dragons-voice',
    name: "The Dragon's Voice",
    tell: "Cast bar (4.5s normal; 2.0s when Lightning-charged); boss's dragon head glows",
    categories: ['donut', 'debuff'],
    severity: 'lethal',
    action: 'Run inside melee range to the boss’s hitbox, or interrupt/stun the cast.',
    consequence: 'Heavy lightning damage and Esuna-able Paralysis to everyone outside melee range.',
    details: [
      'Classic rule of thumb: Ram = run out, Dragon = run in — or simply interrupt either Voice.',
      'Under Lightning Charge, cast time drops from 4.5s to 2.0s.',
      'Voice casts are interruptible via Interject / Head Graze with no diminishing returns; Blue Mages can learn this spell.',
    ],
    summary: true,
  },
  {
    id: 'cacophony',
    name: 'Cacophony (Chaotic Chorus)',
    tell: 'Overhead marker and tether to a floating lightning orb',
    categories: ['adds', 'tether', 'aoe', 'debuff'],
    severity: 'high',
    action: 'Marked player kites the chasing orb away from the party until it pops.',
    consequence: 'Chaotic Chorus explodes in a 6y radius for heavy damage and Esuna-able Paralysis.',
    details: [
      'Appears in the latter half of the fight; orbs grow larger while Lightning Charge is active.',
      'Keep moving away from allies so Chaotic Chorus only detonates in empty space.',
    ],
    summary: true,
  },
  {
    id: 'rams-keeper',
    name: "The Ram's Keeper",
    tell: 'Targeted 6y ice circle telegraph under a random player',
    categories: ['puddle', 'debuff'],
    severity: 'moderate',
    action: 'Step out of the circle and avoid the icy puddle left behind.',
    consequence: 'Heavy ice damage plus Esuna-able Frostbite and Heavy.',
    details: [
      'Speeds up from 3.0s to 2.5s under Ice Charge.',
      'If puddles pile up around melee range, the tank can pull the Chimera to clear snow.',
    ],
    summary: true,
  },
  {
    id: 'frontal-breaths',
    name: "The Dragon's / Ram's / Lion's Breath",
    tell: 'Frontal 120° cones (2.0s cast uncharged; instant when charged or Lion’s Breath)',
    categories: ['cone', 'cleave', 'debuff'],
    severity: 'moderate',
    action: 'Tank points the Chimera away from the party; others stay off the front.',
    consequence: "The Dragon's Breath inflicts Paralysis; The Ram's Breath inflicts Heavy (both Esuna-able).",
    details: [
      "The Lion's Breath is always instant and untelegraphed on whoever holds aggro.",
      "Uncharged Dragon's Breath and Ram's Breath (2.0s) can be stunned, but none of the Breath attacks can be interrupted with Interject/Head Graze.",
      'Legacy note: older groups pulled the Chimera outside the cave onto the open snowfield for more room, though modern roulette groups usually fight where it stands.',
    ],
    summary: true,
  },
  {
    id: 'scorpions-sting',
    name: "The Scorpion's Sting",
    tell: '2.0s rear 90° cone triggered when players stand directly behind the Chimera',
    categories: ['cone', 'debuff'],
    severity: 'moderate',
    action: 'Stand on the boss’s flanks rather than directly behind the tail.',
    consequence: 'Moderate damage plus Esuna-able Poison DoT.',
    details: [
      'Can be stunned if needed, though staying on the flanks avoids baiting it altogether.',
    ],
    summary: true,
  },
  {
    id: 'charges',
    name: 'Gelid Charge & Static Charge',
    tell: 'Instant self-buffs causing the ram (ice) or dragon (lightning) head to glow',
    categories: ['debuff', 'cleanse'],
    severity: 'low',
    action: 'Save Interject/Head Graze for Voice casts and Esuna Frostbite, Paralysis, Heavy, and Poison.',
    consequence: 'Corresponding Breaths turn instant, Voice casts empower, and Cacophony orbs enlarge.',
    details: [
      'Gelid Charge grants Ice Charge: Ram’s Breath becomes instant, Ram’s Keeper speeds up, and Ram’s Voice expands to 50y.',
      'Static Charge grants Lightning Charge: Dragon’s Breath becomes instant, Dragon’s Voice drops to 2.0s, and Cacophony enlarges.',
      'All four status debuffs in this trial (Frostbite, Paralysis, Heavy, Poison) can be cleansed with Esuna.',
    ],
    summary: false,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'chimera',
  difficulty: 'normal',
  encounters: [
    {
      id: 'dhorme-chimera',
      name: 'Dhorme Chimera',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        "Interrupt or stun The Ram's Voice (out, or arena-wide when Ice-charged) and The Dragon's Voice (in), kite Cacophony orbs away from the group, stay on the flanks to avoid Breaths and Scorpion's Sting, and Esuna any debuffs.",
      mechanics,
      phases: [
        {
          id: 'opening',
          name: 'Pull & Positioning',
          trigger: 'Engaging Dhorme Chimera in The Weeping Saint',
          order: 'fixed',
          sequence: [
            { mechanic: 'frontal-breaths', note: 'MT faces the boss away (optionally pull out of the cave for space)' },
            { mechanic: 'scorpions-sting', note: 'Melee and healers position on the flanks, not directly behind' },
          ],
        },
        {
          id: 'main-loop',
          name: 'Voice, Charge & Cacophony Loop',
          trigger: 'Throughout the encounter (Cacophony and Charges escalate later if not burst down)',
          order: 'variable',
          sequence: [
            { mechanic: 'rams-voice', note: 'Interrupt/stun, or run out when uncharged' },
            { mechanic: 'dragons-voice', note: 'Run into melee range or interrupt/stun' },
            { mechanic: 'rams-keeper', note: 'Move out of targeted ice puddle' },
            { mechanic: 'charges', note: 'Gelid/Static Charge empowers Breaths, Voices, and orbs' },
            { mechanic: 'cacophony', note: 'Later phase: kite tethered orb away from allies' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, G8_SRC, RK_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Game8 JP, FF14予習室, and XIVAPI v2. Moveset inventory independently audited with 0 remaining gaps; Detailed phase timing is partial because cast order varies dynamically. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'rams-voice': {
    tank: 'Keep Interject ready for The Ram’s Voice — especially once Ice Charge makes it arena-wide.',
    healer: 'Esuna Frostbite from anyone clipped, and watch for the 50y Ice-charged cast.',
    dps: 'Physical ranged: keep Head Graze ready to interrupt Voice casts; melee: disengage if not interrupted.',
  },
  'dragons-voice': {
    tank: 'Hold the boss steady and interrupt with Interject if ranged players are far out.',
    healer: 'Esuna Paralysis immediately if allies get caught outside melee range.',
    dps: 'Stand inside melee range or interrupt with Head Graze.',
  },
  'frontal-breaths': {
    tank: 'Keep the Chimera pointed away from the party; Lion’s Breath and charged Breaths are instant.',
  },
  charges: {
    tank: 'Save stuns and Interject for Voice casts rather than spamming stun on Breaths.',
    healer: 'Esuna cleanses all four debuffs here (Frostbite, Paralysis, Heavy, Poison).',
  },
});

export const chimera: Guide = withVisuals(withRoleTips, {
  'rams-voice': ramsVoice,
  'dragons-voice': dragonsVoice,
  cacophony,
  'rams-keeper': ramsKeeper,
  'frontal-breaths': frontalBreaths,
  'scorpions-sting': scorpionsSting,
  charges,
});
