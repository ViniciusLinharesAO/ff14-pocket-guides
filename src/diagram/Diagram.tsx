import { useCallback, useEffect, useRef, useState } from 'react';
import { ArenaSvg } from './ArenaSvg';
import { stepStartTime, timeToStep } from './geometry';
import type { DiagramDef, TokenRole } from './types';
import { Icon } from '../ui/Icon';
import { t } from '../i18n';

interface Props {
  def: DiagramDef;
  /** Loop automatically when visible. False = manual stepping. */
  autoplay: boolean;
  emphasis?: TokenRole | null;
  compact?: boolean;
}

const STEP_FALLBACK = 2200;
/** Where in a step to park when stepping manually: after movement, before the end. */
const PARK = 0.7;

/**
 * Interactive diagram: loops while visible, pauses when the user inspects
 * (clicks the arena or a step), and offers play/pause, restart and stepping.
 */
export function Diagram({ def, autoplay, emphasis, compact }: Props) {
  const isStatic = def.steps.length <= 1;
  const initialStep = autoplay ? 0 : (def.keyStep ?? 0);
  const [elapsed, setElapsed] = useState(() => parkAt(def, initialStep));
  const [playing, setPlaying] = useState(autoplay && !isStatic);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<number | null>(null);

  // Follow preference changes (e.g. switching to manual playback in settings).
  const [prevAutoplay, setPrevAutoplay] = useState(autoplay);
  if (prevAutoplay !== autoplay) {
    setPrevAutoplay(autoplay);
    setPlaying(autoplay && !isStatic);
    if (!autoplay) setElapsed(parkAt(def, def.keyStep ?? 0));
  }

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible && !isStatic;
  useEffect(() => {
    if (!running) {
      last.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (last.current !== null) {
        const dt = Math.min(64, now - last.current);
        setElapsed((e) => e + dt);
      }
      last.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const { step, progress } = timeToStep(def, elapsed, STEP_FALLBACK);

  const goTo = useCallback(
    (i: number) => {
      const n = def.steps.length;
      const target = ((i % n) + n) % n;
      setPlaying(false);
      setElapsed(parkAt(def, target));
    },
    [def],
  );

  const toggle = () => {
    if (isStatic) return;
    setPlaying((p) => !p);
  };
  const restart = () => {
    setElapsed(0);
    setPlaying(true);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (isStatic) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(step + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(step - 1);
    } else if (e.key === ' ' || e.key === 'k') {
      e.preventDefault();
      toggle();
    }
  };

  const caption = def.steps[step]?.caption ?? '';

  return (
    <div className={`diagram${compact ? ' is-compact' : ''}${isStatic ? ' is-static' : ''}`} ref={ref}>
      <div
        className="diagram-stage"
        onClick={toggle}
        onKeyDown={onKey}
        tabIndex={isStatic ? -1 : 0}
        role={isStatic ? undefined : 'button'}
        aria-label={isStatic ? undefined : playing ? t('diagram.pauseHint') : t('diagram.playHint')}
      >
        <ArenaSvg def={def} step={step} progress={progress} emphasis={emphasis} />
        {!isStatic && !playing && (
          <span className="diagram-paused" aria-hidden>
            <Icon name="pause" size={12} />
          </span>
        )}
      </div>

      {!isStatic && (
        <div className="diagram-controls">
          <div className="diagram-caption" aria-live="polite">
            <span className="diagram-stepno">
              {step + 1}/{def.steps.length}
            </span>
            <span className="diagram-captext">{caption}</span>
          </div>
          <div className="diagram-buttons">
            <button type="button" className="icon-btn sm" onClick={() => goTo(step - 1)} aria-label={t('diagram.prev')}>
              <Icon name="prev" size={16} />
            </button>
            <button
              type="button"
              className="icon-btn sm primary"
              onClick={toggle}
              aria-label={playing ? t('diagram.pause') : t('diagram.play')}
              aria-pressed={playing}
            >
              <Icon name={playing ? 'pause' : 'play'} size={16} />
            </button>
            <button type="button" className="icon-btn sm" onClick={() => goTo(step + 1)} aria-label={t('diagram.next')}>
              <Icon name="next" size={16} />
            </button>
            <button type="button" className="icon-btn sm" onClick={restart} aria-label={t('diagram.restart')}>
              <Icon name="restart" size={16} />
            </button>
          </div>
          <div className="diagram-dots" role="tablist" aria-label={t('diagram.steps')}>
            {def.steps.map((s, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === step}
                className={`dot${i === step ? ' is-active' : ''}${i < step ? ' is-done' : ''}`}
                onClick={() => goTo(i)}
                title={s.caption}
                aria-label={`${i + 1}. ${s.caption}`}
              >
                {i === step && playing && (
                  <span className="dot-fill" style={{ transform: `scaleX(${progress})` }} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {isStatic && caption && <p className="diagram-caption static">{caption}</p>}
      {def.note && <p className="diagram-note">{def.note}</p>}
    </div>
  );
}

function parkAt(def: DiagramDef, step: number) {
  const d = def.steps[step]?.duration ?? STEP_FALLBACK;
  return stepStartTime(def, step, STEP_FALLBACK) + d * PARK;
}
