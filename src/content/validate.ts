import { customOverlays } from '../diagram/custom';
import { isVec } from '../diagram/geometry';
import type { Anchor, DiagramDef, PerStep } from '../diagram/types';
import type { Duty, Guide, Roulette } from './types';

/**
 * Content validation: references, coverage claims and diagram integrity.
 * Returns human-readable problems; an empty array means valid. Run in CI via
 * Vitest (src/content/content.test.ts).
 */
export function validateContent(duties: Duty[], roulettes: Roulette[], guides: Guide[]): string[] {
  const errors: string[] = [];
  const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
  const rouletteIds = new Set(roulettes.map((r) => r.id));

  const dutyIds = new Set<string>();
  for (const d of duties) {
    if (dutyIds.has(d.id)) err(`duty ${d.id}`, 'duplicate id');
    dutyIds.add(d.id);
    if (!/^[a-z0-9-]+$/.test(d.id)) err(`duty ${d.id}`, 'id must be kebab-case');
    if (d.variants.length === 0) err(`duty ${d.id}`, 'has no variants');
    const diffs = new Set<string>();
    for (const v of d.variants) {
      if (diffs.has(v.difficulty)) err(`duty ${d.id}`, `duplicate difficulty ${v.difficulty}`);
      diffs.add(v.difficulty);
      for (const r of v.roulettes) if (!rouletteIds.has(r)) err(`duty ${d.id}`, `unknown roulette ${r}`);
      if (v.level < 1 || v.level > 100) err(`duty ${d.id}`, `implausible level ${v.level}`);
    }
  }

  const guideKeys = new Set<string>();
  for (const g of guides) {
    const where = `guide ${g.dutyId}:${g.difficulty}`;
    const duty = duties.find((d) => d.id === g.dutyId);
    if (!duty) err(where, 'references unknown duty');
    else if (!duty.variants.some((v) => v.difficulty === g.difficulty)) err(where, 'references unknown difficulty');
    const key = `${g.dutyId}:${g.difficulty}`;
    if (guideKeys.has(key)) err(where, 'duplicate guide for variant');
    guideKeys.add(key);

    if (g.sources.length === 0) err(where, 'needs at least one source');
    for (const s of g.sources) if (!/^https:\/\//.test(s.url)) err(where, `source must be https: ${s.url}`);
    if (g.validation.status === 'approved' && !g.validation.reviewedBy) err(where, 'approved guides need reviewedBy');

    const partySize = duty?.variants.find((v) => v.difficulty === g.difficulty)?.partySize;
    const strategyIds = new Set((g.strategies ?? []).map((s) => s.id));
    if (g.defaultStrategy && !strategyIds.has(g.defaultStrategy)) err(where, `unknown default strategy ${g.defaultStrategy}`);

    const encIds = new Set<string>();
    for (const e of g.encounters) {
      const ew = `${where} › ${e.id}`;
      if (encIds.has(e.id)) err(ew, 'duplicate encounter id');
      encIds.add(e.id);
      const mechIds = new Set<string>();
      for (const m of e.mechanics) {
        const mw = `${ew} › ${m.id}`;
        if (mechIds.has(m.id)) err(mw, 'duplicate mechanic id');
        mechIds.add(m.id);
        if (!m.action.trim()) err(mw, 'missing essential action');
        if (!m.diagram && !m.visualPending?.trim()) err(mw, 'needs a functional diagram (or an explicit visualPending reason)');
        if (m.diagram && m.visualPending) err(mw, 'has both a diagram and visualPending');
        if (m.severity === 'lethal' && !m.summary) {
          // Enrage casts are informational; everything else lethal must be in Summary.
          if (!m.categories.includes('enrage')) err(mw, 'lethal mechanics must be included in Summary');
        }
        for (const sid of Object.keys(m.strategies ?? {})) {
          if (!strategyIds.has(sid)) err(mw, `override for unknown strategy ${sid}`);
        }
        if (m.diagram) for (const p of validateDiagram(m.diagram, partySize)) err(mw, `diagram: ${p}`);
        for (const o of Object.values(m.strategies ?? {})) {
          if (o.diagram) for (const p of validateDiagram(o.diagram, partySize)) err(mw, `strategy diagram: ${p}`);
        }
      }

      const hasSummary = e.mechanics.some((m) => m.summary);
      if (e.coverage.summary === 'none' && e.mechanics.length > 0) err(ew, 'claims no Summary coverage but has mechanics');
      if (e.coverage.summary !== 'none' && !hasSummary) err(ew, 'claims Summary coverage without summary mechanics');
      if (e.coverage.detailed !== 'none' && !(e.phases && e.phases.length > 0)) err(ew, 'claims Detailed coverage without phases');
      if (e.coverage.detailed !== 'none' && e.coverage.summary === 'none') err(ew, 'Detailed coverage without Summary');
      for (const p of e.phases ?? []) {
        for (const item of p.sequence) {
          if ('mechanic' in item && !mechIds.has(item.mechanic)) err(`${ew} › phase ${p.id}`, `unknown mechanic ${item.mechanic}`);
        }
      }
    }
  }
  return errors;
}

function perStepLength<T>(v: PerStep<T> | undefined, vec = false): number {
  if (v === undefined) return 0;
  if (vec) return isVec(v) ? 1 : (v as unknown[]).length;
  return Array.isArray(v) ? v.length : 1;
}

/**
 * Player tokens every diagram must draw: the duty's full composition, so no
 * diagram shows a lone token. Alliance raids draw one 8-player party.
 */
export function expectedParty(partySize: 4 | 8 | 24): string[] {
  return partySize === 4 ? ['T1', 'H1', 'D1', 'D2'] : ['T1', 'T2', 'H1', 'H2', 'D1', 'D2', 'D3', 'D4'];
}

const ROLE_OF: Record<string, string> = { T: 'tank', H: 'healer', D: 'dps' };

export function validateDiagram(d: DiagramDef, partySize?: 4 | 8 | 24): string[] {
  const out: string[] = [];
  const n = d.steps.length;
  if (partySize) {
    const want = expectedParty(partySize);
    const tokens = d.entities.filter((e) => e.kind === 'player');
    const have = tokens.map((p) => p.label ?? '?');
    const missing = want.filter((l) => !have.includes(l));
    const extra = have.filter((l) => !want.includes(l));
    if (missing.length) out.push(`party incomplete, missing ${missing.join(', ')} (draw the full ${want.length}-player party)`);
    if (extra.length) out.push(`unexpected player tokens ${extra.join(', ')}`);
    for (const p of tokens) {
      const role = ROLE_OF[(p.label ?? '')[0] ?? ''];
      if (role && p.role !== role) out.push(`token ${p.label} must have role ${role}`);
    }
  }
  if (n === 0) out.push('needs at least one step');
  if (!d.alt.trim()) out.push('needs alt text');
  if (d.keyStep !== undefined && (d.keyStep < 0 || d.keyStep >= n)) out.push(`keyStep ${d.keyStep} out of range`);
  if (d.custom && !customOverlays[d.custom.id]) out.push(`unknown custom overlay ${d.custom.id}`);
  const ids = new Set<string>();
  for (const e of d.entities) {
    if (ids.has(e.id)) out.push(`duplicate entity ${e.id}`);
    ids.add(e.id);
    if (perStepLength(e.pos, true) > n) out.push(`entity ${e.id} has more positions than steps`);
    if (e.steps && (e.steps[0] < 0 || e.steps[1] >= n || e.steps[0] > e.steps[1])) out.push(`entity ${e.id} bad step range`);
  }
  const checkAnchor = (a: Anchor, what: string) => {
    if (typeof a === 'string' && !ids.has(a)) out.push(`${what} references unknown entity ${a}`);
  };
  d.effects.forEach((f, i) => {
    const what = `effect #${i} (${f.kind})`;
    if (f.steps && (f.steps[0] < 0 || f.steps[1] >= n || f.steps[0] > f.steps[1])) out.push(`${what} bad step range`);
    if (f.resolve !== undefined && (f.resolve < 0 || f.resolve >= n)) out.push(`${what} resolve out of range`);
    switch (f.kind) {
      case 'circle':
      case 'donut':
      case 'tower':
      case 'puddle':
      case 'knockback':
      case 'half':
        checkAnchor(f.at, what);
        break;
      case 'cone':
        checkAnchor(f.at, what);
        if (typeof f.dir === 'string') checkAnchor(f.dir, what);
        break;
      case 'line':
        checkAnchor(f.from, what);
        if (typeof f.dir === 'string') checkAnchor(f.dir, what);
        break;
      case 'marker':
        checkAnchor(f.on, what);
        break;
      case 'tether':
        checkAnchor(f.from, what);
        checkAnchor(f.to, what);
        break;
      case 'wedge':
        if (!d.arena.wedges) out.push(`${what} needs arena wedges`);
        break;
      case 'cell':
        if (!d.arena.grid) out.push(`${what} needs arena grid`);
        break;
    }
  });
  return out;
}
