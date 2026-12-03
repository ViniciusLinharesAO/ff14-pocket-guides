import {
  FULL_PARTY,
  enrage,
  frontalCone,
  lineAt,
  players,
  raidwide,
} from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { withTips, withVisuals } from './shared';

const ACCESSED = '2026-12-02';

const CW_SRC = {
  title: 'Console Games Wiki — Alexander - The Fist of the Father',
  url: 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Father',
  supports: 'Steam Room maze, Faust, Oppressor Phase 1 & Phase 2 mechanics, Alarum/Minimum interaction, Quick Landing, and Self-detonate.',
  accessed: ACCESSED,
};

const AK_SRC = {
  title: 'Akurōsia — Alexander - The Fist of the Father combat data',
  url: 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-fist-of-the-father.html',
  supports: 'Enemy/add roster (Faust, Sturm Doll, Oppressor, Oppressor 0.5, Alarum), action IDs, and status durations.',
  accessed: ACCESSED,
};

const FG_SRC = {
  title: 'FFXIV.guide — Alexander - The Fist of the Father',
  url: 'https://ffxiv.guide/hw/a1',
  supports: 'Normal-mode Oppressor 0.5 split, Quick Landing one-side proximity landing, and Alarum/missile handling.',
  accessed: ACCESSED,
};

const XIV_SRC = {
  title: 'XIVAPI v2 — Action sheet (Gordias A1)',
  url: 'https://v2.xivapi.com/api/sheet/Action?rows=4370,4371,4372,4374,4375,4376,4377,4379,4380,4381,4382,4383,4384,4385,4386,4387,4388,4389,4390,4391,4392,4393,4828&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15',
  supports: 'Verified English spellings, cast times, effect ranges, line widths, Heavy/Light Impact, and Jet Exhaust.',
  accessed: ACCESSED,
};

const SQUARE = { shape: 'square' as const };

// ─────────────────────────── Faust Diagrams ───────────────────────────

const faustPressure = enrage({
  arena: SQUARE,
  caption: 'Pressure Increase stacks Damage Up on Faust until lethal',
  alt: 'Faust periodically casts Pressure Increase to stack Damage Up over time. Burn Faust down before stacks overwhelm the tanks and healers.',
});

const sturmDolls: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Sturm Dolls spawn; off-tank picks them up away from raid', duration: 1900 },
    { caption: 'OT holds Dolls off to the side while DPS burn Faust', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    { kind: 'add', id: 'doll1', pos: [[-26, -4], [24, -12]], label: 'Sturm Doll', size: 3.6 },
    { kind: 'add', id: 'doll2', pos: [[26, -4], [28, 0]], label: 'Sturm Doll', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[10, -2], [14, -6]],
      h1: [[-16, 12], [-16, 12]],
      h2: [[16, 14], [4, 16]],
      d1: [[-6, 4], [-6, 4]],
      d2: [[6, 4], [6, 4]],
      d3: [[-12, 20], [-12, 20]],
      d4: [[12, 20], [8, 22]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'doll1', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'doll2', r: 5, tone: 'warn', steps: [0, 0] },
    { kind: 'cone', at: 'doll1', dir: 90, angle: 90, r: 15, resolve: 1, steps: [1, 1] },
    { kind: 'cone', at: 'doll2', dir: 90, angle: 90, r: 15, resolve: 1, steps: [1, 1] },
    { kind: 'arrow', from: [10, -2], to: [14, -6], steps: [0, 1] },
  ],
  alt: 'Sturm Dolls spawn during Faust and cleave with Kaltstrahl. The off-tank picks up the adds and faces them away on the flank while all DPS focus Faust.',
  keyStep: 1,
};

const faustKaltstrahl = frontalCone({
  arena: SQUARE,
  angle: 90,
  r: 22,
  captions: [
    'Kaltstrahl: 6y frontal cleave on the main tank',
    'MT faces Faust away; everyone else stays behind',
  ],
  alt: 'Faust cleaves in front with Kaltstrahl. Only the main tank stands in front of Faust; everyone else attacks from behind.',
});

// ─────────────────────────── Oppressor Diagrams ───────────────────────────

const selfDetonate = enrage({
  arena: SQUARE,
  caption: 'Self-detonate (16s) wipes if one Oppressor survives alone',
  alt: 'When one Oppressor dies, the survivor casts Self-detonate (16s), wiping the party if not killed in time. Reduce both Oppressors evenly and kill them together.',
});

const alarumAdds: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Emergency Deployment: Alarums tether the first attacker', duration: 1900 },
    { caption: 'DPS kite Alarums away & kill before 8 Nanoparticles', duration: 2200 },
    { caption: 'Alarum drops a Minimum puddle (do not stand in it)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 18], facing: 180 },
    { kind: 'add', id: 'a1', pos: [[-16, 12], [-22, -18], [-22, -18]], label: 'Alarum', size: 3.4, steps: [0, 1] },
    { kind: 'add', id: 'a2', pos: [[16, 12], [22, -18], [22, -18]], label: 'Alarum', size: 3.4, steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, 32], [0, 32], [0, 32]],
      t2: [[-8, 6], [-8, 8], [-8, 8]],
      h1: [[-20, 0], [-14, 0], [-14, 0]],
      h2: [[20, 0], [14, 0], [14, 0]],
      d1: [[-6, -4], [-32, -26], [-32, -26]],
      d2: [[6, -4], [32, -26], [32, -26]],
      d3: [[-14, -14], [-34, -14], [-34, -14]],
      d4: [[14, -14], [34, -14], [34, -14]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'a1', to: 'd1', tone: 'danger', steps: [0, 1] },
    { kind: 'tether', from: 'a2', to: 'd2', tone: 'danger', steps: [0, 1] },
    { kind: 'puddle', at: [-22, -18], r: 7, tone: 'poison', steps: [2, 2] },
    { kind: 'puddle', at: [22, -18], r: 7, tone: 'poison', steps: [2, 2] },
    { kind: 'arrow', from: [-6, -4], to: [-30, -24], steps: [0, 1] },
    { kind: 'arrow', from: [6, -4], to: [30, -24], steps: [0, 1] },
  ],
  alt: 'Emergency Deployment spawns Alarums that tether to whoever hits them first and stack Nanoparticles. DPS pull them away from tanks and kill them to leave Minimum puddles, stepping clear of the purple puddles.',
  keyStep: 2,
  note: 'Phase 1 spawns 2 Alarums; Phase 2 spawns 4 (2 per Oppressor).',
};

const missile3000: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: '3000-tonze Missile: 2 beams mark incoming missile drops', duration: 1900 },
    { caption: 'Kill 1 Alarum under each beam to leave a Minimum puddle', duration: 2300 },
    { caption: 'Minimum puddles shrink missiles into harmless Light Impacts', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 22], facing: 180 },
    { kind: 'boss', id: 'boss2', pos: [0, -26], facing: 0, size: 6.5 },
    { kind: 'add', id: 'a1', pos: [[-18, 12], [-22, 0], [-22, 0]], label: 'Alarum', size: 3.2, steps: [0, 1] },
    { kind: 'add', id: 'a2', pos: [[18, -14], [22, 0], [22, 0]], label: 'Alarum', size: 3.2, steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [[0, 36], [0, 36], [0, 36]],
      t2: [[0, -40], [0, -40], [0, -40]],
      h1: [[-8, 6], [-8, 6], [-8, 6]],
      h2: [[8, -6], [8, -6], [8, -6]],
      d1: [[-14, 6], [-32, 0], [-34, 6]],
      d2: [[14, -6], [32, 0], [34, -6]],
      d3: [[-10, -14], [-10, -14], [-10, -14]],
      d4: [[10, 14], [10, 14], [10, 14]],
    }),
  ],
  effects: [
    { kind: 'tower', at: [-22, 0], r: 8, tone: 'ice', steps: [0, 2], resolve: 2 },
    { kind: 'tower', at: [22, 0], r: 8, tone: 'ice', steps: [0, 2], resolve: 2 },
    { kind: 'puddle', at: [-22, 0], r: 6, tone: 'poison', steps: [1, 2] },
    { kind: 'puddle', at: [22, 0], r: 6, tone: 'poison', steps: [1, 2] },
    { kind: 'circle', at: [-22, 0], r: 6, tone: 'safe', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: [22, 0], r: 6, tone: 'safe', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Two laser beams mark 3000-tonze Missile drops. DPS kill one Alarum directly beneath each beam so its Minimum puddle shrinks the missile into a harmless Light Impact instead of a lethal Heavy Impact.',
  keyStep: 1,
  note: 'Beam positions illustrative; only 1 Alarum puddle is needed per beam.',
};

const oppressorSplit: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Distress Signal: Oppressor 0.5 spawns; bosses buff if close', duration: 1900 },
    { caption: 'MT holds Oppressor south; OT pulls 0.5 to the north', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 20], facing: 180 },
    { kind: 'add', id: 'op05', pos: [[0, 4], [0, -24]], label: 'Oppressor 0.5', size: 5.5 },
    ...players(FULL_PARTY, {
      t1: [[0, 34], [0, 34]],
      t2: [[12, 8], [0, -38]],
      h1: [[-16, 8], [-16, 10]],
      h2: [[16, -6], [16, -12]],
      d1: [[-8, 12], [-8, 12]],
      d2: [[8, 12], [8, 12]],
      d3: [[-10, -8], [-10, -14]],
      d4: [[10, -10], [10, -14]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'boss', to: 'op05', tone: 'danger', steps: [0, 0] },
    { kind: 'arrow', from: [0, 4], to: [0, -22], steps: [0, 1] },
    { kind: 'arrow', from: [12, 8], to: [2, -34], steps: [0, 1] },
  ],
  alt: 'After ~90 seconds Oppressor 0.5 enters via Distress Signal. Keep the two Oppressors separated north and south so they do not gain stacking Damage Up.',
  keyStep: 1,
};

const emergencyLiftoff: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Emergency Liftoff: both bosses mark one side for landing', duration: 1900 },
    { caption: 'Run to the opposite side to reduce Quick Landing damage', duration: 2300 },
    { caption: 'Bosses land together; tanks rapidly pull them apart', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[-8, -24], [-8, -24], [-8, 24]], facing: 180, steps: [2, 2] },
    { kind: 'add', id: 'op05', pos: [[8, -24], [8, -24], [8, -24]], label: 'Oppressor 0.5', size: 5.5, steps: [2, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, 24], [-10, 36], [-8, 38]],
      t2: [[0, -20], [10, 36], [8, -38]],
      h1: [[-14, 4], [-22, 30], [-26, 8]],
      h2: [[14, 4], [22, 30], [26, -8]],
      d1: [[-8, 12], [-14, 24], [-24, 20]],
      d2: [[8, 12], [14, 24], [14, 18]],
      d3: [[-12, -10], [-26, 22], [-18, -14]],
      d4: [[12, -10], [26, 22], [24, -18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-10, -24], r: 22, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [10, -24], r: 22, tone: 'danger', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [-10, -24], r: 10, tone: 'fire', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [10, -24], r: 10, tone: 'fire', steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [0, -10], to: [0, 28], steps: [0, 1] },
    { kind: 'arrow', from: [-8, -24], to: [-8, 18], steps: [2, 2] },
  ],
  alt: 'Both Oppressors jump away during Emergency Liftoff and drop Quick Landing proximity markers next to each other on one side of the room. Run to the opposite side, then tanks pull them apart again as they land.',
  keyStep: 1,
};

const hydrothermalMissile: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Hydrothermal Missile: Prey marks a random player', duration: 1900 },
    { caption: 'Target steps away from allies; healers spot-heal hits', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -13], [0, -13]],
      t2: [[12, -6], [12, -6]],
      h1: [[-16, 12], [-14, 10]],
      h2: [[16, 12], [14, 10]],
      d1: [[-8, 12], [-6, 10]],
      d2: [[8, 12], [6, 10]],
      d3: [[0, 20], [-30, 26]],
      d4: [[18, 20], [18, 18]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [-30, 26], r: 7, tone: 'danger', steps: [1, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 20], to: [-26, 25], steps: [0, 1] },
  ],
  alt: 'Hydrothermal Missile puts a Prey marker on one player and fires repeated splash missiles at them. The marked player moves clear of teammates while healers keep them topped.',
  keyStep: 1,
};

const resinBomb: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Resin Bomb: 5y circles appear under 4 players', duration: 1900 },
    { caption: 'Step out of the circles; Esuna Bleeding if clipped', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[12, -6], [12, -6]],
      h1: [[-20, 10], [-32, 16]],
      h2: [[20, 10], [20, 10]],
      d1: [[-8, 14], [-8, 28]],
      d2: [[8, 14], [8, 14]],
      d3: [[-16, 24], [-16, 24]],
      d4: [[18, 22], [32, 26]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-20, 10], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-8, 14], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [18, 22], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [12, -6], r: 7, tone: 'danger', resolve: 1, steps: [0, 0] },
  ],
  alt: 'Resin Bomb telegraphs 5y circular AoEs under four players. Step out before detonation to avoid damage and Bleeding.',
  keyStep: 1,
  note: 'T2 also moves out if targeted; 4 simultaneous telegraphs shown.',
};

// Fix: make sure t2 moves out of its circle at step 1 in resinBomb! Let's adjust resinBomb cleanly below.
const resinBombClean: DiagramDef = {
  arena: SQUARE,
  steps: [
    { caption: 'Resin Bomb: 5y circles appear under 4 players', duration: 1900 },
    { caption: 'Step out of all circles; Esuna Bleeding if clipped', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [0, -14]],
      t2: [[14, -6], [28, -12]],
      h1: [[-20, 10], [-34, 14]],
      h2: [[20, 10], [20, 10]],
      d1: [[-8, 14], [-8, 30]],
      d2: [[8, 14], [8, 14]],
      d3: [[-16, 24], [-16, 24]],
      d4: [[18, 22], [34, 24]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [14, -6], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-20, 10], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [-8, 14], r: 7, tone: 'danger', resolve: 1 },
    { kind: 'circle', at: [18, 22], r: 7, tone: 'danger', resolve: 1 },
  ],
  alt: 'Resin Bomb telegraphs 5y circular AoEs under four party members. Step out of the circles to avoid damage and Esuna-able Bleeding.',
  keyStep: 1,
};
void resinBomb;

const photonSpaser = lineAt({
  arena: SQUARE,
  target: 'd3',
  width: 10,
  captions: [
    'Photon Spaser: 60y line AoE aimed at a player',
    'Sidestep out of the laser to avoid damage and Burns',
  ],
  alt: 'Oppressor aims a wide 60y line AoE (Photon Spaser) at a random player. Sidestep out of the telegraph to avoid heavy damage and Burns.',
});

const royalFount = frontalCone({
  arena: SQUARE,
  angle: 110,
  r: 28,
  captions: [
    'Royal Fount: 17y frontal cone cleave on each tank',
    'Face both Oppressors away from the party',
  ],
  alt: 'Royal Fount is a wide 17y frontal cleave aimed at the tank. Face Oppressor and Oppressor 0.5 toward the walls away from the party.',
});

const gunneryPod = raidwide({
  arena: SQUARE,
  caption: 'Gunnery Pod: unavoidable raidwide damage; heal through',
  alt: 'Gunnery Pod deals unavoidable arena-wide damage from each Oppressor. Stay in healing range.',
});

// ─────────────────────────── Mechanics ───────────────────────────

const faustMechanics: Mechanic[] = [
  {
    id: 'pressure-increase',
    name: 'Pressure Increase',
    tell: 'Periodic self-buff stacking Damage Up on Faust (up to 16 stacks)',
    categories: ['enrage', 'debuff'],
    severity: 'lethal',
    action: 'Focus all DPS on Faust and burn it down before Damage Up stacks overwhelm the tanks.',
    consequence: 'Repeated stacks steadily amplify Kaltstrahl and auto-attacks into lethal damage.',
    details: [
      'Geared Duty Roulette groups usually defeat Faust well before stacks become dangerous.',
    ],
    summary: true,
  },
  {
    id: 'sturm-doll-adds',
    name: 'Sturm Doll (Kaltstrahl)',
    tell: 'Sturm Dolls drop into the arena periodically',
    categories: ['adds', 'cleave', 'cone'],
    severity: 'high',
    action: 'Off-tank picks up Sturm Dolls and faces them away; DPS ignore adds and burn Faust.',
    consequence: 'Unchecked Sturm Dolls cleave teammates with 6y Kaltstrahl and overwhelm healers.',
    details: [
      'Sturm Dolls also cast Kaltstrahl (6y frontal cone); keep them pointed away from melee and healers.',
    ],
    summary: true,
  },
  {
    id: 'kaltstrahl',
    name: 'Kaltstrahl',
    tell: 'Instant 6y frontal cone cleave on the main tank',
    categories: ['cone', 'cleave'],
    severity: 'moderate',
    action: 'Tank faces Faust away from the party; everyone else attacks from the rear or flanks.',
    consequence: 'Cleaves anyone standing in front of Faust.',
    details: [
      'Before Faust, Steam Room blocks periodically vent Steam Release (4y knockback); walk past or use Arm’s Length / Surecast.',
    ],
    summary: true,
  },
];

const oppressorMechanics: Mechanic[] = [
  {
    id: 'self-detonate',
    name: 'Self-detonate',
    tell: '16.0s cast triggered when one Oppressor dies while the other lives (or hard enrage)',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Damage both Oppressors evenly and kill the survivor within 16 seconds of the first falling.',
    consequence: 'Completing Self-detonate wipes the entire raid.',
    details: [
      'Lower both bosses to ~10% HP before finishing them together (ranged/caster Limit Break hits both if stacked late, or melee LB the survivor immediately).',
      'Both bosses will also cast Self-detonate as a hard enrage if the fight drags too long.',
    ],
    summary: true,
  },
  {
    id: '3000-tonze-missile',
    name: '3000-tonze Missile',
    tell: 'Two blue vertical laser beams that turn orange before missiles drop',
    categories: ['raidwide', 'puddle', 'adds'],
    severity: 'lethal',
    action: 'Kill one Alarum directly beneath each laser beam so its Minimum puddle shrinks the missile.',
    consequence: 'An un-shrunk missile triggers Heavy Impact for massive/lethal raidwide damage and debuffs; shrunk missiles resolve as harmless Light Impact.',
    details: [
      'Only one Minimum puddle is needed under each of the two laser beams.',
      'Do not stand inside the purple Minimum puddle yourself — it shrinks players, reducing damage dealt and increasing damage taken.',
    ],
    summary: true,
  },
  {
    id: 'alarum-adds',
    name: 'Emergency Deployment (Alarum)',
    tell: '3.0s cast spawning 2 Alarum adds per Oppressor; they tether the first player to hit them',
    categories: ['adds', 'puddle', 'debuff'],
    severity: 'lethal',
    action: 'DPS pick up Alarums (never tanks), pull them to missile beams in Phase 2, and kill before 8 Nanoparticles stacks.',
    consequence: 'Reaching 8 Nanoparticles stacks kills the tethered player; leaving an Alarum alive too long triggers Particle Collision (Minimum without a missile puddle).',
    details: [
      'In Phase 1 (before Oppressor 0.5 or before missiles), pull Alarums away from the party and kill them quickly.',
      'Each Alarum drops a Minimum puddle where it dies; position it under a 3000-tonze Missile beam during Phase 2.',
    ],
    summary: true,
  },
  {
    id: 'oppressor-split',
    name: 'Distress Signal (Oppressor 0.5)',
    tell: 'Alarm sounds ~90s into the fight and Oppressor 0.5 enters with matching HP',
    categories: ['adds', 'tether', 'debuff'],
    severity: 'lethal',
    action: 'Main tank holds Oppressor south; off-tank grabs Oppressor 0.5 immediately and pulls it north.',
    consequence: 'When both Oppressors stand close together, they rapidly stack Damage Up and destroy the raid.',
    details: [
      'Oppressor 0.5 shares Oppressor’s full moveset (Royal Fount, Gunnery Pod, Photon Spaser, Resin Bomb, Emergency Deployment, 3000-tonze Missile, Quick Landing, Self-detonate).',
    ],
    summary: true,
  },
  {
    id: 'emergency-liftoff',
    name: 'Emergency Liftoff & Quick Landing',
    tell: 'Both Oppressors leap off-arena; two pulsing proximity markers appear next to each other on one side',
    categories: ['proximity', 'aoe'],
    severity: 'high',
    action: 'Run to the opposite side of the room from the landing markers, then tanks rapidly pull the bosses apart.',
    consequence: 'Standing near the landing points deals heavy proximity damage (plus Jet Exhaust); leaving the bosses together after landing stacks Damage Up.',
    details: [
      'Normal mode places both landing points on the same side and does not drop extra Resin Bombs mid-air (unlike Savage).',
    ],
    summary: true,
  },
  {
    id: 'hydrothermal-missile',
    name: 'Hydrothermal Missile (Prey)',
    tell: 'Prey marker appears over a random player followed by missile bombardment',
    categories: ['spread', 'debuff'],
    severity: 'moderate',
    action: 'Marked player moves away from teammates; healers spot-heal until the barrage ends.',
    consequence: 'Deals repeated splash damage around the marked target.',
    summary: true,
  },
  {
    id: 'resin-bomb',
    name: 'Resin Bomb',
    tell: '4.0s boss cast spawning 3.0s 5y circles under 4 random players',
    categories: ['aoe', 'cleanse'],
    severity: 'moderate',
    action: 'Step out of the circular telegraphs before they explode.',
    consequence: 'Deals moderate damage and inflicts Esuna-able Bleeding (30s).',
    summary: true,
  },
  {
    id: 'photon-spaser',
    name: 'Photon Spaser',
    tell: '3.0s cast telegraphing a 60y × 10y line AoE',
    categories: ['line', 'cleanse'],
    severity: 'moderate',
    action: 'Sidestep perpendicular out of the glowing line telegraph.',
    consequence: 'Deals heavy line damage and inflicts Esuna-able Burns (30s).',
    summary: true,
  },
  {
    id: 'royal-fount',
    name: 'Royal Fount',
    tell: 'Instant 17y frontal cone cleave on each tank',
    categories: ['cone', 'cleave'],
    severity: 'moderate',
    action: 'Tanks face each Oppressor toward a wall away from the party.',
    consequence: 'Cleaves anyone standing in front of either Oppressor.',
    summary: true,
  },
  {
    id: 'gunnery-pod',
    name: 'Gunnery Pod',
    tell: 'Instant 80y unavoidable raidwide AoE',
    categories: ['raidwide'],
    severity: 'low',
    action: 'Healers heal through periodic raidwide damage (doubled when both Oppressors are active).',
    consequence: 'Party-wide damage.',
    summary: true,
  },
];

// ─────────────────────────── Guide ───────────────────────────

const guide: Guide = {
  dutyId: 'alexander-1',
  difficulty: 'normal',
  encounters: [
    {
      id: 'faust',
      name: 'Faust',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'A straightforward DPS check after the Steam Room maze. Off-tank picks up spawning Sturm Dolls away from the group while all DPS focus Faust down before Pressure Increase stacks climb.',
      mechanics: faustMechanics,
      phases: [
        {
          id: 'faust-burn',
          name: 'Faust & Sturm Dolls',
          trigger: 'Engaging Faust in Machinery Bay 44',
          order: 'variable',
          sequence: [
            { mechanic: 'kaltstrahl', note: 'MT keeps Faust faced away from the party' },
            { mechanic: 'sturm-doll-adds', note: 'OT grabs spawning Sturm Dolls and faces them away' },
            { mechanic: 'pressure-increase', note: 'Faust stacks Damage Up over time; burn boss directly' },
          ],
        },
      ],
    },
    {
      id: 'oppressor',
      name: 'Oppressor',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Tank Oppressor south for Phase 1. After ~90s Oppressor 0.5 enters — tanks must separate them north and south, DPS kill Alarum adds beneath 3000-tonze Missile beams to shrink them, run opposite Quick Landing, and kill both bosses together.',
      mechanics: oppressorMechanics,
      phases: [
        {
          id: 'oppressor-p1',
          name: 'Phase 1 — Single Oppressor',
          trigger: 'Pull to ~90 seconds',
          order: 'variable',
          sequence: [
            { mechanic: 'royal-fount', note: 'MT holds Oppressor at the south edge facing away' },
            { mechanic: 'gunnery-pod' },
            { mechanic: 'photon-spaser' },
            { mechanic: 'hydrothermal-missile' },
            { mechanic: 'resin-bomb' },
            { mechanic: 'alarum-adds', note: '2 Alarums spawn; DPS pull and kill them quickly' },
          ],
        },
        {
          id: 'oppressor-p2',
          name: 'Phase 2 — Oppressor 0.5 & 3000-tonze Missile Loop',
          trigger: 'Distress Signal (~90s into fight)',
          order: 'variable',
          sequence: [
            { mechanic: 'oppressor-split', note: 'OT pulls Oppressor 0.5 north immediately' },
            { mechanic: 'alarum-adds', note: '4 Alarums spawn; position 1 under each laser beam' },
            { mechanic: '3000-tonze-missile', note: 'Minimum puddles shrink missiles into Light Impact' },
            { mechanic: 'emergency-liftoff', note: 'Run opposite markers; tanks re-separate on landing' },
            { mechanic: 'self-detonate', note: 'Kill both Oppressors within 16s of each other' },
          ],
        },
      ],
    },
  ],
  sources: [CW_SRC, AK_SRC, FG_SRC, XIV_SRC],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Researched from Console Games Wiki, Akurōsia GitHub mirror, FFXIV.guide, and XIVAPI v2; independently audited by subagent 5cb4fbb9-48ea-4ba9-a22f-b50f63658b35. Summary coverage complete (0 inventory gaps); Detailed phase sequence is partial as exact loop timings vary. Approved by maintainer.',
  },
};

const withRoleTips = withTips(guide, {
  'faust/pressure-increase': {
    dps: 'Ignore Sturm Dolls and burn Faust down before Damage Up stacks overwhelm healing.',
  },
  'faust/sturm-doll-adds': {
    tank: 'Off-tank picks up every Sturm Doll and faces them away from the group.',
    dps: 'Stay on Faust unless healers are under heavy pressure.',
  },
  'faust/kaltstrahl': {
    tank: 'Hold Faust facing away from the raid.',
  },
  'oppressor/self-detonate': {
    tank: 'Watch both boss HP bars and warn the party if one drops much faster.',
    dps: 'Balance HP around 10% and save Limit Break to finish both bosses within 16s.',
  },
  'oppressor/3000-tonze-missile': {
    dps: 'Kill one Alarum directly under each blue/orange laser beam before impact.',
    healer: 'Top the party if a missile lands un-shrunk (Heavy Impact).',
  },
  'oppressor/alarum-adds': {
    tank: 'Do not hit Alarums — they tether to whoever attacks them first.',
    dps: 'Grab one Alarum each, kite under a laser beam in Phase 2, and kill before 8 Nanoparticles.',
  },
  'oppressor/oppressor-split': {
    tank: 'MT holds Oppressor south; OT grabs Oppressor 0.5 north immediately so they never buff each other.',
  },
  'oppressor/emergency-liftoff': {
    tank: 'Both Oppressors land together on one side — immediately provoke/pull yours back to opposite ends.',
    healer: 'Heal up after Quick Landing proximity damage.',
  },
  'oppressor/hydrothermal-missile': {
    healer: 'Focus-heal the Prey target through consecutive missile hits.',
    dps: 'If marked with Prey, move clear of teammates until missiles stop.',
  },
  'oppressor/resin-bomb': {
    healer: 'Esuna Bleeding (30s) if anyone gets clipped.',
  },
  'oppressor/photon-spaser': {
    healer: 'Esuna Burns (30s) if anyone gets hit.',
  },
  'oppressor/royal-fount': {
    tank: 'Face your Oppressor toward the outer wall away from melee and healers.',
  },
});

export const alexander1: Guide = withVisuals(withRoleTips, {
  'faust/pressure-increase': faustPressure,
  'faust/sturm-doll-adds': sturmDolls,
  'faust/kaltstrahl': faustKaltstrahl,
  'oppressor/self-detonate': selfDetonate,
  'oppressor/3000-tonze-missile': missile3000,
  'oppressor/alarum-adds': alarumAdds,
  'oppressor/oppressor-split': oppressorSplit,
  'oppressor/emergency-liftoff': emergencyLiftoff,
  'oppressor/hydrothermal-missile': hydrothermalMissile,
  'oppressor/resin-bomb': resinBombClean,
  'oppressor/photon-spaser': photonSpaser,
  'oppressor/royal-fount': royalFount,
  'oppressor/gunnery-pod': gunneryPod,
});
