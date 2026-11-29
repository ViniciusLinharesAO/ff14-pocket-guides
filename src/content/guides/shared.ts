import type { DiagramDef } from '../../diagram/types';
import type { Guide, Source } from '../types';

export const ACCESSED = '2026-11-29';

export const wiki = (page: string, supports: string): Source => ({
  title: `Console Games Wiki — ${decodeURIComponent(page).replace(/_/g, ' ')}`,
  url: `https://ffxiv.consolegameswiki.com/wiki/${page}`,
  supports,
  accessed: ACCESSED,
});

export const xivapi: Source = {
  title: 'XIVAPI v2 — Action and Status sheets',
  url: 'https://v2.xivapi.com/api/search?sheets=Action&query=Name~%22Gaoler%27s%20Flail%22&fields=Name',
  supports: 'Exact English spelling of cast and status names (queried per name).',
  accessed: ACCESSED,
};

/**
 * Attach diagrams to mechanics by id (`encounterId/mechanicId` or a unique
 * `mechanicId`). Keeps guide prose readable while every mechanic gets a
 * visual. Throws on unknown ids so typos fail tests immediately.
 */
export function withVisuals(guide: Guide, visuals: Record<string, DiagramDef>): Guide {
  const used = new Set<string>();
  const encounters = guide.encounters.map((e) => ({
    ...e,
    mechanics: e.mechanics.map((m) => {
      const key = visuals[`${e.id}/${m.id}`] ? `${e.id}/${m.id}` : visuals[m.id] ? m.id : undefined;
      if (!key) return m;
      used.add(key);
      return { ...m, diagram: visuals[key] };
    }),
  }));
  const unknown = Object.keys(visuals).filter((k) => !used.has(k));
  if (unknown.length) throw new Error(`withVisuals(${guide.dutyId}): unknown mechanic ids ${unknown.join(', ')}`);
  return { ...guide, encounters };
}
