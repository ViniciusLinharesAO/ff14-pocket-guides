import type { Anchor, DiagramDef, Entity, PerStep, StepRange, Vec } from './types';

/** Per-step lookup for scalar values. Use `atStepVec` for positions. */
export function atStep<T>(value: PerStep<T>, step: number): T {
  if (Array.isArray(value)) {
    const arr = value as T[];
    if (arr.length === 0) throw new Error('Empty per-step array');
    return arr[Math.min(step, arr.length - 1)] as T;
  }
  return value as T;
}

/** A Vec is a 2-number tuple; distinguishes PerStep<Vec> arrays from a single Vec. */
export function isVec(v: unknown): v is Vec {
  return Array.isArray(v) && v.length === 2 && typeof v[0] === 'number' && typeof v[1] === 'number';
}

export function atStepVec(value: PerStep<Vec>, step: number): Vec {
  if (isVec(value)) return value;
  const arr = value as Vec[];
  return arr[Math.min(step, arr.length - 1)] as Vec;
}

export function inRange(range: StepRange | undefined, step: number): boolean {
  if (!range) return true;
  return step >= range[0] && step <= range[1];
}

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function lerpVec(a: Vec, b: Vec, t: number): Vec {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

/** Shortest-path angle interpolation in degrees. */
export function lerpAngle(a: number, b: number, t: number) {
  const d = ((((b - a) % 360) + 540) % 360) - 180;
  return a + d * t;
}

/** Fraction of a step spent moving; the rest holds the final position. */
export const MOVE_PORTION = 0.45;

export function moveT(progress: number) {
  return easeInOut(Math.min(1, progress / MOVE_PORTION));
}

/** Interpolated position of an entity at (step, progress). */
export function entityPos(e: Entity, step: number, progress: number): Vec {
  const to = atStepVec(e.pos, step);
  if (step === 0) return to;
  const from = atStepVec(e.pos, step - 1);
  return lerpVec(from, to, moveT(progress));
}

export function entityFacing(e: Entity, step: number, progress: number): number {
  if (e.kind !== 'boss' || e.facing === undefined) return 180;
  const to = atStep(e.facing, step);
  if (step === 0) return to;
  return lerpAngle(atStep(e.facing, step - 1), to, moveT(progress));
}

export function resolveAnchor(
  anchor: Anchor,
  def: DiagramDef,
  step: number,
  progress: number,
): Vec {
  if (typeof anchor !== 'string') return anchor;
  const e = def.entities.find((x) => x.id === anchor);
  if (!e) return [0, 0];
  return entityPos(e, step, progress);
}

/** Unit vector for a compass angle (0 = north, clockwise). */
export function dirVec(deg: number): Vec {
  const r = (deg * Math.PI) / 180;
  return [Math.sin(r), -Math.cos(r)];
}

export function angleTo(from: Vec, to: Vec): number {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return (Math.atan2(dx, -dy) * 180) / Math.PI;
}

/** Point on a circle of radius r at a compass angle. */
export function polar(deg: number, r: number, origin: Vec = [0, 0]): Vec {
  const [x, y] = dirVec(deg);
  return [origin[0] + x * r, origin[1] + y * r];
}

/** SVG path for a cone (circular sector). */
export function conePath(origin: Vec, dir: number, angle: number, r: number): string {
  if (angle >= 360) {
    return `M ${origin[0] - r} ${origin[1]} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
  }
  const a = polar(dir - angle / 2, r, origin);
  const b = polar(dir + angle / 2, r, origin);
  const large = angle > 180 ? 1 : 0;
  return `M ${origin[0]} ${origin[1]} L ${a[0]} ${a[1]} A ${r} ${r} 0 ${large} 1 ${b[0]} ${b[1]} Z`;
}

/** SVG path for an annular sector (used for floor wedges). */
export function annularSector(
  start: number,
  end: number,
  r0: number,
  r1: number,
  origin: Vec = [0, 0],
): string {
  const a0 = polar(start, r1, origin);
  const a1 = polar(end, r1, origin);
  const b1 = polar(end, r0, origin);
  const b0 = polar(start, r0, origin);
  const large = end - start > 180 ? 1 : 0;
  return [
    `M ${a0[0]} ${a0[1]}`,
    `A ${r1} ${r1} 0 ${large} 1 ${a1[0]} ${a1[1]}`,
    `L ${b1[0]} ${b1[1]}`,
    r0 > 0 ? `A ${r0} ${r0} 0 ${large} 0 ${b0[0]} ${b0[1]}` : '',
    'Z',
  ].join(' ');
}

export function totalDuration(def: DiagramDef, fallback = 2200): number {
  return def.steps.reduce((sum, s) => sum + (s.duration ?? fallback), 0);
}

/** Map elapsed time in a loop to (step, progress). */
export function timeToStep(def: DiagramDef, elapsed: number, fallback = 2200) {
  const total = totalDuration(def, fallback);
  let t = ((elapsed % total) + total) % total;
  for (let i = 0; i < def.steps.length; i++) {
    const d = def.steps[i]?.duration ?? fallback;
    if (t < d) return { step: i, progress: t / d };
    t -= d;
  }
  return { step: def.steps.length - 1, progress: 1 };
}

export function stepStartTime(def: DiagramDef, step: number, fallback = 2200) {
  let t = 0;
  for (let i = 0; i < step; i++) t += def.steps[i]?.duration ?? fallback;
  return t;
}
