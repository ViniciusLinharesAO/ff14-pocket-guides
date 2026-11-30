import { hasGuide, matchScore, variantKey } from './index';
import type { Difficulty, Duty, DutyType, DutyVariant, Expansion, RouletteId } from './types';

export interface CatalogFilters {
  q?: string;
  type?: DutyType;
  expansion?: Expansion;
  difficulty?: Difficulty;
  roulette?: RouletteId;
  minLevel?: number;
  maxLevel?: number;
  withGuide?: boolean;
  unlockedOnly?: boolean;
}

export interface CatalogRow {
  duty: Duty;
  variant: DutyVariant;
  key: string;
}

const typeOrder: DutyType[] = ['dungeon', 'trial', 'normal-raid', 'alliance-raid', 'ultimate'];

/** One row per variant, filtered and ordered by type then level then name. */
export function filterCatalog(
  all: Duty[],
  f: CatalogFilters,
  isUnlocked: (key: string, expansion: Expansion) => boolean,
): CatalogRow[] {
  const rows: CatalogRow[] = [];
  for (const duty of all) {
    if (f.type && duty.type !== f.type) continue;
    if (f.expansion && duty.expansion !== f.expansion) continue;
    for (const variant of duty.variants) {
      const key = variantKey(duty.id, variant.difficulty);
      if (f.difficulty && variant.difficulty !== f.difficulty) continue;
      if (f.roulette && !variant.roulettes.includes(f.roulette)) continue;
      if (f.minLevel !== undefined && variant.level < f.minLevel) continue;
      if (f.maxLevel !== undefined && variant.level > f.maxLevel) continue;
      if (f.withGuide && !hasGuide(duty.id, variant.difficulty)) continue;
      if (f.unlockedOnly && !isUnlocked(key, duty.expansion)) continue;
      if (f.q && f.q.trim().length > 0) {
        const s = Math.max(
          matchScore(f.q, variant.name),
          variant.shortName ? matchScore(f.q, variant.shortName) : 0,
          ...(duty.bosses ?? []).map((b) => matchScore(f.q!, b)),
        );
        if (s === 0) continue;
      }
      rows.push({ duty, variant, key });
    }
  }
  return rows.sort(
    (a, b) =>
      typeOrder.indexOf(a.duty.type) - typeOrder.indexOf(b.duty.type) ||
      a.variant.level - b.variant.level ||
      a.variant.name.localeCompare(b.variant.name),
  );
}

export function filtersFromParams(p: URLSearchParams): CatalogFilters {
  const num = (k: string) => {
    const v = p.get(k);
    if (v === null || v === '') return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  };
  return {
    q: p.get('q') ?? undefined,
    type: (p.get('type') as DutyType) || undefined,
    expansion: (p.get('exp') as Expansion) || undefined,
    difficulty: (p.get('diff') as Difficulty) || undefined,
    minLevel: num('min'),
    maxLevel: num('max'),
    withGuide: p.get('guide') === '1' || undefined,
    unlockedOnly: p.get('unlocked') === '1' || undefined,
  };
}

export function paramsFromFilters(f: CatalogFilters): Record<string, string> {
  const out: Record<string, string> = {};
  if (f.q) out.q = f.q;
  if (f.type) out.type = f.type;
  if (f.expansion) out.exp = f.expansion;
  if (f.difficulty) out.diff = f.difficulty;
  if (f.minLevel !== undefined) out.min = String(f.minLevel);
  if (f.maxLevel !== undefined) out.max = String(f.maxLevel);
  if (f.withGuide) out.guide = '1';
  if (f.unlockedOnly) out.unlocked = '1';
  return out;
}
