import { useState } from 'react';
import { duties, expansions, variantKey } from '../content';
import { t } from '../i18n';
import { href } from '../router';
import { isUnlocked, resetState, setExpansionUnlocked, setPref, update, useStore, type State } from '../state/store';
import { RoleIcon, Segmented } from '../ui/bits';
import { Icon } from '../ui/Icon';

export function Settings() {
  const prefs = useStore((s) => s.prefs);
  const unlocks = useStore((s) => s.unlocks);
  const bulk = useStore((s) => s.unlockBulk);
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="page settings narrow-page">
      <header className="page-head">
        <a className="back-link" href={href.home()}>
          <Icon name="back" size={16} />
          {t('nav.home')}
        </a>
        <h1>{t('settings.title')}</h1>
        <p className="muted">{t('settings.subtitle')}</p>
      </header>

      <section className="set-group">
        <h2>{t('settings.appearance')}</h2>
        <Row label={t('settings.theme')}>
          <Segmented
            label={t('settings.theme')}
            value={prefs.theme}
            options={(['dark', 'light', 'system'] as const).map((v) => ({ value: v, label: t(`settings.theme.${v}`) }))}
            onChange={(v) => setPref('theme', v)}
          />
        </Row>
        <Row label={t('settings.density')}>
          <Segmented
            label={t('settings.density')}
            value={prefs.density}
            options={(['comfortable', 'compact'] as const).map((v) => ({ value: v, label: t(`settings.density.${v}`) }))}
            onChange={(v) => setPref('density', v)}
          />
        </Row>
      </section>

      <section className="set-group">
        <h2>{t('settings.guides')}</h2>
        <Row label={t('settings.depth')}>
          <Segmented
            label={t('settings.depth')}
            value={prefs.depth}
            options={[
              { value: 'summary', label: t('controls.summary') },
              { value: 'detailed', label: t('controls.detailed') },
            ]}
            onChange={(v) => setPref('depth', v)}
          />
        </Row>
        <Row label={t('settings.role')}>
          <Segmented
            label={t('settings.role')}
            value={prefs.role ?? 'none'}
            options={[
              { value: 'none', label: t('settings.roleNone') },
              ...(['tank', 'healer', 'dps'] as const).map((r) => ({
                value: r,
                label: (
                  <>
                    <RoleIcon role={r} size={18} /> {t(`role.${r}`)}
                  </>
                ),
              })),
            ]}
            onChange={(v) => setPref('role', v === 'none' ? null : v)}
          />
        </Row>
        <Row label={t('settings.playback')} hint={t('settings.playbackHint')}>
          <Segmented
            label={t('settings.playback')}
            value={prefs.playback}
            options={(['auto', 'manual'] as const).map((v) => ({ value: v, label: t(`settings.playback.${v}`) }))}
            onChange={(v) => setPref('playback', v)}
          />
        </Row>
        <Row label={t('settings.language')} hint={t('settings.languageHint')}>
          <select value="en" disabled aria-label={t('settings.language')}>
            <option value="en">English</option>
          </select>
        </Row>
      </section>

      <section className="set-group">
        <h2>{t('settings.progress')}</h2>
        <p className="muted small">{t('settings.progressHint')}</p>
        <ul className="bulk-list">
          {expansions.map((x) => {
            const keys = duties
              .filter((d) => d.expansion === x.id)
              .flatMap((d) => d.variants.map((v) => variantKey(d.id, v.difficulty)));
            if (keys.length === 0) return null;
            const fake = { unlocks, unlockBulk: bulk } as State;
            const n = keys.filter((k) => isUnlocked(fake, k, x.id)).length;
            const state = n === keys.length ? 'all' : n === 0 ? 'none' : 'mixed';
            return (
              <li key={x.id} className="bulk-item">
                <span className="bulk-name">
                  {x.name}
                  <small className="muted">
                    {state === 'mixed' ? t('settings.bulkMixed', { n, total: keys.length }) : `${n}/${keys.length}`}
                  </small>
                </span>
                <Segmented
                  label={x.name}
                  size="sm"
                  value={state}
                  options={[
                    { value: 'none', label: t('settings.bulkNone') },
                    ...(state === 'mixed' ? [{ value: 'mixed' as const, label: '…' }] : []),
                    { value: 'all', label: t('settings.bulkAll') },
                  ]}
                  onChange={(v) => {
                    if (v === 'mixed') return;
                    update((s) => setExpansionUnlocked(s, x.id, v === 'all', keys));
                  }}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="set-group">
        <h2>{t('review.galleryLink')}</h2>
        <p className="muted small">{t('review.galleryHint')}</p>
        <a className="btn" href={href.review()}>
          <Icon name="grid" size={16} />
          {t('review.galleryLink')}
        </a>
      </section>

      <section className="set-group">
        <h2>{t('settings.data')}</h2>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => {
            if (window.confirm(t('settings.resetConfirm'))) {
              resetState();
              setResetDone(true);
            }
          }}
        >
          {t('settings.reset')}
        </button>
        {resetDone && (
          <p className="muted small" role="status">
            {t('settings.resetDone')}
          </p>
        )}
      </section>
    </div>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="set-row">
      <div className="set-label">
        <span>{label}</span>
        {hint && <small className="muted">{hint}</small>}
      </div>
      <div className="set-control">{children}</div>
    </div>
  );
}
