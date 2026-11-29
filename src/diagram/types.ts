/**
 * Declarative arena diagrams.
 *
 * Coordinates are in a 100×100 arena space centred on (0, 0). North is up
 * (negative y), east is right. Angles are degrees clockwise from north.
 *
 * A diagram is a list of steps. Entities and effects declare which steps they
 * appear in and where they are at each step; the renderer interpolates
 * movement between steps. A single-step diagram is static.
 */

export type Vec = [number, number];

/** A value that may change per step. An array is indexed by step; the last value holds. */
export type PerStep<T> = T | T[];

/** Either a fixed point or the id of an entity to follow. */
export type Anchor = Vec | string;

export type Tone = 'danger' | 'safe' | 'warn' | 'fire' | 'ice' | 'poison' | 'neutral';

export type TokenRole = 'tank' | 'healer' | 'dps' | 'any';

export interface ArenaDef {
  shape: 'circle' | 'square';
  /** 'deadly' draws a hazard rim (falling off / death wall). */
  edge?: 'wall' | 'deadly' | 'open';
  /** Square arenas only: sides that are deadly drops, and sides with solid walls. */
  hazardSides?: ('n' | 'e' | 's' | 'w')[];
  wallSides?: ('n' | 'e' | 's' | 'w')[];
  /** Draws a 3×3 floor grid (e.g. P1S Intemperance). */
  grid?: boolean;
  /** Coloured floor wedges (e.g. P1S Shining Cells). */
  wedges?: { colors: ('red' | 'blue')[]; inner: number };
  /** Hide the compass label. */
  noCompass?: boolean;
  /** Visible arena radius / half-size as a fraction of 50 (arena shrink). */
  scale?: PerStep<number>;
}

/** Step range [from, to], inclusive. Omitted = all steps. */
export type StepRange = [number, number];

interface Base {
  steps?: StepRange;
}

export interface BossEntity extends Base {
  kind: 'boss';
  id: string;
  pos: PerStep<Vec>;
  /** Facing in degrees (0 = north). */
  facing?: PerStep<number>;
  size?: number;
}

export interface PlayerEntity extends Base {
  kind: 'player';
  id: string;
  role: TokenRole;
  /** Short token label, e.g. "T1", "H2". Kept short; not prose. */
  label?: string;
  pos: PerStep<Vec>;
  /** Marks the player as down at given steps (failure illustrations). */
  ko?: PerStep<boolean>;
}

export interface AddEntity extends Base {
  kind: 'add';
  id: string;
  pos: PerStep<Vec>;
  label?: string;
  size?: number;
}

export type Entity = BossEntity | PlayerEntity | AddEntity;

interface EffectBase extends Base {
  /** Step at which the effect resolves. Earlier steps show a telegraph. */
  resolve?: number;
  tone?: Tone;
}

export interface CircleEffect extends EffectBase {
  kind: 'circle';
  at: Anchor;
  r: number;
}
export interface DonutEffect extends EffectBase {
  kind: 'donut';
  at: Anchor;
  inner: number;
  outer: number;
}
export interface ConeEffect extends EffectBase {
  kind: 'cone';
  at: Anchor;
  /** Direction in degrees, or the id of an entity to aim at. */
  dir: PerStep<number> | string;
  angle: number;
  r: number;
}
export interface LineEffect extends EffectBase {
  kind: 'line';
  from: Anchor;
  /** Direction in degrees, or an anchor to aim at. */
  dir: PerStep<number> | string;
  width: number;
  length: number;
}
/** Covers everything on one side of a line through `at`. */
export interface HalfEffect extends EffectBase {
  kind: 'half';
  at: Anchor;
  /** Direction (degrees) that the danger half faces. */
  dir: number;
}
export interface CellEffect extends EffectBase {
  kind: 'cell';
  /** Grid cell, column/row 0..2 */
  cell: [number, number];
}
export interface WedgeEffect extends EffectBase {
  kind: 'wedge';
  /** Wedge indices (from the arena's wedge layout) to mark. */
  indices: number[];
  /** 'inner' | 'outer' | 'both' ring. */
  ring: 'inner' | 'outer' | 'both';
}
export interface MarkerEffect extends EffectBase {
  kind: 'marker';
  marker: 'stack' | 'spread' | 'tankbuster' | 'gaze' | 'doom' | 'target' | 'proximity' | 'flare' | 'line-stack';
  on: string;
  r?: number;
}
export interface TowerEffect extends EffectBase {
  kind: 'tower';
  at: Anchor;
  r: number;
}
export interface TetherEffect extends EffectBase {
  kind: 'tether';
  from: string;
  to: string;
}
export interface KnockbackEffect extends EffectBase {
  kind: 'knockback';
  at: Anchor;
  r: number;
}
export interface ArrowEffect extends EffectBase {
  kind: 'arrow';
  from: Vec;
  to: Vec;
}
export interface RaidwideEffect extends EffectBase {
  kind: 'raidwide';
}
export interface PuddleEffect extends EffectBase {
  kind: 'puddle';
  at: Anchor;
  r: number;
}

export type Effect =
  | CircleEffect
  | DonutEffect
  | ConeEffect
  | LineEffect
  | HalfEffect
  | CellEffect
  | WedgeEffect
  | MarkerEffect
  | TowerEffect
  | TetherEffect
  | KnockbackEffect
  | ArrowEffect
  | RaidwideEffect
  | PuddleEffect;

export interface DiagramStep {
  /** Short caption that names what happens in this step. */
  caption: string;
  /** Duration in ms during autoplay. */
  duration?: number;
}

export interface DiagramDef {
  arena: ArenaDef;
  steps: DiagramStep[];
  entities: Entity[];
  effects: Effect[];
  /**
   * Escape hatch: name of a registered custom overlay drawn in arena space,
   * for mechanics that generic primitives cannot represent accurately.
   */
  custom?: { id: string; params?: Record<string, unknown> };
  /** Accessible description of the full diagram. */
  alt: string;
  /**
   * Step that best shows the correct response. Shown first when playback is
   * manual (or reduced motion), so a paused diagram still communicates the answer.
   */
  keyStep?: number;
  /** Short visible note, e.g. "One party of the alliance shown". */
  note?: string;
}
