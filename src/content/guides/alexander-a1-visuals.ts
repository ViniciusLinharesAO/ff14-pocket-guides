import { addsAppear, enrage, frontalCone, FULL_PARTY, players, raidwide } from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Vec } from '../../diagram/types';

const room: ArenaDef = { shape: 'square', edge: 'wall' };
const southOppressor: BossEntity = { kind: 'boss', id: 'boss', pos: [0, 23], facing: 180 };

// Radii and positions in these schematics illustrate the responses. The sources do not specify hitbox measurements.
const steamRelease: DiagramDef = {
  arena: { ...room, noCompass: true },
  steps: [
    { caption: 'Steam Release: a block vents steam', duration: 1900 },
    { caption: 'Give the block room and go around', duration: 2400 },
  ],
  entities: players(FULL_PARTY, {
    t1: [[-10, -8], [-29, -17]], t2: [[10, -8], [29, -17]],
    h1: [-29, 0], h2: [29, 0], d1: [-29, 17], d2: [29, 17],
    d3: [-29, 34], d4: [29, 34],
  }),
  effects: [
    { kind: 'circle', at: [0, 0], r: 18, resolve: 1 },
    { kind: 'circle', at: [0, 0], r: 7, tone: 'neutral' },
    { kind: 'knockback', at: [0, 0], r: 16, tone: 'warn', resolve: 1 },
  ],
  alt: 'Steam bursts around the metal block. The party gives it room and crosses through the open passages.',
  note: 'One block shown. Block placements vary. Vent range is illustrative.',
  keyStep: 1,
};

const distressSignal: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Distress Signal: Oppressor 0.5 enters north', duration: 1900 },
    { caption: 'T2 takes the copy north. T1 keeps the original south', duration: 2400 },
  ],
  entities: [
    southOppressor,
    { kind: 'boss', id: 'copy', pos: [[0, -20], [0, -32]], facing: [180, 0] },
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [[20, -5], [0, -44]],
      h1: [-26, -10], h2: [26, -10], d1: [-20, 11], d2: [20, 11],
      d3: [-11, -2], d4: [11, -2],
    }),
  ],
  effects: [{ kind: 'arrow', from: [20, -6], to: [12, -37], steps: [0, 0] }],
  alt: 'The original Oppressor stays south. The off-tank intercepts the copy in the north and keeps the bosses at opposite ends.',
  note: 'Boss positions are illustrative.',
  keyStep: 1,
};

const earlyAdds: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Emergency Deployment: Alarum appear', duration: 1900 },
    { caption: 'Claim an add and lead it away from the group', duration: 2300 },
    { caption: 'Kill the adds and avoid the purple fields', duration: 2300 },
  ],
  entities: [
    southOppressor,
    { kind: 'add', id: 'west-add', label: 'Alarum', pos: [[-14, 21], [-32, 4]], steps: [0, 1] },
    { kind: 'add', id: 'east-add', label: 'Alarum', pos: [[14, 21], [32, 4]], steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [0, -11], h1: [-11, -23], h2: [11, -23],
      d1: [[-13, 8], [-35, -9], [-23, -12]], d2: [[13, 8], [35, -9], [23, -12]],
      d3: [-10, -4], d4: [10, -4],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'west-add', to: 'd1', tone: 'warn', steps: [1, 1] },
    { kind: 'tether', from: 'east-add', to: 'd2', tone: 'warn', steps: [1, 1] },
    { kind: 'puddle', at: [-32, 4], r: 8, tone: 'poison', steps: [2, 2] },
    { kind: 'puddle', at: [32, 4], r: 8, tone: 'poison', steps: [2, 2] },
  ],
  alt: 'Two DPS claim the Alarum and lead them away. Each defeated add leaves a purple field that the party avoids.',
  note: 'First deployment shown. Field sizes are illustrative.',
  keyStep: 2,
};

const beamSpots: Vec[] = [[-27, 1], [27, 1]];
const fallingMissiles: DiagramDef = {
  arena: room,
  steps: [
    { caption: '3000-Tonze Missile: find the two landing beams', duration: 2100 },
    { caption: 'Bring one tethered Alarum directly under each beam', duration: 2500 },
    { caption: 'Kill the adds. Their fields shrink the missiles', duration: 2500 },
  ],
  entities: [
    southOppressor,
    { kind: 'boss', id: 'copy', pos: [0, -28], facing: 0 },
    { kind: 'add', id: 'west-add', label: 'Alarum', pos: [[-13, 20], beamSpots[0]!], steps: [0, 1] },
    { kind: 'add', id: 'east-add', label: 'Alarum', pos: [[13, 20], beamSpots[1]!], steps: [0, 1] },
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [0, -42], h1: [-13, -11], h2: [13, -11],
      d1: [[-13, 6], [-33, -12], [-26, -19]], d2: [[13, 6], [33, -12], [26, -19]],
      d3: [-10, 5], d4: [10, 5],
    }),
  ],
  effects: [
    ...beamSpots.flatMap((at): Effect[] => [
      { kind: 'circle', at, r: 11, tone: 'warn', resolve: 2 },
      { kind: 'puddle', at, r: 7, tone: 'poison', steps: [2, 2] },
      { kind: 'circle', at, r: 3, tone: 'safe', steps: [2, 2] },
    ]),
    { kind: 'tether', from: 'west-add', to: 'd1', tone: 'warn', steps: [0, 1] },
    { kind: 'tether', from: 'east-add', to: 'd2', tone: 'warn', steps: [0, 1] },
  ],
  alt: 'Two players pull an Alarum each to the missile landing beams and kill them there. Each purple field shrinks its incoming missile while players stand clear.',
  note: 'Beam positions and field sizes are illustrative. Only the two assigned Alarum are shown.',
  keyStep: 2,
};

const landingSpots: Vec[] = [[-19, -34], [19, -34]];
const quickLanding: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Quick Landing: two proximity markers pulse', duration: 1900 },
    { caption: 'Move to the opposite wall for both impacts', duration: 2400 },
    { caption: 'Tanks pull the bosses back apart', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [landingSpots[0]!, landingSpots[0]!, [0, 21]], facing: [180, 180, 180], steps: [1, 2] },
    { kind: 'boss', id: 'copy', pos: [landingSpots[1]!, landingSpots[1]!, [0, -29]], facing: [180, 180, 0], steps: [1, 2] },
    ...players(FULL_PARTY, {
      t1: [[-24, 4], [-22, 33], [0, 36]], t2: [[24, 4], [22, 33], [0, -43]],
      h1: [[-14, 1], [-12, 30], [-22, -2]], h2: [[14, 1], [12, 30], [22, -2]],
      d1: [[-24, 14], [-21, 43], [-19, 12]], d2: [[24, 14], [21, 43], [19, 12]],
      d3: [[-8, 14], [-7, 42], [-9, -10]], d4: [[8, 14], [7, 42], [9, -10]],
    }),
  ],
  effects: landingSpots.flatMap((at): Effect[] => [
    { kind: 'circle', at, r: 33, tone: 'danger', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at, r: 13, tone: 'fire', resolve: 1, steps: [0, 1] },
  ]),
  alt: 'Both bosses land near one wall. The party runs to the far wall for lower damage, and the tanks separate the bosses again.',
  note: 'Example landing side and illustrative proximity rings.',
  keyStep: 1,
};

const prey: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Hydrothermal Missile: one player gets Prey', duration: 1900 },
    { caption: 'Stay separate and heal through the repeated hits', duration: 2500 },
  ],
  entities: [
    southOppressor,
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [0, -20], h1: [-14, -8], h2: [14, -8],
      d1: [[-12, 5], [-35, 5]], d2: [12, 5], d3: [0, 5], d4: [26, 7],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', resolve: 1 },
    { kind: 'circle', at: 'd1', r: 10, resolve: 1 },
  ],
  alt: 'The player with Prey moves away and takes repeated missile hits alone. A healer keeps them alive from range.',
  note: 'Example target and splash radius.',
  keyStep: 1,
};

const photonSpaser: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Photon Spaser: Oppressor aims a line at a player', duration: 1900 },
    { caption: 'Sidestep across the edge of the line', duration: 2400 },
  ],
  entities: [
    { ...southOppressor, facing: 0 },
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [-18, 13], h1: [-24, -15], h2: [21, -11],
      d1: [[0, -22], [14, -22]], d2: [24, 6], d3: [-13, -3], d4: [12, 4],
    }),
  ],
  effects: [{ kind: 'line', from: 'boss', dir: 0, width: 12, length: 90, resolve: 1 }],
  alt: 'A long beam points toward a player. Anyone in the line takes a short sideways step to clear it.',
  note: 'Example aim and width.',
  keyStep: 1,
};

const resinSpots: Vec[] = [[-27, -17], [27, -17], [-22, 13], [22, 13]];
const resinBomb: DiagramDef = {
  arena: room,
  steps: [
    { caption: 'Resin Bomb: circles appear under players', duration: 1900 },
    { caption: 'Clear every marked circle before impact', duration: 2400 },
  ],
  entities: [
    southOppressor,
    ...players(FULL_PARTY, {
      t1: [0, 37], t2: [0, -30], h1: [resinSpots[0]!, [-27, -32]], h2: [resinSpots[1]!, [27, -32]],
      d1: [resinSpots[2]!, [-38, 13]], d2: [resinSpots[3]!, [38, 13]], d3: [-11, -4], d4: [11, -4],
    }),
  ],
  effects: resinSpots.map((at) => ({ kind: 'circle', at, r: 9, resolve: 1 })),
  alt: 'Resin Bomb leaves circular AoEs at the targets’ starting positions. The party steps clear of the marked circles.',
  note: 'Example targets and circle size.',
  keyStep: 1,
};

export const alexanderA1Visuals: Record<string, DiagramDef> = {
  'steam-release': steamRelease,
  'pressure-increase': addsAppear({
    arena: room,
    adds: [
      { id: 'doll-1', label: 'Sturm Doll', pos: [[23, 6], [30, -13]] },
      { id: 'doll-2', label: 'Sturm Doll', pos: [[-21, 7], [20, -22]] },
    ],
    moves: { t2: [39, -26] },
    captions: ['Pressure Increase: Faust gains Damage Up', 'T2 collects the dolls while DPS stay on Faust'],
    alt: 'The off-tank pulls the spawning Sturm Dolls to one side. The rest of the party stays on Faust while his damage increases.',
    note: 'Two of the recurring dolls are shown. Spawn positions are illustrative.',
  }),
  kaltstrahl: frontalCone({
    arena: { ...room, noCompass: true }, angle: 85, r: 32,
    captions: ['Kaltstrahl: Faust or a doll cleaves in front', 'The party stays behind or to the sides'],
    alt: 'Faust or a Sturm Doll cleaves forward. Its tank faces it away while the other players stand beside or behind it.',
    note: 'Faust shown. Cone size is illustrative.',
  }),
  missile: fallingMissiles,
  'self-detonate': enrage({
    arena: room,
    caption: 'Self-Detonate: finish the survivor before the cast ends',
    alt: 'The surviving Oppressor begins a fatal raidwide cast. Finish both bosses close together so the survivor dies in time.',
  }),
  'distress-signal': distressSignal,
  'emergency-deployment': earlyAdds,
  'quick-landing': quickLanding,
  'hydrothermal-missile': prey,
  'royal-fount': frontalCone({
    arena: { ...room, noCompass: true }, angle: 105, r: 36,
    captions: ['Royal Fount: Oppressor cleaves in front', 'The tank faces it away. Everyone else stays clear'],
    alt: 'Oppressor cleaves in a wide frontal cone. The tank points it away from the party and everyone else stays clear.',
    note: 'Cone size is illustrative.',
  }),
  'photon-spaser': photonSpaser,
  'resin-bomb': resinBomb,
  'gunnery-pod': raidwide({ arena: room, caption: 'Gunnery Pod: mitigate and heal the raidwide' }),
};
