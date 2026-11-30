import { angleTo, polar } from '../../diagram/geometry';
import { FULL_PARTY, players, ring, staging } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { ALLIANCE_NOTE, ILLUSTRATIVE } from './crystal-tower-visuals';

const boss = { kind: 'boss', id: 'boss', pos: [0, 0] as Vec, facing: 0 } as const;
const initial = staging(FULL_PARTY);

// Four sample tiles show how elevated stone stays dry above the poison.
const dryTiles: Vec[] = [[-24, -15], [24, -15], [-24, 18], [24, 18]];
const dryPositions: Vec[] = dryTiles.flatMap(([x, y]): Vec[] => [[x - 4, y], [x + 4, y]]);

export const poisonFloor: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Poison starts to flood the lower floor' },
    { caption: 'Stand on raised green tiles while it floods', duration: 2400 },
  ],
  entities: [boss, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
    id, [initial[id]!, dryPositions[i]!],
  ])))],
  effects: [
    { kind: 'raidwide', tone: 'poison', resolve: 1 },
    ...dryTiles.map(([x, y]): Effect => ({
      kind: 'line', from: [x - 8, y], dir: 90, width: 15, length: 16, tone: 'safe',
    })),
  ],
  alt: 'Poison floods the low areas of Bone Dragon’s arena. Stand on a raised green tile until the floor clears.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} Four example tiles shown schematically.`,
};

function floorPattern(
  captions: [string, string],
  initialSpots: Vec[],
  safeSpots: Vec[],
  effects: Effect[],
  alt: string,
): DiagramDef {
  return {
    arena: { shape: 'circle' },
    steps: [{ caption: captions[0] }, { caption: captions[1], duration: 2400 }],
    entities: [boss, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
      id, [initialSpots[i]!, safeSpots[i]!],
    ])))],
    effects,
    alt,
    keyStep: 1,
    note: ILLUSTRATIVE,
  };
}

// Piecewise curves keep the gap between the illustrative bands visible.
const abyssalArcs: Effect[] = [17, 34].flatMap((radius) => {
  const points = [90, 110, 130, 150, 170, 190, 210, 230, 250, 270]
    .map((angle) => polar(angle, radius));
  return points.slice(0, -1).map((from, i): Effect => {
    const to = points[i + 1]!;
    return {
      kind: 'line', from, dir: angleTo(from, to),
      length: Math.hypot(to[0] - from[0], to[1] - from[1]) + 1, width: 5, resolve: 1,
    };
  });
});
export const abyssalBands = floorPattern(
  ['Abyssal Slash: curved bands mark the floor', 'Stand in the open gaps between the bands'],
  ring(8, 18, 0),
  ring(8, 25, 0),
  abyssalArcs,
  'Abyssal Slash places curved bands on the floor. Move into an unmarked gap between the bands before they hit.',
);

// Counts and spacing illustrate the floor tells, which vary during the fight.
const fireLine: Vec[] = [[-30, 12], [-15, 12], [0, 12], [15, 12], [30, 12]];
export const megiddoCircles = floorPattern(
  ['Megiddo Flame: fire circles appear in a line', 'Move clear of the full line of circles'],
  [[0, -15], [-27, 11], [-18, 17], [18, 16], [2, 11], [28, 12], [8, 17], [-10, 15]],
  [[0, -15], [-30, 25], [-19, 29], [18, 29], [1, 26], [32, 25], [10, 36], [-8, 36]],
  fireLine.map((at): Effect => ({ kind: 'circle', at, r: 9, resolve: 1, tone: 'fire' })),
  'Megiddo Flame marks rows of circular fire AoEs. Move away from the circles before they resolve.',
);

const weave: Effect[] = [-24, 0, 24].flatMap((offset): Effect[] => [
  { kind: 'line', from: [offset, -50], dir: 180, width: 5, length: 100, resolve: 1 },
  { kind: 'line', from: [-50, offset], dir: 90, width: 5, length: 100, resolve: 1 },
]);
export const hundredCuts = floorPattern(
  ['Hundred Cuts: red lines form a weave', 'Step into an unmarked opening'],
  [[0, -13], [10, 0], [0, 15], [-24, 12], [25, 0], [-12, 0], [0, 25], [24, 17]],
  [[-12, -13], [12, -12], [-12, 14], [-34, 12], [34, 11], [-12, -34], [-11, 34], [14, 14]],
  weave,
  'Hundred Cuts covers the floor with intersecting attack lines. Find an unmarked opening in the weave.',
);
