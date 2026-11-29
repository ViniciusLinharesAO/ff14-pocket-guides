import { useId, useState } from 'react';
import { ROLES, type Mechanic, type Role } from '../content/types';
import { Diagram } from '../diagram/Diagram';
import { t } from '../i18n';
import { CategoryTags, RoleIcon, SeverityPill } from '../ui/bits';
import { Icon } from '../ui/Icon';

interface Props {
  mechanic: Mechanic;
  role: Role | null;
  autoplay: boolean;
  compact: boolean;
  /** Prefix shown before the name in Detailed (sequence number). */
  index?: number;
  /** Inline note from the phase sequence. */
  note?: string;
  highlighted?: boolean;
  /** Shown in Detailed for mechanics that are not part of Summary. */
  detailOnly?: boolean;
}

/**
 * Mechanic card. Hierarchy: name + tell → essential action → diagram →
 * role tips → expandable details. Layout uses grid areas + a container query:
 * wide cards put the diagram in a column beside everything; narrow cards put
 * it beside the action only, so text and diagram share the first screen.
 */
export function MechanicCard({ mechanic: m, role, autoplay, compact, index, note, highlighted, detailOnly }: Props) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const hasMore = !!(m.details?.length || m.recovery || m.uncertain);
  const tipRoles = ROLES.filter((r) => m.roles?.[r]);
  const ordered = role && tipRoles.includes(role) ? [role, ...tipRoles.filter((r) => r !== role)] : tipRoles;

  return (
    <article
      className={`mech sev-border-${m.severity}${highlighted ? ' is-highlighted' : ''}${
        role && tipRoles.includes(role) ? ' has-my-tip' : ''
      }`}
      id={`m-${m.id}`}
    >
      <div className="mech-layout">
      <header className="mech-head">
        <h3 className="mech-name">
          {index !== undefined && <span className="mech-index">{index}</span>}
          {m.name}
        </h3>
        <div className="mech-tags">
          <SeverityPill severity={m.severity} />
          {detailOnly && <span className="tag-detail">{t('mech.detailOnly')}</span>}
          <CategoryTags categories={m.categories} iconsOnly={compact} />
        </div>
        {m.tell && (
          <p className="mech-tell">
            <Icon name="eye" size={14} />
            <span className="sr-only">{t('mech.tell')}: </span>
            {m.tell}
          </p>
        )}
      </header>

      <div className="mech-action-block">
        <p className="mech-action">{m.action}</p>
        {m.consequence && (
          <p className="mech-fail">
            <span className="mech-fail-label">{t('mech.consequence')}</span> {m.consequence}
          </p>
        )}
        {note && <p className="mech-note">{note}</p>}
      </div>

      {ordered.length > 0 && (
        <ul className="mech-roles" aria-label={t('mech.roleTips')}>
          {ordered.map((r) => (
            <li key={r} className={`tip role-${r}${role === r ? ' is-mine' : ''}${role && role !== r ? ' is-other' : ''}`}>
              <span className="tip-role">
                <RoleIcon role={r} size={14} />
                <span className="tip-role-name">{t(`role.${r}`)}</span>
              </span>
              <span className="tip-text">{m.roles![r]}</span>
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <div className="mech-more-wrap">
          <button
            type="button"
            className="mech-more"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name="chevron" size={14} />
            {open ? t('mech.less') : t('mech.more')}
            {m.uncertain && !open && <span className="uncertain-dot" title={t('mech.uncertain')} />}
          </button>
          {open && (
            <div className="mech-details" id={detailsId}>
              {m.details && m.details.length > 0 && (
                <section>
                  <h4>{t('mech.execution')}</h4>
                  <ul>
                    {m.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </section>
              )}
              {m.recovery && (
                <section>
                  <h4>{t('mech.recovery')}</h4>
                  <p>{m.recovery}</p>
                </section>
              )}
              {m.uncertain && (
                <section className="uncertain">
                  <h4>
                    <Icon name="info" size={14} /> {t('mech.uncertain')}
                  </h4>
                  <p>{m.uncertain}</p>
                </section>
              )}
            </div>
          )}
        </div>
      )}

      <div className="mech-diagram">
        {m.diagram ? (
          <Diagram def={m.diagram} autoplay={autoplay} emphasis={role} compact={compact} />
        ) : (
          <div className="diagram-pending" role="note">
            <Icon name="info" size={16} />
            <strong>{t('mech.visualPending')}</strong>
            <span>{m.visualPending}</span>
          </div>
        )}
      </div>
      </div>
    </article>
  );
}
