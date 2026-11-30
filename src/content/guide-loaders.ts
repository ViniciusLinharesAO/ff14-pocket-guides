import type { Difficulty, Guide } from './types';

export interface GuideLoader {
  dutyId: string;
  difficulty: Difficulty;
  load: () => Promise<Guide>;
}

/**
 * Single source of truth for registered guides and their display order.
 * Each entry imports its guide module lazily so the initial bundle only ships
 * the lightweight metadata index.
 */
export const guideLoaders: readonly GuideLoader[] = [
  { dutyId: 'aurum-vale', difficulty: 'normal', load: () => import('./guides/aurum-vale').then((m) => m.aurumVale) },
  { dutyId: 'thornmarch', difficulty: 'hard', load: () => import('./guides/thornmarch').then((m) => m.thornmarch) },
  { dutyId: 'chimera', difficulty: 'normal', load: () => import('./guides/chimera').then((m) => m.chimera) },
  {
    dutyId: 'labyrinth-of-the-ancients',
    difficulty: 'normal',
    load: () => import('./guides/labyrinth-of-the-ancients').then((m) => m.labyrinthOfTheAncients),
  },
  { dutyId: 'syrcus-tower', difficulty: 'normal', load: () => import('./guides/syrcus-tower').then((m) => m.syrcusTower) },
  {
    dutyId: 'world-of-darkness',
    difficulty: 'normal',
    load: () => import('./guides/world-of-darkness').then((m) => m.worldOfDarkness),
  },
  { dutyId: 'void-ark', difficulty: 'normal', load: () => import('./guides/void-ark').then((m) => m.voidArk) },
  { dutyId: 'weeping-city', difficulty: 'normal', load: () => import('./guides/weeping-city').then((m) => m.weepingCity) },
  { dutyId: 'dun-scaith', difficulty: 'normal', load: () => import('./guides/dun-scaith').then((m) => m.dunScaith) },
  {
    dutyId: 'royal-city-of-rabanastre',
    difficulty: 'normal',
    load: () => import('./guides/royal-city-of-rabanastre').then((m) => m.royalCityOfRabanastre),
  },
  { dutyId: 'alexander-1', difficulty: 'normal', load: () => import('./guides/alexander-1').then((m) => m.alexander1) },
  { dutyId: 'alexander-2', difficulty: 'normal', load: () => import('./guides/alexander-2').then((m) => m.alexander2) },
  { dutyId: 'alexander-3', difficulty: 'normal', load: () => import('./guides/alexander-3').then((m) => m.alexander3) },
  { dutyId: 'asphodelos-1', difficulty: 'normal', load: () => import('./guides/asphodelos-1').then((m) => m.p1n) },
  { dutyId: 'asphodelos-1', difficulty: 'savage', load: () => import('./guides/asphodelos-1').then((m) => m.p1s) },
  { dutyId: 'bowl-of-embers', difficulty: 'hard', load: () => import('./guides/bowl-of-embers').then((m) => m.bowlOfEmbers) },
  { dutyId: 'howling-eye', difficulty: 'hard', load: () => import('./guides/howling-eye').then((m) => m.howlingEye) },
  { dutyId: 'navel', difficulty: 'hard', load: () => import('./guides/navel').then((m) => m.navel) },
  { dutyId: 'dancing-plague', difficulty: 'normal', load: () => import('./guides/dancing-plague').then((m) => m.titaniaNormal) },
  { dutyId: 'dancing-plague', difficulty: 'extreme', load: () => import('./guides/dancing-plague').then((m) => m.titaniaEx) },
  { dutyId: 'uwu', difficulty: 'ultimate', load: () => import('./guides/uwu').then((m) => m.uwu) },
];
