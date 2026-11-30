import { cluster, FULL_PARTY, players, staging } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';

export const ALLIANCE_NOTE = 'One 8-player party of the 24-player alliance shown.';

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
