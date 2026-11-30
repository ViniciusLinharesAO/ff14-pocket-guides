import type { Moveset } from '../moveset';
import { alexander1Moveset } from './alexander-1';
import { alexander2Moveset } from './alexander-2';
import { alexander3Moveset } from './alexander-3';
import { bowlOfEmbersMoveset } from './bowl-of-embers';
import { chimeraMoveset } from './chimera';
import { howlingEyeMoveset } from './howling-eye';
import { labyrinthOfTheAncientsMoveset } from './labyrinth-of-the-ancients';
import { navelMoveset } from './navel';
import { royalCityOfRabanastreMoveset } from './royal-city-of-rabanastre';
import { syrcusTowerMoveset } from './syrcus-tower';
import { thornmarchMoveset } from './thornmarch';
import { voidArkMoveset } from './void-ark';
import { weepingCityMoveset } from './weeping-city';

/** One inventory per guide (dutyId + difficulty). See .agents/skills/moveset-coverage. */
export const movesets: Moveset[] = [
  alexander1Moveset,
  alexander2Moveset,
  alexander3Moveset,
  thornmarchMoveset,
  chimeraMoveset,
  labyrinthOfTheAncientsMoveset,
  syrcusTowerMoveset,
  voidArkMoveset,
  weepingCityMoveset,
  royalCityOfRabanastreMoveset,
  bowlOfEmbersMoveset,
  howlingEyeMoveset,
  navelMoveset,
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
