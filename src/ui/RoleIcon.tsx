import { useId, useState } from 'react';
import type { Role } from '../content/types';

/**
 * Official role icons (Square Enix, from the Lodestone Job Guide) are used in
 * UI chrome when enabled. They are third-party materials outside the MIT
 * license (see public/third-party/square-enix/NOTICE.md). To withdraw them,
 * set this to false and delete that folder: the original SVG badges below
 * take over everywhere. A failed image load also falls back automatically.
 *
 * Diagram tokens never use these icons; they keep the schematic glyphs.
 */
export const USE_OFFICIAL_ROLE_ICONS = true;

const officialSrc = (role: Role) => `${import.meta.env.BASE_URL}third-party/square-enix/roles/${role}.png`;

export function RoleIcon({ role, size = 16 }: { role: Role; size?: number }) {
  const [failed, setFailed] = useState(false);
  if (USE_OFFICIAL_ROLE_ICONS && !failed) {
    return (
      <img
        className={`role-icon role-${role}`}
        src={officialSrc(role)}
        width={size}
        height={size}
        alt=""
        aria-hidden
        draggable={false}
        onError={() => setFailed(true)}
      />
    );
  }
  return <RoleBadge role={role} size={size} />;
}

const BADGE: Record<Role, { top: string; bottom: string; glyph: string }> = {
  tank: { top: '#4f6fd0', bottom: '#22337e', glyph: 'M12 5.2 17.6 7v4.6c0 3.6-2.4 6-5.6 7.3-3.2-1.3-5.6-3.7-5.6-7.3V7z' },
  healer: {
    top: '#4f9a3e',
    bottom: '#1f5419',
    glyph: 'M10 5.2h4v4.8h4.8v4H14v4.8h-4V14H5.2v-4H10z',
  },
  dps: {
    top: '#a8433b',
    bottom: '#5a1815',
    glyph: 'M17.9 5.1 18.9 6.1 11.6 13.8 10.2 12.4z M8.2 12.1 11.9 15.8 10.9 16.8 9.6 15.5 7.4 17.7 7.7 18.8 6.6 19.3 4.7 17.4 5.2 16.3 6.3 16.6 8.5 14.4 7.2 13.1z',
  },
};

/** Original fallback badge: framed square with a shield, cross or sword. */
export function RoleBadge({ role, size = 16 }: { role: Role; size?: number }) {
  const id = useId().replace(/:/g, '');
  const b = BADGE[role];
  return (
    <svg className={`role-icon role-badge role-${role}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id={`rb-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={b.top} />
          <stop offset="1" stopColor={b.bottom} />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="4.5" fill={`url(#rb-${id})`} stroke="#b9975a" strokeWidth="1.6" />
      <rect x="2.9" y="2.9" width="18.2" height="18.2" rx="3" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth=".8" />
      <path d={b.glyph} fill="#f4ecda" stroke="rgba(0,0,0,.35)" strokeWidth=".6" strokeLinejoin="round" />
    </svg>
  );
}
