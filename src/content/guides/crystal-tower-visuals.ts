import { cluster, frontalCone, FULL_PARTY, players, staging } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';

export const ALLIANCE_NOTE = 'One 8-player party of the 24-player alliance shown.';
export const ILLUSTRATIVE = `${ALLIANCE_NOTE} Geometry illustrative.`;

/** An untelegraphed cleave: show the impact area and normal tank positioning. */
export function frontalHit(caption: string, alt: string, radius = 20): DiagramDef {
  return {
    arena: { shape: 'circle' },
    steps: [{ caption }],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      ...players(FULL_PARTY, staging(FULL_PARTY)),
    ],
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 90, r: radius }],
    alt,
    note: ILLUSTRATIVE,
  };
}

/** A marked cone everyone can dodge, including the tank. */
export function dodgeCone(captions: [string, string], alt: string, r = 46, angle = 90): DiagramDef {
  const diagram = frontalCone({ captions, alt, r, angle, note: ILLUSTRATIVE });
  return {
    ...diagram,
    entities: diagram.entities.map((entity) => entity.id === 't1'
      ? { ...entity, pos: [[0, -14], [-22, -9]] }
      : entity),
  };
}

/** An instant circle around a player: the affected player is spaced from allies. */
export function targetedHit(caption: string, alt: string, target = 'd2'): DiagramDef {
  const at: Vec = target === 't1' ? [0, -16] : [29, -16];
  return {
    arena: { shape: 'circle' },
    steps: [{ caption }],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      ...players(FULL_PARTY, { ...staging(FULL_PARTY), [target]: at }),
    ],
    effects: [{ kind: 'circle', at, r: 9 }],
    alt,
    note: ILLUSTRATIVE,
  };
}

/** Both casts require the obstacle to be between the boss and the players. */
export function hideBehindCover(
  captions: [string, string],
  cover: 'comet' | 'ice',
  alt: string,
): DiagramDef {
  // One obstacle and its cover footprint are shown schematically.
  const at: Vec = [0, 13];
  const initial = staging(FULL_PARTY);
  const coverPlayer = cover === 'ice' ? 'h1' : undefined;
  const sheltered = cluster(coverPlayer ? 7 : 8, [0, 34], 12);
  let slot = 0;
  const party = players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }) => [
    id, id === coverPlayer ? at : [initial[id]!, sheltered[slot++]!],
  ])));
  const effects: Effect[] = [
    { kind: 'raidwide', resolve: 1 },
    { kind: 'circle', at: [0, 34], r: 16, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [23, 17], to: [12, 32], steps: [1, 1] },
    { kind: 'puddle', at, r: 7, tone: cover === 'ice' ? 'ice' : 'neutral' },
  ];
  if (cover === 'comet') {
    effects.push({ kind: 'arrow', from: [-23, 18], to: [-12, 33], steps: [1, 1] });
  }
  return {
    arena: { shape: 'circle' },
    steps: [{ caption: captions[0] }, { caption: captions[1], duration: 2400 }],
    entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, ...party],
    effects,
    alt,
    keyStep: 1,
    note: `${ALLIANCE_NOTE} One cover spot shown. Safe footprint illustrative.`,
  };
}
