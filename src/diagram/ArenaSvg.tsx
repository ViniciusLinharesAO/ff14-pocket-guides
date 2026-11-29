import { useId, type ReactNode } from 'react';
import {
  angleTo,
  annularSector,
  atStep,
  conePath,
  dirVec,
  entityFacing,
  entityPos,
  inRange,
  polar,
  resolveAnchor,
} from './geometry';
import { customOverlays } from './custom';
import type { DiagramDef, Effect, Entity, PerStep, TokenRole, Vec } from './types';

interface Props {
  def: DiagramDef;
  step: number;
  progress: number;
  /** Optional role to emphasise among player tokens. */
  emphasis?: TokenRole | null;
}

const ARENA = 50;

/** Pure renderer: draws the arena at a given (step, progress). */
export function ArenaSvg({ def, step, progress, emphasis }: Props) {
  const clipId = useId().replace(/:/g, '');
  const scale = def.arena.scale !== undefined ? atStep(def.arena.scale, step) : 1;
  const r = ARENA * scale;
  const clip =
    def.arena.shape === 'circle' ? (
      <circle cx={0} cy={0} r={r} />
    ) : (
      <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={1.5} />
    );

  const effects = def.effects.filter((e) => inRange(e.steps, step));
  const ground = effects.filter((e) => !isOverlayEffect(e));
  const overlay = effects.filter(isOverlayEffect);
  const Custom = def.custom ? customOverlays[def.custom.id] : undefined;

  return (
    <svg
      className="arena"
      viewBox="-56 -56 112 112"
      role="img"
      aria-label={`${def.alt} Step ${step + 1} of ${def.steps.length}: ${def.steps[step]?.caption ?? ''}`}
    >
      <defs>
        <clipPath id={`clip-${clipId}`}>{clip}</clipPath>
        <marker id={`arrow-${clipId}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fx-arrowhead" />
        </marker>
      </defs>

      {def.arena.edge === 'deadly' &&
        (def.arena.shape === 'circle' ? (
          <circle className="arena-hazard" cx={0} cy={0} r={r + 3} />
        ) : (
          <rect className="arena-hazard" x={-r - 3} y={-r - 3} width={2 * r + 6} height={2 * r + 6} rx={2} />
        ))}
      <g className="arena-floor">{clip}</g>
      {def.arena.shape === 'square' && (
        <g>
          {(def.arena.hazardSides ?? []).map((side) => (
            <line key={`h${side}`} className="arena-hazard" {...sideLine(side, r + 2.5)} />
          ))}
          {(def.arena.wallSides ?? []).map((side) => (
            <line key={`w${side}`} className="arena-wall" {...sideLine(side, r + 1)} />
          ))}
        </g>
      )}

      <g clipPath={`url(#clip-${clipId})`}>
        <ArenaDecor def={def} r={r} />
        {ground.map((e, i) => (
          <EffectShape key={i} e={e} def={def} step={step} progress={progress} clipId={clipId} />
        ))}
        {Custom && <Custom step={step} progress={progress} params={def.custom?.params ?? {}} />}
      </g>

      <g className="arena-rim">{clip}</g>
      {!def.arena.noCompass && (
        <text className="arena-compass" x={0} y={-r - 1.6} textAnchor="middle">
          N
        </text>
      )}

      {overlay.map((e, i) => (
        <EffectShape key={`o${i}`} e={e} def={def} step={step} progress={progress} clipId={clipId} />
      ))}

      {def.entities
        .filter((en) => inRange(en.steps, step))
        .map((en) => (
          <EntityShape key={en.id} e={en} step={step} progress={progress} emphasis={emphasis} />
        ))}

      {effects
        .filter((e) => e.kind === 'marker')
        .map((e, i) => (
          <MarkerShape key={`m${i}`} e={e} def={def} step={step} progress={progress} />
        ))}
    </svg>
  );
}

function sideLine(side: 'n' | 'e' | 's' | 'w', d: number) {
  switch (side) {
    case 'n':
      return { x1: -d, y1: -d, x2: d, y2: -d };
    case 's':
      return { x1: -d, y1: d, x2: d, y2: d };
    case 'e':
      return { x1: d, y1: -d, x2: d, y2: d };
    case 'w':
      return { x1: -d, y1: -d, x2: -d, y2: d };
  }
}

function isOverlayEffect(e: Effect) {
  return e.kind === 'tether' || e.kind === 'arrow' || e.kind === 'marker';
}

function ArenaDecor({ def, r }: { def: DiagramDef; r: number }) {
  const out: ReactNode[] = [];
  if (def.arena.wedges) {
    const { colors, inner } = def.arena.wedges;
    const n = colors.length;
    const span = 360 / n;
    colors.forEach((c, i) => {
      const start = i * span - span / 2;
      const other = c === 'red' ? 'blue' : 'red';
      out.push(
        <path key={`wo${i}`} className={`floor-${c}`} d={annularSector(start, start + span, inner, r)} />,
        <path key={`wi${i}`} className={`floor-${other}`} d={annularSector(start, start + span, 0, inner)} />,
      );
    });
  }
  if (def.arena.grid) {
    const s = (2 * r) / 3;
    for (let i = 1; i < 3; i++) {
      const p = -r + s * i;
      out.push(
        <line key={`gv${i}`} className="floor-grid" x1={p} y1={-r} x2={p} y2={r} />,
        <line key={`gh${i}`} className="floor-grid" x1={-r} y1={p} x2={r} y2={p} />,
      );
    }
  } else if (!def.arena.wedges) {
    out.push(
      <circle key="ring" className="floor-guide" cx={0} cy={0} r={r * 0.5} />,
      <line key="ns" className="floor-guide" x1={0} y1={-r} x2={0} y2={r} />,
      <line key="ew" className="floor-guide" x1={-r} y1={0} x2={r} y2={0} />,
    );
  }
  return <g>{out}</g>;
}

/** Visual phase of an effect: telegraph → hit (flash) → after. */
function phaseOf(e: Effect, step: number): 'telegraph' | 'hit' | 'after' | 'steady' {
  if (e.resolve === undefined) return 'steady';
  if (step < e.resolve) return 'telegraph';
  if (step === e.resolve) return 'hit';
  return 'after';
}

function fxClass(e: Effect, step: number, progress: number) {
  const phase = phaseOf(e, step);
  const tone = e.tone ?? (e.kind === 'tower' ? 'warn' : 'danger');
  const fresh = e.steps ? step === e.steps[0] && progress < 0.2 : false;
  return `fx fx-${tone} fx-${phase}${fresh ? ' fx-enter' : ''}`;
}

function dirOf(dir: PerStep<number> | string, origin: Vec, def: DiagramDef, step: number, progress: number) {
  if (typeof dir === 'string') return angleTo(origin, resolveAnchor(dir, def, step, progress));
  return atStep(dir, step);
}

function EffectShape({
  e,
  def,
  step,
  progress,
  clipId,
}: {
  e: Effect;
  def: DiagramDef;
  step: number;
  progress: number;
  clipId: string;
}) {
  const cls = fxClass(e, step, progress);
  switch (e.kind) {
    case 'circle': {
      const [x, y] = resolveAnchor(e.at, def, step, progress);
      return <circle className={cls} cx={x} cy={y} r={e.r} />;
    }
    case 'puddle': {
      const [x, y] = resolveAnchor(e.at, def, step, progress);
      return <circle className={`${cls} fx-puddle`} cx={x} cy={y} r={e.r} />;
    }
    case 'donut': {
      const [x, y] = resolveAnchor(e.at, def, step, progress);
      const d = `M ${x - e.outer} ${y} a ${e.outer} ${e.outer} 0 1 0 ${2 * e.outer} 0 a ${e.outer} ${e.outer} 0 1 0 ${-2 * e.outer} 0 Z M ${x - e.inner} ${y} a ${e.inner} ${e.inner} 0 1 1 ${2 * e.inner} 0 a ${e.inner} ${e.inner} 0 1 1 ${-2 * e.inner} 0 Z`;
      return <path className={cls} d={d} fillRule="evenodd" />;
    }
    case 'cone': {
      const o = resolveAnchor(e.at, def, step, progress);
      const dir = dirOf(e.dir, o, def, step, progress);
      return <path className={cls} d={conePath(o, dir, e.angle, e.r)} />;
    }
    case 'line': {
      const o = resolveAnchor(e.from, def, step, progress);
      const dir = dirOf(e.dir, o, def, step, progress);
      const [dx, dy] = dirVec(dir);
      const nx = -dy * (e.width / 2);
      const ny = dx * (e.width / 2);
      const ex = o[0] + dx * e.length;
      const ey = o[1] + dy * e.length;
      const d = `M ${o[0] + nx} ${o[1] + ny} L ${ex + nx} ${ey + ny} L ${ex - nx} ${ey - ny} L ${o[0] - nx} ${o[1] - ny} Z`;
      return <path className={cls} d={d} />;
    }
    case 'half': {
      const o = resolveAnchor(e.at, def, step, progress);
      return <path className={cls} d={conePath(o, e.dir, 180, 200)} />;
    }
    case 'cell': {
      const s = 100 / 3;
      return <rect className={cls} x={-50 + s * e.cell[0]} y={-50 + s * e.cell[1]} width={s} height={s} />;
    }
    case 'wedge': {
      const w = def.arena.wedges;
      if (!w) return null;
      const span = 360 / w.colors.length;
      return (
        <g>
          {e.indices.flatMap((i) => {
            const start = i * span - span / 2;
            const parts = [];
            if (e.ring !== 'inner') parts.push(<path key={`o${i}`} className={cls} d={annularSector(start, start + span, w.inner, 50)} />);
            if (e.ring !== 'outer') parts.push(<path key={`i${i}`} className={cls} d={annularSector(start, start + span, 0, w.inner)} />);
            return parts;
          })}
        </g>
      );
    }
    case 'tower': {
      const [x, y] = resolveAnchor(e.at, def, step, progress);
      return (
        <g className={cls}>
          <circle className="tower-base" cx={x} cy={y} r={e.r} />
          <circle className="tower-core" cx={x} cy={y} r={e.r * 0.35} />
        </g>
      );
    }
    case 'knockback': {
      const o = resolveAnchor(e.at, def, step, progress);
      const arrows = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const p0 = polar(a, e.r * 0.45, o);
        const p1 = polar(a, e.r, o);
        return <line key={a} className="kb-arrow" x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} markerEnd={`url(#arrow-${clipId})`} />;
      });
      return (
        <g className={cls}>
          <circle className="kb-ring" cx={o[0]} cy={o[1]} r={e.r * 0.4} />
          {arrows}
        </g>
      );
    }
    case 'tether': {
      const a = resolveAnchor(e.from, def, step, progress);
      const b = resolveAnchor(e.to, def, step, progress);
      return <line className={`${cls} fx-tether`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
    }
    case 'arrow':
      return (
        <line
          className="fx-move"
          x1={e.from[0]}
          y1={e.from[1]}
          x2={e.to[0]}
          y2={e.to[1]}
          markerEnd={`url(#arrow-${clipId})`}
        />
      );
    case 'raidwide':
      return <rect className={`${cls} fx-raidwide`} x={-50} y={-50} width={100} height={100} />;
    case 'marker':
      return null;
  }
}

function MarkerShape({ e, def, step, progress }: { e: Effect; def: DiagramDef; step: number; progress: number }) {
  if (e.kind !== 'marker') return null;
  const [x, y] = resolveAnchor(e.on, def, step, progress);
  const phase = phaseOf(e, step);
  const base = `mk mk-${e.marker} mk-${phase}`;
  switch (e.marker) {
    case 'stack': {
      const r = e.r ?? 7;
      return (
        <g className={base} transform={`translate(${x} ${y})`}>
          <circle r={r} className="mk-area" />
          {[0, 90, 180, 270].map((a) => (
            <path key={a} transform={`rotate(${a})`} d={`M 0 ${-r - 3.2} l -1.9 -2.4 h 3.8 z`} className="mk-chev" />
          ))}
        </g>
      );
    }
    case 'line-stack':
      return (
        <g className={`mk mk-stack mk-${phase}`} transform={`translate(${x} ${y})`}>
          {[0, 180].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M 0 -8 l -2 -2.4 h 4 z" className="mk-chev" />
          ))}
        </g>
      );
    case 'spread':
    case 'proximity':
    case 'flare': {
      const r = e.r ?? 8;
      return (
        <g className={base} transform={`translate(${x} ${y})`}>
          <circle r={r} className="mk-area" />
          {e.marker === 'proximity' && <circle r={r * 0.55} className="mk-ring" />}
        </g>
      );
    }
    case 'tankbuster':
      return (
        <g className={base} transform={`translate(${x} ${y - 7})`}>
          <path d="M -3 -2.4 L 0 -4.6 L 3 -2.4 L 3 1 Q 0 4 0 4 Q 0 4 -3 1 Z" className="mk-icon" />
          <path d="M -1.4 -1 L 1.4 1.8 M 1.4 -1 L -1.4 1.8" className="mk-glyph" />
        </g>
      );
    case 'gaze':
      return (
        <g className={base} transform={`translate(${x} ${y - 9})`}>
          <path d="M -4.2 0 Q 0 -3.6 4.2 0 Q 0 3.6 -4.2 0 Z" className="mk-icon" />
          <circle r={1.3} className="mk-glyph-fill" />
        </g>
      );
    case 'doom':
      return (
        <g className={base} transform={`translate(${x} ${y - 7})`}>
          <circle r={2.8} className="mk-icon" />
          <path d="M 0 -1.5 v 1.6 M 0 1.2 v 0.2" className="mk-glyph" />
        </g>
      );
    case 'target':
      return (
        <g className={base} transform={`translate(${x} ${y})`}>
          <circle r={6} className="mk-ring" />
          <path d="M 0 -8 v 4 M 0 8 v -4 M -8 0 h 4 M 8 0 h -4" className="mk-glyph" />
        </g>
      );
  }
}

function EntityShape({
  e,
  step,
  progress,
  emphasis,
}: {
  e: Entity;
  step: number;
  progress: number;
  emphasis?: TokenRole | null;
}) {
  const [x, y] = entityPos(e, step, progress);
  if (e.kind === 'boss') {
    const size = e.size ?? 7;
    const facing = entityFacing(e, step, progress);
    return (
      <g className="ent-boss" transform={`translate(${x} ${y})`}>
        <circle r={size + 1.5} className="boss-hitbox" />
        <circle r={size} className="boss-body" />
        {e.facing !== undefined && (
          <path transform={`rotate(${facing})`} d={`M 0 ${-size - 4.5} L -2.6 ${-size - 0.8} L 2.6 ${-size - 0.8} Z`} className="boss-facing" />
        )}
        <path d="M -2.4 -1.2 L 0 -3.2 L 2.4 -1.2 L 1.6 2.4 L -1.6 2.4 Z" className="boss-crest" />
      </g>
    );
  }
  if (e.kind === 'add') {
    const size = e.size ?? 4;
    return (
      <g className="ent-add" transform={`translate(${x} ${y})`}>
        <path d={`M 0 ${-size} L ${size} 0 L 0 ${size} L ${-size} 0 Z`} className="add-body" />
        {e.label && (
          <text className="ent-label" y={size + 3.6} textAnchor="middle">
            {e.label}
          </text>
        )}
      </g>
    );
  }
  const ko = e.ko !== undefined && atStep(e.ko, step);
  const dim = emphasis && emphasis !== 'any' && e.role !== emphasis && e.role !== 'any';
  return (
    <g
      className={`ent-player role-${e.role}${ko ? ' is-ko' : ''}${dim ? ' is-dim' : ''}${
        emphasis && e.role === emphasis ? ' is-emph' : ''
      }`}
      transform={`translate(${x} ${y}) scale(1.3)`}
    >
      <RoleGlyph role={e.role} />
      {e.label && (
        <text className="ent-label" y={1.15} textAnchor="middle">
          {e.label}
        </text>
      )}
    </g>
  );
}

/** Role tokens use distinct shapes (not just colour): shield, circle, diamond. */
export function RoleGlyph({ role }: { role: TokenRole }) {
  switch (role) {
    case 'tank':
      return <path className="tok" d="M -3.4 -3.2 L 0 -4.3 L 3.4 -3.2 L 3.4 0.4 Q 3.4 3 0 4.4 Q -3.4 3 -3.4 0.4 Z" />;
    case 'healer':
      return <circle className="tok" r={3.6} />;
    case 'dps':
      return <path className="tok" d="M 0 -4.4 L 4.1 0 L 0 4.4 L -4.1 0 Z" />;
    default:
      return <circle className="tok" r={3.2} />;
  }
}
