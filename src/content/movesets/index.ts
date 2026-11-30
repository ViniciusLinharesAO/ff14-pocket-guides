import type { Moveset } from '../moveset';
import { chimeraMoveset } from './chimera';
import { labyrinthOfTheAncientsMoveset } from './labyrinth-of-the-ancients';
import { syrcusTowerMoveset } from './syrcus-tower';
import { thornmarchMoveset } from './thornmarch';
import { voidArkMoveset } from './void-ark';
import { weepingCityMoveset } from './weeping-city';

/** One inventory per guide (dutyId + difficulty). See .agents/skills/moveset-coverage. */
export const movesets: Moveset[] = [
  thornmarchMoveset,
  chimeraMoveset,
  labyrinthOfTheAncientsMoveset,
  syrcusTowerMoveset,
  voidArkMoveset,
  weepingCityMoveset,
];

/**
 * Guides written before moveset inventories existed. This list may only
 * shrink: add an inventory and remove the key. Never add a new guide here.
 */
export const LEGACY_GUIDES_WITHOUT_MOVESET: readonly string[] = [
  'asphodelos-1:normal',
  'asphodelos-1:savage',
  'aurum-vale:normal',
  'dancing-plague:extreme',
  'dancing-plague:normal',
  'dun-scaith:normal',
  'uwu:ultimate',
  'world-of-darkness:normal',
];
