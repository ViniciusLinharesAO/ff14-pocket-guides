import { guideIndex } from 'virtual:guide-index';
import { duties, expansions, roulettes } from './catalog';
import { guideLoaders } from './guide-loaders';
import type {
  CoverageLevel,
  Difficulty,
  Duty,
  DutyVariant,
  Encounter,
  EncounterMeta,
  Guide,
  GuideMeta,
  MechanicMeta,
} from './types';

export { duties, expansions, guideIndex, roulettes };

export const variantKey = (dutyId: string, difficulty: Difficulty) => `${dutyId}:${difficulty}`;

const guideMetaMap = new Map(guideIndex.map((g) => [variantKey(g.dutyId, g.difficulty), g]));
const dutyIndex = new Map(duties.map((d) => [d.id, d]));
const guideLoaderMap = new Map(guideLoaders.map((entry) => [variantKey(entry.dutyId, entry.difficulty), entry.load]));
const loadedGuides = new Map<string, Guide>();
const pendingGuides = new Map<string, Promise<Guide | undefined>>();

export function getDuty(id: string): Duty | undefined {
  return dutyIndex.get(id);
}

export function getGuideMeta(dutyId: string, difficulty: Difficulty): GuideMeta | undefined {
  return guideMetaMap.get(variantKey(dutyId, difficulty));
}

export function hasGuide(dutyId: string, difficulty: Difficulty): boolean {
  return guideMetaMap.has(variantKey(dutyId, difficulty));
}

export function getLoadedGuide(dutyId: string, difficulty: Difficulty): Guide | undefined {
  return loadedGuides.get(variantKey(dutyId, difficulty));
}

export function getAllLoadedGuides(): Guide[] | undefined {
  const list: Guide[] = [];
  for (const entry of guideLoaders) {
    const g = loadedGuides.get(variantKey(entry.dutyId, entry.difficulty));
    if (!g) return undefined;
    list.push(g);
  }
  return list;
}

export function loadGuide(dutyId: string, difficulty: Difficulty): Promise<Guide | undefined> {
  const key = variantKey(dutyId, difficulty);
  const cached = loadedGuides.get(key);
  if (cached) return Promise.resolve(cached);
  const pending = pendingGuides.get(key);
  if (pending) return pending;
  const loader = guideLoaderMap.get(key);
  if (!loader) return Promise.resolve(undefined);
  const promise = loader().then(
    (guide) => {
      loadedGuides.set(key, guide);
      pendingGuides.delete(key);
      return guide;
    },
    (err) => {
      pendingGuides.delete(key);
      throw err;
    },
  );
  pendingGuides.set(key, promise);
  return promise;
}

export async function loadAllGuides(): Promise<Guide[]> {
  const loaded = await Promise.all(guideLoaders.map((entry) => loadGuide(entry.dutyId, entry.difficulty)));
  return loaded.filter((g): g is Guide => !!g);
}

export function getVariant(duty: Duty, difficulty?: string): DutyVariant {
  return duty.variants.find((v) => v.difficulty === difficulty) ?? duty.variants[0]!;
}

export interface GuideCoverage {
  level: CoverageLevel;
  /** Encounters with any Summary coverage / total encounters. */
  summary: { covered: number; complete: number; total: number };
  detailed: { covered: number; complete: number; total: number };
}

export function guideCoverage(guide: { encounters: readonly Pick<Encounter, 'coverage'>[] } | undefined): GuideCoverage {
  if (!guide) {
    const empty = { covered: 0, complete: 0, total: 0 };
    return { level: 'none', summary: empty, detailed: empty };
  }
  const count = (key: 'summary' | 'detailed') => ({
    covered: guide.encounters.filter((e) => e.coverage[key] !== 'none').length,
    complete: guide.encounters.filter((e) => e.coverage[key] === 'complete').length,
    total: guide.encounters.length,
  });
  const summary = count('summary');
  const detailed = count('detailed');
  let level: CoverageLevel = 'partial';
  if (summary.covered === 0) level = 'none';
  else if (summary.complete === summary.total && detailed.complete === detailed.total) level = 'complete';
  return { level, summary, detailed };
}

/** Best coverage across all variants of a duty, for catalog badges. */
export function dutyCoverage(duty: Duty): CoverageLevel {
  const levels = duty.variants.map((v) => guideCoverage(getGuideMeta(duty.id, v.difficulty)).level);
  if (levels.includes('complete') && levels.every((l) => l === 'complete')) return 'complete';
  if (levels.some((l) => l !== 'none')) return 'partial';
  return 'none';
}

export function hasAnyGuide(duty: Duty) {
  return duty.variants.some((v) => hasGuide(duty.id, v.difficulty));
}

// ── Search ──

export type SearchHit =
  | { kind: 'duty'; duty: Duty; variant: DutyVariant; score: number }
  | { kind: 'boss'; duty: Duty; variant: DutyVariant; encounter: EncounterMeta; score: number }
  | { kind: 'mechanic'; duty: Duty; variant: DutyVariant; encounter: EncounterMeta; mechanic: MechanicMeta; score: number };

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Score how well `query` matches `text`: prefix > word prefix > substring > initials. 0 = no match. */
export function matchScore(query: string, text: string): number {
  const q = normalize(query);
  const s = normalize(text);
  if (!q) return 0;
  if (s === q) return 100;
  if (s.startsWith(q)) return 80;
  const stripped = s.replace(/^the /, '');
  if (stripped.startsWith(q)) return 75;
  if (s.split(' ').some((w) => w.startsWith(q))) return 60;
  if (s.includes(q)) return 40;
  // all query words appear as word prefixes
  const words = q.split(' ');
  const sw = s.split(' ');
  if (words.length > 1 && words.every((w) => sw.some((x) => x.startsWith(w)))) return 35;
  return 0;
}

export function search(query: string, limit = 30): SearchHit[] {
  const q = query.trim();
  if (q.length < 2) return [];
  const hits: SearchHit[] = [];
  for (const duty of duties) {
    for (const variant of duty.variants) {
      const nameScore = Math.max(
        matchScore(q, variant.name),
        variant.shortName && matchScore(q, variant.shortName) > 0 ? matchScore(q, variant.shortName) + 5 : 0,
      );
      if (nameScore > 0) hits.push({ kind: 'duty', duty, variant, score: nameScore + 20 });
      const guide = getGuideMeta(duty.id, variant.difficulty);
      if (!guide) {
        if (variant === duty.variants[0]) {
          for (const boss of duty.bosses ?? []) {
            const s = matchScore(q, boss);
            if (s > 0) hits.push({ kind: 'duty', duty, variant, score: s + 5 });
          }
        }
        continue;
      }
      for (const encounter of guide.encounters) {
        const bs = matchScore(q, encounter.name);
        if (bs > 0) hits.push({ kind: 'boss', duty, variant, encounter, score: bs + 10 });
        for (const mechanic of encounter.mechanics) {
          const ms = matchScore(q, mechanic.name);
          if (ms > 0) hits.push({ kind: 'mechanic', duty, variant, encounter, mechanic, score: ms });
        }
      }
    }
  }
  hits.sort((a, b) => b.score - a.score);
  // de-duplicate duty hits that came from both name and boss list
  const seen = new Set<string>();
  return hits
    .filter((h) => {
      const key =
        h.kind === 'duty'
          ? `d:${h.duty.id}:${h.variant.difficulty}`
          : h.kind === 'boss'
            ? `b:${h.duty.id}:${h.variant.difficulty}:${h.encounter.id}`
            : `m:${h.duty.id}:${h.variant.difficulty}:${h.encounter.id}:${h.mechanic.id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}
