import { describe, expect, it } from 'vitest';
import { angleTo, atStep, atStepVec, entityPos, lerpAngle, polar, stepStartTime, timeToStep } from './geometry';
import type { DiagramDef, Entity } from './types';
import { parseHash, href } from '../router';

const def: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'a', duration: 1000 }, { caption: 'b', duration: 2000 }],
  entities: [],
  effects: [],
  alt: 'x',
};

describe('per-step values', () => {
  it('holds the last value beyond the array', () => {
    expect(atStep([1, 2], 5)).toBe(2);
    expect(atStep(7, 3)).toBe(7);
  });

  it('distinguishes a single Vec from a list of Vecs', () => {
    expect(atStepVec([3, 4], 1)).toEqual([3, 4]);
    expect(atStepVec([[0, 0], [5, 5]], 1)).toEqual([5, 5]);
  });

  it('treats a two-number facing list as per-step, not a Vec', () => {
    expect(atStep<number>([0, 90], 1)).toBe(90);
  });
});

describe('timeline', () => {
  it('maps elapsed time to step and progress, looping', () => {
    expect(timeToStep(def, 500)).toEqual({ step: 0, progress: 0.5 });
    expect(timeToStep(def, 2000)).toEqual({ step: 1, progress: 0.5 });
    expect(timeToStep(def, 3500)).toEqual({ step: 0, progress: 0.5 });
    expect(stepStartTime(def, 1)).toBe(1000);
  });

  it('interpolates entity movement and settles at the target', () => {
    const e: Entity = { kind: 'player', id: 'p', role: 'dps', pos: [[0, 0], [10, 0]] };
    expect(entityPos(e, 0, 0.5)).toEqual([0, 0]);
    expect(entityPos(e, 1, 1)).toEqual([10, 0]);
    const mid = entityPos(e, 1, 0.2)[0];
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(10);
  });
});

describe('angles', () => {
  it('uses compass angles (0 = north, clockwise)', () => {
    const [x, y] = polar(90, 10);
    expect(x).toBeCloseTo(10);
    expect(y).toBeCloseTo(0);
    expect(angleTo([0, 0], [0, -5])).toBeCloseTo(0);
    expect(angleTo([0, 0], [5, 0])).toBeCloseTo(90);
  });

  it('interpolates the short way round', () => {
    expect(lerpAngle(350, 10, 0.5)).toBeCloseTo(360);
  });
});

describe('router', () => {
  it('parses duty routes with optional parts and mechanic param', () => {
    expect(parseHash('#/duty/uwu/ultimate/garuda?m=mistral-song')).toEqual({
      name: 'duty',
      id: 'uwu',
      difficulty: 'ultimate',
      encounter: 'garuda',
      mechanic: 'mistral-song',
    });
    expect(parseHash('')).toEqual({ name: 'home' });
    expect(parseHash('#/nowhere').name).toBe('not-found');
  });

  it('round-trips hrefs', () => {
    expect(parseHash(href.duty('aurum-vale', 'normal'))).toMatchObject({ name: 'duty', id: 'aurum-vale', difficulty: 'normal' });
    const c = parseHash(href.catalog({ type: 'trial' }));
    expect(c.name === 'catalog' && c.params.get('type')).toBe('trial');
  });
});
