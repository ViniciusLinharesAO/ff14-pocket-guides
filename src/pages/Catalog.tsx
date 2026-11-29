import { useMemo } from 'react';
import { duties, expansions, roulettes } from '../content';
import { filterCatalog, filtersFromParams, paramsFromFilters, type CatalogFilters } from '../content/filter';
import type { Difficulty, DutyType, Expansion, RouletteId } from '../content/types';
import { t } from '../i18n';
import { href, navigate } from '../router';
import { getState, isUnlocked, setManyUnlocked, update, useStore } from '../state/store';
import { DutyRow } from '../ui/DutyRow';
import { Icon } from '../ui/Icon';
import { NotFound } from './NotFound';
import { DutyArt, type ArtTheme } from '../ui/Art';
import { rouletteIcons, typeIcon } from '../ui/bits';

const rouletteArt: Record<RouletteId, ArtTheme> = {
  leveling: 'type-dungeon',
  'high-level-dungeons': 'type-dungeon',
  'main-scenario': 'type-normal-raid',
  trials: 'type-trial',
  'alliance-raids': 'type-alliance-raid',
  'normal-raids': 'type-normal-raid',
};

const TYPES: DutyType[] = ['dungeon', 'trial', 'normal-raid', 'alliance-raid', 'ultimate'];
const DIFFS: Difficulty[] = ['normal', 'extreme', 'savage', 'ultimate'];

export function Catalog({ params, roulette }: { params?: URLSearchParams; roulette?: string }) {
  const r = roulette ? roulettes.find((x) => x.id === roulette) : undefined;
  if (roulette && !r) return <NotFound />;

  const filters = filtersFromParams(params ?? new URLSearchParams());
  return <CatalogView filters={filters} roulette={r?.id} title={r ? t('roulette.title', { name: r.name }) : t('catalog.title')} subtitle={r ? t('roulette.note') : t('catalog.subtitle')} />;
}

function CatalogView({
  filters,
  roulette,
  title,
  subtitle,
}: {
  filters: CatalogFilters;
  roulette?: RouletteId;
  title: string;
  subtitle: string;
}) {
  // Subscribe so unlock changes re-filter.
  const unlocks = useStore((s) => s.unlocks);
  const bulk = useStore((s) => s.unlockBulk);
  const rows = useMemo(() => {
    void unlocks;
    void bulk;
    const s = getState();
    return filterCatalog(duties, { ...filters, roulette }, (k, e) => isUnlocked(s, k, e));
  }, [filters, roulette, unlocks, bulk]);

  const set = (patch: Partial<CatalogFilters>) => {
    const next = paramsFromFilters({ ...filters, ...patch });
    const base = roulette ? href.roulette(roulette) : href.catalog();
    const q = new URLSearchParams(next).toString();
    navigate(`${base}${q ? `?${q}` : ''}`, { replace: true });
  };

  const active = Object.keys(paramsFromFilters(filters)).length > 0;
  const advancedActive = !!(filters.expansion || filters.difficulty || filters.minLevel !== undefined || filters.maxLevel !== undefined);

  return (
    <div className="page catalog">
      <header className="page-banner">
        <DutyArt theme={filters.type ? `type-${filters.type}` : roulette ? rouletteArt[roulette] : 'type-dungeon'} className="page-banner-art" />
        <div className="page-banner-inner">
          <a className="back-btn" href={href.home()} aria-label={t('nav.home')} title={t('nav.home')}>
            <Icon name="back" size={18} />
          </a>
          <div>
            <h1>
              {roulette && <Icon name={rouletteIcons[roulette]} size={22} />}
              {title}
            </h1>
            <p>{subtitle}</p>
          </div>
        </div>
      </header>

      <div className="filters" role="search">
        <label className="filter-text">
          <Icon name="search" size={16} />
          <span className="sr-only">{t('catalog.filterText')}</span>
          <input
            type="search"
            placeholder={t('catalog.filterText')}
            value={filters.q ?? ''}
            onChange={(e) => set({ q: e.target.value || undefined })}
          />
        </label>

        {!roulette && (
          <div className="chip-row" role="group" aria-label={t('catalog.type')}>
            {TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`chip${filters.type === type ? ' is-active' : ''}`}
                aria-pressed={filters.type === type}
                onClick={() => set({ type: filters.type === type ? undefined : type })}
              >
                <Icon name={typeIcon(type)} size={15} />
                {t(`type.${type}.plural`)}
              </button>
            ))}
          </div>
        )}

        <details className="more-filters" open={advancedActive || undefined}>
          <summary>
            <Icon name="chevron" size={14} />
            {t('catalog.more')}
          </summary>
        <div className="filter-row">
          <label className="select-wrap">
            <span className="filter-label">{t('catalog.expansion')}</span>
            <select value={filters.expansion ?? ''} onChange={(e) => set({ expansion: (e.target.value as Expansion) || undefined })}>
              <option value="">{t('catalog.any')}</option>
              {expansions.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <label className="select-wrap">
            <span className="filter-label">{t('catalog.difficulty')}</span>
            <select value={filters.difficulty ?? ''} onChange={(e) => set({ difficulty: (e.target.value as Difficulty) || undefined })}>
              <option value="">{t('catalog.any')}</option>
              {DIFFS.map((d) => (
                <option key={d} value={d}>
                  {t(`difficulty.${d}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="num-wrap">
            <span className="filter-label">{t('catalog.levelMin')}</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={filters.minLevel ?? ''}
              onChange={(e) => set({ minLevel: e.target.value ? Number(e.target.value) : undefined })}
            />
          </label>
          <label className="num-wrap">
            <span className="filter-label">{t('catalog.levelMax')}</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={filters.maxLevel ?? ''}
              onChange={(e) => set({ maxLevel: e.target.value ? Number(e.target.value) : undefined })}
            />
          </label>
        </div>
        </details>

        <div className="filter-row toggles">
          <label className="check">
            <input type="checkbox" checked={!!filters.withGuide} onChange={(e) => set({ withGuide: e.target.checked || undefined })} />
            {t('catalog.withGuides')}
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={!!filters.unlockedOnly}
              onChange={(e) => set({ unlockedOnly: e.target.checked || undefined })}
            />
            {t('catalog.unlockedOnly')}
          </label>
          {active && (
            <button
              type="button"
              className="link-btn"
              onClick={() => navigate(roulette ? href.roulette(roulette) : href.catalog(), { replace: true })}
            >
              {t('catalog.clear')}
            </button>
          )}
        </div>
      </div>

      <div className="results-bar">
        <span className="muted">{rows.length === 1 ? t('catalog.results.one') : t('catalog.results', { n: rows.length })}</span>
        {rows.length > 0 && (
          <span className="bulk">
            <span className="muted">{t('catalog.bulk')}:</span>
            <button type="button" className="link-btn" onClick={() => update((s) => setManyUnlocked(s, rows.map((r) => r.key), true))}>
              {t('catalog.bulkUnlock')}
            </button>
            <button type="button" className="link-btn" onClick={() => update((s) => setManyUnlocked(s, rows.map((r) => r.key), false))}>
              {t('catalog.bulkLock')}
            </button>
          </span>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="notice notice-inline">{t('catalog.none')}</p>
      ) : (
        <ul className="duty-list">
          {rows.map((row) => (
            <DutyRow key={row.key} row={row} />
          ))}
        </ul>
      )}
    </div>
  );
}
