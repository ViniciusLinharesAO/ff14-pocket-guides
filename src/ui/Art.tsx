import { useId } from 'react';
import type { DutyType } from '../content/types';

/**
 * Original vector artwork for exploration views (no third-party assets).
 * Each scene is a layered silhouette composition that evokes a duty's setting
 * without depicting Square Enix designs. Scenes scale with `slice`, so the
 * same art works as a tall card header or a thin banner strip.
 */
export type ArtTheme =
  | 'aurum-vale'
  | 'thornmarch'
  | 'chimera'
  | 'world-of-darkness'
  | 'void-ark'
  | 'weeping-city'
  | 'dun-scaith'
  | 'alexander'
  | 'asphodelos'
  | 'dancing-plague'
  | 'uwu'
  | `type-${DutyType}`;

export function artFor(dutyId: string, type: DutyType): ArtTheme {
  const known: Record<string, ArtTheme> = {
    'aurum-vale': 'aurum-vale',
    thornmarch: 'thornmarch',
    chimera: 'chimera',
    'world-of-darkness': 'world-of-darkness',
    'void-ark': 'void-ark',
    'weeping-city': 'weeping-city',
    'dun-scaith': 'dun-scaith',
    'alexander-1': 'alexander',
    'alexander-2': 'alexander',
    'alexander-3': 'alexander',
    'asphodelos-1': 'asphodelos',
    'dancing-plague': 'dancing-plague',
    uwu: 'uwu',
  };
  return known[dutyId] ?? `type-${type}`;
}

interface Palette {
  sky: [string, string];
  far: string;
  near: string;
  glow: string;
}

const palettes: Record<ArtTheme, Palette> = {
  'aurum-vale': { sky: ['#3b2a0c', '#c99a32'], far: '#5a431a', near: '#22180a', glow: '#ffd77a' },
  thornmarch: { sky: ['#121d16', '#33523c'], far: '#1c3024', near: '#0a120d', glow: '#ffd97a' },
  chimera: { sky: ['#0c1626', '#304c6e'], far: '#1a2d44', near: '#08101c', glow: '#9cd6ff' },
  'world-of-darkness': { sky: ['#090612', '#4a1b4d'], far: '#230d2b', near: '#09040e', glow: '#d89bff' },
  'void-ark': { sky: ['#08121b', '#264b59'], far: '#132834', near: '#070f16', glow: '#7de8c7' },
  'weeping-city': { sky: ['#100d1c', '#3d2e4c'], far: '#221933', near: '#0b0812', glow: '#e0b96a' },
  'dun-scaith': { sky: ['#0b0a1c', '#3d2a6b'], far: '#241b45', near: '#0a0816', glow: '#b89bff' },
  alexander: { sky: ['#141008', '#523b18'], far: '#2c200d', near: '#110c05', glow: '#f3c66a' },
  asphodelos: { sky: ['#1a0710', '#7a1f3a'], far: '#3c1022', near: '#12040a', glow: '#ffb15c' },
  'dancing-plague': { sky: ['#06142a', '#1c5c6e'], far: '#0f3443', near: '#051019', glow: '#9ff2ff' },
  uwu: { sky: ['#0d1a14', '#5a2a12'], far: '#2b2f1d', near: '#0d0f0a', glow: '#ffcf6b' },
  'type-dungeon': { sky: ['#101826', '#36506b'], far: '#1d2b3d', near: '#0a1018', glow: '#9cc9ff' },
  'type-trial': { sky: ['#140d24', '#5b3b8f'], far: '#2a1d45', near: '#0c0816', glow: '#e3bd62' },
  'type-normal-raid': { sky: ['#1a0b0b', '#6b2b22'], far: '#3a1712', near: '#120606', glow: '#ffb27a' },
  'type-alliance-raid': { sky: ['#0a1420', '#2f5873'], far: '#173246', near: '#071019', glow: '#a9e1ff' },
  'type-ultimate': { sky: ['#0d0a16', '#4a2a6a'], far: '#22163a', near: '#08060f', glow: '#ffe28a' },
};

export function DutyArt({ theme, className }: { theme: ArtTheme; className?: string }) {
  const id = useId().replace(/:/g, '');
  const p = palettes[theme];
  return (
    <svg className={`art ${className ?? ''}`} viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={p.glow} stopOpacity="0.85" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="160" fill={`url(#sky-${id})`} />
      <Scene theme={theme} p={p} glow={`url(#glow-${id})`} />
    </svg>
  );
}

function Motes({ color, seed = 1, n = 14 }: { color: string; seed?: number; n?: number }) {
  // Deterministic pseudo-random sparkles.
  const pts = Array.from({ length: n }, (_, i) => {
    const a = Math.sin(i * 12.9898 * seed) * 43758.5453;
    const b = Math.sin(i * 78.233 * seed) * 12543.123;
    return [((a - Math.floor(a)) * 400) | 0, ((b - Math.floor(b)) * 110 + 8) | 0, ((i % 3) + 1) * 0.6] as const;
  });
  return (
    <g fill={color}>
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.15} />
      ))}
    </g>
  );
}

function Scene({ theme, p, glow }: { theme: ArtTheme; p: Palette; glow: string }) {
  switch (theme) {
    case 'aurum-vale':
      return (
        <g>
          <circle cx="300" cy="52" r="70" fill={glow} />
          <circle cx="300" cy="52" r="16" fill={p.glow} opacity="0.9" />
          <path d="M0 110 Q60 80 120 100 T240 92 T400 98 V160 H0Z" fill={p.far} />
          {/* bulbous vale plants */}
          <g fill={p.near}>
            <path d="M0 128 Q80 110 160 126 T320 120 T400 124 V160 H0Z" />
            <ellipse cx="70" cy="118" rx="18" ry="14" />
            <path d="M62 106 q-10 -22 4 -34 M76 106 q12 -20 -2 -36 M70 104 q0 -26 10 -40" stroke={p.near} strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx="330" cy="122" rx="24" ry="16" />
            <path d="M320 108 q-14 -26 4 -40 M340 108 q10 -24 -6 -42" stroke={p.near} strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
          <path d="M0 150 Q100 136 200 146 T400 142 V160 H0Z" fill="#000" opacity="0.35" />
          <Motes color={p.glow} seed={3} />
        </g>
      );
    case 'thornmarch':
      return (
        <g>
          {/* forest canopy & warm lantern glow */}
          <circle cx="200" cy="64" r="68" fill={glow} />
          <circle cx="200" cy="60" r="10" fill={p.glow} opacity="0.9" />
          <g fill={p.far}>
            <path d="M0 130 V42 Q40 24 80 48 Q120 34 150 64 V130Z" />
            <path d="M250 130 V58 Q290 28 340 44 Q375 30 400 50 V130Z" />
            <circle cx="115" cy="96" r="22" />
            <circle cx="285" cy="98" r="24" />
          </g>
          <path d="M0 126 Q100 112 200 124 T400 120 V160 H0Z" fill={p.near} />
          <g fill={p.glow} opacity="0.7">
            <circle cx="136" cy="84" r="2.5" />
            <circle cx="264" cy="78" r="2.5" />
            <circle cx="174" cy="48" r="2" />
            <circle cx="228" cy="50" r="2" />
          </g>
          <Motes color={p.glow} seed={17} n={16} />
        </g>
      );
    case 'chimera':
      return (
        <g>
          {/* Coerthas cavern arch & frosty lightning horizon */}
          <circle cx="200" cy="68" r="76" fill={glow} />
          <path d="M0 116 L70 64 L130 98 L200 56 L270 96 L340 58 L400 108 V160 H0Z" fill={p.far} />
          <path d="M0 160 V28 Q84 22 108 112 Q200 126 292 112 Q316 22 400 28 V160Z" fill={p.near} />
          <path d="M168 62 L188 46 L178 72 L202 58" stroke="#d9a6ff" strokeWidth="2.5" fill="none" opacity="0.85" />
          <Motes color={p.glow} seed={19} n={14} />
        </g>
      );
    case 'world-of-darkness':
      return (
        <g>
          {/* void rift & swirling cloud vortex */}
          <circle cx="200" cy="60" r="82" fill={glow} />
          <ellipse cx="200" cy="60" rx="110" ry="28" fill="none" stroke={p.glow} strokeWidth="2" opacity="0.35" />
          <ellipse cx="200" cy="60" rx="74" ry="18" fill="none" stroke="#ff8cd9" strokeWidth="2" opacity="0.45" />
          <ellipse cx="200" cy="60" rx="34" ry="11" fill="#17071f" stroke={p.glow} strokeWidth="1.5" opacity="0.9" />
          <circle cx="200" cy="60" r="5" fill="#f3d8ff" opacity="0.95" />
          {/* distant drifting void rocks */}
          <path d="M0 116 L54 96 L96 112 L148 92 L200 108 L256 90 L312 110 L358 94 L400 106 V160 H0Z" fill={p.far} />
          {/* obsidian shards & platform */}
          <g fill={p.near}>
            <path d="M46 160 L64 78 L80 160Z" />
            <path d="M90 160 L102 104 L114 160Z" />
            <path d="M318 160 L334 72 L352 160Z" />
            <path d="M286 160 L298 106 L310 160Z" />
            <path d="M0 136 Q110 122 200 132 T400 128 V160 H0Z" />
          </g>
          <Motes color="#e8c2ff" seed={17} n={18} />
        </g>
      );
    case 'void-ark':
      return (
        <g>
          {/* pale moonlit sea of clouds & drifting ark silhouette */}
          <circle cx="290" cy="48" r="76" fill={glow} />
          <circle cx="290" cy="48" r="14" fill="#d8fff2" opacity="0.85" />
          <path d="M0 112 Q65 92 130 106 T260 96 T400 104 V160 H0Z" fill={p.far} />
          {/* ark hull silhouette */}
          <g fill={p.near}>
            <path d="M108 86 L152 104 L268 100 L306 78 L272 88 L156 90 Z" />
            <path d="M188 92 V42 L195 36 L195 92 Z" />
            <path d="M226 90 V50 L232 45 L232 90 Z" />
            <path d="M150 92 Q188 58 232 62 Q210 82 150 92 Z" opacity="0.7" />
            <path d="M0 134 Q90 118 190 130 T400 124 V160 H0Z" />
          </g>
          {/* arcane keel runes */}
          <g stroke={p.glow} strokeWidth="1.5" opacity="0.65" fill="none">
            <path d="M160 95 L260 92" strokeDasharray="6 4" />
            <circle cx="206" cy="94" r="3" fill={p.glow} />
          </g>
          <Motes color={p.glow} seed={19} n={16} />
        </g>
      );
    case 'weeping-city':
      return (
        <g>
          {/* stepped Mhachi pyramid under an arcane sphere */}
          <circle cx="200" cy="46" r="74" fill={glow} />
          <circle cx="200" cy="44" r="11" fill="#fff0c9" opacity="0.92" />
          <ellipse cx="200" cy="44" rx="22" ry="6" fill="none" stroke={p.glow} strokeWidth="1.5" opacity="0.75" />
          <path d="M0 118 L70 104 L130 116 L200 96 L270 114 L340 102 L400 112 V160 H0Z" fill={p.far} />
          <g fill={p.near}>
            {/* stepped pyramid */}
            <path d="M148 134 L164 108 H236 L252 134 Z" />
            <path d="M168 108 L180 86 H220 L232 108 Z" />
            <path d="M184 86 L193 70 H207 L216 86 Z" />
            {/* ruined marsh arches */}
            <path d="M44 160 V106 h14 v54Z M82 160 V114 h12 v46Z M44 106 Q69 92 94 114" stroke={p.near} strokeWidth="5" fill="none" />
            <path d="M0 138 Q100 124 200 134 T400 128 V160 H0Z" />
          </g>
          <Motes color={p.glow} seed={23} n={16} />
        </g>
      );
    case 'dun-scaith':
      return (
        <g>
          <circle cx="90" cy="44" r="60" fill={glow} />
          <circle cx="90" cy="44" r="14" fill="#efe6ff" opacity="0.9" />
          <path d="M0 120 L40 108 L70 116 L110 100 L160 112 L210 96 L260 110 L300 98 L350 112 L400 104 V160 H0Z" fill={p.far} />
          {/* jagged spire fortress */}
          <g fill={p.near}>
            <path d="M200 160 V96 L210 60 L220 96 V160Z" />
            <path d="M230 160 V84 L242 30 L254 84 V160Z" />
            <path d="M264 160 V100 L272 70 L280 100 V160Z" />
            <path d="M182 160 V112 L190 88 L198 112 V160Z" />
            <rect x="176" y="118" width="112" height="42" />
            <path d="M0 140 Q120 124 220 136 T400 132 V160 H0Z" />
          </g>
          <g fill={p.glow} opacity="0.8">
            <rect x="240" y="92" width="4" height="7" />
            <rect x="207" y="104" width="3" height="6" />
          </g>
          <Motes color="#d9ccff" seed={7} n={18} />
        </g>
      );
    case 'alexander':
      return (
        <g>
          {/* brass steamworks & interlocking clockwork rings */}
          <circle cx="200" cy="64" r="78" fill={glow} />
          <g stroke={p.glow} fill="none" opacity="0.4">
            <circle cx="200" cy="70" r="36" strokeWidth="6" strokeDasharray="10 6" />
            <circle cx="200" cy="70" r="24" strokeWidth="2.5" />
            <circle cx="132" cy="86" r="20" strokeWidth="4" strokeDasharray="7 5" />
            <circle cx="270" cy="88" r="18" strokeWidth="4" strokeDasharray="6 5" />
          </g>
          <path d="M0 126 V70 L56 54 L104 82 L152 62 L200 44 L248 62 L296 82 L344 54 L400 70 V126Z" fill={p.far} />
          <g fill={p.near}>
            <rect x="78" y="88" width="16" height="72" />
            <rect x="306" y="88" width="16" height="72" />
            <path d="M0 134 Q100 120 200 132 T400 126 V160 H0Z" />
          </g>
          <Motes color="#ffe29c" seed={29} n={16} />
        </g>
      );
    case 'asphodelos':
      return (
        <g>
          <circle cx="200" cy="70" r="80" fill={glow} />
          <path d="M0 130 L400 130 V160 H0Z" fill={p.near} />
          {/* colonnade gate */}
          <g fill={p.far}>
            <path d="M140 130 V62 Q200 18 260 62 V130 H244 V70 Q200 40 156 70 V130Z" />
            {[60, 90, 300, 330].map((x) => (
              <rect key={x} x={x} y={70} width="12" height="60" />
            ))}
            <rect x="52" y="64" width="72" height="8" />
            <rect x="292" y="64" width="72" height="8" />
          </g>
          <g stroke={p.glow} strokeWidth="2" opacity="0.6" fill="none">
            <path d="M156 70 Q200 40 244 70" />
            <path d="M120 100 q20 10 40 0 q20 -10 40 0" strokeDasharray="4 3" />
            <path d="M240 100 q20 10 40 0" strokeDasharray="4 3" />
          </g>
          <Motes color={p.glow} seed={5} n={10} />
        </g>
      );
    case 'dancing-plague':
      return (
        <g>
          <circle cx="310" cy="40" r="56" fill={glow} />
          <circle cx="310" cy="40" r="13" fill="#e9fdff" opacity="0.85" />
          <g fill={p.far}>
            {[20, 70, 130, 190, 250, 330, 380].map((x, i) => (
              <path key={x} d={`M${x} 160 V${86 + (i % 3) * 10} q-24 -10 -2 -34 q-12 -24 8 -30 q20 6 8 30 q22 24 -2 34 V160Z`} />
            ))}
          </g>
          <path d="M0 132 Q100 118 200 130 T400 126 V160 H0Z" fill={p.near} />
          {/* fae wings */}
          <g fill={p.glow} opacity="0.75">
            {[
              [120, 70],
              [214, 52],
              [268, 92],
              [90, 108],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <path d="M0 0 q-9 -9 -12 0 q3 7 12 0Z M0 0 q9 -9 12 0 q-3 7 -12 0Z" />
              </g>
            ))}
          </g>
          <Motes color={p.glow} seed={11} n={20} />
        </g>
      );
    case 'uwu':
      return (
        <g>
          {/* wind, fire, earth bands */}
          <path d="M0 40 Q100 20 200 44 T400 36" stroke="#7fe0a8" strokeWidth="3" fill="none" opacity="0.5" />
          <path d="M0 58 Q120 36 240 60 T400 52" stroke="#7fe0a8" strokeWidth="2" fill="none" opacity="0.35" />
          <circle cx="200" cy="96" r="70" fill={glow} />
          <path d="M150 160 Q160 110 186 98 Q176 120 196 116 Q194 86 214 72 Q210 104 230 106 Q246 120 250 160Z" fill="#ff8a3d" opacity="0.75" />
          <path d="M0 160 L30 120 L70 132 L110 104 L150 140 L250 140 L290 108 L330 128 L370 112 L400 124 V160Z" fill={p.near} />
          <path d="M200 20 L212 56 L200 92 L188 56Z" fill="#ffe7a1" opacity="0.85" />
          <Motes color="#ffd38a" seed={13} n={12} />
        </g>
      );
    default:
      return <TypeScene theme={theme} p={p} glow={glow} />;
  }
}

function TypeScene({ theme, p, glow }: { theme: ArtTheme; p: Palette; glow: string }) {
  const ground = <path d="M0 130 Q100 116 200 128 T400 124 V160 H0Z" fill={p.near} />;
  switch (theme) {
    case 'type-dungeon':
      return (
        <g>
          <circle cx="200" cy="70" r="70" fill={glow} />
          <g fill={p.far}>
            <path d="M150 130 V80 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 V130Z" />
            <rect x="186" y="104" width="28" height="26" rx="14" fill={p.near} />
          </g>
          {ground}
          <Motes color={p.glow} seed={2} n={10} />
        </g>
      );
    case 'type-trial':
      return (
        <g>
          <ellipse cx="200" cy="128" rx="150" ry="18" fill="none" stroke={p.glow} strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="200" cy="66" r="62" fill={glow} />
          <path d="M200 20 L222 66 L200 112 L178 66Z" fill={p.glow} opacity="0.9" />
          {ground}
          <Motes color={p.glow} seed={4} n={12} />
        </g>
      );
    case 'type-normal-raid':
      return (
        <g>
          <circle cx="200" cy="70" r="70" fill={glow} />
          <g fill={p.far}>
            <path d="M176 130 V50 L200 24 L224 50 V130Z" />
            <rect x="140" y="88" width="26" height="42" />
            <rect x="234" y="88" width="26" height="42" />
          </g>
          {ground}
          <Motes color={p.glow} seed={6} n={10} />
        </g>
      );
    case 'type-alliance-raid':
      return (
        <g>
          <circle cx="200" cy="66" r="72" fill={glow} />
          {[120, 200, 280].map((x, i) => (
            <g key={x} fill={p.far}>
              <rect x={x - 2} y={40} width="4" height="90" />
              <path d={`M${x + 2} 42 h34 l-8 14 l8 14 h-34Z`} opacity={0.7 + i * 0.1} />
            </g>
          ))}
          {ground}
          <Motes color={p.glow} seed={8} n={12} />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="200" cy="72" r="80" fill={glow} />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M200 72 L204 10 L196 10Z"
              fill={p.glow}
              opacity="0.35"
              transform={`rotate(${i * 30} 200 72)`}
            />
          ))}
          <path d="M200 30 L226 72 L200 114 L174 72Z" fill={p.glow} opacity="0.9" />
          {ground}
        </g>
      );
  }
}
