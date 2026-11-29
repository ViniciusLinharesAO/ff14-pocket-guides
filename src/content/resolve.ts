import type { Encounter, Guide, Mechanic, Role, Severity } from './types';

const severityRank: Record<Severity, number> = { lethal: 0, high: 1, moderate: 2, low: 3 };

/** Apply the active strategy's overrides to a mechanic. */
export function resolveMechanic(m: Mechanic, strategyId: string | undefined): Mechanic {
  const o = strategyId ? m.strategies?.[strategyId] : undefined;
  if (!o) return m;
  return {
    ...m,
    action: o.action ?? m.action,
    roles: o.roles ? { ...m.roles, ...o.roles } : m.roles,
    details: o.details ?? m.details,
    diagram: o.diagram ?? m.diagram,
  };
}

/** Summary: risk-first ordering of summary mechanics. Stable within a severity. */
export function summaryMechanics(enc: Encounter): Mechanic[] {
  return enc.mechanics
    .map((m, i) => ({ m, i }))
    .filter(({ m }) => m.summary)
    .sort((a, b) => severityRank[a.m.severity] - severityRank[b.m.severity] || a.i - b.i)
    .map(({ m }) => m);
}

/** Mechanics not referenced in any phase sequence (shown after the timeline in Detailed). */
export function unsequencedMechanics(enc: Encounter): Mechanic[] {
  const used = new Set<string>();
  for (const p of enc.phases ?? []) for (const s of p.sequence) if ('mechanic' in s) used.add(s.mechanic);
  return enc.mechanics.filter((m) => !used.has(m.id));
}

/** Whether a mechanic carries a cue for this role (used to highlight cards). */
export function hasRoleCue(m: Mechanic, role: Role | null) {
  return !!role && !!m.roles?.[role];
}

export function strategyFor(guide: Guide, chosen: string | undefined) {
  const list = guide.strategies ?? [];
  if (list.length === 0) return undefined;
  return list.find((s) => s.id === chosen) ?? list.find((s) => s.id === guide.defaultStrategy) ?? list[0];
}
