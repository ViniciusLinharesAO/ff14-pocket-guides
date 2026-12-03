import { FULL_PARTY, players, staging } from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Effect, Entity, PerStep, Vec } from '../../diagram/types';

export const schematic = 'Positions and sizes are illustrative.';

export const boss = (pos: PerStep<Vec> = [0, 0], facing?: PerStep<number>): Entity => ({
  kind: 'boss', id: 'boss', pos, facing,
});

export const add = (id: string, label: string, pos: PerStep<Vec>, steps?: [number, number]): Entity => ({
  kind: 'add', id, label, pos, steps,
});

export function wholeParty(spots: readonly Vec[]): Record<string, Vec> {
  return Object.fromEntries(FULL_PARTY.map(({ id }, index) => [id, spots[index]!]));
}

/** Compose a sequence whose floor layout or assignments need explicit positions. */
export function trialSequence(opts: {
  captions: string[];
  alt: string;
  effects: Effect[];
  frames?: Record<string, Vec>[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
  note?: string;
}): DiagramDef {
  const start = staging(FULL_PARTY);
  const positions = Object.fromEntries(FULL_PARTY.map(({ id }) => [
    id, opts.captions.map((_, i) => opts.frames?.[i]?.[id] ?? start[id]!),
  ]));
  return {
    arena: opts.arena ?? { shape: 'circle' },
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2400 })),
    entities: [...(opts.entities ?? [boss([0, 0], 0)]), ...players(FULL_PARTY, positions)],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: opts.note ?? schematic,
  };
}
