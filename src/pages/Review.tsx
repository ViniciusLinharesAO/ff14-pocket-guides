import { useEffect, useState } from 'react';
import { getAllLoadedGuides, getDuty, getVariant, loadAllGuides } from '../content';
import type { Guide } from '../content/types';
import { Diagram } from '../diagram/Diagram';
import { t } from '../i18n';
import { href } from '../router';
import { useStore } from '../state/store';
import { useAutoplay } from '../state/useAutoplay';
import { SeverityPill } from '../ui/bits';
import { Icon } from '../ui/Icon';

/**
 * Reviewer gallery: every documented mechanic with its diagram on one page,
 * for maintainer review of visual coverage and accuracy. Not part of the
 * player navigation; linked from Settings.
 */
export function Review() {
  const role = useStore((s) => s.prefs.role);
  const autoplay = useAutoplay();
  const [{ guides, error }, setLoadState] = useState<{ guides?: Guide[]; error: boolean }>(() => ({
    guides: getAllLoadedGuides(),
    error: false,
  }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (guides) return;
    let cancelled = false;
    loadAllGuides().then(
      (all) => {
        if (!cancelled) setLoadState({ guides: all, error: false });
      },
      () => {
        if (!cancelled) setLoadState({ guides: undefined, error: true });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [guides, attempt]);

  const all = guides ? guides.flatMap((g) => g.encounters.flatMap((e) => e.mechanics)) : [];
  const pending = all.filter((m) => !m.diagram).length;

  return (
    <div className="page review">
      <header className="page-head">
        <a className="back-link" href={href.settings()}>
          <Icon name="back" size={16} />
          {t('nav.settings')}
        </a>
        <h1>{t('review.galleryTitle')}</h1>
        {guides && <p className="muted">{t('review.gallerySummary', { n: all.length - pending, total: all.length, pending })}</p>}
      </header>
      {!guides ? (
        error ? (
          <div className="notice notice-empty">
            <Icon name="info" size={22} />
            <div>
              <strong>{t('review.loadErrorTitle')}</strong>
              <p>{t('duty.loadErrorBody')}</p>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setLoadState({ guides: undefined, error: false });
                  setAttempt((a) => a + 1);
                }}
              >
                {t('duty.retry')}
              </button>
            </div>
          </div>
        ) : (
          <div className="notice notice-empty" role="status">
            <Icon name="book" size={22} />
            <div>
              <strong>{t('review.loading')}</strong>
            </div>
          </div>
        )
      ) : (
        guides.map((g) => {
          const duty = getDuty(g.dutyId)!;
          const v = getVariant(duty, g.difficulty);
          return (
            <section key={`${g.dutyId}:${g.difficulty}`} className="review-guide">
              <h2>
                <a href={href.duty(duty.id, v.difficulty)}>{v.name}</a>
              </h2>
              {g.encounters
                .filter((e) => e.mechanics.length > 0)
                .map((e) => (
                  <div key={e.id} className="review-enc">
                    <h3>{e.name}</h3>
                    <ul className="review-grid">
                      {e.mechanics.map((m) => (
                        <li key={m.id} className={m.diagram ? undefined : 'is-pending'}>
                          <a className="review-name" href={href.duty(duty.id, v.difficulty, e.id) + `?m=${m.id}`}>
                            {m.name}
                          </a>
                          <SeverityPill severity={m.severity} />
                          {m.diagram ? (
                            <Diagram def={m.diagram} autoplay={autoplay} emphasis={role} compact />
                          ) : (
                            <p className="diagram-pending">
                              <strong>{t('mech.visualPending')}</strong>
                              <span>{m.visualPending}</span>
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </section>
          );
        })
      )}
    </div>
  );
}
