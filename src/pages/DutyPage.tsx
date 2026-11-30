import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getDuty, getGuideMeta, getLoadedGuide, getVariant, guideCoverage, hasGuide, loadGuide, variantKey } from '../content';
import { strategyFor } from '../content/resolve';
import type { Difficulty, Duty, DutyVariant, Encounter, Guide } from '../content/types';
import { EncounterView } from '../guide/EncounterView';
import { t } from '../i18n';
import { href, navigate } from '../router';
import { pushRecent, setPref, update, useStore } from '../state/store';
import { useAutoplay } from '../state/useAutoplay';
import { CoverageBadge, DifficultyTag, Meta, RoleIcon, Segmented, TypeBadge } from '../ui/bits';
import { DutyArt, artFor } from '../ui/Art';
import { Icon } from '../ui/Icon';
import { FavoriteButton, UnlockButton } from '../ui/Toggles';
import { NotFound } from './NotFound';

export function DutyPage({
  id,
  difficulty,
  encounter,
  mechanic,
}: {
  id: string;
  difficulty?: string;
  encounter?: string;
  mechanic?: string;
}) {
  const duty = getDuty(id);
  if (!duty) return <NotFound title={t('duty.notFound')} />;
  const variant = getVariant(duty, difficulty);
  return (
    <DutyView key={variantKey(duty.id, variant.difficulty)} duty={duty} variant={variant} encounterId={encounter} mechanic={mechanic} />
  );
}

function DutyView({
  duty,
  variant,
  encounterId,
  mechanic,
}: {
  duty: Duty;
  variant: DutyVariant;
  encounterId?: string;
  mechanic?: string;
}) {
  const guideMeta = getGuideMeta(duty.id, variant.difficulty);
  const key = variantKey(duty.id, variant.difficulty);
  const [{ guide, error }, setLoadState] = useState<{ guide?: Guide; error: boolean }>(() => ({
    guide: getLoadedGuide(duty.id, variant.difficulty),
    error: false,
  }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    update((s) => pushRecent(s, duty.id, variant.difficulty));
  }, [duty.id, variant.difficulty]);

  useEffect(() => {
    if (!guideMeta || guide) return;
    let cancelled = false;
    loadGuide(duty.id, variant.difficulty).then(
      (loaded) => {
        if (!cancelled) setLoadState({ guide: loaded, error: false });
      },
      () => {
        if (!cancelled) setLoadState({ guide: undefined, error: true });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [duty.id, variant.difficulty, guideMeta, guide, attempt]);

  const setDifficulty = (d: Difficulty) => navigate(href.duty(duty.id, d), { replace: true });

  return (
    <div className="duty">
      <header className="duty-head">
        <DutyArt theme={artFor(duty.id, duty.type)} className="duty-head-art" />
        <div className="duty-head-inner">
          <div className="duty-title-row">
            <a className="back-btn" href={href.home()} aria-label={t('nav.back')} title={t('nav.back')}>
              <Icon name="back" size={18} />
            </a>
            <h1 className="duty-title">{variant.name}</h1>
            <div className="duty-actions">
              <FavoriteButton dutyId={duty.id} />
              <UnlockButton dutyKey={key} expansion={duty.expansion} name={variant.name} small />
            </div>
          </div>
          <div className="duty-meta">
            <TypeBadge type={duty.type} />
            <DifficultyTag difficulty={variant.difficulty} />
            <Meta
              items={[
                t('duty.level', { n: variant.level }),
                ...(variant.itemLevel ? [t('duty.ilvl', { n: variant.itemLevel })] : []),
                t('duty.players', { n: variant.partySize }),
                t('duty.patch', { v: variant.patch }),
              ]}
            />
            <CoverageBadge level={guideCoverage(guideMeta).level} />
            {guideMeta?.validationStatus === 'pending-review' && (
              <a className="badge draft-chip" href="#sources" title={t('review.pendingBody')}>
                <Icon name="info" size={12} />
                {t('review.draft')}
                <span className="sr-only">. {t('review.pendingBody')}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {!guideMeta ? (
        <>
          {duty.variants.length > 1 && (
            <div className="controls">
              <DifficultyControl duty={duty} value={variant.difficulty} onChange={setDifficulty} />
            </div>
          )}
          <div className="notice notice-empty">
            <Icon name="book" size={22} />
            <div>
              <strong>{t('duty.noGuideTitle')}</strong>
              <p>{t('duty.noGuideBody')}</p>
            </div>
          </div>
        </>
      ) : guide ? (
        <GuideView guide={guide} duty={duty} variant={variant} encounterId={encounterId} mechanic={mechanic} onDifficulty={setDifficulty} />
      ) : error ? (
        <>
          {duty.variants.length > 1 && (
            <div className="controls">
              <DifficultyControl duty={duty} value={variant.difficulty} onChange={setDifficulty} />
            </div>
          )}
          <div className="notice notice-empty">
            <Icon name="info" size={22} />
            <div>
              <strong>{t('duty.loadErrorTitle')}</strong>
              <p>{t('duty.loadErrorBody')}</p>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setLoadState({ guide: undefined, error: false });
                  setAttempt((a) => a + 1);
                }}
              >
                {t('duty.retry')}
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {duty.variants.length > 1 && (
            <div className="controls">
              <DifficultyControl duty={duty} value={variant.difficulty} onChange={setDifficulty} />
            </div>
          )}
          <div className="notice notice-empty" role="status">
            <Icon name="book" size={22} />
            <div>
              <strong>{t('duty.loading')}</strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function DifficultyControl({ duty, value, onChange }: { duty: Duty; value: Difficulty; onChange: (d: Difficulty) => void }) {
  if (duty.variants.length < 2) return null;
  return (
    <Segmented
      label={t('controls.difficulty')}
      value={value}
      size="sm"
      options={duty.variants.map((v) => ({
        value: v.difficulty,
        label: (
          <>
            {t(`difficulty.${v.difficulty}`)}
            {!hasGuide(duty.id, v.difficulty) && <span className="no-guide-dot" aria-hidden />}
          </>
        ),
        title: hasGuide(duty.id, v.difficulty) ? v.name : `${v.name} — ${t('coverage.none')}`,
      }))}
      onChange={onChange}
    />
  );
}

function GuideView({
  guide,
  duty,
  variant,
  encounterId,
  mechanic,
  onDifficulty,
}: {
  guide: Guide;
  duty: Duty;
  variant: DutyVariant;
  encounterId?: string;
  mechanic?: string;
  onDifficulty: (d: Difficulty) => void;
}) {
  const key = variantKey(duty.id, variant.difficulty);
  const prefs = useStore((s) => s.prefs);
  const lastBoss = useStore((s) => s.lastBoss[key]);
  const chosenStrategy = useStore((s) => s.strategy[key]);
  const autoplay = useAutoplay();
  const strategy = strategyFor(guide, chosenStrategy);
  const encounters = guide.encounters;
  const current =
    encounters.find((e) => e.id === encounterId) ?? encounters.find((e) => e.id === lastBoss) ?? encounters[0]!;
  const index = encounters.indexOf(current);
  const compact = prefs.density === 'compact';
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(current.id);

  const select = (enc: Encounter, scroll = true) => {
    update((s) => ({ ...s, lastBoss: { ...s.lastBoss, [key]: enc.id } }));
    if (prefs.view === 'full') {
      document.getElementById(`enc-${enc.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    navigate(href.duty(duty.id, variant.difficulty, enc.id), { replace: true });
    if (scroll) {
      const top = contentRef.current?.getBoundingClientRect().top;
      if (top !== undefined && top < 0) contentRef.current?.scrollIntoView({ block: 'start' });
    }
  };

  // Remember which boss was open (or scrolled to, in full view) for quick resume.
  const remembered = prefs.view === 'single' ? current.id : activeSection;
  useEffect(() => {
    update((s) => (s.lastBoss[key] === remembered ? s : { ...s, lastBoss: { ...s.lastBoss, [key]: remembered } }));
  }, [remembered, key]);

  // Full view: deep links (and switching from single view) land on the linked boss.
  useLayoutEffect(() => {
    if (prefs.view !== 'full' || mechanic) return;
    const target = encounterId ?? lastBoss;
    if (!target || target === encounters[0]!.id) return;
    document.getElementById(`enc-${target}`)?.scrollIntoView({ block: 'start' });
    // Only on entry/link change, not on every lastBoss update while scrolling.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefs.view, encounterId]);

  // Jump to a mechanic from search.
  useLayoutEffect(() => {
    if (!mechanic) return;
    const el = document.getElementById(`m-${mechanic}`);
    el?.scrollIntoView({ block: 'center' });
  }, [mechanic, current.id]);

  // Track the section under the sticky nav in full view.
  useEffect(() => {
    if (prefs.view !== 'full') return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector('.sticky-bar');
      const line = (nav?.getBoundingClientRect().bottom ?? 120) + 24;
      let currentId = encounters[0]!.id;
      for (const e of encounters) {
        const el = document.getElementById(`enc-${e.id}`);
        if (el && el.getBoundingClientRect().top <= line) currentId = e.id;
      }
      // At the very bottom, the last section is current even if short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        currentId = encounters[encounters.length - 1]!.id;
      }
      setActiveSection(currentId);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [prefs.view, encounters]);

  // Keep the active chip visible inside the horizontally scrolling nav without moving the page.
  const chipsRef = useRef<HTMLOListElement>(null);
  const navActiveId = prefs.view === 'full' ? activeSection : current.id;
  useEffect(() => {
    const box = chipsRef.current;
    const chip = box?.querySelector<HTMLElement>('.boss-chip.is-active');
    if (!box || !chip) return;
    const left = chip.offsetLeft - box.offsetLeft;
    if (left < box.scrollLeft || left + chip.offsetWidth > box.scrollLeft + box.clientWidth) {
      box.scrollTo({ left: Math.max(0, left - 24), behavior: 'smooth' });
    }
  }, [navActiveId]);

  // Keyboard: [ and ] switch encounters.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const i = prefs.view === 'full' ? encounters.findIndex((x) => x.id === activeSection) : index;
      if (e.key === ']' && i < encounters.length - 1) select(encounters[i + 1]!);
      if (e.key === '[' && i > 0) select(encounters[i - 1]!);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const navActive = prefs.view === 'full' ? activeSection : current.id;
  const navIndex = encounters.findIndex((e) => e.id === navActive);

  const view = (enc: Encounter) => (
    <EncounterView
      encounter={enc}
      depth={prefs.depth}
      role={prefs.role}
      strategy={strategy?.id}
      autoplay={autoplay}
      compact={compact}
      highlight={mechanic}
    />
  );

  return (
    <>
      <div className="controls" role="toolbar" aria-label={t('catalog.filter')}>
          <DifficultyControl duty={duty} value={variant.difficulty} onChange={onDifficulty} />
          <Segmented
            label={t('controls.depth')}
            value={prefs.depth}
            size="sm"
            options={[
              { value: 'summary', label: t('controls.summary') },
              { value: 'detailed', label: t('controls.detailed') },
            ]}
            onChange={(v) => setPref('depth', v)}
          />
          <Segmented
            label={t('controls.role')}
            value={prefs.role ?? 'all'}
            size="sm"
            options={[
              { value: 'all', label: t('controls.roleAll') },
              ...(['tank', 'healer', 'dps'] as const).map((r) => ({
                value: r,
                label: (
                  <>
                    <RoleIcon role={r} size={18} />
                    <span className="seg-text">{t(`role.${r}`)}</span>
                  </>
                ),
                title: t(`role.${r}`),
              })),
            ]}
            onChange={(v) => setPref('role', v === 'all' ? null : v)}
          />
          {guide.strategies && guide.strategies.length > 1 && (
            <label className="select-wrap">
              <span className="sr-only">{t('controls.strategy')}</span>
              <select
                value={strategy?.id}
                onChange={(e) => {
                  const value = e.target.value;
                  update((s) => ({ ...s, strategy: { ...s.strategy, [key]: value } }));
                }}
              >
                {guide.strategies.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          )}
      </div>

      {encounters.length > 1 && (
        <div className="sticky-bar">
          <nav className="boss-nav" aria-label={t('duty.encounters')}>
            <button
              type="button"
              className="icon-btn sm"
              disabled={navIndex <= 0}
              onClick={() => select(encounters[navIndex - 1]!)}
              aria-label={t('duty.prevBoss')}
            >
              <Icon name="prev" size={16} />
            </button>
            <ol className="boss-chips" ref={chipsRef}>
              {encounters.map((e, i) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className={`boss-chip${e.id === navActive ? ' is-active' : ''} cov-${e.coverage.summary}`}
                    aria-current={e.id === navActive ? 'true' : undefined}
                    onClick={() => select(e)}
                  >
                    <span className="boss-num">{i + 1}</span>
                    <span className="boss-name">{e.name}</span>
                    {e.coverage.summary === 'none' && <span className="sr-only"> ({t('coverage.notCovered')})</span>}
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="icon-btn sm"
              disabled={navIndex >= encounters.length - 1}
              onClick={() => select(encounters[navIndex + 1]!)}
              aria-label={t('duty.nextBoss')}
            >
              <Icon name="next" size={16} />
            </button>
            <Segmented
              label={t('controls.view')}
              value={prefs.view}
              size="sm"
              options={[
                { value: 'single', label: <Icon name="single" size={15} />, title: t('controls.single') },
                { value: 'full', label: <Icon name="list" size={15} />, title: t('controls.full') },
              ]}
              onChange={(v) => setPref('view', v)}
            />
          </nav>
        </div>
      )}

      {strategy && (
        <details className="strategy-note">
          <summary>
            <Icon name="chevron" size={13} />
            <strong>{strategy.name}</strong>
            {strategy.convention && <span className="tag-convention">{t('controls.convention')}</span>}
          </summary>
          <p>{strategy.description}</p>
        </details>
      )}

      <div ref={contentRef} className="encounters">
        {(prefs.view === 'full' ? encounters : [current]).map((enc) => (
          <section key={enc.id} id={`enc-${enc.id}`} className="encounter" aria-labelledby={`enc-title-${enc.id}`}>
            <header className="encounter-head">
              <h2 id={`enc-title-${enc.id}`}>
                {encounters.length > 1 && <span className="enc-num">{encounters.indexOf(enc) + 1}</span>}
                {enc.name}
              </h2>
              {enc.subtitle && <span className="enc-sub">{enc.subtitle}</span>}
              <span className="enc-cov">
                <span className={`cov-mini cov-${enc.coverage.summary}`}>{t('coverage.summary')}</span>
                <span className={`cov-mini cov-${enc.coverage.detailed}`}>{t('coverage.detailed')}</span>
              </span>
            </header>
            {enc.overview && <p className="encounter-overview">{enc.overview}</p>}
            {view(enc)}
          </section>
        ))}
      </div>

      {prefs.view === 'single' && encounters.length > 1 && (
        <div className="pager">
          {index > 0 ? (
            <button type="button" className="pager-btn" onClick={() => select(encounters[index - 1]!)}>
              <Icon name="prev" size={16} />
              <span>
                <small>{t('duty.prevBoss')}</small>
                {encounters[index - 1]!.name}
              </span>
            </button>
          ) : (
            <span />
          )}
          {index < encounters.length - 1 && (
            <button type="button" className="pager-btn next" onClick={() => select(encounters[index + 1]!)}>
              <span>
                <small>{t('duty.nextBoss')}</small>
                {encounters[index + 1]!.name}
              </span>
              <Icon name="next" size={16} />
            </button>
          )}
        </div>
      )}

      <details className="sources" id="sources">
        <summary>
          <Icon name="link" size={15} />
          {t('duty.sources')}
        </summary>
        <ul className="validation">
          <li>{t('duty.researched', { date: guide.validation.researchedOn })}</li>
          <li>
            {guide.validation.patchVerified
              ? t('duty.patchVerified', { v: guide.validation.patchVerified })
              : t('duty.patchUnknown')}
          </li>
          <li>{guide.validation.status === 'pending-review' ? t('review.pending') : t('review.approved')}</li>
          {guide.validation.notes && <li>{guide.validation.notes}</li>}
        </ul>
        <ul className="source-list">
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer noopener">
                {s.title}
              </a>
              <span>{s.supports}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
