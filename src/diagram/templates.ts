/**
 * Level-1 diagram templates: common mechanic shapes as parameterised
 * functions returning a DiagramDef. Content composes these or writes a
 * DiagramDef directly (level 2); `custom` overlays are level 3.
 */
import { polar } from './geometry';
import type { ArenaDef, DiagramDef, Effect, Entity, PlayerEntity, TokenRole, Vec } from './types';

const circleArena: ArenaDef = { shape: 'circle' };

export interface PartyMember {
  id: string;
  role: TokenRole;
  label: string;
}

/** Standard light party (4) and full party (8) compositions. */
export const LIGHT_PARTY: PartyMember[] = [
  { id: 't1', role: 'tank', label: 'T' },
  { id: 'h1', role: 'healer', label: 'H' },
  { id: 'd1', role: 'dps', label: 'D1' },
  { id: 'd2', role: 'dps', label: 'D2' },
];

export const FULL_PARTY: PartyMember[] = [
  { id: 't1', role: 'tank', label: 'T1' },
  { id: 't2', role: 'tank', label: 'T2' },
  { id: 'h1', role: 'healer', label: 'H1' },
  { id: 'h2', role: 'healer', label: 'H2' },
  { id: 'd1', role: 'dps', label: 'D1' },
  { id: 'd2', role: 'dps', label: 'D2' },
  { id: 'd3', role: 'dps', label: 'D3' },
  { id: 'd4', role: 'dps', label: 'D4' },
];

/** Build player entities from member list and per-member positions (one array per step). */
export function players(members: PartyMember[], positions: Record<string, Vec | Vec[]>): PlayerEntity[] {
  return members
    .filter((m) => positions[m.id] !== undefined)
    .map((m) => ({ kind: 'player', id: m.id, role: m.role, label: m.label, pos: positions[m.id]! }));
}

/** Evenly spaced positions on a ring, starting at `start` degrees. */
export function ring(n: number, r: number, start = 0, origin: Vec = [0, 0]): Vec[] {
  return Array.from({ length: n }, (_, i) => polar(start + (360 / n) * i, r, origin));
}

/** Tight cluster of n points around a spot (for stacks). */
export function cluster(n: number, at: Vec, spread = 3.5): Vec[] {
  if (n === 1) return [at];
  return ring(n, spread, 20, at);
}

function mapMembers(members: PartyMember[], fn: (m: PartyMember, i: number) => Vec | Vec[]) {
  return Object.fromEntries(members.map((m, i) => [m.id, fn(m, i)]));
}

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): Entity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
});

/** Unavoidable raid-wide damage: one static frame, the party grouped for heals. */
export function raidwide(opts: { party?: PartyMember[]; caption: string; alt?: string }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = cluster(party.length, [0, 14], 6);
  return {
    arena: circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, -8], 180), ...players(party, mapMembers(party, (_, i) => spots[i]!))],
    effects: [{ kind: 'raidwide', tone: 'danger', resolve: 0 }],
    alt: opts.alt ?? 'Unavoidable damage hits the whole party. Stay grouped so healers can recover everyone.',
  };
}

/**
 * Frontal cone tankbuster or cleave: tank faces the boss away; everyone else
 * stays out of the front.
 */
export function frontalCone(opts: {
  party?: PartyMember[];
  angle?: number;
  r?: number;
  captions: [string, string];
  tankbuster?: boolean;
  alt: string;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const tank = party[0]!;
  const others = party.slice(1);
  const span = Math.max(1, others.length - 1);
  const positions: Record<string, Vec[]> = { [tank.id]: [[0, -14], [0, -14]] };
  others.forEach((m, i) => {
    // non-tanks start loosely around the front and move to the back half
    positions[m.id] = [polar(-70 + (140 / span) * i, 17), polar(115 + (130 / span) * i, 16 + (i % 2) * 5)];
  });
  const effects: Effect[] = [
    { kind: 'cone', at: 'boss', dir: 0, angle: opts.angle ?? 90, r: opts.r ?? 40, resolve: 1, steps: [0, 1] },
  ];
  if (opts.tankbuster) effects.push({ kind: 'marker', marker: 'tankbuster', on: party[0]!.id, steps: [0, 1], resolve: 1 });
  return {
    arena: circleArena,
    steps: [{ caption: opts.captions[0], duration: 2000 }, { caption: opts.captions[1], duration: 2200 }],
    entities: [boss([0, 0], 0), ...players(party, positions)],
    effects,
    alt: opts.alt,
    keyStep: 1,
  };
}

/** Single-target tankbuster: static frame, marker on the main tank. */
export function tankbuster(opts: { party?: PartyMember[]; caption: string; alt: string; shared?: boolean }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const tanks = party.filter((m) => m.role === 'tank');
  const others = party.filter((m) => m.role !== 'tank');
  const back = ring(others.length, 22, 120).map((_, i) => polar(130 + (100 / Math.max(1, others.length - 1)) * i, 22));
  const positions: Record<string, Vec> = {};
  tanks.forEach((m, i) => (positions[m.id] = opts.shared ? cluster(tanks.length, [0, -14], 2.5)[i]! : i === 0 ? [0, -14] : [10, -18]));
  others.forEach((m, i) => (positions[m.id] = back[i]!));
  return {
    arena: circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, 0], 0), ...players(party, positions)],
    effects: [{ kind: 'marker', marker: 'tankbuster', on: tanks[0]!.id }],
    alt: opts.alt,
  };
}

/** In/out: point-blank circle (get out) or donut (get in). */
export function inOrOut(opts: {
  shape: 'circle' | 'donut';
  r: number;
  party?: PartyMember[];
  captions: [string, string];
  alt: string;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const near = ring(party.length, 9, 0);
  const far = ring(party.length, Math.min(46, opts.r + 6), 0);
  const startPos = opts.shape === 'circle' ? near : far;
  const endPos = opts.shape === 'circle' ? far : near;
  const effect: Effect =
    opts.shape === 'circle'
      ? { kind: 'circle', at: 'boss', r: opts.r, resolve: 1 }
      : { kind: 'donut', at: 'boss', inner: opts.r, outer: 60, resolve: 1 };
  return {
    arena: circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => [startPos[i]!, endPos[i]!]))],
    effects: [effect],
    alt: opts.alt,
    keyStep: 1,
  };
}

/** Look away from a gaze source. */
export function lookAway(opts: { party?: PartyMember[]; caption: string; alt: string }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = ring(party.length, 22, 0);
  return {
    arena: circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => spots[i]!))],
    effects: [
      { kind: 'marker', marker: 'gaze', on: 'boss' },
      ...spots.map((p): Effect => ({ kind: 'arrow', from: p, to: polar(angleOf(p), 34) })),
    ],
    alt: opts.alt,
  };
}

function angleOf(p: Vec) {
  return (Math.atan2(p[0], -p[1]) * 180) / Math.PI;
}

/** Stack marker on one player; everyone gathers to split damage. */
export function stackOn(opts: { party?: PartyMember[]; target: string; at?: Vec; captions: [string, string]; alt: string }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const at = opts.at ?? [0, 18];
  const start = ring(party.length, 20, 15);
  const end = cluster(party.length, at, 4);
  return {
    arena: circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [
      boss([0, -6], 180),
      ...players(
        party,
        mapMembers(party, (m, i) => (m.id === opts.target ? [start[i]!, at] : [start[i]!, end[i]!])),
      ),
    ],
    effects: [{ kind: 'marker', marker: 'stack', on: opts.target, resolve: 1, r: 7 }],
    alt: opts.alt,
    keyStep: 1,
  };
}

/** Spread markers on the given players (default: all). */
export function spreadOut(opts: {
  party?: PartyMember[];
  targets?: string[];
  r?: number;
  captions: [string, string];
  alt: string;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const targets = opts.targets ?? party.map((m) => m.id);
  const start = cluster(party.length, [0, 14], 5);
  const end = ring(party.length, 36, 0);
  return {
    arena: circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => [start[i]!, end[i]!]))],
    effects: targets.map((id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: opts.r ?? 9, resolve: 1 })),
    alt: opts.alt,
    keyStep: 1,
  };
}

/** Half-arena cleave: move to the side that isn't hit. */
export function sideCleave(opts: {
  dangerDir: number;
  party?: PartyMember[];
  captions: [string, string];
  alt: string;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const start = ring(party.length, 14, 0);
  const safeCentre = polar(opts.dangerDir + 180, 20);
  const end = cluster(party.length, safeCentre, 7);
  return {
    arena: circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0], 0), ...players(party, mapMembers(party, (_, i) => [start[i]!, end[i]!]))],
    effects: [{ kind: 'half', at: [0, 0], dir: opts.dangerDir, resolve: 1 }],
    alt: opts.alt,
    keyStep: 1,
  };
}
