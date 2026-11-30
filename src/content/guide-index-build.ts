import { guideLoaders } from './guide-loaders';
import type { Guide, GuideMeta } from './types';

/** Project a full guide into the lightweight metadata shipped in the initial bundle. */
export function toGuideMeta(g: Guide): GuideMeta {
  return {
    dutyId: g.dutyId,
    difficulty: g.difficulty,
    validationStatus: g.validation.status,
    encounters: g.encounters.map((e) => ({
      id: e.id,
      name: e.name,
      coverage: e.coverage,
      mechanics: e.mechanics.map((m) => ({ id: m.id, name: m.name })),
    })),
  };
}

/**
 * Build-time guide metadata index. Loaded via Vite's runnerImport inside the
 * virtual:guide-index plugin; never imported by runtime browser code.
 */
export const guideIndex: GuideMeta[] = await Promise.all(
  guideLoaders.map(async (entry) => {
    const guide = await entry.load();
    if (guide.dutyId !== entry.dutyId || guide.difficulty !== entry.difficulty) {
      throw new Error(
        `Guide loader mismatch: expected ${entry.dutyId}:${entry.difficulty}, got ${guide.dutyId}:${guide.difficulty}`,
      );
    }
    return toGuideMeta(guide);
  }),
);
