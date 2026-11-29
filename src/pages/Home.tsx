import { duties, getDuty, getGuide, getVariant, guideCoverage, guides, roulettes, variantKey } from '../content';
import type { DutyType } from '../content/types';
import { t } from '../i18n';
import { href } from '../router';
import { useStore } from '../state/store';
import { CoverageBadge, DifficultyTag, Meta, dutyMeta } from '../ui/bits';
import { DutyRow } from '../ui/DutyRow';
import { Icon } from '../ui/Icon';
import { SearchBox } from '../ui/Search';

const TYPES: DutyType[] = ['dungeon', 'trial', 'normal-raid', 'alliance-raid', 'ultimate'];

export function Home() {
  const recent = useStore((s) => s.recent);
  const favorites = useStore((s) => s.favorites);
  const lastBoss = useStore((s) => s.lastBoss);

  const last = recent.map((r) => ({ r, duty: getDuty(r.dutyId) })).find((x) => x.duty);
  const lastGuide = last?.duty ? getGuide(last.duty.id, last.r.difficulty) : undefined;
  const lastEnc = lastGuide?.encounters.find((e) => e.id === lastBoss[variantKey(last!.r.dutyId, last!.r.difficulty)]);

  return (
    <div className="page home">
      <section className="hero">
        <h1 className="hero-title">
          Know the fight <span>at a glance.</span>
        </h1>
        <SearchBox large />
      </section>

      {last?.duty && (
        <a className="continue-card" href={href.duty(last.duty.id, last.r.difficulty, lastEnc?.id)}>
          <span className="continue-label">
            <Icon name="clock" size={15} />
            {t('home.continue')}
          </span>
          <span className="continue-name">
            {getVariant(last.duty, last.r.difficulty).name}
          </span>
          {lastEnc && <span className="continue-boss">{t('home.continueAt', { boss: lastEnc.name })}</span>}
          <Icon name="next" size={18} />
        </a>
      )}

      <section className="home-section">
        <h2 className="section-title">
          <Icon name="roulette" size={17} />
          {t('home.roulettes')}
        </h2>
        <ul className="tile-grid">
          {roulettes.map((r) => {
            const members = duties.flatMap((d) => d.variants.filter((v) => v.roulettes.includes(r.id)).map((v) => ({ d, v })));
            const withGuides = members.filter(({ d, v }) => getGuide(d.id, v.difficulty)).length;
            return (
              <li key={r.id}>
                <a className="tile" href={href.roulette(r.id)}>
                  <span className="tile-name">{r.name}</span>
                  <span className="tile-sub">
                    {members.length === 1 ? t('home.dutiesCount.one') : t('home.dutiesCount', { n: members.length })}
                    {withGuides > 0 && <em> · {t('home.guidesCount', { n: withGuides })}</em>}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="home-section">
        <h2 className="section-title">
          <Icon name="book" size={17} />
          {t('home.guides')}
        </h2>
        <ul className="guide-cards">
          {guides.map((g) => {
            const duty = getDuty(g.dutyId)!;
            const v = getVariant(duty, g.difficulty);
            const cov = guideCoverage(g);
            return (
              <li key={variantKey(g.dutyId, g.difficulty)}>
                <a className="guide-card" href={href.duty(duty.id, v.difficulty)}>
                  <span className="guide-card-top">
                    <DifficultyTag difficulty={v.difficulty} />
                    <Meta items={dutyMeta(duty, v)} />
                  </span>
                  <span className="guide-card-name">{v.name}</span>
                  <span className="guide-card-bosses">{g.encounters.map((e) => e.name).join(' · ')}</span>
                  <span className="guide-card-cov">
                    <CoverageBadge level={cov.level} />
                    <span className="cov-detail">
                      {t('coverage.summary')} {cov.summary.covered}/{cov.summary.total} · {t('coverage.detailed')}{' '}
                      {cov.detailed.covered}/{cov.detailed.total}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="home-columns">
        <section className="home-section">
          <h2 className="section-title">
            <Icon name="star" size={17} />
            {t('home.favorites')}
          </h2>
          {favorites.length === 0 ? (
            <p className="muted">{t('home.noFavorites')}</p>
          ) : (
            <ul className="duty-list">
              {favorites
                .map((id) => getDuty(id))
                .filter((d) => !!d)
                .map((d) => (
                  <DutyRow key={d.id} row={{ duty: d, variant: d.variants[0]!, key: variantKey(d.id, d.variants[0]!.difficulty) }} showUnlock={false} />
                ))}
            </ul>
          )}
        </section>

        {recent.length > 0 && (
          <section className="home-section">
            <h2 className="section-title">
              <Icon name="clock" size={17} />
              {t('home.recent')}
            </h2>
            <ul className="duty-list">
              {recent
                .slice(0, 5)
                .map((r) => ({ r, d: getDuty(r.dutyId) }))
                .filter((x) => !!x.d)
                .map(({ r, d }) => (
                  <DutyRow
                    key={variantKey(r.dutyId, r.difficulty)}
                    row={{ duty: d!, variant: getVariant(d!, r.difficulty), key: variantKey(r.dutyId, r.difficulty) }}
                    showUnlock={false}
                  />
                ))}
            </ul>
          </section>
        )}
      </div>

      <section className="home-section">
        <h2 className="section-title">
          <Icon name="grid" size={17} />
          {t('home.browse')}
        </h2>
        <ul className="chip-row">
          {TYPES.map((type) => (
            <li key={type}>
              <a className="chip" href={href.catalog({ type })}>
                {t(`type.${type}.plural`)}
                <span className="chip-count">{duties.filter((d) => d.type === type).length}</span>
              </a>
            </li>
          ))}
          <li>
            <a className="chip chip-accent" href={href.catalog()}>
              {t('home.allCatalog')}
              <Icon name="next" size={14} />
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
