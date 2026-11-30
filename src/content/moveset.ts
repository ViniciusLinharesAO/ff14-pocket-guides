import type { Guide, Source } from './types';

/**
 * Moveset inventories: the research checklist a guide is measured against.
 *
 * An inventory lists everything the encounter actually does (casts, adds,
 * arena hazards, debuffs, transitions, enrage), built from sources BEFORE the
 * mechanic cards are written. Each entry must point at the mechanic card that
 * teaches it, or carry an explicit reason for having no card. Entries with
 * neither are coverage gaps, and an encounter with gaps cannot claim complete
 * coverage. See .agents/skills/moveset-coverage/SKILL.md.
 */
export type MovesetKind = 'cast' | 'add' | 'arena' | 'debuff' | 'transition' | 'enrage';

export interface MovesetEntry {
  /** Official in-game name, or a short descriptive label when the game shows none. */
  name: string;
  kind: MovesetKind;
  /** One line: what it does. Written from the sources, not from the guide. */
  effect: string;
  /** URLs (from the inventory sources) that document this entry. */
  sources: string[];
  /** Mechanic id in the guide encounter that teaches this entry. */
  covers?: string;
  /** Why this entry deliberately has no card. Not allowed for lethal or wipe entries. */
  omit?: string;
  /** True when failing this entry kills players or wipes the party. Cannot be omitted. */
  lethal?: boolean;
}

export interface EncounterMoveset {
  /** Encounter id in the guide. */
  encounterId: string;
  entries: MovesetEntry[];
}

/**
 * Record of the independent audit of an inventory, done by someone who did not
 * write it, after the inventory and before the cards.
 */
export interface MovesetAudit {
  /** ISO date the audit ran. */
  on: string;
  /** Who audited: agent/model and session, or the maintainer's handle. */
  by: string;
  method: 'subagent' | 'fresh-session' | 'maintainer';
  /** Encounter ids audited. Must include every encounter in the inventory. */
  encounters: string[];
  /** Entries the audit added to the inventory (0 is valid). */
  added: number;
  /** Notes: entries it could not confirm, omissions it questioned. */
  notes?: string;
}

export interface Moveset {
  dutyId: string;
  difficulty: Guide['difficulty'];
  researchedOn: string;
  sources: Source[];
  /**
   * Required when the sources come from fewer than two independent hosts:
   * what could not be cross-checked and why.
   */
  sourceGap?: string;
  encounters: EncounterMoveset[];
  /** Independent audit. Required before any encounter can be labelled complete. */
  audit?: MovesetAudit;
}

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/** Entries that are neither covered by a card nor explicitly omitted. */
export function movesetGaps(m: Moveset): { encounterId: string; entry: MovesetEntry }[] {
  return m.encounters.flatMap((e) => e.entries.filter((x) => !x.covers && !x.omit).map((entry) => ({ encounterId: e.encounterId, entry })));
}

/**
 * Cross-checks guides against their moveset inventories. `legacy` lists guide
 * keys (dutyId:difficulty) written before inventories existed; it may only
 * shrink. Every other guide must have an inventory.
 */
export function validateMovesets(guides: Guide[], movesets: Moveset[], legacy: readonly string[]): string[] {
  const errors: string[] = [];
  const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
  const byKey = new Map<string, Moveset>();
  for (const m of movesets) {
    const key = `${m.dutyId}:${m.difficulty}`;
    if (byKey.has(key)) err(`moveset ${key}`, 'duplicate inventory');
    byKey.set(key, m);
  }
  const guideKeys = new Set(guides.map((g) => `${g.dutyId}:${g.difficulty}`));
  for (const key of byKey.keys()) if (!guideKeys.has(key)) err(`moveset ${key}`, 'has no matching guide');
  for (const key of legacy) {
    if (byKey.has(key)) err(`moveset ${key}`, 'has an inventory now; remove it from the legacy list');
    if (!guideKeys.has(key)) err(`moveset ${key}`, 'legacy entry has no guide; remove it from the legacy list');
  }

  for (const g of guides) {
    const key = `${g.dutyId}:${g.difficulty}`;
    const where = `moveset ${key}`;
    const m = byKey.get(key);
    if (!m) {
      if (!legacy.includes(key)) err(where, 'missing moveset inventory (src/content/movesets/). Inventory every boss before writing cards');
      continue;
    }

    const sourceUrls = new Set(m.sources.map((s) => s.url));
    if (m.sources.length === 0) err(where, 'needs sources');
    for (const s of m.sources) if (!/^https:\/\//.test(s.url)) err(where, `source must be https: ${s.url}`);
    const hosts = new Set(m.sources.map((s) => host(s.url)));
    if (hosts.size < 2 && !m.sourceGap?.trim()) err(where, 'single-host research: add an independent source or explain it in sourceGap');

    const a = m.audit;
    if (a) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(a.on)) err(where, `audit date must be YYYY-MM-DD: ${a.on}`);
      else if (a.on < m.researchedOn) err(where, 'audit predates the inventory research');
      if (!a.by.trim()) err(where, 'audit needs an auditor');
      if (!Number.isInteger(a.added) || a.added < 0) err(where, 'audit added must be a non-negative integer');
      for (const e of m.encounters) {
        if (!a.encounters.includes(e.encounterId)) err(where, `audit does not include encounter ${e.encounterId}`);
      }
    }

    const invEncounters = new Map(m.encounters.map((e) => [e.encounterId, e]));
    for (const id of invEncounters.keys()) {
      if (!g.encounters.some((e) => e.id === id)) err(where, `inventory encounter ${id} is not in the guide`);
    }

    for (const enc of g.encounters) {
      const ew = `${where} › ${enc.id}`;
      const inv = invEncounters.get(enc.id);
      if (!inv) {
        err(ew, 'encounter has no inventory (list its moveset even if no cards exist yet)');
        continue;
      }
      if (inv.entries.length === 0) err(ew, 'inventory is empty');

      const mechIds = new Set(enc.mechanics.map((x) => x.id));
      const covered = new Set<string>();
      const names = new Set<string>();
      let gaps = 0;
      for (const x of inv.entries) {
        const xw = `${ew} › "${x.name}"`;
        if (names.has(x.name.toLowerCase())) err(xw, 'duplicate inventory entry');
        names.add(x.name.toLowerCase());
        if (!x.effect.trim()) err(xw, 'needs an effect description');
        if (x.sources.length === 0) err(xw, 'needs at least one source');
        for (const u of x.sources) if (!sourceUrls.has(u)) err(xw, `cites a URL missing from the inventory sources: ${u}`);
        if (x.covers && x.omit) err(xw, 'has both covers and omit');
        if (x.covers && !mechIds.has(x.covers)) err(xw, `covers unknown mechanic ${x.covers}`);
        if (x.covers) covered.add(x.covers);
        if (x.omit !== undefined && !x.omit.trim()) err(xw, 'omit needs a reason');
        if (x.omit && (x.lethal || x.kind === 'enrage')) err(xw, 'lethal and enrage entries cannot be omitted; give them a card');
        if (!x.covers && !x.omit) gaps++;
      }
      for (const id of mechIds) {
        if (!covered.has(id)) err(ew, `mechanic ${id} is not linked from the inventory (add the entries it teaches)`);
      }
      const claimsComplete = enc.coverage.summary === 'complete' || enc.coverage.detailed === 'complete';
      if (claimsComplete && !a) err(ew, 'claims complete coverage but the inventory has no independent audit record');
      if (gaps > 0) {
        if (enc.coverage.summary === 'complete') err(ew, `claims complete Summary coverage with ${gaps} uncovered inventory entr${gaps === 1 ? 'y' : 'ies'}`);
        if (enc.coverage.detailed === 'complete') err(ew, `claims complete Detailed coverage with ${gaps} uncovered inventory entr${gaps === 1 ? 'y' : 'ies'}`);
      }
    }
  }
  return errors;
}
