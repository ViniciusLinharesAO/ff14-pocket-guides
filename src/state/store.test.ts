import { describe, expect, it } from 'vitest';
import {
  defaultState,
  isUnlocked,
  MAX_RECENT,
  pushRecent,
  sanitize,
  setExpansionUnlocked,
  setManyUnlocked,
  setUnlocked,
  toggleFavorite,
} from './store';

describe('sanitize', () => {
  it('returns defaults for junk or unknown versions', () => {
    expect(sanitize(null)).toEqual(defaultState());
    expect(sanitize('x')).toEqual(defaultState());
    expect(sanitize({ version: 99, prefs: { theme: 'light' } })).toEqual(defaultState());
  });

  it('keeps valid values and drops invalid ones', () => {
    const s = sanitize({
      version: 1,
      prefs: { theme: 'light', density: 'tiny', role: 'healer', depth: 'detailed', playback: 'manual', view: 'full' },
      favorites: ['a', 'a', 3, 'b'],
      recent: [{ dutyId: 'x', difficulty: 'normal', at: 1 }, { bad: true }],
      lastBoss: { 'x:normal': 'boss', bad: 4 },
      unlocks: { 'x:normal': true, y: 'yes' },
      unlockBulk: { arr: true },
    });
    expect(s.prefs.theme).toBe('light');
    expect(s.prefs.density).toBe('comfortable');
    expect(s.prefs.role).toBe('healer');
    expect(s.prefs.depth).toBe('detailed');
    expect(s.prefs.playback).toBe('manual');
    expect(s.prefs.view).toBe('full');
    expect(s.favorites).toEqual(['a', 'b']);
    expect(s.recent).toHaveLength(1);
    expect(s.lastBoss).toEqual({ 'x:normal': 'boss' });
    expect(s.unlocks).toEqual({ 'x:normal': true });
    expect(s.unlockBulk).toEqual({ arr: true });
  });

  it('rejects an invalid role', () => {
    expect(sanitize({ version: 1, prefs: { role: 'bard' } }).prefs.role).toBeNull();
  });
});

describe('favorites and history', () => {
  it('toggles favorites', () => {
    let s = toggleFavorite(defaultState(), 'a');
    expect(s.favorites).toEqual(['a']);
    s = toggleFavorite(s, 'a');
    expect(s.favorites).toEqual([]);
  });

  it('moves repeated visits to the front and caps history', () => {
    let s = defaultState();
    for (let i = 0; i < MAX_RECENT + 3; i++) s = pushRecent(s, `d${i}`, 'normal', i);
    expect(s.recent).toHaveLength(MAX_RECENT);
    s = pushRecent(s, 'd5', 'normal', 100);
    expect(s.recent[0]).toEqual({ dutyId: 'd5', difficulty: 'normal', at: 100 });
    expect(s.recent.filter((r) => r.dutyId === 'd5')).toHaveLength(1);
  });
});

describe('unlocks', () => {
  it('defaults to locked', () => {
    expect(isUnlocked(defaultState(), 'a:normal', 'arr')).toBe(false);
  });

  it('applies expansion bulk with individual overrides', () => {
    let s = setExpansionUnlocked(defaultState(), 'arr', true, ['a:normal', 'b:normal']);
    expect(isUnlocked(s, 'a:normal', 'arr')).toBe(true);
    expect(isUnlocked(s, 'z:normal', 'hw')).toBe(false);
    s = setUnlocked(s, 'b:normal', false);
    expect(isUnlocked(s, 'b:normal', 'arr')).toBe(false);
    expect(isUnlocked(s, 'a:normal', 'arr')).toBe(true);
  });

  it('re-applying a bulk choice clears that expansion\'s overrides', () => {
    let s = setUnlocked(defaultState(), 'b:normal', true);
    s = setExpansionUnlocked(s, 'arr', false, ['a:normal', 'b:normal']);
    expect(isUnlocked(s, 'b:normal', 'arr')).toBe(false);
  });

  it('marks an explicit list', () => {
    const s = setManyUnlocked(defaultState(), ['a:normal', 'b:savage'], true);
    expect(s.unlocks).toEqual({ 'a:normal': true, 'b:savage': true });
  });
});
