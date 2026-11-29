import type { Encounter, Mechanic, Role } from '../content/types';
import { resolveMechanic, summaryMechanics, unsequencedMechanics } from '../content/resolve';
import type { Depth } from '../state/store';
import { t } from '../i18n';
import { Icon } from '../ui/Icon';
import { MechanicCard } from './MechanicCard';

interface Props {
  encounter: Encounter;
  depth: Depth;
  role: Role | null;
  strategy?: string;
  autoplay: boolean;
  compact: boolean;
  highlight?: string;
}

export function EncounterView({ encounter: enc, depth, role, strategy, autoplay, compact, highlight }: Props) {
  const resolve = (m: Mechanic) => resolveMechanic(m, strategy);
  const card = (m: Mechanic, extra: { index?: number; note?: string; key?: string } = {}) => (
    <MechanicCard
      key={extra.key ?? m.id}
      mechanic={resolve(m)}
      role={role}
      autoplay={autoplay}
      compact={compact}
      index={extra.index}
      note={extra.note}
      highlighted={highlight === m.id}
      detailOnly={depth === 'detailed' && !m.summary}
    />
  );

  if (enc.coverage.summary === 'none') {
    return (
      <div className="notice notice-empty">
        <Icon name="book" size={22} />
        <div>
          <strong>{t('coverage.notCovered')}</strong>
          <p>{t('coverage.notCoveredBody')}</p>
        </div>
      </div>
    );
  }

  const partialNote = (level: string) =>
    level === 'partial' && (
      <p className="notice notice-inline">
        <Icon name="info" size={15} />
        {t('coverage.partialEncounter')}
      </p>
    );

  if (depth === 'summary' || enc.coverage.detailed === 'none' || !enc.phases?.length) {
    return (
      <>
        {(depth === 'detailed' || enc.coverage.summary === 'partial') && (
          <p className="notice notice-inline">
            <Icon name="info" size={15} />
            <span>
              {[
                depth === 'detailed' ? t('coverage.detailedMissing') : null,
                enc.coverage.summary === 'partial' ? t('coverage.partialEncounter') : null,
              ]
                .filter(Boolean)
                .join(' ')}
            </span>
          </p>
        )}
        <div className="mech-grid">{summaryMechanics(enc).map((m) => card(m))}</div>
      </>
    );
  }

  const byId = new Map(enc.mechanics.map((m) => [m.id, m]));
  const shown = new Set<string>();
  const extra = unsequencedMechanics(enc);

  return (
    <>
      {partialNote(enc.coverage.detailed)}
      {enc.phases.map((phase) => {
        let n = 0;
        return (
          <section key={phase.id} className="phase">
            <header className="phase-head">
              <h3>{phase.name}</h3>
              {phase.trigger && <span className="phase-trigger">{phase.trigger}</span>}
              <span className={`phase-order order-${phase.order}`}>
                <Icon name={phase.order === 'fixed' ? 'list' : 'roulette'} size={13} />
                {t(phase.order === 'fixed' ? 'phase.fixed' : 'phase.variable')}
              </span>
            </header>
            <ol className="phase-seq">
              {phase.sequence.map((item, i) => {
                if (!('mechanic' in item)) {
                  return (
                    <li key={i} className="seq-note">
                      <Icon name="info" size={14} />
                      {item.note}
                    </li>
                  );
                }
                const m = byId.get(item.mechanic);
                if (!m) return null;
                n += 1;
                const index = phase.order === 'fixed' ? n : undefined;
                if (shown.has(m.id)) {
                  const r = resolve(m);
                  return (
                    <li key={i} className="seq-repeat">
                      {index !== undefined && <span className="mech-index">{index}</span>}
                      <a href={`#m-${m.id}`} onClick={(e) => jump(e, m.id)}>
                        {m.name}
                      </a>
                      <span className="seq-repeat-action">{item.note ?? r.action}</span>
                    </li>
                  );
                }
                shown.add(m.id);
                return (
                  <li key={i} className="seq-card">
                    {card(m, { index, note: item.note, key: `${phase.id}-${i}` })}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
      {extra.length > 0 && (
        <section className="phase">
          <header className="phase-head">
            <h3>{t('phase.other')}</h3>
          </header>
          <div className="mech-grid">{extra.map((m) => card(m))}</div>
        </section>
      )}
    </>
  );
}

function jump(e: React.MouseEvent, id: string) {
  e.preventDefault();
  document.getElementById(`m-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
