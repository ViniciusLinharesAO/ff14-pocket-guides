import { getGuide, guideCoverage } from '../content';
import type { CatalogRow } from '../content/filter';
import { t } from '../i18n';
import { href } from '../router';
import { CoverageBadge, DifficultyTag, Meta, dutyMeta } from './bits';
import { FavoriteButton, UnlockButton } from './Toggles';

export function DutyRow({ row, showUnlock = true }: { row: CatalogRow; showUnlock?: boolean }) {
  const { duty, variant, key } = row;
  const guide = getGuide(duty.id, variant.difficulty);
  const cov = guideCoverage(guide);
  return (
    <li className={`duty-row${guide ? '' : ' no-guide'}`}>
      <a className="duty-row-link" href={href.duty(duty.id, variant.difficulty)}>
        <span className="duty-row-name">
          {variant.name}
          {variant.shortName && <span className="short">{variant.shortName}</span>}
        </span>
        <span className="duty-row-meta">
          <DifficultyTag difficulty={variant.difficulty} />
          <Meta items={dutyMeta(duty, variant)} />
          {!guide && <span className="no-guide-label">{t('coverage.none')}</span>}
          {guide && (
            <span className="cov-detail" title={`${t('coverage.summary')} / ${t('coverage.detailed')}`}>
              {t('coverage.summary')} {cov.summary.covered}/{cov.summary.total}
              {' · '}
              {t('coverage.detailed')} {cov.detailed.covered}/{cov.detailed.total}
            </span>
          )}
        </span>
      </a>
      <span className="duty-row-side">
        {guide && <CoverageBadge level={cov.level} compact />}
        {showUnlock && <UnlockButton dutyKey={key} expansion={duty.expansion} name={variant.name} small />}
        <FavoriteButton dutyId={duty.id} small />
      </span>
    </li>
  );
}
