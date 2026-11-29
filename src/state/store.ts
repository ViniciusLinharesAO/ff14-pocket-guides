import { useSyncExternalStore } from 'react';
import type { Difficulty, Expansion, Role } from '../content/types';

/**
 * Browser-local personal state: preferences, unlocks, favourites, history.
 * Versioned and sanitised on load so stale or corrupted data falls back to
 * defaults instead of breaking the app. Nothing leaves the browser.
 */

export type Theme = 'dark' | 'light' | 'system';
export type Density = 'comfortable' | 'compact';
export type Depth = 'summary' | 'detailed';
export type Playback = 'auto' | 'manual';
export type ViewMode = 'single' | 'full';

export interface Prefs {
  theme: Theme;
  density: Density;
  depth: Depth;
  role: Role | null;
  playback: Playback;
  view: ViewMode;
  language: 'en';
}

export interface RecentEntry {
  dutyId: string;
  difficulty: Difficulty;
  at: number;
}

export interface State {
  version: 1;
  prefs: Prefs;
  favorites: string[];
  recent: RecentEntry[];
  /** Last consulted encounter, keyed by `dutyId:difficulty`. */
  lastBoss: Record<string, string>;
  /** Chosen strategy, keyed by `dutyId:difficulty`. */
  strategy: Record<string, string>;
  /** Bulk unlock defaults per expansion. */
  unlockBulk: Partial<Record<Expansion, boolean>>;
  /** Individual unlock overrides keyed by `dutyId:difficulty`. */
  unlocks: Record<string, boolean>;
}

export const STORAGE_KEY = 'ff14-pocket-guides/v1';
export const MAX_RECENT = 10;

export const defaultPrefs: Prefs = {
  theme: 'dark',
  density: 'comfortable',
  depth: 'summary',
  role: null,
  playback: 'auto',
  view: 'single',
  language: 'en',
};

export function defaultState(): State {
  return {
    version: 1,
    prefs: { ...defaultPrefs },
    favorites: [],
    recent: [],
    lastBoss: {},
    strategy: {},
    unlockBulk: {},
    unlocks: {},
  };
}

const oneOf = <T extends string>(v: unknown, options: readonly T[], fallback: T): T =>
  typeof v === 'string' && (options as readonly string[]).includes(v) ? (v as T) : fallback;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function stringRecord(v: unknown): Record<string, string> {
  if (!isRecord(v)) return {};
  return Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x === 'string')) as Record<string, string>;
}

function boolRecord(v: unknown): Record<string, boolean> {
  if (!isRecord(v)) return {};
  return Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x === 'boolean')) as Record<string, boolean>;
}

/** Parse anything into a valid State. Unknown versions or junk yield defaults. */
export function sanitize(raw: unknown): State {
  const base = defaultState();
  if (!isRecord(raw) || raw.version !== 1) return base;
  const p = isRecord(raw.prefs) ? raw.prefs : {};
  base.prefs = {
    theme: oneOf(p.theme, ['dark', 'light', 'system'] as const, defaultPrefs.theme),
    density: oneOf(p.density, ['comfortable', 'compact'] as const, defaultPrefs.density),
    depth: oneOf(p.depth, ['summary', 'detailed'] as const, defaultPrefs.depth),
    role: p.role === 'tank' || p.role === 'healer' || p.role === 'dps' ? p.role : null,
    playback: oneOf(p.playback, ['auto', 'manual'] as const, defaultPrefs.playback),
    view: oneOf(p.view, ['single', 'full'] as const, defaultPrefs.view),
    language: 'en',
  };
  base.favorites = Array.isArray(raw.favorites)
    ? [...new Set(raw.favorites.filter((x): x is string => typeof x === 'string'))]
    : [];
  base.recent = Array.isArray(raw.recent)
    ? raw.recent
        .filter(
          (r): r is RecentEntry =>
            isRecord(r) && typeof r.dutyId === 'string' && typeof r.difficulty === 'string' && typeof r.at === 'number',
        )
        .slice(0, MAX_RECENT)
    : [];
  base.lastBoss = stringRecord(raw.lastBoss);
  base.strategy = stringRecord(raw.strategy);
  base.unlocks = boolRecord(raw.unlocks);
  base.unlockBulk = boolRecord(raw.unlockBulk) as State['unlockBulk'];
  return base;
}

// ── Pure updates (unit-tested) ──

export function toggleFavorite(s: State, dutyId: string): State {
  const has = s.favorites.includes(dutyId);
  return { ...s, favorites: has ? s.favorites.filter((f) => f !== dutyId) : [dutyId, ...s.favorites] };
}

export function pushRecent(s: State, dutyId: string, difficulty: Difficulty, at = Date.now()): State {
  const rest = s.recent.filter((r) => !(r.dutyId === dutyId && r.difficulty === difficulty));
  return { ...s, recent: [{ dutyId, difficulty, at }, ...rest].slice(0, MAX_RECENT) };
}

export function isUnlocked(s: State, key: string, expansion: Expansion): boolean {
  return s.unlocks[key] ?? s.unlockBulk[expansion] ?? false;
}

export function setUnlocked(s: State, key: string, value: boolean): State {
  return { ...s, unlocks: { ...s.unlocks, [key]: value } };
}

/** Bulk-mark an expansion. Clears that expansion's individual overrides so the bulk choice applies. */
export function setExpansionUnlocked(s: State, expansion: Expansion, value: boolean, keysInExpansion: string[]): State {
  const unlocks = { ...s.unlocks };
  for (const k of keysInExpansion) delete unlocks[k];
  return { ...s, unlockBulk: { ...s.unlockBulk, [expansion]: value }, unlocks };
}

/** Bulk-mark an explicit list (e.g. the current filtered results). */
export function setManyUnlocked(s: State, keys: string[], value: boolean): State {
  const unlocks = { ...s.unlocks };
  for (const k of keys) unlocks[k] = value;
  return { ...s, unlocks };
}

// ── Store ──

function load(): State {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : defaultState();
  } catch {
    return defaultState();
  }
}

let state: State = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable (private mode): keep working in memory
  }
}

export function getState() {
  return state;
}

export function update(fn: (s: State) => State) {
  const next = fn(state);
  if (next === state) return;
  state = next;
  persist();
  listeners.forEach((l) => l());
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  update((s) => (s.prefs[key] === value ? s : { ...s, prefs: { ...s.prefs, [key]: value } }));
}

export function resetState() {
  update(() => defaultState());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

// Keep tabs in sync.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      state = load();
      listeners.forEach((l) => l());
    }
  });
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}
