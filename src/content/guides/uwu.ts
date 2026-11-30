import {
  FULL_PARTY,
  addsAppear,
  enrage,
  frontalCone,
  inOrOut,
  linesPattern,
  players,
  raidwide,
  ring,
  stackOn,
  tankSwap,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { ACCESSED, wiki, withTips, withVisuals, xivapi } from './shared';

const SRC = wiki(
  "The_Weapon%27s_Refrain_(Ultimate)",
  'Phase structure, Garuda and Ifrit abilities and strategy sequence, Aetherically Charged / Beyond Limits, enrages.',
);

// ─────────────────────────── Garuda ───────────────────────────

const mistralSong: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Green marker on a healer', duration: 2000 },
    { caption: 'Healer moves toward the main tank; tank steps between', duration: 2600 },
    { caption: 'Garuda fires the line: the tank takes it', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -38], facing: [180, 180, 200] },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [-8, -18], [-8, -18]],
      t2: [[8, 6], [8, 6], [8, 6]],
      h1: [[-18, 10], [-16, 6], [-16, 6]],
      h2: [[14, 16], [14, 16], [14, 16]],
      d1: [[-8, 18], [-2, 20], [-2, 20]],
      d2: [[2, 24], [6, 26], [6, 26]],
      d3: [[20, 4], [22, 2], [22, 2]],
      d4: [[-24, 20], [-24, 22], [-24, 22]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'h1', steps: [0, 1] },
    { kind: 'line', from: 'boss', dir: 'h1', width: 8, length: 26, steps: [2, 2], resolve: 2, tone: 'safe' },
    { kind: 'circle', at: 't1', r: 8, steps: [2, 2], resolve: 2 },
  ],
  alt: 'Mistral Song marks a healer. The healer moves toward the main tank and the tank stands between the healer and Garuda, so the line hits the tank first; a wind AoE then drops under the tank, away from the party.',
  keyStep: 1,
};

const featherRain: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Garuda vanishes; small circles appear under players', duration: 1800 },
    { caption: 'Step out of your circle', duration: 2200 },
  ],
  entities: [
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 16), polar(i * 45 + 22, 18)]])),
    ),
  ],
  effects: ring(8, 16, 0).map((p): Effect => ({ kind: 'circle', at: p, r: 5, resolve: 1 })),
  alt: 'Feather Rain drops small circles under every player; each player sidesteps out of theirs.',
  keyStep: 1,
};

const eyeOfStorm: DiagramDef = {
  arena: { shape: 'circle', scale: [1, 0.62], edge: 'deadly' },
  steps: [
    { caption: 'Purple AoE marks the arena edge', duration: 2000 },
    { caption: 'Cyclone covers it: stay well inside', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 40), polar(i * 45, 20)]])),
    ),
  ],
  effects: [{ kind: 'donut', at: [0, 0], inner: 31, outer: 60, resolve: 1, tone: 'poison' }],
  alt: 'Eye of the Storm covers the outer ring of the arena with a cyclone that kills on contact. Everyone moves well inside; the arena effectively shrinks.',
  keyStep: 1,
};

const wickedWheel = inOrOut({
  shape: 'circle',
  r: 16,
  captions: ['Wicked Wheel: point-blank circle', 'Everyone out of melee range'],
  alt: 'Wicked Wheel is an instant-death circle around Garuda. Everyone steps out of melee range, tanks included.',
});

const slipstream = frontalCone({
  angle: 100,
  r: 42,
  captions: ['Slipstream: large frontal cleave', 'Stay out of the front (Stun)'],
  alt: 'Slipstream cleaves a large cone in front of Garuda. Only the tank faces her; everyone else stays behind or to the sides.',
});

// ─────────────────────────── Ifrit ───────────────────────────

const flamingCrush = stackOn({
  target: 'd2',
  at: [0, 20],
  captions: ['Flaming Crush: red arrow on a DPS', 'Everyone except Searing Wind healers stacks'],
  alt: 'Flaming Crush marks a DPS; the party stacks on them to split the damage.',
});

const eruption: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Eruption: circles under players, 2.5s fuse', duration: 1800 },
    { caption: 'Move out before they explode', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10] },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[-8, 4], [-8, 4]],
      h1: [[-22, 18], [-30, 26]],
      h2: [[20, 18], [20, 18]],
      d1: [[24, -20], [32, -12]],
      d2: [[-6, 16], [-6, 16]],
      d3: [[6, 16], [6, 16]],
      d4: [[-26, -16], [-34, -8]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-22, 18], r: 8, resolve: 1 },
    { kind: 'circle', at: [24, -20], r: 8, resolve: 1 },
    { kind: 'circle', at: [-26, -16], r: 8, resolve: 1 },
  ],
  alt: 'Eruption places circles under some players that explode after 2.5 seconds. Bait them away from the group and step out.',
  keyStep: 1,
};

const base: Guide = {
  dutyId: 'uwu',
  difficulty: 'ultimate',
  encounters: [
    {
      id: 'garuda',
      name: 'Garuda',
      subtitle: 'Phase 1',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Tank blocks Mistral Song, manage Thermal Low stacks for Mesohigh, and never touch Eye of the Storm. Resolving mechanics charges Garuda; at 4 stacks she awakens.',
      mechanics: [
        {
          id: 'mistral-song',
          name: 'Mistral Song',
          tell: 'Green marker on a healer; Garuda turns toward them.',
          categories: ['line', 'aoe'],
          severity: 'lethal',
          action: 'Main tank steps between Garuda and the marked healer to take the line.',
          consequence: 'The first player hit takes the line and drops a large wind AoE.',
          roles: {
            tank: 'Intercept the line from the side, between healer and boss.',
            healer: 'If marked: move away from the party and toward the main tank.',
          },
          details: ['When Chirada and Suparna are out, they mark a DPS and a healer; tanks intercept in front of the adds.'],
          diagram: mistralSong,
          summary: true,
        },
        {
          id: 'eye-of-the-storm',
          name: 'Eye of the Storm',
          tell: 'Purple AoE marks the arena edge; a cyclone covers it.',
          categories: ['arena', 'donut'],
          severity: 'lethal',
          action: 'Stay well inside the shrunken arena.',
          consequence: 'Touching the cyclone is instant death.',
          diagram: eyeOfStorm,
          summary: true,
        },
        {
          id: 'wicked-wheel',
          name: 'Wicked Wheel',
          tell: 'Point-blank AoE around Garuda.',
          categories: ['aoe'],
          severity: 'lethal',
          action: 'Get out of melee range.',
          consequence: 'Instant death.',
          details: ['When awakened it is followed by Wicked Tornado — step out, then back into her hitbox.'],
          diagram: wickedWheel,
          summary: true,
        },
        {
          id: 'wicked-tornado',
          name: 'Wicked Tornado',
          tell: 'Awakened follow-up to Wicked Wheel.',
          categories: ['donut'],
          severity: 'lethal',
          action: 'Get inside her hitbox (or far opposite).',
          consequence: 'Instant death.',
          summary: true,
        },
        {
          id: 'mesohigh',
          name: 'Mesohigh',
          tell: 'Adds tether to a random player.',
          categories: ['tether', 'debuff', 'raidwide'],
          severity: 'lethal',
          action: 'A player WITH Thermal Low stacks takes each tether.',
          consequence: 'Mesohigh dispels Thermal Low and damages the party; a player with no stacks dies.',
          roles: { dps: 'Pre-assigned DPS keep Thermal Low stacks to intercept.' },
          summary: true,
          uncertain: 'Exact stack thresholds for Thermal Low are not covered by the source.',
        },
        {
          id: 'slipstream',
          name: 'Slipstream',
          tell: 'Cast bar only.',
          categories: ['cone'],
          severity: 'high',
          action: 'Stay out of the front.',
          consequence: 'Damage and Stun.',
          diagram: slipstream,
          summary: true,
        },
        {
          id: 'feather-rain',
          name: 'Feather Rain',
          tell: 'Garuda disappears; small AoEs under players.',
          categories: ['aoe', 'debuff'],
          severity: 'high',
          action: 'Step out of the circle under you.',
          consequence: 'Heavy damage and Windburn.',
          diagram: featherRain,
          summary: true,
        },
        {
          id: 'downburst',
          name: 'Downburst',
          tell: 'No cast bar. Frontal cleave on the main tank.',
          categories: ['tankbuster', 'cleave'],
          severity: 'high',
          action: 'Tank faces Garuda away from the party.',
          roles: { tank: 'When awakened it hits both tanks — split it together.' },
          summary: true,
        },
        {
          id: 'friction',
          name: 'Friction',
          tell: 'Splash on a random player.',
          categories: ['aoe', 'debuff'],
          severity: 'moderate',
          action: 'Everyone hit gains a Thermal Low stack — follow your group\'s stack plan.',
          details: ['Cast twice in a row; three pre-assigned DPS take 2 stacks total while others take 1.'],
          summary: true,
        },
        {
          id: 'spiny-plume',
          name: 'Spiny Plume',
          tell: 'Add that tethers the first attacker.',
          categories: ['adds', 'debuff'],
          severity: 'high',
          action: 'A tank holds it for at most two Cyclone hits, then kill it. Step in the Gigastorm bubble to clear Thermal Low.',
          roles: { tank: 'Off-tank: take Spiny Plume; max two Cyclones.' },
          summary: true,
        },
        {
          id: 'satin-plume',
          name: 'Satin Plume',
          tell: 'Four adds, each tethering one DPS.',
          categories: ['adds', 'tether'],
          severity: 'high',
          action: 'Kill them before they put everyone to sleep.',
          roles: { dps: 'Kill your tethered plume.' },
          summary: true,
        },
        {
          id: 'mistral-shriek',
          name: 'Mistral Shriek',
          categories: ['raidwide'],
          severity: 'moderate',
          action: 'Mitigate and shield.',
          diagram: raidwide({ caption: 'Mistral Shriek: raid-wide damage.' }),
          summary: true,
        },
        {
          id: 'aerial-blast',
          name: 'Aerial Blast',
          tell: 'After the final Slipstream.',
          categories: ['enrage'],
          severity: 'lethal',
          action: 'Phase enrage — Garuda must die first.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'g-1',
          name: 'Opening',
          order: 'fixed',
          sequence: [
            { note: 'Pre-pull: assign 3 DPS to take Thermal Low. Main tank pulls Garuda to the north edge, facing away.' },
            { mechanic: 'slipstream' },
            { mechanic: 'mistral-song' },
            { mechanic: 'slipstream' },
            { mechanic: 'downburst' },
            { mechanic: 'satin-plume', note: 'Spawns with one Spiny Plume.' },
            { mechanic: 'spiny-plume' },
            { mechanic: 'feather-rain' },
            { mechanic: 'mistral-shriek' },
            { mechanic: 'friction', note: 'Twice in a row.' },
          ],
        },
        {
          id: 'g-2',
          name: 'Chirada & Suparna',
          trigger: '3 Aetherically Charged stacks',
          order: 'fixed',
          sequence: [
            { mechanic: 'eye-of-the-storm' },
            { note: 'Chirada and Suparna summoned; they Feather Rain and mark a DPS and a healer for Mistral Song.' },
            { mechanic: 'mistral-song', note: 'Tanks intercept in front of the adds.' },
            { mechanic: 'wicked-wheel', note: 'Pull Garuda to an edge.' },
            { mechanic: 'eye-of-the-storm' },
            { mechanic: 'satin-plume' },
            { mechanic: 'mesohigh', note: 'Tethers to the east and west adds.' },
          ],
        },
        {
          id: 'g-3',
          name: 'Awakened',
          trigger: '4th stack',
          order: 'fixed',
          sequence: [
            { mechanic: 'feather-rain' },
            { mechanic: 'slipstream' },
            { mechanic: 'wicked-wheel' },
            { mechanic: 'wicked-tornado' },
            { mechanic: 'downburst', note: 'Split by both tanks.' },
            { mechanic: 'slipstream' },
            { mechanic: 'aerial-blast' },
          ],
        },
      ],
    },
    {
      id: 'ifrit',
      name: 'Ifrit',
      subtitle: 'Phase 2',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Dodge dashes and Radiant Plumes, drop Searing Wind at the edge, and kill nails one at a time. Nail kill order sets where the clones dash from.',
      mechanics: [
        {
          id: 'crimson-cyclone',
          name: 'Crimson Cyclone',
          tell: 'Ifrit (or a clone) jumps to the edge and charges across.',
          categories: ['line'],
          severity: 'lethal',
          action: 'Get out of the dash path.',
          consequence: 'Instant death. Awakened dashes leave a lingering cross of fire.',
          details: ['Phase start: only the cardinals next to Ifrit are safe from the Radiant Plumes that follow.'],
          summary: true,
        },
        {
          id: 'radiant-plume',
          name: 'Radiant Plume',
          tell: 'Large circles that erupt into fire pillars after ~4s.',
          categories: ['aoe'],
          severity: 'lethal',
          action: 'Leave the circles immediately.',
          consequence: 'Instant death.',
          summary: true,
        },
        {
          id: 'searing-wind',
          name: 'Inferno Howl → Searing Wind',
          tell: 'Targets a healer.',
          categories: ['debuff', 'aoe'],
          severity: 'high',
          action: 'Targeted healer goes to the arena edge, away from the group.',
          consequence: 'Searing Wind pulses fire pillars; it still explodes if the healer dies.',
          roles: { healer: 'If targeted: move to the edge and stay away from the stack.' },
          summary: true,
        },
        {
          id: 'eruption',
          name: 'Eruption',
          tell: 'Circles under players, exploding after 2.5s.',
          categories: ['aoe'],
          severity: 'lethal',
          action: 'Bait them away from the group, then step out.',
          details: ['Nails must be hit by Eruption to be destroyed (per the source).'],
          diagram: eruption,
          summary: true,
        },
        {
          id: 'flaming-crush',
          name: 'Flaming Crush',
          tell: 'Red arrow on a random DPS.',
          categories: ['stack'],
          severity: 'lethal',
          action: 'Stack on the marked DPS (healers holding Searing Wind stay out).',
          consequence: 'Awakened: also applies Accursed Flame; more players shorten it.',
          diagram: flamingCrush,
          summary: true,
        },
        {
          id: 'infernal-nails',
          name: 'Infernal Nail',
          tell: 'Four nails spawn in two pairs (two close, two far).',
          categories: ['adds', 'raidwide'],
          severity: 'high',
          action: 'Kill nails one at a time.',
          consequence: 'Each nail death deals raid-wide damage and a short Vulnerability Up.',
          roles: { dps: 'Stagger nail kills; the order also sets later dash origins.' },
          summary: true,
        },
        {
          id: 'incinerate',
          name: 'Incinerate',
          tell: 'Fire tankbuster, three times; Fire Resistance Down.',
          categories: ['tankbuster'],
          severity: 'high',
          action: 'Tanks swap or use invulnerability.',
          roles: { tank: 'Swap between casts.' },
          summary: true,
        },
        {
          id: 'hellfire',
          name: 'Hellfire',
          categories: ['raidwide'],
          severity: 'high',
          action: 'Mitigate massive raid-wide damage.',
          summary: true,
        },
        {
          id: 'vulcan-burst',
          name: 'Vulcan Burst',
          tell: 'AoE under Ifrit with a big knockback.',
          categories: ['knockback'],
          severity: 'high',
          action: 'Be positioned so the knockback does not throw you into the wall.',
          summary: true,
          uncertain: 'The source says shields negate the knockback; verify before relying on it.',
        },
        {
          id: 'infernal-fetters',
          name: 'Infernal Fetters',
          tell: 'A DPS and the second-enmity player are tethered.',
          categories: ['tether', 'debuff'],
          severity: 'moderate',
          action: 'Fettered players stay close together.',
          consequence: 'Separating adds stacks of damage.',
          summary: true,
        },
      ],
    },
    { id: 'titan', name: 'Titan', subtitle: 'Phase 3', coverage: { summary: 'none', detailed: 'none' }, mechanics: [] },
    {
      id: 'lahabrea',
      name: 'Lahabrea',
      subtitle: 'Phase 4 · intermission',
      coverage: { summary: 'none', detailed: 'none' },
      mechanics: [],
    },
    {
      id: 'ultima-weapon',
      name: 'The Ultima Weapon',
      subtitle: 'Phase 5',
      coverage: { summary: 'none', detailed: 'none' },
      mechanics: [],
    },
  ],
  sources: [SRC, xivapi],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Partial guide: Garuda Summary and Ifrit essentials only. Titan, Lahabrea and Ultima Weapon are not written. Strategy notes follow the single community source; Ultimate groups often use other conventions.',
  },
};

// ─────────────────────────── V2: a visual for every mechanic ───────────────────────────

const mesohigh: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Adds east and west tether random players', duration: 2200 },
    { caption: 'Players with Thermal Low take the tethers', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24] },
    { kind: 'add', id: 'west', pos: [-40, 0], label: 'Add', size: 3.6 },
    { kind: 'add', id: 'east', pos: [40, 0], label: 'Add', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -34]],
      t2: [[10, -14]],
      h1: [[-8, 16], [-8, 16]],
      h2: [[8, 16], [8, 16]],
      d1: [[-14, 6], [-26, 2]],
      d2: [[14, 6], [26, 2]],
      d3: [[-4, 24]],
      d4: [[4, 24]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'west', to: 'h1', steps: [0, 0], tone: 'danger' },
    { kind: 'tether', from: 'east', to: 'h2', steps: [0, 0], tone: 'danger' },
    { kind: 'tether', from: 'west', to: 'd1', steps: [1, 1], tone: 'warn' },
    { kind: 'tether', from: 'east', to: 'd2', steps: [1, 1], tone: 'warn' },
    { kind: 'marker', marker: 'target', on: 'd1' },
    { kind: 'marker', marker: 'target', on: 'd2' },
  ],
  alt: 'Mesohigh tethers from the side adds to random players. Players carrying Thermal Low stacks (marked) step in to take the tethers; a player with no stacks would die.',
  note: 'Marked players carry Thermal Low; who intercepts is pre-assigned.',
  keyStep: 1,
};

const friction: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Splash on a random player: everyone hit gains Thermal Low.' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [0, -36],
      t2: [14, -16],
      h1: [-22, 18],
      h2: [24, 18],
      d1: [-4, 10],
      d2: [4, 14],
      d3: [-10, 26],
      d4: [12, 30],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'd2', r: 8, resolve: 0 },
    ...['d1', 'd2'].map((on): Effect => ({ kind: 'marker', marker: 'target', on })),
  ],
  alt: 'Friction splashes around a random player; everyone caught gains a Thermal Low stack. Groups decide in advance who takes extra stacks.',
};

const spiny = addsAppear({
  adds: [{ id: 'spiny', pos: [[20, 10], [34, 18]], label: 'Spiny Plume' }],
  tethers: [['spiny', 't2']],
  moves: { t2: [28, 12], d1: [26, 20], d2: [36, 26] },
  captions: ['Spiny Plume tethers its first attacker', 'Off-tank holds it; kill it after ≤2 Cyclones'],
  extra: [{ kind: 'puddle', at: [34, 18], r: 6, tone: 'safe', steps: [1, 1] }],
  alt: 'The off-tank holds Spiny Plume for at most two Cyclone hits, then it is killed. It leaves a Gigastorm bubble (green) that clears Thermal Low when stepped in.',
});

const satin = addsAppear({
  adds: [
    { id: 's1', pos: polar(60, 34), label: 'Satin' },
    { id: 's2', pos: polar(120, 34) },
    { id: 's3', pos: polar(240, 34) },
    { id: 's4', pos: polar(300, 34) },
  ],
  tethers: [
    ['s1', 'd1'],
    ['s2', 'd2'],
    ['s3', 'd3'],
    ['s4', 'd4'],
  ],
  moves: { d1: polar(60, 26), d2: polar(120, 26), d3: polar(240, 26), d4: polar(300, 26) },
  captions: ['Four Satin Plumes, each tethered to a DPS', 'Each DPS kills their plume'],
  alt: 'Four Satin Plumes each tether one DPS; they must die before they put everyone to sleep.',
});

const crimson = linesPattern({
  lines: [{ from: [0, -50], dir: 180, width: 18, length: 100 }],
  captions: ['Ifrit jumps to the edge and charges', 'Get out of the dash path'],
  safe: { t1: [-20, -10], t2: [20, -10], h1: [-22, 12], h2: [22, 12], d1: [-18, 24], d2: [18, 24], d3: [-26, 0], d4: [26, 0] },
  bossAt: [0, -44],
  alt: 'Crimson Cyclone: Ifrit jumps to the arena edge and dashes straight across; anyone in the path dies. Players move to either side.',
});

const radiant: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Large circles: fire pillars in ~4s', duration: 2000 },
    { caption: 'Leave the circles immediately', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -44], facing: 180 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 12), polar(260 + i * 5, 36)]]))),
  ],
  effects: ([[0, 0], polar(45, 26), polar(135, 26), polar(225, 22)] as Vec[]).map((at): Effect => ({ kind: 'circle', at, r: 13, resolve: 1 })),
  alt: 'Radiant Plume places large circles that erupt into fire pillars after about four seconds; players leave them at once.',
  note: 'Pattern varies; this layout is illustrative.',
  keyStep: 1,
};

const searing: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Inferno Howl targets a healer', duration: 2000 },
    { caption: 'Healer goes to the edge; Searing Wind pulses', duration: 2400 },
    { caption: 'Keep it away from the group until it ends', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10] },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(140 + i * 12, 20)]])),
      h1: [[-16, 14], [-38, -10], [-38, -10]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'h1', steps: [0, 0] },
    { kind: 'circle', at: 'h1', r: 9, steps: [1, 1], resolve: 1, tone: 'fire' },
    { kind: 'circle', at: 'h1', r: 9, steps: [2, 2], resolve: 2, tone: 'fire' },
  ],
  alt: 'Inferno Howl gives a healer Searing Wind, which pulses fire around them. The healer moves to the arena edge, away from the group.',
  keyStep: 1,
};

const nails = addsAppear({
  adds: [
    { id: 'n1', pos: [-14, -14], label: 'Nail' },
    { id: 'n2', pos: [14, -10] },
    { id: 'n3', pos: [-30, 22] },
    { id: 'n4', pos: [32, 24] },
  ],
  moves: { d1: [-18, -8], d2: [-10, -8], d3: [-20, -16], d4: [-8, -18] },
  captions: ['Four Infernal Nails spawn in two pairs', 'Kill them one at a time'],
  extra: [{ kind: 'raidwide', tone: 'fire', steps: [1, 1], resolve: 1 }],
  alt: 'Ifrit summons four Infernal Nails. Each nail death causes raid-wide damage and a short vulnerability, so they are destroyed one at a time.',
  note: 'Nail positions are random; the pair layout shown is illustrative.',
});

const vulcan: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Vulcan Burst: AoE under Ifrit with a big knockback', duration: 2000 },
    { caption: 'Knocked outward — not into the wall', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45 + 20, 9), polar(i * 45 + 20, 34)]]))),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 14, resolve: 0, steps: [0, 0] },
    { kind: 'knockback', at: 'boss', r: 30, resolve: 1, tone: 'warn' },
  ],
  alt: 'Vulcan Burst hits around Ifrit with a large knockback; players should be positioned so they are not thrown into the arena wall.',
  keyStep: 1,
};

const fetters: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'A DPS and the off-tank are fettered', duration: 2000 },
    { caption: 'Stay close to each other', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6] },
    ...players(FULL_PARTY, {
      t1: [[0, -18]],
      t2: [[16, -8], [8, 10]],
      h1: [[-14, 16]],
      h2: [[16, 20]],
      d1: [[-6, 24], [3, 14]],
      d2: [[8, 26]],
      d3: [[-20, 4]],
      d4: [[22, 4]],
    }),
  ],
  effects: [{ kind: 'tether', from: 't2', to: 'd1', tone: 'fire' }],
  alt: 'Infernal Fetters tethers a DPS to the second player on enmity. They stay close together; separating them increases the damage.',
  keyStep: 1,
};

const uwuV = withVisuals(base, {
  'wicked-tornado': inOrOut({
    shape: 'donut',
    r: 9,
    captions: ['Wicked Tornado (awakened)', 'Get inside her hitbox'],
    alt: 'Wicked Tornado is lethal everywhere except inside Garuda’s hitbox (or far away).',
  }),
  mesohigh,
  downburst: frontalCone({
    angle: 90,
    r: 36,
    tankbuster: true,
    captions: ['No cast bar: Downburst cleave on the tank', 'Point Garuda away from the party'],
    alt: 'Downburst is an untelegraphed frontal cleave on the main tank; everyone else stays out of the front.',
  }),
  friction,
  'spiny-plume': spiny,
  'satin-plume': satin,
  'aerial-blast': enrage({
    caption: 'Aerial Blast: Garuda phase enrage.',
    alt: 'After the final Slipstream, Aerial Blast wipes the raid if Garuda is still alive.',
  }),
  'crimson-cyclone': crimson,
  'radiant-plume': radiant,
  'searing-wind': searing,
  'infernal-nails': nails,
  incinerate: tankSwap({
    captions: ['Incinerate on the main tank', 'Fire Resistance Down applied', 'Swap tanks (or invuln)'],
    alt: 'Incinerate is cast three times; the tanks swap between casts because of the Fire Resistance Down debuff.',
  }),
  hellfire: raidwide({ caption: 'Hellfire: massive raid-wide damage.', alt: 'Hellfire hits the whole raid; mitigate and heal.' }),
  'vulcan-burst': vulcan,
  'infernal-fetters': fetters,
});

export const uwu = withTips(uwuV, {
  'mistral-shriek': { healer: 'Mitigate and shield through it.' },
  hellfire: { healer: 'Mitigate and heal through massive damage.' },
  'flaming-crush': { healer: 'If you hold Searing Wind, stay out of the stack.' },
  friction: { dps: 'Pre-assigned DPS take the extra Thermal Low stacks.' },
  'infernal-fetters': {
    tank: 'Off-tank: stay close to the fettered DPS.',
    dps: 'If fettered: stay close to the off-tank.',
  },
  'infernal-nails': { dps: 'Kill nails one at a time, never together.' },
});
