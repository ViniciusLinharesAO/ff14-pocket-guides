import { polar } from '../../diagram/geometry';
import {
  FULL_PARTY,
  enrage,
  players,
  raidwide,
  staging,
} from '../../diagram/templates';
import type { DiagramDef, Effect } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-02';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Arm of the Father',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Father',
  supports: 'Four-phase rotation (Human, Hand, Tornado, Final), electric edge hazard, Protean Wave, Sluice, Wash Away, Liquid Limb, Lubricants, Drainage, Ferrofluid, and Cascade.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Arm of the Father combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-arm-of-the-father.html',
  supports: 'Normal-mode action IDs, add roster (Liquid Limb, Gear Lubricant, Piston Lubricant, Hydrate Core), and status IDs (Atrophy, Blunt Resistance Down, Positive/Negative Charge).',
  accessed: ACCESSED,
};

const CB_SRC = {
  title: 'Cactbot — A3 Normal timeline (a3n.txt)',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a3n.txt',
  supports: 'Exact Normal-mode phase transitions (Valve for Final phase, Hydromorph for form shifts), Splash x3/x4 counts, and Savage exclusion verification.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Gordias A3 Normal)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=3881,4846,4847,4848,4849,4850,4851,4852,4853,4854,4855,4856,4858,4861,4862,4863,4867,4868,4869,4870,4871,4872,4873,4874,4875,4876,4877,4878&fields=Name,Cast100ms,EffectRange,CastType,Unknown15',
  supports: 'Verified English spellings, cast times, effect ranges, and cast types including Hydromorph (3881) and Mucilage (4878).',
  accessed: ACCESSED,
};

const ELECTRIC_ARENA = { shape: 'circle' as const, edge: 'deadly' as const };

// ─────────────────────────── Diagrams ───────────────────────────

const electrifiedEdge: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Tank Living Liquid centered; electrified rim stuns & paralyzes' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, staging(FULL_PARTY)),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 43, outer: 50, tone: 'danger', resolve: 0 },
  ],
  alt: 'The circular arena is bordered by an electrified perimeter that inflicts Stun, Electrocution, and Paralysis. Tank Living Liquid in the center and stay clear of the outer rim.',
};

const washAway: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Wash Away: raidwide knockback in random outward directions', duration: 1900 },
    { caption: 'Everyone stacks dead center (or uses Arm’s Length / Surecast)', duration: 2200 },
    { caption: 'Knockback stops safely inside the electrified perimeter', duration: 2200 },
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
            polar(i * 45, 7),
            polar(i * 45, 34),
          ],
        ]),
      ),
    ),
  ],
  effects: [
    { kind: 'knockback', at: [0, 0], r: 34, steps: [1, 2], resolve: 2, tone: 'warn' },
  ],
  alt: 'In Hand form, Wash Away knocks every player outward almost the full radius of the platform. Stand at the exact center or use knockback immunity so you do not land in the electrified rim.',
  keyStep: 1,
};

const fluidStrike: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Hand form: tanks share 10y Fluid Strike cleave in front', duration: 1900 },
    { caption: 'Liquid Limb spawns; OT grabs it and tanks separate hands', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[-10, 0], [-16, 0]], facing: [0, -90] },
    { kind: 'add', id: 'limb', pos: [[16, 0], [16, 0]], label: 'Liquid Limb', size: 4.5, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [[-12, -13], [-30, 0]],
      t2: [[-8, -13], [30, 0]],
      h1: [[-18, 16], [-10, 18]],
      h2: [[18, 16], [10, 18]],
      d1: [[-8, 10], [-6, -12]],
      d2: [[8, 10], [6, -12]],
      d3: [[-12, 22], [-4, 24]],
      d4: [[12, 22], [4, 24]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: [0, -90], angle: 90, r: 24, steps: [0, 1], resolve: 1 },
    { kind: 'cone', at: 'limb', dir: 90, angle: 90, r: 24, steps: [1, 1], resolve: 1 },
    ...['t1', 't2'].map((id): Effect => ({ kind: 'marker', marker: 'tankbuster', on: id, steps: [0, 0] })),
  ],
  alt: 'In Hand form, both tanks stack in front to share Fluid Strike. When Liquid Limb splits off, the off-tank takes it and both tanks separate and face the hands outward away from each other and the party.',
  keyStep: 1,
};

const lubricantAdds: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Tornado phase: Gear & Piston Lubricants crawl to the rim', duration: 1900 },
    { caption: 'Stun Piston Lubricant on Mucilage; kill all before the rim', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'gear', pos: [[-14, -12], [-22, -18]], label: 'Gear', size: 3.4 },
    { kind: 'add', id: 'piston', pos: [[14, 10], [20, 14]], label: 'Piston (Stun)', size: 3.8 },
    ...players(FULL_PARTY, {
      t1: [[-8, -22], [-18, -24]],
      t2: [[10, -18], [16, 4]],
      h1: [[-22, 8], [-22, 8]],
      h2: [[22, -8], [22, -8]],
      d1: [[-18, -4], [-26, -12]],
      d2: [[14, 20], [24, 20]],
      d3: [[-12, 22], [-16, 22]],
      d4: [[24, 6], [28, 12]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 11, tone: 'ice' },
    { kind: 'arrow', from: [-14, -12], to: [-30, -26], steps: [0, 1] },
    { kind: 'arrow', from: [14, 10], to: [30, 22], steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'piston', steps: [1, 1] },
  ],
  alt: 'During Tornado phase, Gear and Piston Lubricants crawl from the center toward the electrified rim. Stun Piston Lubricants when they cast Mucilage halfway out and kill all adds before they trigger Current Leakage.',
  keyStep: 1,
};

const drainage: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Drainage: orange tether targets a random player', duration: 1900 },
    { caption: 'A tank intercepts the tether and steps clear of allies', duration: 2300 },
    { caption: 'Heavy 6y blast explodes safely on the tank', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[-14, 8], [10, 16], [28, 22]],
      t2: [[0, -16], [0, -16], [0, -16]],
      h1: [[-24, 2], [-24, 2], [-24, 2]],
      h2: [[14, 22], [2, 22], [2, 22]],
      d1: [[-16, -12], [-16, -12], [-16, -12]],
      d2: [[16, -12], [16, -12], [16, -12]],
      d3: [[-22, 18], [-22, 18], [-22, 18]],
      d4: [[-4, 26], [-10, 26], [-10, 26]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 10, tone: 'ice' },
    { kind: 'tether', from: 'boss', to: 'h2', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 't1', tone: 'danger', steps: [1, 2] },
    { kind: 'circle', at: 't1', r: 10, tone: 'danger', steps: [2, 2], resolve: 2 },
    { kind: 'arrow', from: [-14, 8], to: [24, 20], steps: [0, 1] },
  ],
  alt: 'Drainage tethers a random player from the Tornado. A tank runs through the orange tether to intercept it and moves away from the raid before the heavy 6y AoE hits.',
  keyStep: 1,
};

const cascadeEnrage = enrage({
  arena: ELECTRIC_ARENA,
  caption: 'Cascade (10s): hard enrage in Final phase wipes the raid',
  alt: 'If Living Liquid is not defeated in Final phase, a 10-second Cascade hard enrage wipes the party.',
});

const ferrofluid: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Ferrofluid: two tethered players get + or - charges', duration: 1900 },
    { caption: 'Same signs (++ / --) stack center; opposite (+-) spread apart', duration: 2300 },
    { caption: 'Push/pull resolves safely without colliding or hitting edge', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14], [0, -14]],
      t2: [[14, -8], [14, -8], [14, -8]],
      // D1 & D2 illustrate opposite signs (+-) spreading far apart so pull doesn't collide
      d1: [[-16, 12], [-34, 16], [-16, 16]],
      d2: [[16, 12], [34, 16], [16, 16]],
      // H1 & H2 illustrate same signs (++) stacking near center so push stops in-bounds
      h1: [[-12, -20], [-4, -22], [-22, -22]],
      h2: [[12, -20], [4, -22], [22, -22]],
      d3: [[-8, 22], [-8, 24], [-8, 24]],
      d4: [[8, 22], [8, 24], [8, 24]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'd1', to: 'd2', tone: 'warn', steps: [0, 2] },
    { kind: 'tether', from: 'h1', to: 'h2', tone: 'safe', steps: [0, 2] },
    { kind: 'arrow', from: [-16, 12], to: [-32, 16], steps: [0, 1] },
    { kind: 'arrow', from: [16, 12], to: [32, 16], steps: [0, 1] },
  ],
  alt: 'Ferrofluid marks tethered pairs with Positive (+) or Negative (-) charges. Same-sign pairs stack near the center so they are pushed safely within the arena; opposite-sign pairs run far apart so they are pulled together without colliding.',
  keyStep: 1,
  note: 'Top pair (H1/H2) shows same signs stacking; bottom pair (D1/D2) shows opposite signs spreading.',
};

const proteanWave: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Protean Wave: directional cones telegraph toward players', duration: 1900 },
    { caption: 'Sidestep into the safe gaps between cones', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [12, -10]],
      t2: [[16, -6], [24, 4]],
      h1: [[-22, 6], [-26, -6]],
      h2: [[22, 12], [12, 22]],
      d1: [[-12, 12], [-18, 8]],
      d2: [[12, 12], [18, 8]],
      d3: [[-6, 22], [0, 24]],
      d4: [[8, 22], [-10, -14]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 30, r: 44, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 75, angle: 30, r: 44, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 150, angle: 30, r: 44, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 235, angle: 30, r: 44, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 300, angle: 30, r: 44, resolve: 1 },
  ],
  alt: 'Living Liquid fires multiple directional cone AoEs (Protean Wave) that knock back anyone hit. Sidestep into the safe gaps between the cones.',
  keyStep: 1,
  note: 'Cone count and angles illustrative.',
};

const sluice: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Sluice: 4 spread markers + 5y circles under random players', duration: 1900 },
    { caption: 'Marked players spread apart; everyone steps out of circles', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -28]],
      t2: [[14, -8], [28, -14]],
      h1: [[-20, 6], [-32, 8]],
      h2: [[20, 8], [32, 10]],
      d1: [[-10, 12], [-20, 22]],
      d2: [[10, 12], [20, 22]],
      d3: [[-6, 22], [-10, 32]],
      d4: [[8, 22], [12, 32]],
    }),
  ],
  effects: [
    ...['t1', 'h1', 'd2', 'd3'].map((id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: 8, resolve: 1 })),
    { kind: 'circle', at: [14, -8], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-10, 12], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [8, 22], r: 7, tone: 'danger', resolve: 1 },
  ],
  alt: 'Sluice places spread markers on four players while telegraphing 5y circle AoEs under random players. Marked players spread out and everyone moves out of the floor circles.',
  keyStep: 1,
  note: 'Spread targets and floor circle count illustrative.',
};

const cascadePuddles: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Cascade: raidwide hit spawns 3 static Dropsy puddles', duration: 1900 },
    { caption: 'Heal raidwide and stay out of the 3 water pools', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -8], [12, -8]],
      h1: [[-16, 12], [-14, 10]],
      h2: [[16, 12], [14, 10]],
      d1: [[-8, 10], [-8, 10]],
      d2: [[8, 10], [8, 10]],
      d3: [[-10, 20], [-6, 18]],
      d4: [[10, 20], [6, 18]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', resolve: 0, steps: [0, 0] },
    { kind: 'puddle', at: [-24, -18], r: 10, tone: 'ice', steps: [1, 1] },
    { kind: 'puddle', at: [24, -18], r: 10, tone: 'ice', steps: [1, 1] },
    { kind: 'puddle', at: [0, 28], r: 10, tone: 'ice', steps: [1, 1] },
  ],
  alt: 'In Final phase, Cascade deals raidwide damage and leaves three large water puddles around the arena. Avoid standing or being pushed into them to prevent Dropsy.',
  keyStep: 1,
  note: 'Puddle positions illustrative.',
};

const fluidSwing: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Fluid Swing: 8y frontal cleave (Blunt Res. Down in Final)', duration: 1900 },
    { caption: 'MT holds boss away; tanks swap every 4–5 stacks in Final', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [14, -6]],
      t2: [[14, -6], [0, -14]],
      h1: [[-22, 10], [-22, 10]],
      h2: [[22, 10], [22, 10]],
      d1: [[-14, 14], [-14, 14]],
      d2: [[14, 14], [14, 14]],
      d3: [[-8, 24], [-8, 24]],
      d4: [[8, 24], [8, 24]],
    }),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 24, resolve: 1, steps: [0, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 0] },
    { kind: 'marker', marker: 'tankbuster', on: 't2', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [14, -6], to: [2, -14], steps: [1, 1] },
  ],
  alt: 'Fluid Swing cleaves 8y in front of Living Liquid during Human phases. In Final phase it applies Blunt Resistance Down, so tanks swap every 4 to 5 stacks while non-tanks stay behind.',
  keyStep: 1,
};

const tornadoContamination: DiagramDef = {
  arena: ELECTRIC_ARENA,
  steps: [
    { caption: 'Tornado phase: boss is invulnerable inside a Dropsy pool', duration: 1900 },
    { caption: 'Stay clear of center pool; heal Contamination raidwides', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[0, -20], [0, -20]],
      t2: [[18, -10], [18, -10]],
      h1: [[-20, 8], [-20, 8]],
      h2: [[20, 8], [20, 8]],
      d1: [[-16, -12], [-16, -12]],
      d2: [[14, 18], [14, 18]],
      d3: [[-14, 18], [-14, 18]],
      d4: [[0, 24], [0, 24]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 0], r: 11, tone: 'ice' },
    { kind: 'raidwide', tone: 'danger', resolve: 1, steps: [1, 1] },
  ],
  alt: 'During Tornado phase, Living Liquid becomes invulnerable at the center inside a damaging Dropsy pool while casting Contamination and Severe Contamination pulses.',
  keyStep: 1,
};

const splash = raidwide({
  arena: ELECTRIC_ARENA,
  caption: 'Splash: 3x raidwide pulses in P1 (4x in Final); heal through',
  alt: 'Splash fires three consecutive raidwide AoEs in Phase 1 and four in Final phase. Stay grouped for AoE healing.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const mechanics: Mechanic[] = [
  {
    id: 'electrified-edge',
    name: 'Electrified Perimeter & Form Shifts',
    tell: 'Glowing electric outer ring; Living Liquid shifts Human -> Hand -> Tornado x2 -> Final',
    categories: ['arena', 'knockback'],
    severity: 'lethal',
    action: 'Keep Living Liquid centered and never step or get knocked into the electrified outer rim.',
    consequence: 'Touching the perimeter inflicts Stun (3s), Electrocution DoT, and Paralysis (15s), often causing deaths.',
    details: [
      'Living Liquid cycles Human (Anthropomorph), Hand (Chiromorph), and Tornado (Anemomorph) forms twice before forcing Final Human phase around ~35% HP (Valve).',
    ],
    summary: true,
  },
  {
    id: 'wash-away',
    name: 'Wash Away',
    tell: '3.0s cast in Hand form (Chiromorph)',
    categories: ['knockback', 'raidwide'],
    severity: 'lethal',
    action: 'Stack dead center of the arena (or use Arm’s Length / Surecast) before the cast finishes.',
    consequence: 'Knocks everyone outward in random directions almost the full arena radius — anyone off-center is thrown into the electrified edge.',
    summary: true,
  },
  {
    id: 'fluid-strike',
    name: 'Fluid Strike & Liquid Limb',
    tell: 'Heavy 10y frontal cleave in Hand form; boss later splits off Liquid Limb add',
    categories: ['cone', 'cleave', 'adds'],
    severity: 'lethal',
    action: 'Both tanks stack in front to share Fluid Strike before the split; OT grabs Liquid Limb and tanks separate both hands facing outward.',
    consequence: 'Solo-soaking the pre-split cleave or stacking both hands after the split overwhelms tanks with Blunt Resistance Down.',
    details: [
      'Both hands continue cleaving with Fluid Strike (7 hits in Normal) until Tornado phase begins.',
    ],
    summary: true,
  },
  {
    id: 'lubricant-adds',
    name: 'Gear & Piston Lubricants (Mucilage)',
    tell: 'Adds spawn near center during Tornado phase and crawl toward the outer rim',
    categories: ['adds', 'aoe'],
    severity: 'lethal',
    action: 'Stun Piston Lubricants when they cast Mucilage (4.0s) halfway out and burn all Lubricants before they reach the edge.',
    consequence: 'Killing a Lubricant triggers minor Oil Blast; letting one reach the electric rim triggers massive raidwide Current Leakage.',
    details: [
      'Gear Lubricants have low HP and die quickly; Piston Lubricants have higher HP and rush the edge unless stunned during Mucilage.',
    ],
    summary: true,
  },
  {
    id: 'drainage',
    name: 'Drainage',
    tell: 'Orange tether connecting the Tornado to a random player',
    categories: ['tether', 'tankbuster'],
    severity: 'lethal',
    action: 'A tank intercepts the orange tether and moves away from teammates before it explodes.',
    consequence: 'Deals heavy 6y AoE damage that easily kills non-tanks caught by the tether or splash.',
    summary: true,
  },
  {
    id: 'cascade-enrage',
    name: 'Cascade (Hard Enrage)',
    tell: '10.0s Cascade cast late in Final phase',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Defeat Living Liquid before the 10-second Cascade finishes.',
    consequence: 'Wipes the entire raid.',
    summary: true,
  },
  {
    id: 'ferrofluid',
    name: 'Ferrofluid (+ / - Magnets)',
    tell: '6.0s cast tethering two players with red + (Positive) or blue - (Negative) overhead signs',
    categories: ['tether', 'stack', 'spread'],
    severity: 'high',
    action: 'Matching signs (++ or --): stack near center. Opposite signs (+-): run far apart.',
    consequence: 'Same signs push apart (can hit the electric rim if not centered); opposite signs pull together and inflict Atrophy (-30% all stats for 40s) if players collide.',
    details: [
      'Appears in both Tornado phase and Final phase; in Final phase, watch out not to get pushed into Cascade water puddles.',
    ],
    summary: true,
  },
  {
    id: 'protean-wave',
    name: 'Protean Wave',
    tell: '3.0s cast telegraphing multiple 36y/39y directional cones in Human & Final phases',
    categories: ['cone', 'knockback'],
    severity: 'high',
    action: 'Sidestep out of the telegraphed cones into safe gaps.',
    consequence: 'Deals moderate damage and knocks hit players back (potentially into the electric rim or Cascade puddles).',
    summary: true,
  },
  {
    id: 'sluice',
    name: 'Sluice',
    tell: '3.0s cast putting spread markers on 4 players plus 5y floor circles under random players',
    categories: ['spread', 'aoe'],
    severity: 'moderate',
    action: 'Marked players spread apart; everyone steps out of the ground circle telegraphs.',
    consequence: 'Overlapping Sluice markers or floor circles deals heavy damage.',
    summary: true,
  },
  {
    id: 'cascade-puddles',
    name: 'Cascade (Water Puddles)',
    tell: '4.0s raidwide cast at Final phase entry and periodically thereafter',
    categories: ['raidwide', 'puddle'],
    severity: 'moderate',
    action: 'Healers heal the raidwide; everyone avoids standing or getting pushed into the 3 large water puddles.',
    consequence: 'Standing in Cascade puddles inflicts Dropsy DoT.',
    summary: true,
  },
  {
    id: 'fluid-swing',
    name: 'Fluid Swing',
    tell: 'Instant 8y frontal cone cleave in Human & Final phases',
    categories: ['cone', 'cleave', 'debuff'],
    severity: 'moderate',
    action: 'MT faces Living Liquid away from the party; in Final phase, swap tanks every 4–5 Blunt Resistance Down stacks.',
    consequence: 'Cleaves non-tanks in front and escalates damage taken on the MT in Final phase.',
    summary: true,
  },
  {
    id: 'tornado-contamination',
    name: 'Tornado Pool & Contamination',
    tell: 'Center water pool + Contamination / Severe Contamination magic pulses during Tornado phase',
    categories: ['raidwide', 'puddle'],
    severity: 'moderate',
    action: 'Stay out of the central Dropsy pool while Living Liquid is invulnerable; healers top through pulses.',
    consequence: 'Stepping inside the center pool inflicts Dropsy DoT.',
    summary: true,
  },
  {
    id: 'splash',
    name: 'Splash',
    tell: 'Rapid unavoidable raidwide pulses (3x in Phase 1, 4x in Final phase)',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Stay within healing range and mitigate/heal through the multi-hit pulse.',
    consequence: 'Cumulative party-wide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-3',
  difficulty: 'normal',
  encounters: [
    {
      id: 'living-liquid',
      name: 'Living Liquid',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Stay out of the electrified arena rim. Living Liquid cycles Human, Hand, and Tornado forms twice before Final phase (~35% HP): dodge Protean Wave, stack dead center for Wash Away, share then split Fluid Strike, intercept Drainage, stun Piston Lubricants, and resolve + / - Ferrofluid magnets.',
      mechanics,
      phases: [
        {
          id: 'p1-human',
          name: 'Phase 1 — Human (Anthropomorph)',
          trigger: 'Pull (and after Tornado phase until ~35% HP)',
          order: 'fixed',
          sequence: [
            { mechanic: 'electrified-edge', note: 'Tank centered; keep away from electric rim' },
            { mechanic: 'fluid-swing', note: 'MT keeps boss faced away' },
            { mechanic: 'protean-wave' },
            { mechanic: 'sluice' },
            { mechanic: 'splash', note: '3 consecutive raidwides' },
          ],
        },
        {
          id: 'p2-hand',
          name: 'Phase 2 — Hand (Chiromorph) & Liquid Limb',
          trigger: 'Hydromorph shifts boss into a giant hand',
          order: 'fixed',
          sequence: [
            { mechanic: 'fluid-strike', note: 'Tanks stack in front to share pre-split cleave' },
            { mechanic: 'wash-away', note: 'Stack dead center or use knockback immunity' },
            { mechanic: 'fluid-strike', note: '2 more cleaves, then Liquid Limb splits (7 dual cleaves)' },
          ],
        },
        {
          id: 'p3-tornado',
          name: 'Phase 3 — Tornado (Anemomorph)',
          trigger: 'Hydromorph shifts boss into center tornado',
          order: 'variable',
          sequence: [
            { mechanic: 'tornado-contamination', note: 'Avoid center Dropsy pool; heal Contamination pulses' },
            { mechanic: 'lubricant-adds', note: 'Stun Piston Lubricants on Mucilage; kill all adds' },
            { mechanic: 'drainage', note: 'Tank intercepts orange tether away from party' },
            { mechanic: 'ferrofluid', note: 'Same signs stack center; opposite signs spread' },
          ],
        },
        {
          id: 'p4-final',
          name: 'Phase 4 — Final Human Form',
          trigger: 'Valve (~35% HP or after 2 cycles)',
          order: 'variable',
          sequence: [
            { mechanic: 'cascade-puddles', note: 'Raidwide + 3 static Dropsy pools' },
            { mechanic: 'fluid-swing', note: 'Applies Blunt Resistance Down — tank swap at 4–5 stacks' },
            { mechanic: 'ferrofluid', note: 'Resolve magnets without pushing into Cascade pools' },
            { mechanic: 'protean-wave' },
            { mechanic: 'sluice' },
            { mechanic: 'splash', note: '4 consecutive raidwides' },
            { mechanic: 'cascade-enrage', note: '10.0s hard enrage if DPS falls behind' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, CB_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, Cactbot a3n.txt, and XIVAPI v2; independently audited by subagent 343ac9c9-ca7a-44a6-aefe-1681467a2862. Summary and Detailed phase coverage complete (0 inventory gaps); Savage-only mechanics (Digititis, Hand of Parting/Prayer, Liquid Gaol/Throttle, Embolus) verified absent from Normal. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'electrified-edge': {
    tank: 'Hold Living Liquid in the center of the arena so melee have safe flanks.',
  },
  'wash-away': {
    tank: 'Move into the exact center with the party (or use Arm’s Length) so you are not knocked into the rim.',
    healer: 'Heal after the knockback and Rescue anyone caught in the electric edge.',
  },
  'fluid-strike': {
    tank: 'Share Fluid Strike together before the split; once Liquid Limb spawns, OT provokes it and both tanks face them outward.',
  },
  'lubricant-adds': {
    tank: 'Use Low Blow to stun Piston Lubricants when they cast Mucilage halfway to the edge.',
    dps: 'Melee stun Mucilage if tanks are busy; burst Gear and Piston Lubricants before they reach the rim.',
  },
  drainage: {
    tank: 'Run through the orange tether to take Drainage off a teammate, then stand clear of the group.',
    healer: 'Spot-heal the tank soaking Drainage.',
  },
  ferrofluid: {
    healer: 'If two players with opposite signs collide, top them up and note 40s Atrophy.',
  },
  'cascade-puddles': {
    healer: 'Heal Cascade raidwides and watch anyone clipped by a Dropsy pool.',
  },
  'fluid-swing': {
    tank: 'In Final phase, tank swap every 4–5 stacks of Blunt Resistance Down.',
  },
});

export const alexander3: Guide = withVisuals(withRoleTips, {
  'electrified-edge': electrifiedEdge,
  'wash-away': washAway,
  'fluid-strike': fluidStrike,
  'lubricant-adds': lubricantAdds,
  drainage,
  'cascade-enrage': cascadeEnrage,
  ferrofluid,
  'protean-wave': proteanWave,
  sluice,
  'cascade-puddles': cascadePuddles,
  'fluid-swing': fluidSwing,
  'tornado-contamination': tornadoContamination,
  splash,
});
