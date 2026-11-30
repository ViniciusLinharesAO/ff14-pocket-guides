import type { ComponentType } from 'react';

/**
 * Custom overlays: escape hatch for mechanics that generic primitives can't
 * represent accurately. Each overlay draws in arena space (-50..50) and
 * receives the current step. Promote patterns to shared primitives when a
 * second encounter needs them.
 */
export interface OverlayProps {
  step: number;
  progress: number;
  params: Record<string, unknown>;
}

type Element = 'fire' | 'ice' | 'poison';

/**
 * P1S Intemperate Torment: three crystals hang above each outer square of the
 * 3×3 grid. Crystals break one per step (first, second, third), top-down or
 * bottom-up depending on the tell.
 *
 * params.stacks: Record<"c,r", Element[]> listed top → bottom.
 * params.breakSteps: step indices at which crystal 1, 2, 3 break.
 * params.direction: 'top-down' | 'bottom-up'.
 */
function IntemperanceCrystals({ step, params }: OverlayProps) {
  const stacks = (params.stacks ?? {}) as Record<string, Element[]>;
  const breakSteps = (params.breakSteps ?? []) as number[];
  const direction = (params.direction ?? 'top-down') as 'top-down' | 'bottom-up';
  const s = 100 / 3;
  return (
    <g className="ov-crystals">
      {Object.entries(stacks).map(([key, els]) => {
        const [c, r] = key.split(',').map(Number) as [number, number];
        // Crystals hang to the side of the square so player tokens never hide them.
        const cx = -50 + s * c + s - 5;
        const cy = -50 + s * r + s / 2;
        return (
          <g key={key} transform={`translate(${cx} ${cy})`}>
            {els.map((el, i) => {
              const breakIndex = direction === 'top-down' ? i : els.length - 1 - i;
              const at = breakSteps[breakIndex];
              const isBroken = at !== undefined && at < step;
              const isBreaking = at === step;
              return (
                <path
                  key={i}
                  transform={`translate(0 ${(i - 1) * 8})`}
                  d="M 0 -3.2 L 2.6 0 L 0 3.2 L -2.6 0 Z"
                  className={`crystal crystal-${el}${isBroken ? ' is-broken' : ''}${isBreaking ? ' is-breaking' : ''}`}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Ozma (Weeping City of Mhach): three radial rectangular platforms (A NW, B S,
 * C NE) connected by an outer circular ring around a deadly central pit.
 *
 * params.form?: 'sphere' | 'pyramid' | 'cube' draws Ozma's current geometric form
 * softly in the centre so the visual tell reinforces the caption.
 */
function OzmaArena({ params }: OverlayProps) {
  const form = params.form as 'sphere' | 'pyramid' | 'cube' | undefined;
  const angles = [180, 300, 60];
  return (
    <g className="ov-ozma">
      {/* connecting circular ring (r=25..35) */}
      <circle className="ov-ozma-ring-outer" cx={0} cy={0} r={35} />
      <circle className="ov-ozma-ring-inner" cx={0} cy={0} r={25} />
      {/* three radial rectangular platforms */}
      {angles.map((deg) => (
        <rect
          key={deg}
          className="ov-ozma-platform"
          x={-9}
          y={-47}
          width={18}
          height={34}
          rx={1.2}
          transform={`rotate(${deg})`}
        />
      ))}
      {/* deadly central void pit */}
      <circle className="ov-ozma-pit" cx={0} cy={0} r={13} />
      {/* optional geometric form indicator around centre */}
      {form === 'sphere' && <circle className="ov-ozma-form" cx={0} cy={0} r={9.5} />}
      {form === 'pyramid' && <polygon className="ov-ozma-form" points="0,-10 9.5,7 -9.5,7" />}
      {form === 'cube' && <rect className="ov-ozma-form" x={-8.5} y={-8.5} width={17} height={17} />}
      {/* subtle alliance platform markers */}
      <text className="ov-ozma-label" x={-41} y={-16} textAnchor="middle">
        A
      </text>
      <text className="ov-ozma-label" x={-11.5} y={43.5} textAnchor="middle">
        B
      </text>
      <text className="ov-ozma-label" x={41} y={-16} textAnchor="middle">
        C
      </text>
    </g>
  );
}

export const customOverlays: Record<string, ComponentType<OverlayProps>> = {
  'p1s-intemperance': IntemperanceCrystals,
  'ozma-arena': OzmaArena,
};
