import { weepingCityInterludeSources } from '../movesets/weeping-city';
import { headstone } from './mhach-interludes';
import {
  FULL_PARTY,
  addsAppear,
  chased,
  cluster,
  linesPattern,
  lookAway,
  players,
  raidwide,
  ring,
  sideCleave,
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
 * The Weeping City of Mhach is a 24-player alliance raid. Diagrams show one
 * 8-player party as a stand-in for the alliance; positions illustrate the
 * response rather than every player in the raid.
 */

const ACCESSED = '2026-11-30';

const SRC = {
  ...wiki(
    'The_Weeping_City_of_Mhach',
    'Boss order, abilities, debuffs, add phases, Forgall Mega Death, and Ozma forms.',
  ),
  accessed: ACCESSED,
};

const XIV = { ...xivapi, accessed: ACCESSED };

const AK = {
  title: 'Akurōsia — The Weeping City of Mhach combat data',
  url: 'https://ffxivguide.akurosia.org/hw/the-weeping-city-of-mhach.html',
  supports: 'Enemy roster, exact action/status IDs, and ability names.',
  accessed: ACCESSED,
};

const CB = {
  title: 'Cactbot — Weeping City of Mhach raidboss triggers',
  url: 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/alliance/weeping_city.ts',
  supports: 'Exact ability timings, Aethernova unsoaked orb blast, Mana Drain, and Aura Burst.',
  accessed: ACCESSED,
};

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const OZMA_ARENA: DiagramDef['arena'] = { shape: 'circle', edge: 'deadly' };

// ─────────────────────────── Arachne Eve ───────────────────────────

const WEB_SPOTS: Vec[] = [
  [-36, 12],
  [36, 12],
  [0, 39],
];

const widowsKissPitfall: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Orange web markers: take them out to the arena edge', duration: 2000 },
    { caption: 'Drop sticky webs away from the centre pit', duration: 2000 },
    { caption: 'The Widow’s Kiss & Pitfall: stand on an outer web to survive pull', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-34, 9], [-34, 9]],
      t2: [[12, -10], [34, 9], [34, 9]],
      h1: [[-18, 12], [-38, 15], [-38, 15]],
      h2: [[18, 12], [38, 15], [38, 15]],
      d1: [[-12, 8], WEB_SPOTS[0]!, WEB_SPOTS[0]!],
      d2: [[8, 16], [4, 37], [4, 37]],
      d3: [[14, 8], WEB_SPOTS[1]!, WEB_SPOTS[1]!],
      d4: [[0, 22], WEB_SPOTS[2]!, WEB_SPOTS[2]!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 0] },
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    ...WEB_SPOTS.map((at): Effect => ({ kind: 'puddle', at, r: 6.5, tone: 'warn', steps: [1, 2] })),
    { kind: 'circle', at: [0, 0], r: 24, tone: 'danger', steps: [2, 2], resolve: 2 },
    { kind: 'arrow', from: [-10, 8], to: [-30, 11], steps: [0, 1] },
    { kind: 'arrow', from: [10, 8], to: [30, 11], steps: [0, 1] },
  ],
  alt: 'In Phase 3, Arachne Eve marks players with orange targets to place sticky webs at the outer rim. When she burrows for The Widow’s Kiss and Pitfall, stand on an outer sticky web so you are not dragged into the lethal centre AoE.',
  keyStep: 2,
  note: ALLIANCE,
};

const shadowBurst = stackOn({
  target: 'd1',
  at: [0, 14],
  captions: [
    'Shadow Burst: stack marker appears in Phase 3',
    'Bring the marker to melee and stack tight to split damage',
  ],
  alt: 'Shadow Burst places a stack marker on a player in Phase 3. Move into melee range and stack together.',
  note: ALLIANCE,
});

const frondAffeared = lookAway({
  caption: 'Frond Affeared: look away before the cast finishes to avoid Hysteria.',
  alt: 'Frond Affeared puts a gaze icon on Arachne Eve. Turn your character away until it resolves.',
  note: ALLIANCE,
});

const KEYKNOTS: Vec[] = [polar(30, 32), polar(150, 32), polar(270, 32)];

const webPhase: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Upper web: dodge yellow webs, soak blue orbs, break purple orbs', duration: 2200 },
    { caption: 'Kill Spitting Spider to drop below and destroy Keyknot pillars', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    { kind: 'add', id: 'spider', pos: [-14, -18], label: 'Spider', size: 3.3 },
    ...KEYKNOTS.map((pos, i) => ({
      kind: 'add' as const,
      id: `kk${i + 1}`,
      pos,
      label: i === 0 ? 'Keyknot' : undefined,
      size: 3.5,
    })),
    ...players(FULL_PARTY, {
      t1: [
        [-14, -12],
        [7, -26],
      ],
      t2: [
        [0, -14],
        [7, 24],
      ],
      h1: [
        [-18, 12],
        [-24, 6],
      ],
      h2: [
        [18, 12],
        [16, 16],
      ],
      d1: [
        [-22, -18],
        [-22, -24],
      ],
      d2: [
        [16, -22],
        [25, -24],
      ],
      d3: [
        [20, 20],
        [25, 22],
      ],
      d4: [
        [-4, 24],
        [-24, -6],
      ],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 12], r: 7, tone: 'warn', steps: [0, 1] },
    { kind: 'puddle', at: [-26, 14], r: 6, tone: 'warn', steps: [0, 1] },
    { kind: 'raidwide', tone: 'danger', steps: [0, 1], resolve: 1 },
  ],
  alt: 'Arachne Eve pulls the alliance onto her upper web while casting Implosion. One group kills the Spitting Spider to drop down and destroy Keyknot pillars and Webmaidens, while upstairs players collect blue orbs, destroy purple Deep Earth Aether orbs, and avoid yellow puddles.',
  keyStep: 1,
  note: `${ALLIANCE} Split between upper web orbs and ground Keyknots illustrated.`,
};

const seizedTethers: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Green spread circles: keep others out of the radius', duration: 1900 },
    { caption: 'Caught players are Seized and tethered together', duration: 2100 },
    { caption: 'Free players run across the tethers to break Seized', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [
        [0, -23],
        [0, -23],
        [0, -23],
      ],
      t2: [
        [14, -14],
        [14, -14],
        [14, -14],
      ],
      h1: [
        [-14, 16],
        [-14, 16],
        [-14, 16],
      ],
      h2: [
        [22, 14],
        [22, 14],
        [22, 14],
      ],
      d1: [
        [-24, 2],
        [-24, 2],
        [-24, 2],
      ],
      d2: [
        [-6, 4],
        [-8, 6],
        [10, 20],
      ],
      d3: [
        [6, 4],
        [8, 6],
        [-10, 20],
      ],
      d4: [
        [0, 30],
        [0, 30],
        [0, 30],
      ],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'spread', on: 'd1', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'marker', marker: 'spread', on: 'h2', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'marker', marker: 'spread', on: 'd4', r: 8, steps: [0, 0], resolve: 0 },
    { kind: 'tether', from: 'd1', to: 'h2', tone: 'danger', steps: [1, 1] },
    { kind: 'tether', from: 'h2', to: 'd4', tone: 'danger', steps: [1, 1] },
    { kind: 'arrow', from: [-8, 6], to: [8, 18], steps: [1, 2] },
    { kind: 'arrow', from: [8, 6], to: [-8, 18], steps: [1, 2] },
    { kind: 'tether', from: 'd1', to: 'h2', tone: 'safe', steps: [2, 2] },
  ],
  alt: 'Green-yellow spread circles tether anyone inside with Seized. Free players run directly through the tethers to snap them.',
  keyStep: 2,
  note: ALLIANCE,
};

const BURROW_SAFE = cluster(8, [-32, -16], 5);

const burrowReturn: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Arachne burrows: expanding rings travel out from the centre', duration: 2000 },
    { caption: 'Dodge the rings, then run far away from the proximity marker', duration: 2400 },
  ],
  entities: [
    {
      kind: 'boss',
      id: 'boss',
      pos: [
        [0, 0],
        [18, 18],
      ],
    },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [staging(FULL_PARTY)[m.id]!, BURROW_SAFE[i]!]]),
      ),
    ),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 10, outer: 24, steps: [0, 0], resolve: 0 },
    { kind: 'circle', at: [18, 18], r: 20, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 12], to: [-24, -10], steps: [0, 1] },
  ],
  alt: 'Arachne Eve burrows and sends expanding ring AoEs from the centre before bursting out at a proximity marker. Dodge the rings and move opposite the proximity marker.',
  keyStep: 1,
  note: ALLIANCE,
};

const silkenSpray: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Silken Spray: tail swipe cone behind Arachne Eve', duration: 1800 },
    { caption: 'Step off her rear to avoid knockback and Heavy', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -8], [12, -8]],
      h1: [[-6, 18], [-22, 12]],
      h2: [[6, 18], [22, 12]],
      d1: [[-3, 12], [-16, 4]],
      d2: [[3, 12], [16, 4]],
      d3: [[-8, 26], [-24, 22]],
      d4: [[8, 26], [24, 22]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 65, r: 42, resolve: 1 }],
  alt: 'Silken Spray sweeps a cone behind Arachne Eve, knocking back anyone hit and inflicting Heavy (cleanse with Esuna). Flank to her sides.',
  keyStep: 1,
  note: ALLIANCE,
};

const darkSpike = tankbuster({
  caption: 'Dark Spike: tankbuster on the main tank — mitigate.',
  alt: 'Dark Spike hits the main tank hard; use defensive mitigation and heal the tank.',
  note: ALLIANCE,
});

// ─────────────────────────── Forgall ───────────────────────────

const GREEN_PUDDLES: Vec[] = [
  [-20, 14],
  [20, 14],
];

const megaDeath: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Phase 3: green Necropurge puddles (or Poison Mist orbs) appear', duration: 2000 },
    { caption: 'Step into ONE green puddle to gain Gradual Zombification', duration: 2300 },
    { caption: 'Mega Death wipes anyone without Gradual Zombification', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -8], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -21], [-18, 12], [-10, 6]],
      t2: [[12, -15], [18, 12], [12, 4]],
      h1: [[-12, 2], [-22, 16], [-18, 26]],
      h2: [[12, 2], [22, 16], [18, 26]],
      d1: [[-6, 6], [-20, 12], [-12, 22]],
      d2: [[6, 6], [20, 12], [12, 22]],
      d3: [[-8, 18], [-16, 17], [-6, 30]],
      d4: [[8, 18], [16, 17], [6, 30]],
    }),
  ],
  effects: [
    ...GREEN_PUDDLES.map((at): Effect => ({ kind: 'puddle', at, r: 8, tone: 'poison', steps: [0, 1] })),
    { kind: 'arrow', from: [-8, 18], to: [-17, 15], steps: [1, 1] },
    { kind: 'arrow', from: [8, 18], to: [17, 15], steps: [1, 1] },
    { kind: 'raidwide', tone: 'danger', steps: [2, 2], resolve: 2 },
  ],
  alt: 'In Phase 3, Forgall casts Mega Death, which instantly kills anyone without Gradual Zombification. Stand in a single green Necropurge puddle (or right beside a Poison Mist orb before its fast Necropurge) to gain one stack and survive, then step out.',
  keyStep: 1,
  note: ALLIANCE,
};

const voidCallAdds: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Void Call: Succubus, Haagenti, and Dahak spawn', duration: 2000 },
    { caption: 'Focus & stun Succubus first, look away from Haagenti Mortal Ray', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34], facing: 180 },
    { kind: 'add', id: 'suc', pos: [-24, -8], label: 'Succubus (1st)', size: 3.6 },
    { kind: 'add', id: 'haa', pos: [0, 6], label: 'Haagenti (2nd)', size: 3.6 },
    { kind: 'add', id: 'dah', pos: [24, -8], label: 'Dahak', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[-24, -18], [-24, -18]],
      t2: [[24, -18], [24, -18]],
      h1: [[-10, 22], [-10, 22]],
      h2: [[10, 22], [10, 22]],
      d1: [[-14, 14], [-14, -12]],
      d2: [[-4, 28], [-34, -14]],
      d3: [[4, 28], [-15, -20]],
      d4: [[14, 14], [-34, -18]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'gaze', on: 'haa', steps: [1, 1] },
    { kind: 'raidwide', tone: 'danger', steps: [1, 1], resolve: 1 },
  ],
  alt: 'Forgall summons Summoned Succubus, Summoned Haagenti, and Summoned Dahak. Kill Succubus first and stun Beguiling Mist (Seduced), then burn Haagenti while looking away from Mortal Ray (Doom), then finish Dahak before Mana Explosion.',
  keyStep: 1,
  note: ALLIANCE,
};

const TOWERS = ring(4, 24, 45);

const punishingRay = soakTowers({
  towers: TOWERS.map((at) => ({ at, r: 6, tone: 'warn' })),
  assign: { d1: 0, d2: 1, d3: 2, d4: 3 },
  bossAt: [0, 0],
  captions: [
    'Punishing Ray: purple towers spawn (watch overlapping Megiddo Flame)',
    'One player soaks each tower after any column line clears',
  ],
  alt: 'Forgall spawns multiple Punishing Ray towers that each need one player standing inside (inflicts minor Bleeding). If Megiddo Flame overlaps a tower, wait for the line to finish before stepping in.',
  note: ALLIANCE,
});

const megiddoFlame = linesPattern({
  lines: [
    { from: [-24, -46], dir: 180, width: 10, length: 92, step: 1 },
    { from: [0, -46], dir: 180, width: 10, length: 92, step: 1 },
    { from: [24, -46], dir: 180, width: 10, length: 92, step: 1 },
  ],
  safe: {
    t1: [-12, -14],
    t2: [12, -14],
    h1: [-12, 12],
    h2: [12, 12],
    d1: [-12, 22],
    d2: [12, 22],
    d3: [-36, 6],
    d4: [36, 6],
  },
  captions: [
    'Megiddo Flame: column lines telegraph across the arena',
    'Step out of every glowing column lane',
  ],
  alt: 'Megiddo Flame fires several vertical column line AoEs across Forgall’s room. Sidestep into the open gaps between lanes.',
  note: `${ALLIANCE} Column positions illustrative.`,
});

const brandOfTheFallen = stackOn({
  target: 'h1',
  at: [0, 14],
  captions: [
    'Brand of the Fallen: marked players must group together',
    'Stack marked allies tightly to avoid heavy damage and Toad',
  ],
  alt: 'Brand of the Fallen marks multiple players; marked players group tightly together to prevent Toad and high damage.',
  note: ALLIANCE,
});

const hellWind = raidwide({
  caption: 'Hell Wind: heavy Phase 3 raidwide drops HP near 1 — heal fast.',
  alt: 'Hell Wind blasts the entire raid down to critically low HP in Phase 3; healers recover immediately.',
  note: ALLIANCE,
});

const necropurgePuddles: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Kill Shriveled Talons; green Necropurge puddles drop under players', duration: 2000 },
    { caption: 'Phase 1: dodge green puddles (2 stacks turns you into a zombie)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -8], [12, -8]],
      h1: [[-18, 10], [-28, 22]],
      h2: [[18, 10], [28, 22]],
      d1: [[-10, 14], [-4, 24]],
      d2: [[10, 14], [4, 24]],
      d3: [[-20, 22], [-30, 10]],
      d4: [[20, 22], [30, 10]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [-18, 10], r: 6.5, tone: 'poison', steps: [1, 1] },
    { kind: 'puddle', at: [18, 10], r: 6.5, tone: 'poison', steps: [1, 1] },
  ],
  alt: 'After Necropurge, green puddles spawn under players. Avoid them in Phase 1 so you do not reach Zombification; take only one in Phase 3 for Mega Death.',
  keyStep: 1,
  note: ALLIANCE,
};

const MISTS: Vec[] = [
  [-24, 10],
  [24, 10],
];

const evilMist: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Evil Mist: raidwide hit spawns green Poison Mist orbs', duration: 2000 },
    { caption: 'Avoid mists in Phase 1; pre-stand by one in Phase 3 for Mega Death', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -4], facing: 180 },
    ...MISTS.map((pos, i) => ({
      kind: 'add' as const,
      id: `mist${i + 1}`,
      pos,
      label: i === 0 ? 'Poison Mist' : undefined,
      size: 3.3,
    })),
    ...players(FULL_PARTY, {
      t1: [[0, -17], [0, -17]],
      t2: [[12, -10], [12, -10]],
      h1: [[-10, 14], [-8, 16]],
      h2: [[10, 14], [8, 16]],
      d1: [[-10, 4], [-10, 24]],
      d2: [[10, 4], [10, 24]],
      d3: [[-14, 28], [-14, 30]],
      d4: [[14, 28], [14, 30]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'danger', steps: [0, 0], resolve: 0 },
    ...MISTS.map((at): Effect => ({ kind: 'circle', at, r: 8, tone: 'poison', steps: [1, 1], resolve: 1 })),
  ],
  alt: 'Evil Mist deals raidwide damage and spawns Poison Mist orbs that erupt into green Necropurge puddles. Avoid them in Phase 1, then stand right beside one in Phase 3 when Mega Death starts.',
  keyStep: 1,
  note: ALLIANCE,
};

const darkEruption = chased({
  target: 'd3',
  r: 7,
  captions: [
    'Dark Eruption: orange markers chase targeted players',
    'Run along the edge to dump fire puddles away from the raid',
    'Avoid Megiddo Flame lanes while finishing the drops',
  ],
  alt: 'Dark Eruption marks random players to drop pulsing fire puddles. Kite them along the edge away from allies and Megiddo Flame columns.',
  note: ALLIANCE,
});

// ─────────────────────────── Ozma ───────────────────────────

const OZMA_WAIT: Record<string, Vec> = {
  t1: [-4, 17],
  t2: [4, 17],
  h1: [-5, 29],
  h2: [5, 29],
  d1: [-5, 23],
  d2: [5, 23],
  d3: [-2, 34],
  d4: [2, 34],
};

const meteorSpread: DiagramDef = {
  arena: OZMA_ARENA,
  custom: { id: 'ozma-arena', params: { form: 'sphere' } },
  steps: [
    { caption: 'Sphere Form: red-black spread markers appear (1–2 per party)', duration: 2000 },
    { caption: 'Place left on the connecting ring (and 2nd at platform back)', duration: 2400 },
    { caption: 'Kill Singularity Fragments; never overlap markers (Debris Burst)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'frag1', pos: [-21, 21], label: 'Fragment', size: 3.1, steps: [2, 2] },
    { kind: 'add', id: 'frag2', pos: [0, 39], label: 'Fragment', size: 3.1, steps: [2, 2] },
    ...players(FULL_PARTY, {
      t1: [OZMA_WAIT.t1!, OZMA_WAIT.t1!, OZMA_WAIT.t1!],
      t2: [OZMA_WAIT.t2!, OZMA_WAIT.t2!, OZMA_WAIT.t2!],
      h1: [OZMA_WAIT.h1!, [-5, 26], [-5, 26]],
      h2: [OZMA_WAIT.h2!, [5, 26], [5, 26]],
      d1: [OZMA_WAIT.d1!, OZMA_WAIT.d1!, [-12, 20]],
      d2: [OZMA_WAIT.d2!, OZMA_WAIT.d2!, [5, 20]],
      d3: [OZMA_WAIT.d3!, [-21, 21], [-18, 14]],
      d4: [OZMA_WAIT.d4!, [0, 39], [0, 32]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'flare', on: 'd3', r: 9, steps: [0, 1], resolve: 1 },
    { kind: 'marker', marker: 'flare', on: 'd4', r: 9, steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-4, 33], to: [-18, 23], steps: [1, 1] },
    { kind: 'arrow', from: [2, 34], to: [0, 40], steps: [1, 1] },
  ],
  alt: 'In Sphere Form, Ozma marks players with red-black Meteor spread markers that spawn Singularity Fragments. Move left onto the connecting ring (and to the back of the rectangular platform if a second player is marked) so circles do not overlap and trigger Debris Burst.',
  keyStep: 1,
  note: `${ALLIANCE} Party B’s platform shown (same pattern on A and C).`,
};

const pyramidExecration: DiagramDef = {
  arena: OZMA_ARENA,
  custom: { id: 'ozma-arena', params: { form: 'pyramid' } },
  steps: [
    { caption: 'Pyramid Form: Ozma targets all 3 rectangular platforms (no cast!)', duration: 2000 },
    { caption: 'Immediately step left or right onto the circular connecting ring', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [OZMA_WAIT.t1!, [-17, 25]],
      t2: [OZMA_WAIT.t2!, [17, 25]],
      h1: [OZMA_WAIT.h1!, [-22, 20]],
      h2: [OZMA_WAIT.h2!, [22, 20]],
      d1: [OZMA_WAIT.d1!, [-14, 27]],
      d2: [OZMA_WAIT.d2!, [14, 27]],
      d3: [OZMA_WAIT.d3!, [-19, 23]],
      d4: [OZMA_WAIT.d4!, [19, 23]],
    }),
  ],
  effects: [
    { kind: 'line', from: [0, 0], dir: 180, width: 17, length: 47, resolve: 1 },
    { kind: 'line', from: [0, 0], dir: 300, width: 17, length: 47, resolve: 1 },
    { kind: 'line', from: [0, 0], dir: 60, width: 17, length: 47, resolve: 1 },
    { kind: 'arrow', from: [-6, 28], to: [-15, 25], steps: [0, 1] },
    { kind: 'arrow', from: [6, 28], to: [15, 25], steps: [0, 1] },
  ],
  alt: 'When Ozma shifts into a Pyramid, it immediately fires Execration down all three rectangular platforms without a cast bar. Step onto the left or right connecting ring as soon as the Pyramid appears.',
  keyStep: 1,
  note: ALLIANCE,
};

const accelerationBomb: DiagramDef = {
  arena: OZMA_ARENA,
  custom: { id: 'ozma-arena', params: { form: 'pyramid' } },
  steps: [
    { caption: 'Acceleration Bomb: dice countdown 3–2–1 over marked players', duration: 2000 },
    { caption: 'Stop moving AND sheathe your weapon (Z) before it hits zero', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[-13, 27], [-13, 27]],
      t2: [[13, 27], [13, 27]],
      h1: [[-26, 16], [-26, 16]],
      h2: [[26, 16], [26, 16]],
      d1: [[-4, 24], [-4, 24]],
      d2: [[4, 24], [4, 24]],
      d3: [[-20, 22], [-20, 22]],
      d4: [[20, 22], [20, 22]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'doom', on: 'h2', steps: [0, 0] },
    { kind: 'marker', marker: 'doom', on: 'd1', steps: [0, 0] },
    { kind: 'marker', marker: 'doom', on: 'h1', steps: [0, 0] },
    { kind: 'circle', at: 'h2', r: 5.5, tone: 'safe', steps: [1, 1] },
    { kind: 'circle', at: 'd1', r: 5.5, tone: 'safe', steps: [1, 1] },
    { kind: 'circle', at: 'h1', r: 5.5, tone: 'safe', steps: [1, 1] },
  ],
  alt: 'Acceleration Bomb places a 3-second dice countdown on players during Pyramid Form. Stop all movement, casts, and auto-attacks by sheathing your weapon before the countdown ends.',
  keyStep: 1,
  note: ALLIANCE,
};

const cubeFlareStar: DiagramDef = {
  arena: OZMA_ARENA,
  custom: { id: 'ozma-arena', params: { form: 'cube' } },
  steps: [
    { caption: 'Cube Form: huge donut (Flare Star) hits ring and platform back', duration: 2000 },
    { caption: 'Stand right next to Ozma at the front edge of the platform', duration: 2200 },
    { caption: 'Tanks split to soak Ozmaspheres & aim cleaving lasers off party', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'orb1', pos: [-19, 23], label: 'Orb', size: 2.8, steps: [1, 2] },
    { kind: 'add', id: 'orb2', pos: [19, 23], label: 'Orb', size: 2.8, steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [OZMA_WAIT.t1!, [-4, 16], [-24, 17]],
      t2: [OZMA_WAIT.t2!, [4, 16], [24, 17]],
      h1: [OZMA_WAIT.h1!, [-5, 20], [-5, 27]],
      h2: [OZMA_WAIT.h2!, [5, 20], [5, 27]],
      d1: [OZMA_WAIT.d1!, [-2, 18], [-4, 19]],
      d2: [OZMA_WAIT.d2!, [2, 18], [4, 19]],
      d3: [OZMA_WAIT.d3!, [-4, 22], [-4, 34]],
      d4: [OZMA_WAIT.d4!, [4, 22], [4, 34]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 23, outer: 48, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [0, 0], dir: 't1', width: 6, length: 44, steps: [2, 2], resolve: 2 },
    { kind: 'line', from: [0, 0], dir: 't2', width: 6, length: 44, steps: [2, 2], resolve: 2 },
  ],
  alt: 'When Ozma becomes a Cube, stand close to the boss at the front of the rectangular platform to dodge the Flare Star donut hitting the ring and back edge. Immediately afterward, tanks step aside to aim cleaving lasers away and soak floating Ozmaspheres.',
  keyStep: 1,
  note: ALLIANCE,
};

const holy: DiagramDef = {
  arena: OZMA_ARENA,
  custom: { id: 'ozma-arena', params: { form: 'cube' } },
  steps: [
    { caption: 'Holy: Cube Form raidwide + knockback toward the outer edge', duration: 1900 },
    { caption: 'Stay tight toward the front of the platform so you stay on', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[-5, 16], [-5, 23]],
      t2: [[5, 16], [5, 23]],
      d1: [[-5, 22], [-5, 29]],
      d2: [[5, 22], [5, 29]],
      h1: [[-5, 28], [-5, 35]],
      h2: [[5, 28], [5, 35]],
      d3: [[-5, 34], [-5, 41]],
      d4: [[5, 34], [5, 41]],
    }),
  ],
  effects: [
    { kind: 'knockback', at: [0, 0], r: 22, tone: 'warn', resolve: 1 },
    { kind: 'raidwide', tone: 'danger', resolve: 1 },
  ],
  alt: 'During Cube Form, Holy deals roomwide damage and a knockback. Stand near the front of your rectangular platform so the push keeps you safely on the floor.',
  keyStep: 1,
  note: ALLIANCE,
};

const ozmashadeDoomsday: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Black Hole: hold 1 player on pad to free other parties’ Echos', duration: 2200 },
    { caption: 'Drop down to Ozmashade; turn away from Assimilation gaze', duration: 2400 },
    { caption: 'Spread markers to outer corners; kill before Doomsday wipe', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], steps: [1, 2] },
    { kind: 'add', id: 'echo', pos: [0, -18], label: 'Echo', size: 3.8, steps: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[0, -28], [0, -14], [0, -14]],
      t2: [[12, -18], [12, -8], [12, -8]],
      h1: [[0, 26], [-18, 12], [-18, 12]],
      h2: [[14, 14], [18, 12], [18, 12]],
      d1: [[-10, -8], [-12, 8], [-12, 8]],
      d2: [[10, -8], [12, 8], [12, 8]],
      d3: [[-14, 12], [-16, 20], [-30, 26]],
      d4: [[8, 22], [16, 20], [30, 26]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 26], r: 7, tone: 'safe', steps: [0, 0] },
    { kind: 'marker', marker: 'gaze', on: 'boss', steps: [1, 1], resolve: 1 },
    { kind: 'marker', marker: 'flare', on: 'd3', r: 8, steps: [2, 2], resolve: 2 },
    { kind: 'marker', marker: 'flare', on: 'd4', r: 8, steps: [2, 2], resolve: 2 },
  ],
  alt: 'Black Hole pulls the raid inside. Keep someone on each glowing pad so all three alliances can kill their Singularity Echos, then drop to burn Ozmashade before Doomsday wipes the raid while looking away from Assimilation and taking red spread markers to corners.',
  keyStep: 1,
  note: `${ALLIANCE} Combines upper Atomos-pad add room and lower Ozmashade pit.`,
};

const meteorStack = stackOn({
  target: 'h1',
  at: [0, 26],
  captions: [
    'Sphere Form stack marker: gather on the rectangular platform',
    'Split Meteor damage quickly and push Ozma before a 2nd cast',
  ],
  alt: 'During Sphere Form, Ozma marks one player for a Meteor stack that applies Magic Vulnerability Up. Stack to share the hit and kill Ozma fast, as the raid rarely survives a second Meteor stack.',
  note: ALLIANCE,
});
meteorStack.arena = OZMA_ARENA;
meteorStack.custom = { id: 'ozma-arena', params: { form: 'sphere' } };
meteorStack.entities = [
  { kind: 'boss', id: 'boss', pos: [0, 0] },
  ...players(FULL_PARTY, {
    t1: [OZMA_WAIT.t1!, [-3, 24]],
    t2: [OZMA_WAIT.t2!, [3, 24]],
    h1: [OZMA_WAIT.h1!, [0, 26]],
    h2: [OZMA_WAIT.h2!, [4, 28]],
    d1: [OZMA_WAIT.d1!, [-4, 27]],
    d2: [OZMA_WAIT.d2!, [2, 22]],
    d3: [OZMA_WAIT.d3!, [-2, 30]],
    d4: [OZMA_WAIT.d4!, [3, 30]],
  }),
];

// ─────────────────────────── Calofisteri ───────────────────────────

const haircut = sideCleave({
  dangerDir: 270,
  captions: [
    'Haircut: watch which side of Calofisteri’s hair forms a stinger blade',
    'Cross immediately to the non-blade side to dodge the half-room sweep',
  ],
  alt: 'One side of Calofisteri’s hair transforms into a blade, sweeping that entire half-arena with Haircut and inflicting Esuna-able Flesh Wound. Move to the opposite side.',
  note: `${ALLIANCE} Blade can form on either left or right.`,
});

const BULBS: Vec[] = [
  [0, -16],
  [-9, 8],
  [9, 8],
];

const penetration: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Penetration: “hair begins to take root!” — bulb flowers spawn centre', duration: 2000 },
    { caption: 'LOOK AWAY from Calofisteri (looking pulls you into the bulbs!)', duration: 2400 },
    { caption: 'Looking away pushes you outward toward open floor safely', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...BULBS.map((pos, i) => ({
      kind: 'add' as const,
      id: `pb${i + 1}`,
      pos,
      label: i === 0 ? 'Bulb' : undefined,
      size: 3.1,
    })),
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => {
          const deg = i * 45;
          return [m.id, [polar(deg, 19), polar(deg, 19), polar(deg, 36)]];
        }),
      ),
    ),
  ],
  effects: [
    { kind: 'marker', marker: 'gaze', on: 'boss', steps: [0, 1], resolve: 1 },
    ...BULBS.map((at): Effect => ({ kind: 'circle', at, r: 7, tone: 'danger', steps: [0, 2], resolve: 2 })),
    ...ring(8, 22, 0).map((from, i): Effect => ({
      kind: 'arrow',
      from,
      to: polar(i * 45, 34),
      steps: [1, 2],
    })),
  ],
  alt: 'When Calofisteri’s hair takes root for Penetration, looking at her pulls you into the three central bulb flowers, whereas looking away pushes you outward. Face outward toward empty space.',
  keyStep: 1,
  note: ALLIANCE,
};

const livingLocksFlowers: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Living Locks: Axe flowers (donut) and Bulb flowers (knockup) spawn', duration: 2100 },
    { caption: 'Stand inside the safe ring by an Axe flower, away from Bulbs', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34], facing: 180 },
    { kind: 'add', id: 'axe1', pos: [-22, 10], label: 'Axe', size: 3.5 },
    { kind: 'add', id: 'axe2', pos: [22, 10], label: 'Axe', size: 3.5 },
    { kind: 'add', id: 'bulb1', pos: [-16, -20], label: 'Bulb', size: 3.4 },
    { kind: 'add', id: 'bulb2', pos: [16, -20], size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [-25, 3]],
      t2: [[10, -18], [25, 3]],
      h1: [[-12, 8], [-29, 8]],
      h2: [[12, 8], [29, 8]],
      d1: [[-8, -2], [-19, 3]],
      d2: [[8, -2], [19, 3]],
      d3: [[-10, 14], [-15, 8]],
      d4: [[10, 14], [15, 8]],
    }),
  ],
  effects: [
    { kind: 'donut', at: [-22, 10], inner: 11, outer: 21, resolve: 1 },
    { kind: 'donut', at: [22, 10], inner: 11, outer: 21, resolve: 1 },
    { kind: 'circle', at: [-16, -20], r: 9, resolve: 1 },
    { kind: 'circle', at: [16, -20], r: 9, resolve: 1 },
  ],
  alt: 'Untargetable Living Locks spawn as Axe flowers (donut AoE — stand inside next to them) and Bulb flowers (circle knockup Evil Tress — stay out of their radius).',
  keyStep: 1,
  note: ALLIANCE,
};

const EXT_SPOTS: Vec[] = [
  [-22, 14],
  [22, 14],
  [0, 30],
];

const extension: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Extension: step away from floor AoEs (proximity pull-in)', duration: 2000 },
    { caption: 'Immediately destroy Entanglement tentacles to prevent Garrote', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12], facing: 180 },
    ...EXT_SPOTS.map((pos, i) => ({
      kind: 'add' as const,
      id: `ent${i + 1}`,
      pos,
      label: i === 2 ? 'Entanglement' : undefined,
      size: 3.4,
      steps: [1, 1] as [number, number],
    })),
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[12, -16], [12, -16]],
      h1: [[-18, 10], [-22, 0]],
      h2: [[18, 10], [22, 0]],
      d1: [[-10, 12], [-11, 10]],
      d2: [[10, 12], [11, 10]],
      d3: [[-6, 26], [-32, 6]],
      d4: [[6, 26], [32, 6]],
    }),
  ],
  effects: EXT_SPOTS.map((at): Effect => ({ kind: 'circle', at, r: 8, resolve: 1 })),
  alt: 'Extension telegraphs pull nearby players in and spawn Entanglement tentacles. Stay clear of the telegraphs and quickly kill any Entanglement before trapped allies die to Garrote.',
  keyStep: 1,
  note: ALLIANCE,
};

const depthCharge: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Depth Charge: Calofisteri charges straight to the arena wall', duration: 1900 },
    { caption: 'Watch which side hair blade forms at the wall', duration: 2100 },
    { caption: 'Cross to the non-blade half before Haircut sweeps; re-centre', duration: 2400 },
  ],
  entities: [
    {
      kind: 'boss',
      id: 'boss',
      pos: [
        [0, 0],
        [0, -34],
        [0, -34],
      ],
      facing: [0, 180, 180],
    },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-8, -22], [-14, -18]],
      t2: [[10, -10], [10, -10], [-14, -6]],
      h1: [[-16, 10], [-16, 10], [-20, 12]],
      h2: [[16, 10], [16, 10], [-16, 22]],
      d1: [[-8, 12], [-8, 12], [-10, 2]],
      d2: [[8, 12], [8, 12], [-10, 16]],
      d3: [[-14, 22], [-14, 22], [-24, 24]],
      d4: [[14, 22], [14, 22], [-12, 30]],
    }),
  ],
  effects: [
    { kind: 'line', from: [0, 0], dir: 0, width: 10, length: 36, steps: [0, 1], resolve: 1 },
    { kind: 'half', at: [0, -34], dir: 90, steps: [1, 2], resolve: 2 },
    { kind: 'arrow', from: [12, 10], to: [-10, 10], steps: [2, 2] },
  ],
  alt: 'Depth Charge rushes Calofisteri to the wall and immediately chains into Haircut. Check which side turns into a blade and move to the opposite half.',
  keyStep: 2,
  note: `${ALLIANCE} Tanks pull her back to centre afterward.`,
};

const bijousDancingMad = addsAppear({
  adds: [
    { id: 'bj1', pos: [-24, -10], label: 'Bijou (1st)' },
    { id: 'bj2', pos: [24, -10] },
    { id: 'gb1', pos: [0, 30], label: 'Grand Bijou' },
  ],
  moves: {
    d1: [-24, -19],
    d2: [24, -19],
    d3: [-14, -14],
    d4: [14, -14],
  },
  extra: [{ kind: 'raidwide', tone: 'danger', steps: [1, 1], resolve: 1 }],
  captions: [
    '“Drawing power from her jewel”: Bijous & Grand Bijous spawn',
    'Focus small Bijous first (faster Energize) before Dancing Mad',
  ],
  alt: 'Calofisteri summons small Bijous and larger Grand Bijous. Kill the small Bijous first since they finish Energize faster, then the Grand Bijous, to keep Dancing Mad survivable.',
  note: ALLIANCE,
});

const chasingAoe = chased({
  target: 'h2',
  r: 7.5,
  captions: [
    'Chasing AoE marker appears during the Bijous phase',
    'Marked player runs along the outer edge away from the group',
    'Keep moving until the last chasing hit finishes',
  ],
  alt: 'Random players receive a chasing AoE marker during the Bijous phase; kite it along the outer wall away from allies.',
  note: ALLIANCE,
});

const bladeFlowersBeam = linesPattern({
  lines: [
    { from: [-44, -12], dir: 90, width: 8, length: 88, step: 1 },
    { from: [44, 12], dir: 270, width: 8, length: 88, step: 1 },
  ],
  safe: {
    t1: [0, -24],
    t2: [8, -24],
    h1: [-12, 0],
    h2: [12, 0],
    d1: [-6, 24],
    d2: [6, 24],
    d3: [-24, 24],
    d4: [24, 24],
  },
  captions: [
    'Blade-shaped flowers tether on opposite edges',
    'Step out of their red cross-arena beam lanes (Vulnerability Up)',
  ],
  alt: 'Two blade-shaped flowers spawn on opposite sides of the arena and shoot red beams straight across the floor, applying Vulnerability Up. Sidestep out of their lanes.',
  note: `${ALLIANCE} Beam positions illustrative.`,
});

const auraBurst = raidwide({
  caption: 'Aura Burst: periodic roomwide damage — heal through.',
  alt: 'Aura Burst deals unavoidable roomwide damage during Phase 1 and Phase 2; stay grouped for AoE heals.',
  note: ALLIANCE,
});

const lurkingLock: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Lurking Lock spawns and begins casting Graft', duration: 1900 },
    { caption: 'Step outside its 5y Graft circle AoE and burn the add down', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-4, 0], facing: 0 },
    { kind: 'add', id: 'll', pos: [24, -14], label: 'Lurking Lock', size: 3.5 },
    ...players(FULL_PARTY, {
      t1: [[-4, -14], [-4, -14]],
      t2: [[10, -4], [10, -4]],
      h1: [[-16, 14], [-16, 14]],
      h2: [[10, 14], [10, 14]],
      d1: [[-6, 12], [-6, 12]],
      d2: [[22, -20], [8, -24]],
      d3: [[-20, 4], [-20, 4]],
      d4: [[18, 24], [18, 24]],
    }),
  ],
  effects: [{ kind: 'circle', at: [24, -14], r: 8, tone: 'danger', resolve: 1 }],
  alt: 'A Lurking Lock add spawns and casts Graft, a 5y circle AoE around itself. Step out of the circle and defeat it.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'weeping-city',
  difficulty: 'normal',
  encounters: [
    {
      id: 'arachne-eve',
      name: 'Arachne Eve',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'First boss of The Weeping City of Mhach. Cut Seized tethers with your feet, split between upper web orbs and ground Keyknots during Phase 2, and drop Phase 3 orange webs on the outer edge to survive The Widow’s Kiss.',
      mechanics: [
        {
          id: 'widows-kiss-pitfall',
          name: "The Widow's Kiss & Pitfall",
          tell: 'Phase 3 Arachne Web orange markers, then tornado suction into centre Pitfall',
          categories: ['arena', 'aoe'],
          severity: 'lethal',
          action: 'Drop Phase 3 Arachne Webs on the outer edge; stand on an outer web during The Widow’s Kiss / Embrace.',
          consequence: 'The Widow’s Embrace yanks anyone off a web to the centre to die (or suffer severe inner-web damage) on Pitfall.',
          summary: true,
          details: [
            'In Phase 1, Arachne Web placement does not matter; in Phase 3, always place orange markers near the outer rim.',
            'The Widow’s Embrace fires immediately after The Widow’s Kiss to pull the raid inward right before Pitfall.',
          ],
        },
        {
          id: 'shadow-burst',
          name: 'Shadow Burst',
          tell: 'Phase 3 stack marker over a player',
          categories: ['stack'],
          severity: 'high',
          action: 'Marked player moves to melee range; stack together to share damage.',
          summary: true,
        },
        {
          id: 'frond-affeared',
          name: 'Frond Affeared',
          tell: 'Phase 3 cast bar + gaze eye marker',
          categories: ['gaze', 'debuff'],
          severity: 'high',
          action: 'Turn away from Arachne Eve before the cast completes.',
          consequence: 'Inflicts Hysteria.',
          summary: true,
        },
        {
          id: 'web-phase',
          name: 'Upper Web, Webmaidens & Keyknots',
          tell: 'Pulls everyone onto her web (Implosion raidwides) while Spitting & Skittering Spiders spawn',
          categories: ['adds', 'raidwide'],
          severity: 'high',
          action: 'Drop group kills Spitting Spider, holds/kills Webmaidens (dodge Realm Shaker & Silkscreen), and breaks Keyknots; upstairs burns purple orbs & Skittering Spiders.',
          consequence: 'Purple Deep Earth Aether orbs buff the boss; yellow puddles apply Digestive Fluid; Webmaiden Caustic Spray stacks Vulnerability Up.',
          summary: true,
          details: [
            'On the ground, tanks pick up Webmaidens (Deadly Thrust) while everyone avoids point-blank Realm Shaker and frontal line Silkscreen.',
            'Upstairs players soak blue Earth Aether orbs, destroy purple Deep Earth Aether orbs, and step out of Skittering Spider’s Spider Thread circles.',
            'Players below may receive an orange hourglass tether marker that pulls them back up to the web.',
            'Once all Keyknots break, the entire web collapses safely to the ground.',
          ],
        },
        {
          id: 'seized-tethers',
          name: 'Seized Web Tethers (Sticky Wicket)',
          tell: 'Sticky Wicket green-yellow spread circles tether anyone caught inside',
          categories: ['spread', 'tether', 'debuff'],
          severity: 'high',
          action: 'Keep clear of Sticky Wicket spread circles; unseized allies run through tethers to break Seized.',
          summary: true,
        },
        {
          id: 'burrow-return',
          name: 'Burrow Rings (Tremblor) & Pitfall',
          tell: 'Expanding concentric Tremblor rings from centre, then a Pitfall proximity marker',
          categories: ['aoe', 'proximity'],
          severity: 'moderate',
          action: 'Dodge the three concentric Tremblor AoEs, then run opposite the Phase 1 Pitfall proximity marker.',
          summary: false,
        },
        {
          id: 'silken-spray',
          name: 'Silken Spray',
          tell: 'Rear tail-swipe cone',
          categories: ['cone', 'knockback', 'debuff'],
          severity: 'moderate',
          action: 'Move off Arachne Eve’s rear to avoid knockback and Heavy.',
          summary: false,
        },
        {
          id: 'dark-spike',
          name: 'Dark Spike',
          tell: 'Tankbuster cast bar',
          categories: ['tankbuster'],
          severity: 'moderate',
          action: 'Main tank mitigates; healers spot-heal.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Phase 1 (ground)',
          order: 'variable',
          sequence: [
            { mechanic: 'dark-spike' },
            { mechanic: 'silken-spray' },
            { mechanic: 'seized-tethers' },
            { mechanic: 'burrow-return' },
          ],
        },
        {
          id: 'p2',
          name: 'Phase 2 (upper web)',
          order: 'fixed',
          sequence: [{ mechanic: 'web-phase', note: 'Break all Keyknot pillars below to bring everyone down' }],
        },
        {
          id: 'p3',
          name: 'Phase 3 (ground)',
          order: 'variable',
          sequence: [
            { mechanic: 'shadow-burst' },
            { mechanic: 'frond-affeared' },
            { mechanic: 'widows-kiss-pitfall', note: 'Place webs at the edge and stand on one' },
          ],
        },
      ],
    },
    {
      id: 'forgall',
      name: 'Forgall',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Second boss. Phase 1 teaches you to dodge green Necropurge puddles; Phase 3 flips the rule so you must step in ONE puddle (or stand beside a Poison Mist orb) to survive Mega Death.',
      mechanics: [
        {
          id: 'mega-death',
          name: 'Mega Death',
          tell: 'Phase 3 cast bar right after Necropurge or Evil Mist',
          categories: ['puddle', 'debuff'],
          severity: 'lethal',
          action: 'Gain 1 stack of Gradual Zombification from a green puddle (or stand right beside a Poison Mist orb) before Mega Death finishes.',
          consequence: 'Instant death to everyone who lacks Gradual Zombification or full Zombification.',
          summary: true,
          details: [
            'During Phase 3 Evil Mist + Mega Death, Poison Mist orbs cast Necropurge quickly — move beside an orb before it bursts.',
            'Do not stand in a puddle long enough to get 2 stacks unless needed; 1 Gradual Zombification stack saves you.',
          ],
        },
        {
          id: 'void-call-adds',
          name: 'Void Call Adds & Mana Explosion',
          tell: 'Summoned Succubus, Haagenti, and Dahak spawn; Mana Explosion casts once all three die',
          categories: ['adds', 'gaze', 'cleanse'],
          severity: 'lethal',
          action: 'Burn & stun Succubus first, look away from Haagenti Mortal Ray, then Dahak; heal heavy Mana Explosion afterward.',
          consequence: 'Beguiling Mist inflicts Seduced; Mortal Ray inflicts Esuna-able Doom; Voidblood stacks healing-down Concentrated Poison.',
          summary: true,
          details: [
            'Summoned Succubus casts Void Fire IV (targeted Burns circle) and Sweet Steel (frontal cone) — interrupt Beguiling Mist.',
            'Summoned Haagenti cleaves in front (Mow) and drops Voidblood AoEs; Summoned Dahak cleaves front (Rotten Breath) and rear (Tail Drive).',
            'Immediately after the final add falls, Forgall finishes Mana Explosion — group and mitigate/heal the raidwide hit.',
          ],
        },
        {
          id: 'punishing-ray',
          name: 'Punishing Ray',
          tell: 'Purple/red pillars around the room',
          categories: ['tower', 'debuff'],
          severity: 'high',
          action: 'Put one player inside every tower; wait for overlapping Megiddo Flame lines to pass first.',
          consequence: 'Unsoaked towers hit the raid heavily; soaking inflicts minor Bleeding.',
          summary: true,
        },
        {
          id: 'megiddo-flame',
          name: 'Megiddo Flame',
          tell: 'Glowing column lines across the floor',
          categories: ['line'],
          severity: 'high',
          action: 'Step out of every column lane.',
          summary: true,
        },
        {
          id: 'brand-of-the-fallen',
          name: 'Brand of the Fallen',
          tell: 'Stack-style markers on selected players',
          categories: ['stack', 'debuff'],
          severity: 'high',
          action: 'Players with the Brand marker group tightly together.',
          consequence: 'Solo marked players take heavy damage and turn into a Toad.',
          summary: true,
        },
        {
          id: 'hell-wind',
          name: 'Hell Wind',
          tell: 'Phase 3 unavoidable raidwide',
          categories: ['raidwide'],
          severity: 'high',
          action: 'Healers mass-heal immediately after Hell Wind drops the party to critical HP.',
          summary: true,
        },
        {
          id: 'necropurge-puddles',
          name: 'Necropurge & Shriveled Talons',
          tell: 'Shriveled Talon adds spawn, followed by green puddles under players',
          categories: ['puddle', 'adds', 'debuff'],
          severity: 'moderate',
          action: 'Kill Shriveled Talons fast; dodge puddles in Phase 1, step into one in Phase 3 for Mega Death.',
          summary: false,
        },
        {
          id: 'evil-mist',
          name: 'Evil Mist',
          tell: 'Raidwide cast spawning green Poison Mist orbs',
          categories: ['raidwide', 'puddle'],
          severity: 'moderate',
          action: 'Heal the raidwide and avoid orbs in Phase 1; pre-position next to one in Phase 3 for Mega Death.',
          summary: false,
        },
        {
          id: 'dark-eruption',
          name: 'Dark Eruption',
          tell: 'Orange target markers on random players',
          categories: ['aoe', 'puddle'],
          severity: 'moderate',
          action: 'Bait fire puddles away from allies while dodging Megiddo Flame.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'necropurge-puddles', note: 'Kill Shriveled Talons; avoid green puddles' },
            { mechanic: 'punishing-ray' },
            { mechanic: 'megiddo-flame' },
            { mechanic: 'brand-of-the-fallen' },
            { mechanic: 'evil-mist' },
          ],
        },
        {
          id: 'adds',
          name: 'Phase 2 (Void Call adds)',
          order: 'fixed',
          sequence: [{ mechanic: 'void-call-adds', note: 'Succubus -> Haagenti -> Dahak, then Mana Explosion' }],
        },
        {
          id: 'p3',
          name: 'Phase 3 (Mega Death)',
          order: 'variable',
          sequence: [
            { mechanic: 'dark-eruption' },
            { mechanic: 'hell-wind' },
            { mechanic: 'mega-death', note: 'Take 1 Gradual Zombification stack from Necropurge or Poison Mist' },
          ],
        },
      ],
    },
    headstone,
    {
      id: 'ozma',
      name: 'Ozma',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Each alliance fights on its own rectangular platform linked by a circular ring with no walls. Ozma gives no cast bars or ground telegraphs when changing shape — read Sphere, Pyramid, and Cube forms directly.',
      mechanics: [
        {
          id: 'meteor-spread',
          name: 'Meteor Markers & Singularity Fragments',
          tell: 'Ozma holds Sphere Form and marks players with red-black Meteor spreads (1 per party, 2 in P3)',
          categories: ['spread', 'proximity', 'adds'],
          severity: 'lethal',
          action: 'Take the 1st marker to the left ring and the 2nd to the platform back; kill Fragments and never overlap.',
          consequence: 'Overlapping triggers proximity Debris Burst raidwide + Damage Down; falling off forces a back-platform drop.',
          summary: true,
          details: [
            'Dodge Tornado AoEs while burning the spawned Singularity Fragment adds.',
          ],
        },
        {
          id: 'pyramid-execration',
          name: 'Pyramid Form (Transfiguration & Execration)',
          tell: 'Ozma silently shifts (Transfiguration) into a Pyramid — no cast bar',
          categories: ['line', 'debuff', 'cleanse'],
          severity: 'high',
          action: 'Step onto the left or right connecting ring immediately, and spread slightly for splash Bleeding.',
          consequence: 'Platform beams apply Poison, Slow, and Minimum; random splash Bleeding hits nearby allies on the ring.',
          summary: true,
          details: [
            'Transfiguration gives no cast bar for Sphere, Pyramid, or Cube shifts — watch Ozma’s silhouette directly.',
          ],
        },
        {
          id: 'acceleration-bomb',
          name: 'Acceleration Bomb',
          tell: '3–2–1 dice icon counting down above targeted players',
          categories: ['debuff'],
          severity: 'lethal',
          action: 'Stop moving and sheathe your weapon (Z) so zero actions or auto-attacks occur at 0.',
          consequence: 'Any movement, skill, or auto-attack at countdown zero deals severe/fatal damage.',
          summary: true,
        },
        {
          id: 'cube-flare-star',
          name: 'Cube Form (Flare Star & Lasers)',
          tell: 'Ozma silently shifts (Transfiguration) into a Cube — no cast bar',
          categories: ['donut', 'cleave', 'adds'],
          severity: 'high',
          action: 'Stack right next to Ozma at the front of the platform; tanks then separate to take lasers and soak Ozmaspheres.',
          consequence: 'Ring/back donut adds Vulnerability Up; tank lasers cleave; unsoaked Ozmaspheres trigger 60y Aethernova raidwide.',
          summary: true,
          details: [
            'Soaking an Ozmasphere triggers Explosion splash damage on nearby players, so stay clear of tanks grabbing orbs.',
          ],
        },
        {
          id: 'holy',
          name: 'Holy',
          tell: 'Cast bar during Cube Form',
          categories: ['knockback', 'raidwide'],
          severity: 'high',
          action: 'Stand close to Ozma at the front edge so the knockback does not push you off the back.',
          summary: true,
        },
        {
          id: 'ozmashade-doomsday',
          name: 'Black Hole & Ozmashade (Doomsday)',
          tell: 'Black Hole swallows the raid onto pad platforms, then Ozmashade spawns with red corner spreads',
          categories: ['adds', 'gaze', 'enrage'],
          severity: 'lethal',
          action: 'Hold 1 player on your glowing pad to clear Echos, drop down, look away from Assimilation, take red spread markers to corners, and burn before Doomsday.',
          consequence: 'Without pad weight other parties cannot damage their Echos; Assimilation traps viewers in a Singularity Gaol; Doomsday wipes at 0.',
          summary: true,
          details: [
            'If clipped by Assimilation gaze, keep facing away until the debuff expires to avoid being jailed.',
            'Take red spread markers to outer corners; enter the centre portal after Ozmashade dies.',
          ],
        },
        {
          id: 'meteor-stack',
          name: 'Meteor Stack Marker',
          tell: 'Yellow stack marker during Sphere Form',
          categories: ['stack', 'debuff'],
          severity: 'high',
          action: 'Stack on the rectangular platform and burn Ozma before a second stack casts.',
          consequence: 'Applies Magic Vulnerability Up; the raid cannot survive a second stack.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Phase 1 (Sphere → Pyramid / Cube)',
          order: 'variable',
          sequence: [
            { mechanic: 'meteor-spread', note: '1 marker per party on left ring' },
            { mechanic: 'meteor-stack' },
            { mechanic: 'pyramid-execration', note: 'Step to ring' },
            { mechanic: 'acceleration-bomb' },
            { mechanic: 'cube-flare-star', note: 'Hug Ozma at front of platform' },
            { mechanic: 'holy' },
          ],
        },
        {
          id: 'p2',
          name: 'Phase 2 (Black Hole & Ozmashade)',
          order: 'fixed',
          sequence: [{ mechanic: 'ozmashade-doomsday', note: 'Stand on pad -> clear Echo -> burn Ozmashade before Doomsday' }],
        },
        {
          id: 'p3',
          name: 'Phase 3 (All forms)',
          order: 'variable',
          sequence: [
            { mechanic: 'meteor-spread', note: '2 markers per party (left ring + platform back)' },
            { mechanic: 'pyramid-execration' },
            { mechanic: 'cube-flare-star' },
          ],
        },
      ],
    },
    {
      id: 'calofisteri',
      name: 'Calofisteri',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Final boss. Read her hair transformations: Haircut sweeps the blade half, axe flowers mark safe donut interiors, and Penetration reverses pull/knockback based on your facing.',
      mechanics: [
        {
          id: 'haircut',
          name: 'Haircut, Bloodied Nail & Split End',
          tell: 'Coif Change (“hair begins to take on another shape...”) turns one flank into a stinger blade',
          categories: ['cleave', 'debuff', 'cleanse'],
          severity: 'high',
          action: 'Cross to the non-blade side for Haircut & Split End; never stand in front of frontal Bloodied Nail cleaves.',
          consequence: 'Haircut inflicts heavy cleave damage + Esuna-able Flesh Wound; Split End and Bloodied Nail cleave non-tanks hard.',
          summary: true,
          details: [
            'While one flank holds a blade, her Split End auto-attack cleaves that blade side — stay off that side even between Haircuts.',
            'Her Bloodied Nail auto-attack cleaves in front of her toward the main tank.',
          ],
        },
        {
          id: 'penetration',
          name: 'Penetration',
          tell: '“Calofisteri’s hair begins to take root!” + gaze eye + 3 centre bulb flowers',
          categories: ['gaze', 'knockback'],
          severity: 'high',
          action: 'Look AWAY from Calofisteri and align your back toward empty floor.',
          consequence: 'Looking at her pulls you straight into the three bulb flowers in the centre.',
          summary: true,
        },
        {
          id: 'living-locks-flowers',
          name: 'Living Locks (Axe / Evil Curl & Bulb / Evil Tress)',
          tell: 'Untargetable Axe and Bulb flowers sprout across the arena',
          categories: ['donut', 'aoe'],
          severity: 'high',
          action: 'Stand close to an Axe flower (Evil Curl donut safe spot) and keep clear of Bulb flowers (Evil Tress).',
          consequence: 'Bulb flowers knock nearby players into the air with Evil Tress Vulnerability Up.',
          summary: true,
        },
        {
          id: 'extension',
          name: 'Extension & Entanglement',
          tell: 'Ground telegraphs that pull nearby players inward, spawning tentacles',
          categories: ['aoe', 'adds'],
          severity: 'high',
          action: 'Stay wide of Extension circles and focus down Entanglement tentacles immediately.',
          consequence: 'Trapped players die to Garrote if their Entanglement is not killed in time.',
          summary: true,
        },
        {
          id: 'depth-charge',
          name: 'Depth Charge → Haircut',
          tell: '5s Depth Charge cast before dashing across the floor to the wall, then morphing a side blade',
          categories: ['line', 'cleave'],
          severity: 'high',
          action: 'Step out of her 10y frontal dash path first, then check which flank forms a blade and move to the opposite half.',
          summary: true,
        },
        {
          id: 'bijous-dancing-mad',
          name: 'Bijous, Mana Drain & Dancing Mad',
          tell: '“Drawing power from her jewel” — Bijous & Grand Bijous cast Recharge before Mana Drain → Dancing Mad',
          categories: ['adds', 'raidwide'],
          severity: 'high',
          action: 'Kill small Bijous first (faster Recharge/Energize), then Grand Bijous, before Mana Drain empowers Dancing Mad.',
          consequence: 'Each completed Recharge (community guide: Energize) and drained survivor boosts Dancing Mad raidwide damage.',
          summary: true,
        },
        {
          id: 'chasing-aoe',
          name: 'Feint Particle Beam (Chasing AoE)',
          tell: 'Chasing AoE headmarker during the Bijous phase',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Kite Feint Particle Beam along the arena rim away from allies.',
          summary: false,
        },
        {
          id: 'blade-flowers-beam',
          name: 'Blade Flower Beams (Evil Switch)',
          tell: 'Two blade-shaped flowers on opposite walls shoot a red Evil Switch beam across the middle',
          categories: ['line', 'debuff'],
          severity: 'moderate',
          action: 'Step out of the cross-arena beam lanes to avoid Vulnerability Up.',
          summary: false,
        },
        {
          id: 'aura-burst',
          name: 'Aura Burst',
          tell: 'Roomwide raidwide cast',
          categories: ['raidwide'],
          severity: 'moderate',
          action: 'Stay grouped enough for AoE heals.',
          summary: false,
        },
        {
          id: 'lurking-lock',
          name: 'Lurking Lock (Graft)',
          tell: 'Lurking Lock add spawns and casts a small Graft circle AoE',
          categories: ['adds', 'aoe'],
          severity: 'moderate',
          action: 'Step out of the 5y Graft circle AoE and burn the Lurking Lock down.',
          summary: false,
          uncertain: 'Exact spawn timing/trigger conditions were not corroborated across prose guides.',
        },
      ],
      phases: [
        {
          id: 'p1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'aura-burst' },
            { mechanic: 'haircut', note: 'Watch blade side (also cleaves on Split End & frontal Bloodied Nail)' },
            { mechanic: 'extension' },
            { mechanic: 'lurking-lock' },
          ],
        },
        {
          id: 'p2',
          name: 'Phase 2 (Bijous & Living Locks)',
          order: 'variable',
          sequence: [
            { mechanic: 'bijous-dancing-mad', note: 'Small Bijous first' },
            { mechanic: 'chasing-aoe' },
            { mechanic: 'living-locks-flowers', note: 'Hug Axe flowers, avoid Bulbs' },
            { mechanic: 'penetration', note: 'Look away toward open space' },
            { mechanic: 'depth-charge' },
            { mechanic: 'blade-flowers-beam' },
          ],
        },
      ],
    },
  ],
  sources: [SRC, AK, CB, XIV, ...weepingCityInterludeSources],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes: 'Researched from Console Games Wiki, Akurosia, Cactbot, and XIVAPI v2; independently audited boss movesets. Headstone is approved by the maintainer, with pending coverage for Epigraph, Fiery Epigraph, Trembling Epigraph, Murderous Shriek and Tail Slap.',
  },
};

const withRoleTips = withTips(guide, {
  'arachne-eve/silken-spray': {
    healer: 'Cleanse Heavy with Esuna if anyone gets clipped.',
  },
  'arachne-eve/dark-spike': {
    tank: 'Mitigate Dark Spike.',
    healer: 'Top up the main tank after Dark Spike.',
  },
  'arachne-eve/web-phase': {
    dps: 'Drop-down party kills Spitting Spider fast; upstairs burns Deep Earth Aether.',
  },
  'forgall/void-call-adds': {
    tank: 'Pick up Succubus/Haagenti/Dahak and stun Beguiling Mist on Summoned Succubus.',
    healer: 'Esuna Doom immediately if anyone catches Mortal Ray.',
  },
  'forgall/hell-wind': {
    healer: 'Pre-plan AoE heals / Whispering Dawn / Indomitability right after Hell Wind.',
  },
  'ozma/pyramid-execration': {
    healer: 'Esuna Poison and Bleeding on anyone clipped (Minimum cannot be cleansed).',
  },
  'ozma/cube-flare-star': {
    tank: 'Separate to the edges of the platform/ring to aim lasers away and soak floating Ozmaspheres.',
    healer: 'Watch tank HP spikes when soaking Ozmaspheres and during tank lasers.',
  },
  'calofisteri/haircut': {
    tank: 'Keep Calofisteri near centre (not at the edge) and watch frontal Bloodied Nail & blade-side Split End cleaves.',
    healer: 'Esuna Flesh Wound from anyone clipped by Haircut.',
  },
  'calofisteri/depth-charge': {
    tank: 'Pull Calofisteri back toward the centre after Depth Charge + Haircut finish.',
  },
});

export const weepingCity: Guide = withVisuals(withRoleTips, {
  'arachne-eve/widows-kiss-pitfall': widowsKissPitfall,
  'arachne-eve/shadow-burst': shadowBurst,
  'arachne-eve/frond-affeared': frondAffeared,
  'arachne-eve/web-phase': webPhase,
  'arachne-eve/seized-tethers': seizedTethers,
  'arachne-eve/burrow-return': burrowReturn,
  'arachne-eve/silken-spray': silkenSpray,
  'arachne-eve/dark-spike': darkSpike,
  'forgall/mega-death': megaDeath,
  'forgall/void-call-adds': voidCallAdds,
  'forgall/punishing-ray': punishingRay,
  'forgall/megiddo-flame': megiddoFlame,
  'forgall/brand-of-the-fallen': brandOfTheFallen,
  'forgall/hell-wind': hellWind,
  'forgall/necropurge-puddles': necropurgePuddles,
  'forgall/evil-mist': evilMist,
  'forgall/dark-eruption': darkEruption,
  'ozma/meteor-spread': meteorSpread,
  'ozma/pyramid-execration': pyramidExecration,
  'ozma/acceleration-bomb': accelerationBomb,
  'ozma/cube-flare-star': cubeFlareStar,
  'ozma/holy': holy,
  'ozma/ozmashade-doomsday': ozmashadeDoomsday,
  'ozma/meteor-stack': meteorStack,
  'calofisteri/haircut': haircut,
  'calofisteri/penetration': penetration,
  'calofisteri/living-locks-flowers': livingLocksFlowers,
  'calofisteri/extension': extension,
  'calofisteri/depth-charge': depthCharge,
  'calofisteri/bijous-dancing-mad': bijousDancingMad,
  'calofisteri/chasing-aoe': chasingAoe,
  'calofisteri/blade-flowers-beam': bladeFlowersBeam,
  'calofisteri/aura-burst': auraBurst,
  'calofisteri/lurking-lock': lurkingLock,
});
