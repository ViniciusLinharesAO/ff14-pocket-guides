import { describe, expect, it } from 'vitest';
import { loadAllGuides } from './index';
import { movesetGaps, validateMovesets, type Moveset } from './moveset';
import { LEGACY_GUIDES_WITHOUT_MOVESET, movesets } from './movesets';
import type { Guide } from './types';

const guides = await loadAllGuides();

describe('moveset coverage', () => {
  it('every guide matches its moveset inventory', () => {
    expect(validateMovesets(guides, movesets, LEGACY_GUIDES_WITHOUT_MOVESET)).toEqual([]);
  });

  it('keeps the legacy list frozen (it may only shrink)', () => {
    expect(LEGACY_GUIDES_WITHOUT_MOVESET.length).toBeLessThanOrEqual(8);
  });

  const guide = (coverage: Guide['encounters'][number]['coverage']): Guide => ({
    dutyId: 'd',
    difficulty: 'normal',
    encounters: [{
      id: 'boss', name: 'Boss', coverage,
      mechanics: [
        { id: 'a', name: 'A', categories: [], severity: 'high', action: 'Do A', summary: true },
        { id: 'orphan', name: 'Orphan', categories: [], severity: 'low', action: 'Do B', summary: true },
      ],
    }],
    sources: [],
    validation: { status: 'pending-review', aiAssisted: true, patchVerified: null, researchedOn: '2026-01-01' },
  });
  const src = 'https://example.com/a';
  const inv: Moveset = {
    dutyId: 'd', difficulty: 'normal', researchedOn: '2026-01-01',
    sources: [{ title: 'S', url: src, supports: 'x', accessed: '2026-01-01' }],
    encounters: [{
      encounterId: 'boss',
      entries: [
        { name: 'A', kind: 'cast', effect: 'a', sources: [src], covers: 'a' },
        { name: 'Gap', kind: 'cast', effect: 'g', sources: [src] },
        { name: 'Wipe', kind: 'cast', effect: 'w', sources: [src], omit: 'rare', lethal: true },
        { name: 'Ghost', kind: 'add', effect: 'x', sources: [src], covers: 'missing' },
      ],
    }],
  };

  it('rejects complete coverage claims with gaps, orphan cards, bad links and omitted wipes', () => {
    const errors = validateMovesets([guide({ summary: 'complete', detailed: 'none' })], [inv], []);
    const has = (s: string) => errors.some((e) => e.includes(s));
    expect(has('claims complete Summary coverage with 1 uncovered')).toBe(true);
    expect(has('mechanic orphan is not linked')).toBe(true);
    expect(has('covers unknown mechanic missing')).toBe(true);
    expect(has('lethal and enrage entries cannot be omitted')).toBe(true);
    expect(has('single-host research')).toBe(true);
  });

  it('requires an inventory for any guide not in the legacy list', () => {
    const errors = validateMovesets([guide({ summary: 'partial', detailed: 'none' })], [], []);
    expect(errors.some((e) => e.includes('missing moveset inventory'))).toBe(true);
  });

  it('requires a complete independent audit before any complete label', () => {
    const full: Moveset = { ...inv, sourceGap: 'test', encounters: [{ encounterId: 'boss', entries: [
      { name: 'A', kind: 'cast', effect: 'a', sources: [src], covers: 'a' },
      { name: 'B', kind: 'cast', effect: 'b', sources: [src], covers: 'orphan' },
    ] }] };
    const done = guide({ summary: 'complete', detailed: 'none' });
    expect(validateMovesets([done], [full], []).some((e) => e.includes('no independent audit record'))).toBe(true);
    const audit = { on: '2026-01-02', by: 'moveset-auditor', method: 'subagent' as const, encounters: ['boss'], added: 2 };
    expect(validateMovesets([done], [{ ...full, audit }], [])).toEqual([]);
    const partial = validateMovesets([done], [{ ...full, audit: { ...audit, on: '2025-12-31', encounters: [] } }], []);
    expect(partial.some((e) => e.includes('predates'))).toBe(true);
    expect(partial.some((e) => e.includes('does not include encounter boss'))).toBe(true);
  });

  it('allows gaps when coverage is honestly partial', () => {
    const ok: Moveset = { ...inv, sourceGap: 'test', encounters: [{ encounterId: 'boss', entries: [
      { name: 'A', kind: 'cast', effect: 'a', sources: [src], covers: 'a' },
      { name: 'B', kind: 'cast', effect: 'b', sources: [src], covers: 'orphan' },
      { name: 'Gap', kind: 'cast', effect: 'g', sources: [src] },
    ] }] };
    expect(validateMovesets([guide({ summary: 'partial', detailed: 'none' })], [ok], [])).toEqual([]);
    expect(movesetGaps(ok).map((g) => g.entry.name)).toEqual(['Gap']);
  });
});
