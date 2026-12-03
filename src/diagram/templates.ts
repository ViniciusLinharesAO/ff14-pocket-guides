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
  { id: 't1', role: 'tank', label: 'T1' },
  { id: 'h1', role: 'healer', label: 'H1' },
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
export function raidwide(opts: { party?: PartyMember[]; caption: string; alt?: string; note?: string; arena?: ArenaDef }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = cluster(party.length, [0, 14], 6);
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, -8], 180), ...players(party, mapMembers(party, (_, i) => spots[i]!))],
    effects: [{ kind: 'raidwide', tone: 'danger', resolve: 0 }],
    alt: opts.alt ?? 'Unavoidable damage hits the whole party. Stay grouped so healers can recover everyone.',
    note: opts.note,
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
  note?: string;
  arena?: ArenaDef;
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
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.captions[0], duration: 2000 }, { caption: opts.captions[1], duration: 2200 }],
    entities: [boss([0, 0], 0), ...players(party, positions)],
    effects,
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Single-target tankbuster: static frame, marker on the main tank. */
export function tankbuster(opts: { party?: PartyMember[]; caption: string; alt: string; shared?: boolean; note?: string; arena?: ArenaDef }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const tanks = party.filter((m) => m.role === 'tank');
  const others = party.filter((m) => m.role !== 'tank');
  const back = others.map((_, i) => polar(115 + (130 / Math.max(1, others.length - 1)) * i, i % 2 ? 30 : 21));
  const positions: Record<string, Vec> = {};
  tanks.forEach((m, i) => (positions[m.id] = opts.shared ? cluster(tanks.length, [0, -14], 2.5)[i]! : i === 0 ? [0, -14] : [10, -18]));
  others.forEach((m, i) => (positions[m.id] = back[i]!));
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, 0], 0), ...players(party, positions)],
    effects: [{ kind: 'marker', marker: 'tankbuster', on: tanks[0]!.id }],
    alt: opts.alt,
    note: opts.note,
  };
}

/** In/out: point-blank circle (get out) or donut (get in). */
export function inOrOut(opts: {
  shape: 'circle' | 'donut';
  r: number;
  party?: PartyMember[];
  captions: [string, string];
  alt: string;
  note?: string;
  arena?: ArenaDef;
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
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => [startPos[i]!, endPos[i]!]))],
    effects: [effect],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Look away from a gaze source. */
export function lookAway(opts: { party?: PartyMember[]; caption: string; alt: string; note?: string; arena?: ArenaDef }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = ring(party.length, 22, 0);
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => spots[i]!))],
    effects: [
      { kind: 'marker', marker: 'gaze', on: 'boss' },
      ...spots.map((p): Effect => ({ kind: 'arrow', from: p, to: polar(angleOf(p), 34) })),
    ],
    alt: opts.alt,
    note: opts.note,
  };
}

function angleOf(p: Vec) {
  return (Math.atan2(p[0], -p[1]) * 180) / Math.PI;
}

/** Stack marker on one player; everyone gathers to split damage. */
export function stackOn(opts: { party?: PartyMember[]; target: string; at?: Vec; captions: [string, string]; alt: string; note?: string; arena?: ArenaDef }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const at = opts.at ?? [0, 18];
  const start = ring(party.length, 20, 15);
  const end = cluster(party.length, at, 4);
  return {
    arena: opts.arena ?? circleArena,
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
    note: opts.note,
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
  note?: string;
  arena?: ArenaDef;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const targets = opts.targets ?? party.map((m) => m.id);
  const start = cluster(party.length, [0, 14], 5);
  const end = ring(party.length, 36, 0);
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0]), ...players(party, mapMembers(party, (_, i) => [start[i]!, end[i]!]))],
    effects: targets.map((id): Effect => ({ kind: 'marker', marker: 'spread', on: id, r: opts.r ?? 9, resolve: 1 })),
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Half-arena cleave: move to the side that isn't hit. */
export function sideCleave(opts: {
  dangerDir: number;
  party?: PartyMember[];
  captions: [string, string];
  alt: string;
  note?: string;
  arena?: ArenaDef;
}): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const start = ring(party.length, 14, 0);
  const safeCentre = polar(opts.dangerDir + 180, 20);
  const end = cluster(party.length, safeCentre, 7);
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.captions[0], duration: 1800 }, { caption: opts.captions[1], duration: 2400 }],
    entities: [boss([0, 0], 0), ...players(party, mapMembers(party, (_, i) => [start[i]!, end[i]!]))],
    effects: [{ kind: 'half', at: [0, 0], dir: opts.dangerDir, resolve: 1 }],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

// ─────────────────────────── V2 kit ───────────────────────────

type Cap2 = [string, string];
type Cap3 = [string, string, string];

const steps2 = (c: Cap2, d0 = 1900, d1 = 2400) => [
  { caption: c[0], duration: d0 },
  { caption: c[1], duration: d1 },
];
const steps3 = (c: Cap3) => [
  { caption: c[0], duration: 1900 },
  { caption: c[1], duration: 2300 },
  { caption: c[2], duration: 2300 },
];

/** Default loose staging: main tank north of the boss, everyone else around the south half. */
export function staging(party: PartyMember[], origin: Vec = [0, 0]): Record<string, Vec> {
  const out: Record<string, Vec> = {};
  const lead = party[0]?.role === 'tank' ? party[0] : undefined;
  const others = party.filter((m) => m !== lead);
  if (lead) out[lead.id] = [origin[0], origin[1] - 13];
  const span = Math.max(1, others.length - 1);
  others.forEach((m, i) => (out[m.id] = polar(110 + (140 / span) * i, i % 2 ? 24 : 17, origin)));
  return out;
}

function hold(p: Record<string, Vec>, n: number): Record<string, Vec[]> {
  return Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Array.from({ length: n }, () => v)]));
}

interface KitBase {
  party?: PartyMember[];
  alt: string;
  arena?: ArenaDef;
  note?: string;
}

/** Time Eruption: a 3×3 example of fast clocks, then slow clocks. */
export function clockTiles(opts: {
  captions: Cap3;
  alt: string;
  note: string;
  source?: Entity;
}): DiagramDef {
  const fast: Vec[] = [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]];
  const slow: Vec[] = [[1, 0], [0, 1], [2, 1], [1, 2]];
  const wait: Vec[] = [
    [-40, -8], [-30, -1], [-28, 7], [28, -6],
    [39, 0], [31, 9], [-6, 31], [5, 36],
  ];
  const cleared: Vec[] = [
    [-36, -31], [-28, -35], [-34, 29], [32, -36],
    [38, -28], [32, 34], [-5, -5], [7, 6],
  ];
  const start = staging(FULL_PARTY);
  const clock = (cell: Vec, label: string, i: number, hit: number): Entity => ({
    kind: 'add',
    id: `${label}-${i}`,
    label,
    pos: [(cell[0] - 1) * 100 / 3, (cell[1] - 1) * 100 / 3],
    size: 2.5,
    steps: [0, hit],
  });
  return {
    arena: { shape: 'square', grid: true },
    steps: steps3(opts.captions),
    entities: [
      ...(opts.source ? [opts.source] : []),
      ...fast.map((cell, i) => clock(cell, 'Fast', i, 1)),
      ...slow.map((cell, i) => clock(cell, 'Slow', i, 2)),
      ...players(FULL_PARTY, mapMembers(FULL_PARTY, (m, i) => [start[m.id]!, wait[i]!, cleared[i]!])),
    ],
    effects: [
      ...fast.map((cell): Effect => ({ kind: 'cell', cell, tone: 'fire', steps: [0, 1], resolve: 1 })),
      ...slow.map((cell): Effect => ({ kind: 'cell', cell, steps: [1, 2], resolve: 2 })),
    ],
    keyStep: 2,
    alt: opts.alt,
    note: opts.note,
  };
}

/** Enrage: the whole arena is lethal; the boss must die before the cast. */
export function enrage(opts: KitBase & { caption: string }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.caption }],
    entities: [boss([0, 0], 180), ...players(party, staging(party)).map((p) => ({ ...p, ko: true }))],
    effects: [{ kind: 'raidwide', tone: 'fire', resolve: 0 }],
    alt: opts.alt,
    note: opts.note,
  };
}

/** Shared tankbuster: both tanks stack in front and split the hit; others stay behind. */
export function sharedBuster(opts: KitBase & { captions: Cap2; angle?: number }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const tanks = party.filter((m) => m.role === 'tank');
  const pos = hold(staging(party), 2);
  tanks.forEach((m, i) => (pos[m.id] = [i === 0 ? [0, -13] : [12, -6], [i === 0 ? -2.5 : 2.5, -14]]));
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [boss([0, 0], 0), ...players(party, pos)],
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: opts.angle ?? 60, r: 40, resolve: 1 },
      ...tanks.map((m): Effect => ({ kind: 'marker', marker: 'tankbuster', on: m.id })),
    ],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Tankbuster followed by a tank swap: the off-tank takes over in front. */
export function tankSwap(opts: KitBase & { captions: Cap3; knockback?: boolean }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const pos = hold(staging(party), 3);
  pos.t1 = [[0, -13], opts.knockback ? [0, -30] : [0, -13], [-12, -20]];
  pos.t2 = [[12, -6], [12, -6], [0, -13]];
  const effects: Effect[] = [{ kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 1], resolve: 1 }];
  if (opts.knockback) effects.push({ kind: 'knockback', at: 'boss', r: 22, steps: [1, 1], resolve: 1, tone: 'warn' });
  effects.push({ kind: 'arrow', from: [12, -6], to: [3, -12], steps: [2, 2] });
  return {
    arena: opts.arena ?? circleArena,
    steps: steps3(opts.captions),
    entities: [boss([0, 0], 0), ...players(party, pos)],
    effects,
    alt: opts.alt,
    note: opts.note,
    keyStep: 2,
  };
}

/** Line AoE from the boss toward a player; whoever is in it sidesteps. */
export function lineAt(opts: KitBase & { target: string; captions: Cap2; width?: number; from?: Vec }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 2);
  const t = spots[opts.target]!;
  const from = opts.from ?? [0, 0];
  const dir = angleOf([t[0] - from[0], t[1] - from[1]]);
  // Sidestep perpendicular to the line.
  pos[opts.target] = [t, polar(dir + 90, (opts.width ?? 9) + 3, t)];
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [boss(from, dir), ...players(party, pos)],
    effects: [{ kind: 'line', from, dir, width: opts.width ?? 9, length: 90, resolve: 1 }],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Circles appear under some players; they step out before the hit. */
export function circlesUnder(
  opts: KitBase & { targets: string[]; r?: number; captions: Cap2; noBoss?: boolean; tone?: Effect['tone'] },
): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 2);
  const r = opts.r ?? 7;
  for (const id of opts.targets) {
    const p = spots[id]!;
    pos[id] = [p, polar(angleOf(p) + 28, Math.hypot(p[0], p[1]) + r * 0.6)];
  }
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [...(opts.noBoss ? [] : [boss([0, 0], 0)]), ...players(party, pos)],
    effects: opts.targets.map((id): Effect => ({ kind: 'circle', at: spots[id]!, r, resolve: 1, tone: opts.tone })),
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** An AoE chases one player; they run away from the group until it ends. */
export function chased(opts: KitBase & { target: string; captions: Cap3; r?: number }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 3);
  const path: Vec[] = [spots[opts.target]!, [-30, 18], [-34, -16]];
  pos[opts.target] = path;
  const r = opts.r ?? 8;
  return {
    arena: opts.arena ?? circleArena,
    steps: steps3(opts.captions),
    entities: [boss([0, 0], 0), ...players(party, pos)],
    effects: [
      { kind: 'circle', at: path[0]!, r, steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: path[1]!, r, steps: [1, 1], resolve: 1 },
      { kind: 'circle', at: [-32, 2], r, steps: [2, 2], resolve: 2 },
      { kind: 'arrow', from: path[1]!, to: [-34, -12], steps: [1, 2] },
    ],
    alt: opts.alt,
    note: opts.note,
    keyStep: 2,
  };
}

/** Proximity AoE: damage falls off with distance, so move as far away as possible. */
export function proximityAway(opts: KitBase & { at: Vec; captions: Cap2 }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const end = ring(party.length, 6, 0, polar(angleOf(opts.at) + 180, 34));
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [boss([0, 0], 0), ...players(party, mapMembers(party, (m, i) => [spots[m.id]!, end[i]!]))],
    effects: [
      { kind: 'circle', at: opts.at, r: 36, tone: 'danger', resolve: 1 },
      { kind: 'circle', at: opts.at, r: 15, tone: 'fire', resolve: 1 },
    ],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Towers: each assigned player walks into a tower before it resolves. */
export function soakTowers(
  opts: KitBase & {
    towers: { at: Vec; r?: number; tone?: Effect['tone'] }[];
    assign: Record<string, number>;
    captions: Cap2;
    bossAt?: Vec;
  },
): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 2);
  for (const [id, ti] of Object.entries(opts.assign)) pos[id] = [spots[id]!, opts.towers[ti]!.at];
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [boss(opts.bossAt ?? [0, -40], 180), ...players(party, pos)],
    effects: opts.towers.map((t): Effect => ({ kind: 'tower', at: t.at, r: t.r ?? 6, tone: t.tone, resolve: 1 })),
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Adds spawn; tanks pick them up and DPS switch. */
export function addsAppear(
  opts: KitBase & {
    adds: { id: string; pos: Vec | Vec[]; label?: string }[];
    captions: Cap2;
    /** Player id → position to move to (e.g. DPS onto an add, a tank pulling one away). */
    moves?: Record<string, Vec>;
    tethers?: [string, string][];
    bossAt?: Vec | null;
    extra?: Effect[];
  },
): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 2);
  for (const [id, to] of Object.entries(opts.moves ?? {})) pos[id] = [spots[id]!, to];
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [
      ...(opts.bossAt === null ? [] : [boss(opts.bossAt ?? [0, 0], 0)]),
      ...opts.adds.map((a): Entity => ({ kind: 'add', id: a.id, pos: a.pos, label: a.label, size: 3.6 })),
      ...players(party, pos),
    ],
    effects: [
      ...opts.adds.map((a): Effect => ({ kind: 'circle', at: a.id, r: 6, tone: 'warn', steps: [0, 0] })),
      ...(opts.tethers ?? []).map(([from, to]): Effect => ({ kind: 'tether', from, to, tone: 'danger' })),
      ...(opts.extra ?? []),
    ],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Debuff that must be cleansed: markers over the afflicted, a healer moves in to cleanse. */
export function cleanse(opts: KitBase & { targets: string[]; captions: Cap2; marker?: 'doom' | 'target' }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const pos = hold(spots, 2);
  const healer = party.find((m) => m.role === 'healer')!;
  const first = spots[opts.targets[0]!]!;
  pos[healer.id] = [spots[healer.id]!, [first[0] + 9, first[1] + 3]];
  return {
    arena: opts.arena ?? circleArena,
    steps: steps2(opts.captions),
    entities: [boss([0, 0], 0), ...players(party, pos)],
    effects: [
      ...opts.targets.map((id): Effect => ({ kind: 'marker', marker: opts.marker ?? 'doom', on: id, steps: [0, 1] })),
      ...opts.targets.map((id): Effect => ({ kind: 'tether', from: healer.id, to: id, tone: 'safe', steps: [1, 1] })),
    ],
    alt: opts.alt,
    note: opts.note,
    keyStep: 1,
  };
}

/** Gaze from a source away from the arena centre (an add or a repositioned boss). */
export function lookAwayFrom(opts: KitBase & { from: Vec; label?: string; caption: string; addGaze?: boolean }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const id = opts.addGaze ? 'src' : 'boss';
  const source: Entity = opts.addGaze
    ? { kind: 'add', id, pos: opts.from, label: opts.label, size: 4 }
    : boss(opts.from, 180);
  return {
    arena: opts.arena ?? circleArena,
    steps: [{ caption: opts.caption }],
    entities: [source, ...players(party, spots)],
    effects: [
      { kind: 'marker', marker: 'gaze', on: id },
      ...Object.values(spots).map((p): Effect => {
        const a = angleOf([p[0] - opts.from[0], p[1] - opts.from[1]]);
        return { kind: 'arrow', from: polar(a, 4, p), to: polar(a, 11, p) };
      }),
    ],
    alt: opts.alt,
    note: opts.note,
  };
}

/** Line AoEs (simultaneous or in sequence); players wait in the gaps. */
export function linesPattern(
  opts: KitBase & {
    lines: { from: Vec; dir: number; width?: number; length?: number; step?: number }[];
    captions: Cap2 | Cap3;
    /** Final positions for players (others keep staging). */
    safe?: Record<string, Vec>;
    bossAt?: Vec | null;
    extraEntities?: Entity[];
  },
): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const n = opts.captions.length;
  const spots = staging(party);
  const pos = hold(spots, n);
  for (const [id, to] of Object.entries(opts.safe ?? {})) {
    pos[id] = Array.from({ length: n }, (_, i) => (i === 0 ? spots[id]! : to));
  }
  return {
    arena: opts.arena ?? circleArena,
    steps: n === 3 ? steps3(opts.captions as Cap3) : steps2(opts.captions as Cap2),
    entities: [
      ...(opts.bossAt === null ? [] : [boss(opts.bossAt ?? [0, 0], 0)]),
      ...(opts.extraEntities ?? []),
      ...players(party, pos),
    ],
    effects: opts.lines.map((l): Effect => {
      const at = l.step ?? n - 1;
      return {
        kind: 'line',
        from: l.from,
        dir: l.dir,
        width: l.width ?? 8,
        length: l.length ?? 110,
        resolve: at,
        steps: [Math.max(0, at - 1), at],
      };
    }),
    alt: opts.alt,
    note: opts.note,
    keyStep: n - 1,
  };
}

/** Circles that resolve in order; the party moves into a spot that already went off. */
export function sequenceCircles(opts: KitBase & { circles: Vec[]; r: number; captions: Cap3 }): DiagramDef {
  const party = opts.party ?? FULL_PARTY;
  const spots = staging(party);
  const first = opts.circles[0]!;
  const end = cluster(party.length, first, 5);
  return {
    arena: opts.arena ?? circleArena,
    steps: steps3(opts.captions),
    entities: [
      boss([0, -40], 180),
      ...players(party, mapMembers(party, (m, i) => [spots[m.id]!, spots[m.id]!, end[i]!])),
    ],
    effects: opts.circles.map(
      (c, i): Effect => ({ kind: 'circle', at: c, r: opts.r, resolve: i === 0 ? 1 : 2, steps: [0, i === 0 ? 1 : 2] }),
    ),
    alt: opts.alt,
    note: opts.note,
    keyStep: 2,
  };
}
