import { duties, expansions, getDuty, getGuideMeta, getVariant, guideCoverage, guideIndex, hasGuide, roulettes, variantKey } from '../content';
import { DutyArt, artFor } from '../ui/Art';
import type { DutyType } from '../content/types';
import { t } from '../i18n';
import { href } from '../router';
import { useStore } from '../state/store';
import { Meta, TypeBadge, coverageText, rouletteIcons, typeIcon } from '../ui/bits';
import { DutyRow } from '../ui/DutyRow';
import { Icon } from '../ui/Icon';
import { SearchBox } from '../ui/Search';

const TYPES: DutyType[] = ['dungeon', 'trial', 'normal-raid', 'alliance-raid', 'ultimate'];

export function Home() {
  const recent = useStore((s) => s.recent);
  const favorites = useStore((s) => s.favorites);
  const lastBoss = useStore((s) => s.lastBoss);

  const last = recent.map((r) => ({ r, duty: getDuty(r.dutyId) })).find((x) => x.duty);
  const lastGuide = last?.duty ? getGuideMeta(last.duty.id, last.r.difficulty) : undefined;
  const lastEnc = lastGuide?.encounters.find((e) => e.id === lastBoss[variantKey(last!.r.dutyId, last!.r.difficulty)]);

  const featured = [...new Set(guideIndex.map((g) => g.dutyId))].map((id) => ({
    duty: getDuty(id)!,
    list: guideIndex.filter((g) => g.dutyId === id),
  }));

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <DutyArt theme="type-ultimate" className="hero-art" />
        </div>
        <div className="hero-inner">
          <h1 className="hero-title">
            {t('home.heroA')} <span>{t('home.heroB')}</span>
          </h1>
          <p className="hero-sub">{t('app.tagline')}</p>
          <SearchBox large />
        </div>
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
            const withGuides = members.filter(({ d, v }) => hasGuide(d.id, v.difficulty)).length;
            return (
              <li key={r.id}>
                <a className="tile" href={href.roulette(r.id)}>
                  <span className="tile-icon">
                    <Icon name={rouletteIcons[r.id]} size={20} />
                  </span>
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
          {featured.map(({ duty, list }) => {
            const first = list[0]!;
            const v0 = getVariant(duty, first.difficulty);
            return (
              <li key={duty.id} className="guide-card">
                <a className="guide-card-art" href={href.duty(duty.id, v0.difficulty)} tabIndex={-1} aria-hidden>
                  <DutyArt theme={artFor(duty.id, duty.type)} />
                  <TypeBadge type={duty.type} />
                </a>
                <div className="guide-card-body">
                  <a className="guide-card-name" href={href.duty(duty.id, v0.difficulty)}>
                    {duty.variants[0]!.name.replace(/ \((Extreme|Savage|Ultimate)\)$/, '')}
                  </a>
                  <span className="guide-card-meta">
                    <Meta items={[t('duty.level', { n: v0.level }), expansions.find((x) => x.id === duty.expansion)?.short ?? '', t('duty.players', { n: v0.partySize })]} />
                  </span>
                  <span className="guide-card-bosses">{first.encounters.map((e) => e.name).join(' · ')}</span>
                  <span className="guide-card-variants">
                    {list.map((g) => {
                      const cov = guideCoverage(g);
                      return (
                        <a key={g.difficulty} className={`variant-pill cov-${cov.level}`} href={href.duty(duty.id, g.difficulty)} title={coverageText(cov)}>
                          <span className="cov-pip" aria-hidden />
                          {t(`difficulty.${g.difficulty}`)}
                          <span className="sr-only"> — {t(`coverage.${cov.level}`)}</span>
                        </a>
                      );
                    })}
                  </span>
                </div>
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
                <Icon name={typeIcon(type)} size={15} />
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
