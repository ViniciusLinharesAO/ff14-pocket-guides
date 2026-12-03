import {
  FULL_PARTY,
  addsAppear,
  players,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-02';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Cuff of the Father',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Father',
  supports: 'Wave-based gauntlet structure, Magitek Gobwalker vehicle role, Bomb handling, and priority kill order.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Cuff of the Father combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-cuff-of-the-father.html',
  supports: 'Complete add roster, enemy casts (Breakblock, Kaltstrahl, Blitzstrahl, Bangyzoom, Gobbieboom, Explosion), and status IDs.',
  accessed: ACCESSED,
};

const G8_SRC = {
  title: 'Game8 JP — 機工城アレキサンダー：起動編2',
  url: 'https://game8.jp/ff14/307951',
  supports: 'Normal-mode 9-wave breakdown and King Gobtank Carpet Bomb wave timing.',
  accessed: ACCESSED,
};

const FF_SRC = {
  title: 'FF14 Online Wiki JP — 機工城アレキサンダー：起動編',
  url: 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E8%B5%B7%E5%8B%95%E7%B7%A8',
  supports: '9-wave sequence, Gobwalker vehicle actions (Heavydoom, Cracklyplume, Meltyspume, Stickyloom, Recharge), and Temporary Insanity aggro reset.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Gordias A2 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=4046,4047,4049,4055,4058,4060,4902,4903,4905,4907,4908,4909,4910,4911,4912,4913,4914,4915,4916,4917,5071&fields=Name,Cast100ms,EffectRange,CastType,Unknown15',
  supports: 'Exact English spellings, cast times, ranges, and Normal-mode Magitek Gobwalker vehicle hotbar actions (4913–4917).',
  accessed: ACCESSED,
};

const SQUARE = { shape: 'square' as const };

// ─────────────────────────── Diagrams ───────────────────────────

const bombExplosion: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Carpet Bomb drops timed Bombs near the party (Waves 4–8)', duration: 1900 },
    { caption: 'Gobwalker pulls Bombs to an empty corner with Stickyloom', duration: 2300 },
    { caption: 'Pilot backs clear as Explosion detonates away from group', duration: 2300 },
  ],
  entities: [
    { kind: 'add', id: 'bomb', pos: [[-10, 0], [30, -30], [30, -30]], label: 'Bomb', size: 3.6 },
    { kind: 'add', id: 'walker', pos: [[12, -16], [20, -22], [2, -10]], label: 'Gobwalker', size: 4 },
    ...players(FULL_PARTY, {
      t1: [[-20, 8], [-24, 16], [-24, 16]],
      t2: [[-12, 12], [-18, 22], [-18, 22]],
      h1: [[-28, 18], [-32, 26], [-32, 26]],
      h2: [[-18, 22], [-22, 30], [-22, 30]],
      d1: [[-14, 4], [-20, 12], [-20, 12]],
      d2: [[-24, 10], [-28, 18], [-28, 18]],
      d3: [[-8, 16], [-16, 26], [-16, 26]],
      d4: [[12, -16], [20, -22], [2, -10]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'walker', to: 'bomb', tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [-10, 0], to: [26, -26], steps: [0, 1] },
    { kind: 'circle', at: [30, -30], r: 22, tone: 'fire', resolve: 2, steps: [1, 2] },
  ],
  alt: 'King Gobtank G-IV fires Carpet Bomb to drop ticking Bombs in Waves 4 through 8. A Gobwalker pilot uses Stickyloom to pull each Bomb into an empty corner away from the raid and steps clear before Explosion detonates.',
  keyStep: 1,
  note: 'D4 represents the player piloting a Magitek Gobwalker G-VII.',
};

const jagdDoll: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Jagd Doll casts Kaltstrahl cleave & Blitzstrahl circle', duration: 1900 },
    { caption: 'Tanks face Dolls away; melee dodge 4y Blitzstrahl', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'jagd', pos: [0, -8], label: 'Jagd Doll', size: 4.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[-12, -14], [-14, -14]],
      h1: [[-16, 12], [-16, 12]],
      h2: [[16, 12], [16, 12]],
      d1: [[-6, 4], [-12, 8]],
      d2: [[6, 4], [12, 8]],
      d3: [[-10, 20], [-10, 20]],
      d4: [[10, 20], [10, 20]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'jagd', dir: 0, angle: 90, r: 20, resolve: 1 },
    { kind: 'circle', at: 'jagd', r: 9, tone: 'danger', resolve: 1 },
  ],
  alt: 'Jagd Dolls cleave in front with Kaltstrahl, drop a 4y Blitzstrahl circle around themselves, and stack Pressure Increase over time. Tanks point them away while DPS step out of Blitzstrahl and burn them fast.',
  keyStep: 1,
};

const gobwalkerVehicle: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: '1–2 DPS mount the blue Gobwalkers at the arena edge', duration: 1900 },
    { caption: 'Use Meltyspume on heavy adds, Stickyloom on Bombs & Cracklyplume on goblins', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'gw1', pos: [[-36, 36], [8, 4]], label: 'Gobwalker', size: 4 },
    { kind: 'add', id: 'target', pos: [-10, -4], label: 'Heavy Add', size: 4.4 },
    ...players(FULL_PARTY, {
      t1: [[-10, -18], [-10, -18]],
      t2: [[-20, -10], [-20, -10]],
      h1: [[-24, 14], [-24, 14]],
      h2: [[14, 18], [14, 18]],
      d1: [[-10, 8], [-10, 8]],
      d2: [[0, 12], [0, 12]],
      d3: [[-16, 20], [-16, 20]],
      d4: [[-36, 36], [8, 4]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'gw1', to: 'target', tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [-34, 34], to: [10, 6], steps: [0, 1] },
  ],
  alt: 'Two single-use Magitek Gobwalker G-VII units sit at the arena edge. One or two DPS mount them to apply Vulnerability Up with Meltyspume, pull Bombs with Stickyloom, and stun goblins with Cracklyplume.',
  keyStep: 1,
  note: 'Normal spawns 2 single-use Gobwalkers (they vanish if you dismount).',
};

const hardhelmHardmind: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Hardhelm & Hardmind cast Breakblock defense buffs', duration: 1900 },
    { caption: 'Focus them down or stun with Cracklyplume immediately', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'hh', pos: [-14, -4], label: 'Hardhelm', size: 3.8 },
    { kind: 'add', id: 'hm', pos: [14, -4], label: 'Hardmind', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[-14, -16], [-14, -16]],
      t2: [[14, -16], [14, -16]],
      h1: [[-20, 16], [-20, 16]],
      h2: [[20, 16], [20, 16]],
      d1: [[-12, 8], [-14, 4]],
      d2: [[12, 8], [14, 4]],
      d3: [[-6, 18], [-12, 12]],
      d4: [[6, 18], [12, 12]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'hh', r: 16, tone: 'warn', resolve: 1 },
    { kind: 'circle', at: 'hm', r: 16, tone: 'poison', resolve: 1 },
  ],
  alt: 'Gordian Hardhelms cast Bodyhurt Breakblock (Physical Vulnerability Down) and Hardminds cast Brainhurt Breakblock (Magic Vulnerability Down) on nearby adds. Kill or stun them immediately.',
  keyStep: 1,
  note: 'Aura radius around Hardhelm/Hardmind illustrative.',
};

const gobwidowChargedSoldiers: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Gobwidow casts Bangyzoom, applying Charge to Soldiers', duration: 1900 },
    { caption: 'Keep Soldiers separated or stun before killing (Gobbieboom)', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'widow', pos: [-18, -12], label: 'Gobwidow G-IX', size: 4.5 },
    { kind: 'add', id: 'soldier', pos: [[14, 4], [26, 14]], label: 'Charged Soldier', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[-18, -26], [-18, -26]],
      t2: [[14, -8], [-2, -22]],
      h1: [[-30, 12], [-30, 12]],
      h2: [[-4, 14], [-10, 16]],
      d1: [[-22, 6], [-22, 6]],
      d2: [[-10, 4], [-12, 4]],
      d3: [[-26, 24], [-26, 24]],
      d4: [[-12, 26], [-14, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'widow', r: 16, tone: 'danger', steps: [0, 0], resolve: 0 },
    { kind: 'circle', at: [26, 14], r: 18, tone: 'fire', steps: [1, 1], resolve: 1 },
  ],
  alt: 'Magitek Gobwidow G-IX casts Bangyzoom, dealing 20y damage and applying Charge to nearby Gordian Soldiers. Charged Soldiers detonate in a 30y Gobbieboom on death unless killed while stunned by Cracklyplume.',
  keyStep: 1,
};

const boomtypeGobwalker: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Boomtype Gobwalker stacks Meltyspume Vulnerability Up', duration: 1900 },
    { caption: 'At <15% HP it stalls (Severe Damage) for Recharge', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'boom', pos: [0, -6], label: 'Boomtype', size: 4 },
    { kind: 'add', id: 'gw', pos: [[22, 8], [14, 2]], label: 'Gobwalker', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[0, -18], [0, -18]],
      t2: [[-12, -12], [-12, -12]],
      h1: [[-18, 12], [-18, 12]],
      h2: [[18, 14], [18, 14]],
      d1: [[-8, 6], [-8, 6]],
      d2: [[4, 8], [4, 8]],
      d3: [[-10, 20], [-10, 20]],
      d4: [[22, 8], [14, 2]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'boom', steps: [0, 0] },
    { kind: 'tether', from: 'gw', to: 'boom', tone: 'safe', steps: [1, 1] },
  ],
  alt: 'Enemy Boomtype Magitek Gobwalker G-VII units inflict Vulnerability Up via Meltyspume and Heavy via Heavydoom. Burn them quickly; below 15% HP they stall with Severe Damage so a friendly Gobwalker can Recharge EP.',
  keyStep: 1,
};

const waveProgression = addsAppear({
  arena: SQUARE,
  bossAt: null,
  adds: [
    { id: 'soldiers', pos: [-14, -10], label: 'Soldiers' },
    { id: 'sniper', pos: [14, -8], label: 'Sniper' },
  ],
  moves: {
    t1: [-14, -22],
    t2: [14, -20],
    d1: [-10, 2],
    d2: [10, 2],
  },
  captions: [
    '9 continuous waves enter Hangar 12 (Gordian adds & machina)',
    'Tanks stack incoming waves on one side for AoE burn',
  ],
  alt: 'The Cuff of the Father has no single boss and instead runs 9 continuous waves of Gordian goblins and machina. Tanks group adds together on one side while leaving the far side clear for Bombs.',
  note: 'Keep the pack on one side so Gobwalker pilots have an empty corner for Bombs.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'bomb-explosion',
    name: 'King Gobtank G-IV (Bomb & Explosion)',
    tell: 'Quickthinx callout in Wave 4; King Gobtank drops ticking Bombs with Carpet Bomb (Waves 4–8)',
    categories: ['adds', 'aoe', 'debuff'],
    severity: 'lethal',
    action: 'Gobwalker pilot pulls every Bomb to an empty corner with Stickyloom; others stay away.',
    consequence: 'Explosion hits a 24y radius and stacks Fire Resistance Down (50s); 2–3 stacks at synced item level can wipe the party.',
    details: [
      'Bombs spawn from Wave 4 through Wave 8 and stop appearing in Wave 9.',
      'Hold the enemy pack on one side of Hangar 12 so the Gobwalker pilot always has an empty opposite corner to drag Bombs into.',
    ],
    summary: true,
  },
  {
    id: 'jagd-doll',
    name: 'Jagd Doll (Kaltstrahl & Blitzstrahl)',
    tell: 'Clockwork knights spawn in Waves 3, 6, 8, and 9; Pressure Increase stacks over time',
    categories: ['adds', 'cone', 'aoe'],
    severity: 'lethal',
    action: 'Tanks grab Jagd Dolls and face them away; dodge 4y Blitzstrahl circles and burn fast.',
    consequence: 'Kaltstrahl cleaves in a 6y frontal cone, Blitzstrahl hits around the Doll, and Pressure Increase stacks Damage Up until lethal.',
    details: [
      'A friendly Gobwalker should apply Meltyspume stacks onto Jagd Dolls to speed up the burn.',
    ],
    summary: true,
  },
  {
    id: 'gobwalker-vehicle',
    name: 'Magitek Gobwalker G-VII (Vehicle)',
    tell: 'Two blue rideable Gobwalkers wait at the arena edge; disappear permanently if dismounted',
    categories: ['arena', 'debuff'],
    severity: 'high',
    action: 'Have 1–2 DPS mount up: spam Meltyspume on heavy adds, Stickyloom Bombs away, and Cracklyplume goblins.',
    consequence: 'Ignoring the Gobwalkers leaves Bombs in the stack and slows kills; note Cracklyplume (Temporary Insanity) resets goblin aggro when its 30s stun fades.',
    details: [
      'Hotbar actions (Normal): Heavydoom (1000 EP, Heavy on machina), Cracklyplume (1500 EP, 30s Temporary Insanity stun on living goblins), Meltyspume (100 EP, up to 5 Vulnerability Up stacks), Stickyloom (pulls Bombs), Recharge (drains EP from <15% Boomtype Gobwalkers).',
      'Unlike Savage, Normal mode provides 2 Gobwalkers and does not include Self-detonate.',
    ],
    summary: true,
  },
  {
    id: 'hardhelm-hardmind',
    name: 'Gordian Hardhelm & Gordian Hardmind',
    tell: 'Large armored goblins cast Bodyhurt Breakblock or Brainhurt Breakblock',
    categories: ['adds', 'debuff'],
    severity: 'high',
    action: 'Focus down Hardhelms and Hardminds immediately (or stun with Cracklyplume).',
    consequence: 'Bodyhurt Breakblock grants Physical Vulnerability Down and Brainhurt Breakblock grants Magic Vulnerability Down to nearby enemies; Brainshaker inflicts Healing Potency Down.',
    summary: true,
  },
  {
    id: 'gobwidow-charged-soldiers',
    name: 'Magitek Gobwidow G-IX (Bangyzoom & Gobbieboom)',
    tell: 'Giant spider machina spawns in Waves 5, 8, and 9; Bangyzoom gives Soldiers Charge',
    categories: ['adds', 'aoe', 'debuff'],
    severity: 'high',
    action: 'Tank Gobwidows apart from Gordian Soldiers, or stun Charged Soldiers with Cracklyplume before killing them.',
    consequence: 'Bangyzoom deals 20y damage and charges nearby Soldiers, making them explode in a 30y Gobbieboom on death unless stunned.',
    details: [
      'When two Gobwidows spawn together (Wave 5), apply Meltyspume and burn one down first to reduce Snapcannon and Bangyzoom pressure.',
    ],
    summary: true,
  },
  {
    id: 'boomtype-gobwalker',
    name: 'Boomtype Magitek Gobwalker G-VII',
    tell: 'Red machina adds spawn in Waves 4, 7, and 8; drop into Severe Damage below 15% HP',
    categories: ['adds', 'debuff'],
    severity: 'moderate',
    action: 'Burn enemy Boomtypes down quickly; let a friendly Gobwalker Recharge off them at <15% HP if needed.',
    consequence: 'Applies stacking Vulnerability Up (Meltyspume) and Heavy (Heavydoom) onto players.',
    summary: true,
  },
  {
    id: 'wave-progression',
    name: '9-Wave Gauntlet (Soldiers & Snipers)',
    tell: 'Quickthinx Allthoughts announces waves across 9 continuous spawns',
    categories: ['adds'],
    severity: 'moderate',
    action: 'Tanks gather Gordian Soldiers and Snipers on one side of Hangar 12 for fast AoE.',
    consequence: 'Scattered adds delay wave clears and leave later waves overlapping.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-2',
  difficulty: 'normal',
  encounters: [
    {
      id: 'cuff-gauntlet',
      name: 'Hangar 12 Gauntlet',
      subtitle: '9-Wave Defense',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'A 9-wave goblin and machina gauntlet with no single boss. Have 1–2 DPS pilot the blue Magitek Gobwalker G-VII units to stack Meltyspume on heavy targets and drag Bombs away with Stickyloom while the party clears priority adds.',
      mechanics,
      phases: [
        {
          id: 'early-waves',
          name: 'Waves 1–3 — Opening Packs & First Jagd Doll',
          trigger: 'Pull in Hangar 12 (Quickthinx opens with Gobwalkers)',
          order: 'fixed',
          sequence: [
            { mechanic: 'gobwalker-vehicle', note: '1–2 DPS mount the blue Gobwalker units (do not dismount early)' },
            { mechanic: 'wave-progression', note: 'Wave 1: 2 Gordian Soldiers' },
            { mechanic: 'hardhelm-hardmind', note: 'Wave 2: 1 Hardhelm, 1 Sniper, 2 Soldiers' },
            { mechanic: 'jagd-doll', note: 'Wave 3: 1 Jagd Doll, 1 Hardmind, 2 Soldiers' },
          ],
        },
        {
          id: 'bomb-waves',
          name: 'Waves 4–6 — Carpet Bomb, Gobwidows & Breakblocks',
          trigger: 'Quickthinx: "rain gobbie bombs on uplanders!"',
          order: 'fixed',
          sequence: [
            { mechanic: 'boomtype-gobwalker', note: 'Wave 4: 1 Boomtype Gobwalker, 4 Soldiers + Bombs begin' },
            { mechanic: 'bomb-explosion', note: 'Gobwalker drags Bombs away with Stickyloom (Waves 4–8)' },
            { mechanic: 'gobwidow-charged-soldiers', note: 'Wave 5: 2 Magitek Gobwidow G-IX + Bombs' },
            { mechanic: 'hardhelm-hardmind', note: 'Wave 6: 1 Jagd Doll, 1 Hardhelm, 1 Hardmind, 2 Soldiers + Bombs' },
          ],
        },
        {
          id: 'final-waves',
          name: 'Waves 7–9 — Heavy Overlapping Waves',
          trigger: 'Quickthinx: "Readymake big guns!"',
          order: 'fixed',
          sequence: [
            { mechanic: 'boomtype-gobwalker', note: 'Wave 7: 1 Boomtype Gobwalker, 3–4 Soldiers + Bombs' },
            { mechanic: 'gobwidow-charged-soldiers', note: 'Wave 8: 1 Gobwidow, 1 Jagd Doll, 1 Boomtype, 2 Soldiers + Bombs' },
            { mechanic: 'jagd-doll', note: 'Wave 9: 1 Gobwidow, 2 Jagd Dolls, 1 Hardhelm (Bombs stop)' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, G8_SRC, FF_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Game8 JP, FF14 Online Wiki JP, and XIVAPI v2; independently audited by subagent 906e24e5-2f68-448c-ac60-ee6184d93d8f. Summary and Detailed 9-wave sequence both complete (0 inventory gaps). Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'bomb-explosion': {
    tank: 'Keep enemy waves clustered on one side of Hangar 12 so the Gobwalker has space to park Bombs opposite.',
    healer: 'Heal raid damage if any Bomb explodes near the stack and watch Fire Resistance Down stacks.',
    dps: 'Gobwalker pilot: grapple Bombs immediately with Stickyloom and drag them to an empty corner.',
  },
  'jagd-doll': {
    tank: 'Face Jagd Dolls away from melee/healers for Kaltstrahl and mitigate auto-attacks as Pressure Increase climbs.',
    dps: 'Burn Jagd Dolls quickly with Meltyspume stacks; step out of 4y Blitzstrahl circles.',
  },
  'gobwalker-vehicle': {
    tank: 'Re-provoke or AoE goblins whenever Cracklyplume’s Temporary Insanity (30s) expires, as it resets enmity.',
    dps: '1–2 DPS mount the blue Gobwalkers at pull (they disappear on dismount); spam Meltyspume and pull Bombs.',
  },
  'hardhelm-hardmind': {
    dps: 'Target Hardhelms and Hardminds immediately (or stun with Cracklyplume) before they shield the pack.',
  },
  'gobwidow-charged-soldiers': {
    tank: 'Hold Gobwidows away from Soldiers if possible; pick up new wave spawns promptly.',
    healer: 'Watch for sudden 30y Gobbieboom bursts if Charged Soldiers die unstunned near the raid.',
  },
  'boomtype-gobwalker': {
    tank: 'Mitigate Meltyspume Vulnerability Up stacks on the tank.',
    dps: 'Focus Boomtypes down; if piloting a Gobwalker low on EP, use Recharge once it stalls below 15% HP.',
  },
});

export const alexander2: Guide = withVisuals(withRoleTips, {
  'bomb-explosion': bombExplosion,
  'jagd-doll': jagdDoll,
  'gobwalker-vehicle': gobwalkerVehicle,
  'hardhelm-hardmind': hardhelmHardmind,
  'gobwidow-charged-soldiers': gobwidowChargedSoldiers,
  'boomtype-gobwalker': boomtypeGobwalker,
  'wave-progression': waveProgression,
});
