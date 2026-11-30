import { duties, expansions, roulettes } from './catalog';
import { aurumVale } from './guides/aurum-vale';
import { bowlOfEmbers } from './guides/bowl-of-embers';
import { chimera } from './guides/chimera';
import { dunScaith } from './guides/dun-scaith';
import { howlingEye } from './guides/howling-eye';
import { labyrinthOfTheAncients } from './guides/labyrinth-of-the-ancients';
import { navel } from './guides/navel';
import { syrcusTower } from './guides/syrcus-tower';
import { thornmarch } from './guides/thornmarch';
import { p1n, p1s } from './guides/asphodelos-1';
import { titaniaEx, titaniaNormal } from './guides/dancing-plague';
import { uwu } from './guides/uwu';
import { voidArk } from './guides/void-ark';
import { weepingCity } from './guides/weeping-city';
import { worldOfDarkness } from './guides/world-of-darkness';
import type { CoverageLevel, Difficulty, Duty, DutyVariant, Encounter, Guide, Mechanic } from './types';

export { duties, expansions, roulettes };

export const guides: Guide[] = [
  aurumVale,
  thornmarch,
  chimera,
  labyrinthOfTheAncients,
  syrcusTower,
  worldOfDarkness,
  voidArk,
  weepingCity,
  dunScaith,
  p1n,
  p1s,
  bowlOfEmbers,
  howlingEye,
  navel,
  titaniaNormal,
  titaniaEx,
  uwu,
];

export const variantKey = (dutyId: string, difficulty: Difficulty) => `${dutyId}:${difficulty}`;

const guideIndex = new Map(guides.map((g) => [variantKey(g.dutyId, g.difficulty), g]));
const dutyIndex = new Map(duties.map((d) => [d.id, d]));

export function getDuty(id: string): Duty | undefined {
  return dutyIndex.get(id);
}

export function getGuide(dutyId: string, difficulty: Difficulty): Guide | undefined {
  return guideIndex.get(variantKey(dutyId, difficulty));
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

export function guideCoverage(guide: Guide | undefined): GuideCoverage {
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
  const levels = duty.variants.map((v) => guideCoverage(getGuide(duty.id, v.difficulty)).level);
  if (levels.includes('complete') && levels.every((l) => l === 'complete')) return 'complete';
  if (levels.some((l) => l !== 'none')) return 'partial';
  return 'none';
}

export function hasAnyGuide(duty: Duty) {
  return duty.variants.some((v) => getGuide(duty.id, v.difficulty));
}

// ── Search ──

export type SearchHit =
  | { kind: 'duty'; duty: Duty; variant: DutyVariant; score: number }
  | { kind: 'boss'; duty: Duty; variant: DutyVariant; encounter: Encounter; score: number }
  | { kind: 'mechanic'; duty: Duty; variant: DutyVariant; encounter: Encounter; mechanic: Mechanic; score: number };

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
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
      const guide = getGuide(duty.id, variant.difficulty);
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
