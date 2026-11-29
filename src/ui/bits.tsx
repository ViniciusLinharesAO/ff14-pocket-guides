import type { ReactNode } from 'react';
import type { CoverageLevel, Duty, DutyType, DutyVariant, MechanicCategory, Role, RouletteId, Severity } from '../content/types';
import { expansions, type GuideCoverage } from '../content';
import { t } from '../i18n';
import { Icon } from './Icon';
import { RoleGlyph } from '../diagram/ArenaSvg';

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  size = 'md',
}: {
  label: string;
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (v: T) => void;
  size?: 'sm' | 'md';
}) {
  return (
    <div className={`segmented ${size}`} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          title={o.title}
          className={o.value === value ? 'is-active' : undefined}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function CoverageBadge({ level, compact }: { level: CoverageLevel; compact?: boolean }) {
  const text = t(`coverage.${level}`);
  return (
    <span className={`badge cov cov-${level}`} title={text}>
      <span className="cov-pip" aria-hidden />
      {compact ? <span className="sr-only">{text}</span> : text}
    </span>
  );
}

export function SeverityPill({ severity }: { severity: Severity }) {
  return (
    <span className={`sev sev-${severity}`}>
      {severity === 'lethal' && <Icon name="alert" size={12} />}
      {t(`severity.${severity}`)}
    </span>
  );
}

export function CategoryTags({ categories, iconsOnly }: { categories: MechanicCategory[]; iconsOnly?: boolean }) {
  return (
    <span className="cats">
      {categories.map((c) => (
        <span key={c} className="cat" title={t(`cat.${c}`)}>
          <Icon name={c} size={14} />
          {iconsOnly ? <span className="sr-only">{t(`cat.${c}`)}</span> : <span className="cat-label">{t(`cat.${c}`)}</span>}
        </span>
      ))}
    </span>
  );
}

export function RoleIcon({ role, size = 16 }: { role: Role; size?: number }) {
  return (
    <svg className={`role-icon role-${role}`} width={size} height={size} viewBox="-5 -5 10 10" aria-hidden>
      <RoleGlyph role={role} />
    </svg>
  );
}

export function dutyMeta(duty: Duty, variant: DutyVariant) {
  const exp = expansions.find((e) => e.id === duty.expansion);
  return [
    t(`type.${duty.type}`),
    t('duty.level', { n: variant.level }),
    exp?.short,
  ].filter(Boolean) as string[];
}

export function Meta({ items }: { items: string[] }) {
  return (
    <span className="meta">
      {items.map((m, i) => (
        <span key={i}>{m}</span>
      ))}
    </span>
  );
}

export function DifficultyTag({ difficulty }: { difficulty: DutyVariant['difficulty'] }) {
  if (difficulty === 'normal') return null;
  return <span className={`diff diff-${difficulty}`}>{t(`difficulty.${difficulty}`)}</span>;
}

/** "Summary 3/3 · Detailed 1/5 (+2 partial)" — counts complete encounters, flags partial ones. */
export function coverageText(cov: GuideCoverage) {
  const part = (label: string, c: GuideCoverage['summary']) => {
    const partial = c.covered - c.complete;
    return `${label} ${c.complete}/${c.total}${partial > 0 ? ` ${t('coverage.plusPartial', { n: partial })}` : ''}`;
  };
  return `${part(t('coverage.summary'), cov.summary)} · ${part(t('coverage.detailed'), cov.detailed)}`;
}

const typeIcons: Record<DutyType, 'castle' | 'crystal' | 'swords' | 'group' | 'crown'> = {
  dungeon: 'castle',
  trial: 'crystal',
  'normal-raid': 'swords',
  'alliance-raid': 'group',
  ultimate: 'crown',
};

export const rouletteIcons: Record<RouletteId, 'castle' | 'crystal' | 'swords' | 'group' | 'scroll'> = {
  leveling: 'castle',
  'high-level-dungeons': 'castle',
  'main-scenario': 'scroll',
  trials: 'crystal',
  'alliance-raids': 'group',
  'normal-raids': 'swords',
};

/** Content-type icon with an optional visible label (icons never stand alone without text). */
export function TypeBadge({ type, label = true, size = 15 }: { type: DutyType; label?: boolean; size?: number }) {
  return (
    <span className={`type-badge type-${type}`} title={t(`type.${type}`)}>
      <Icon name={typeIcons[type]} size={size} />
      {label ? <span>{t(`type.${type}`)}</span> : <span className="sr-only">{t(`type.${type}`)}</span>}
    </span>
  );
}

export function typeIcon(type: DutyType) {
  return typeIcons[type];
}
