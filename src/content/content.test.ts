import { describe, expect, it } from 'vitest';
import {
  duties,
  getDuty,
  getGuideMeta,
  getLoadedGuide,
  guideCoverage,
  guideIndex,
  loadAllGuides,
  loadGuide,
  roulettes,
  search,
} from './index';
import { validateContent, validateDiagram } from './validate';
import { filterCatalog } from './filter';
import { resolveMechanic, strategyFor, summaryMechanics } from './resolve';
import type { Guide } from './types';

const guides = await loadAllGuides();

describe('content validation', () => {
  it('has no reference, coverage or diagram errors', () => {
    expect(validateContent(duties, roulettes, guides)).toEqual([]);
  });

  it('covers all documented duties', () => {
    const keys = guides.map((g) => `${g.dutyId}:${g.difficulty}`).sort();
    expect(keys).toEqual(
      [
        'alexander-1:normal',
        'alexander-2:normal',
        'alexander-3:normal',
        'asphodelos-1:normal',
        'asphodelos-1:savage',
        'aurum-vale:normal',
        'bowl-of-embers:hard',
        'chimera:normal',
        'dancing-plague:extreme',
        'dancing-plague:normal',
        'dun-scaith:normal',
        'howling-eye:hard',
        'labyrinth-of-the-ancients:normal',
        'navel:hard',
        'ridorana-lighthouse:normal',
        'royal-city-of-rabanastre:normal',
        'syrcus-tower:normal',
        'thornmarch:hard',
        'uwu:ultimate',
        'void-ark:normal',
        'weeping-city:normal',
        'world-of-darkness:normal',
        'hydra:normal',
        'whorleater:hard',
        'battle-on-the-big-bridge:normal',
        'striking-tree:hard',
        'akh-afah-amphitheatre:hard',
        'dragons-neck:normal',
        'chrysalis:normal',
        'battle-in-the-big-keep:normal',
      ].sort(),
    );
  });

  it('gives every documented mechanic a functional diagram', () => {
    const all = guides.flatMap((g) => g.encounters.flatMap((e) => e.mechanics));
    const pending = all.filter((m) => !m.diagram);
    expect(pending).toEqual([]);
  });

  it('keeps review attribution consistent with the registered guide status', () => {
    for (const { validation } of guides) {
      expect(Boolean(validation.reviewedBy)).toBe(validation.status === 'approved');
    }
  });

  it('detects broken references', () => {
    const broken: Guide = {
      dutyId: 'nope',
      difficulty: 'normal',
      encounters: [
        {
          id: 'e',
          name: 'E',
          coverage: { summary: 'complete', detailed: 'partial' },
          mechanics: [{ id: 'm', name: 'M', categories: [], severity: 'lethal', action: 'Do it', summary: false }],
          phases: [{ id: 'p', name: 'P', order: 'fixed', sequence: [{ mechanic: 'missing' }] }],
        },
      ],
      sources: [],
      validation: { status: 'approved', aiAssisted: true, patchVerified: null, researchedOn: '2026-01-01' },
    };
    const errors = validateContent(duties, roulettes, [broken]);
    expect(errors.some((e) => e.includes('unknown duty'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown mechanic missing'))).toBe(true);
    expect(errors.some((e) => e.includes('lethal mechanics must be included'))).toBe(true);
    expect(errors.some((e) => e.includes('without summary mechanics'))).toBe(true);
    expect(errors.some((e) => e.includes('reviewedBy'))).toBe(true);
    expect(errors.some((e) => e.includes('at least one source'))).toBe(true);
  });

  it('detects diagram anchors to missing entities', () => {
    const problems = validateDiagram({
      arena: { shape: 'circle' },
      steps: [{ caption: 'a' }],
      entities: [],
      effects: [{ kind: 'marker', marker: 'stack', on: 'ghost' }],
      alt: 'x',
      keyStep: 3,
    });
    expect(problems).toContain('effect #0 (marker) references unknown entity ghost');
    expect(problems).toContain('keyStep 3 out of range');
  });

  it('requires diagrams to draw the full party composition', () => {
    const def = {
      arena: { shape: 'circle' as const },
      steps: [{ caption: 'a' }],
      entities: [{ kind: 'player' as const, id: 't1', role: 'healer' as const, label: 'T1', pos: [0, 0] as [number, number] }],
      effects: [],
      alt: 'x',
    };
    const light = validateDiagram(def, 4);
    expect(light).toContain('party incomplete, missing H1, D1, D2 (draw the full 4-player party)');
    expect(light).toContain('token T1 must have role tank');
    expect(validateDiagram(def, 24).some((p) => p.includes('missing T2, H1, H2, D1, D2, D3, D4'))).toBe(true);
  });
});

describe('coverage', () => {
  it('reports UWU as partial with uncovered phases', () => {
    const uwu = guides.find((g) => g.dutyId === 'uwu')!;
    const cov = guideCoverage(uwu);
    expect(cov.level).toBe('partial');
    expect(cov.summary.covered).toBe(2);
    expect(cov.summary.total).toBe(5);
  });

  it('reports a missing guide as none', () => {
    expect(guideCoverage(undefined).level).toBe('none');
  });
});

describe('search', () => {
  it('finds duties by name prefix ignoring "The"', () => {
    const hits = search('aurum');
    expect(hits[0]?.kind).toBe('duty');
    expect(hits[0]?.duty.id).toBe('aurum-vale');
  });

  it('finds bosses and mechanics', () => {
    expect(search('titania').some((h) => h.kind === 'boss')).toBe(true);
    const heavy = search('heavy hand');
    expect(heavy.some((h) => h.kind === 'mechanic' && h.mechanic.id === 'heavy-hand')).toBe(true);
  });

  it('finds duties by community short name', () => {
    expect(search('p1s')[0]?.variant.difficulty).toBe('savage');
    expect(search('uwu')[0]?.duty.id).toBe('uwu');
    expect(search('wod')[0]?.duty.id).toBe('world-of-darkness');
    expect(search('va')[0]?.duty.id).toBe('void-ark');
    expect(search('wc')[0]?.duty.id).toBe('weeping-city');
  });

  it('finds Shadow of Mhach duties, bosses, and mechanics', () => {
    expect(search('void ark')[0]?.duty.id).toBe('void-ark');
    expect(search('weeping city')[0]?.duty.id).toBe('weeping-city');
    expect(search('ozma').some((h) => h.kind === 'boss' && h.duty.id === 'weeping-city')).toBe(true);
    expect(search('mega death').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'mega-death')).toBe(true);
  });

  it('finds Thornmarch (Hard) and Dhorme Chimera duties, bosses, and mechanics', () => {
    expect(search('thornmarch')[0]?.duty.id).toBe('thornmarch');
    expect(search('moggle mog').some((h) => h.kind === 'boss' && h.duty.id === 'thornmarch')).toBe(true);
    expect(search('twin pom meteor').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'twin-pom-meteor')).toBe(true);
    expect(search('chimera')[0]?.duty.id).toBe('chimera');
    expect(search('dhorme').some((h) => h.kind === 'boss' && h.duty.id === 'chimera')).toBe(true);
    expect(search("ram's voice").some((h) => h.kind === 'mechanic' && h.mechanic.id === 'rams-voice')).toBe(true);
  });

  it('finds Alexander Gordias A1–A3 duties, bosses, and mechanics', () => {
    expect(search('a1n')[0]?.duty.id).toBe('alexander-1');
    expect(search('a2n')[0]?.duty.id).toBe('alexander-2');
    expect(search('a3n')[0]?.duty.id).toBe('alexander-3');
    expect(search('oppressor').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-1')).toBe(true);
    expect(search('living liquid').some((h) => h.kind === 'boss' && h.duty.id === 'alexander-3')).toBe(true);
    expect(search('ferrofluid').some((h) => h.kind === 'mechanic' && h.mechanic.id === 'ferrofluid')).toBe(true);
  });

  it('includes catalog-only duties', () => {
    expect(search('sastasha')[0]?.duty.id).toBe('sastasha');
  });

  it('does not match duties by short name unless it matches', () => {
    expect(search('shack').every((h) => h.kind === 'mechanic')).toBe(true);
  });

  it('ignores very short queries', () => {
    expect(search('a')).toEqual([]);
  });
});

describe('catalog filter', () => {
  const none = () => false;
  it('filters by roulette', () => {
    const rows = filterCatalog(duties, { roulette: 'trials' }, none);
    expect(rows.every((r) => r.variant.roulettes.includes('trials'))).toBe(true);
    expect(rows.some((r) => r.duty.id === 'dancing-plague' && r.variant.difficulty === 'normal')).toBe(true);
    expect(rows.some((r) => r.variant.difficulty === 'extreme')).toBe(false);
  });

  it('lists the level 50 primal guides in Trials and their four-player versions in Leveling', () => {
    const primalIds = ['bowl-of-embers', 'howling-eye', 'navel'];
    const trials = filterCatalog(duties, { roulette: 'trials', withGuide: true }, none)
      .filter((row) => primalIds.includes(row.duty.id));
    const leveling = filterCatalog(duties, { roulette: 'leveling' }, none)
      .filter((row) => primalIds.includes(row.duty.id));

    expect(trials.map(({ key }) => key)).toEqual(primalIds.map((id) => `${id}:hard`));
    expect(trials.every(({ variant }) => variant.level === 50 && variant.partySize === 8)).toBe(true);
    expect(leveling.map(({ key }) => key).sort()).toEqual(primalIds.map((id) => `${id}:normal`));
    expect(leveling.every(({ variant }) => variant.partySize === 4)).toBe(true);
  });

  it('filters by level range and guide availability', () => {
    const rows = filterCatalog(duties, { minLevel: 40, maxLevel: 50, withGuide: true }, none);
    expect(rows.map((r) => r.duty.id)).toEqual([
      'aurum-vale', 'chimera', 'hydra', 'battle-in-the-big-keep', 'battle-on-the-big-bridge',
      'akh-afah-amphitheatre', 'bowl-of-embers', 'chrysalis', 'dragons-neck', 'howling-eye',
      'navel', 'striking-tree', 'whorleater', 'thornmarch',
      'syrcus-tower', 'labyrinth-of-the-ancients', 'world-of-darkness',
    ]);
  });

  it('has a level 50 guide for each A Realm Reborn trial in Trials roulette', () => {
    const arrTrials = filterCatalog(duties, { roulette: 'trials' }, none)
      .filter(({ duty }) => duty.expansion === 'arr');

    expect(arrTrials).toHaveLength(13);
    expect(arrTrials.every(({ duty, variant }) =>
      variant.level === 50 && variant.partySize === 8 && getGuideMeta(duty.id, variant.difficulty),
    )).toBe(true);
  });

  it('lists the Alexander Gordias normal raid guides in Normal Raids', () => {
    const rows = filterCatalog(duties, { roulette: 'normal-raids', withGuide: true }, none).filter((r) =>
      r.duty.id.startsWith('alexander-'),
    );
    expect(rows.map((r) => r.key).sort()).toEqual(['alexander-1:normal', 'alexander-2:normal', 'alexander-3:normal']);
    expect(rows.every((r) => r.variant.level === 60 && r.variant.partySize === 8)).toBe(true);
  });

  it('filters to unlocked duties only', () => {
    const rows = filterCatalog(duties, { unlockedOnly: true }, (key) => key === 'dun-scaith:normal');
    expect(rows.map((r) => r.key)).toEqual(['dun-scaith:normal']);
  });
});

describe('strategy and summary resolution', () => {
  const ex = guides.find((g) => g.dutyId === 'dancing-plague' && g.difficulty === 'extreme')!;

  it('falls back to the default strategy', () => {
    expect(strategyFor(ex, undefined)?.id).toBe('synced');
    expect(strategyFor(ex, 'bogus')?.id).toBe('synced');
  });

  it('applies strategy overrides without losing other roles', () => {
    const m = ex.encounters[0]!.mechanics.find((x) => x.id === 'thunder-rune')!;
    const synced = resolveMechanic(m, 'synced');
    const unsynced = resolveMechanic(m, 'unsynced');
    expect(synced.action).toBe(m.action);
    expect(unsynced.action).not.toBe(m.action);
    expect(unsynced.roles?.healer).toBeDefined();
  });

  it('orders summary mechanics by risk', () => {
    const enc = getDuty('aurum-vale') && guides.find((g) => g.dutyId === 'aurum-vale')!.encounters[0]!;
    const order = summaryMechanics(enc!).map((m) => m.severity);
    const rank = { lethal: 0, high: 1, moderate: 2, low: 3 } as const;
    expect([...order].sort((a, b) => rank[a] - rank[b])).toEqual(order);
  });
});

describe('lazy guide loading & index', () => {
  it('keeps guideIndex in sync with loaded guides', () => {
    const expected = guides.map((g) => ({
      dutyId: g.dutyId,
      difficulty: g.difficulty,
      validationStatus: g.validation.status,
      encounters: g.encounters.map((e) => ({
        id: e.id,
        name: e.name,
        coverage: e.coverage,
        mechanics: e.mechanics.map((m) => ({ id: m.id, name: m.name })),
      })),
    }));
    expect(guideIndex).toEqual(expected);
  });

  it('computes identical coverage from GuideMeta and full Guide', () => {
    for (const g of guides) {
      expect(guideCoverage(getGuideMeta(g.dutyId, g.difficulty))).toEqual(guideCoverage(g));
    }
  });

  it('loads individual guides on demand and returns undefined for catalog-only duties', async () => {
    const loaded = await loadGuide('aurum-vale', 'normal');
    expect(loaded?.dutyId).toBe('aurum-vale');
    expect(getLoadedGuide('aurum-vale', 'normal')).toBe(loaded);
    await expect(loadGuide('sastasha', 'normal')).resolves.toBeUndefined();
  });
});
