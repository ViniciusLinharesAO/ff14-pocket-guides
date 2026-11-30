import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Navel_(Hard)';
const SET = 'https://eu.finalfantasyxiv.com/lodestone/character/2056782/blog/169530/';
const MO = 'https://eu.finalfantasyxiv.com/lodestone/freecompany/9234490298434869227/forum/95090/';
const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/349d6ca4465/';
const DATA = 'https://ffxivguide.akurosia.org/arr/the-navel-hard.html';
const THONKY = 'https://www.thonky.com/final-fantasy-xiv/duties/the-navel-hard';
const FIRST = 'https://dimensionaldeath.com/index.php?page=TitanHM';
const researchedOn = '2026-11-30';

export const navelMoveset: Moveset = {
  dutyId: 'navel',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — The Navel (Hard)', url: CW, supports: 'Named moves, platform behavior, Gaols, sequence and practical responses.', accessed: researchedOn },
    { title: 'The Lodestone — Setrien Nuen’s Titan Hard progression notes', url: SET, supports: 'Firsthand phase sequence, bomb patterns, cleanse and Heart check.', accessed: researchedOn },
    { title: 'The Lodestone — Mount Olympus Titan Hard strategy', url: MO, supports: 'Firsthand account of three bomb layouts, Gaols and the final rotation.', accessed: researchedOn },
    { title: 'The Lodestone — The Navel (Hard)', url: LOD, supports: 'Official duty name, entry level and party size.', accessed: researchedOn },
    { title: 'Akurōsia — Titan Hard combat data', url: DATA, supports: 'Titan, boulder and Gaol action names and targeting.', accessed: researchedOn },
    { title: 'Thonky — The Navel (Hard)', url: THONKY, supports: 'Gaol behavior, the shrinking arena, and handling each bomb pattern.', accessed: researchedOn },
    { title: 'Dimensional Death — Titan Hard', url: FIRST, supports: 'Firsthand observations of safe positioning during Geocrush and Heart-phase Gaols.', accessed: researchedOn },
  ],
  sourceGap: 'Thonky describes Granite Sepulchre as a hit on the captive, while the Hard combat data does not establish damage for that action. Break the Gaol promptly when either case is possible.',
  audit: {
    on: researchedOn, by: 'Codex subagent arr_moveset_audit', method: 'subagent',
    encounters: ['titan'], added: 6,
    notes: 'Added Auto-attack, Bury, Burst, Fetters, Heart of the Mountain and Granite Sepulchre. Corrected Rock Buster to a frontal hit and cross-checked the three bomb layouts.',
  },
  encounters: [{
    encounterId: 'titan',
    entries: [
      { name: 'Rock Buster', kind: 'cast', effect: 'An immediate frontal hit aimed at the main tank. It can also hit anyone standing in front.', sources: [CW, MO, DATA], covers: 'rock-buster' },
      { name: 'Landslide', kind: 'cast', effect: 'A line aimed at a player knocks anyone caught in it away, potentially off the platform.', sources: [CW, SET, MO], lethal: true, covers: 'landslide' },
      { name: 'Tumult', kind: 'cast', effect: 'Repeated unavoidable party-wide stomps, with longer strings later in the fight.', sources: [CW, SET, MO], covers: 'tumult' },
      { name: 'Geocrush', kind: 'cast', effect: 'Titan leaps and lands in the center. Damage falls with distance and the marked perimeter breaks away.', sources: [CW, SET, MO], lethal: true, covers: 'geocrush' },
      { name: 'Shrinking platform', kind: 'arena', effect: 'Successive jumps break away the outer rim. Falling from the ledge is lethal.', sources: [CW, SET, MO], lethal: true, covers: 'geocrush' },
      { name: 'Weight of the Land', kind: 'cast', effect: 'Circular sand hazards appear under multiple players and detonate after a delay.', sources: [CW, SET, MO], covers: 'weight-of-the-land' },
      { name: 'Bomb Boulder', kind: 'add', effect: 'Targetable boulders explode in their spawn order. Patterns include a ring, a cross and rows.', sources: [CW, SET, MO, THONKY], covers: 'bomb-boulders' },
      { name: 'Landslide during Bomb Boulders', kind: 'cast', effect: 'Titan can aim Landslide across the field while bombs are about to resolve.', sources: [CW, SET, MO], lethal: true, covers: 'bomb-boulders' },
      { name: 'Rock Throw', kind: 'cast', effect: 'A clock-like floor cue identifies a player about to be imprisoned.', sources: [CW, MO], covers: 'rock-throw' },
      { name: 'Granite Gaol', kind: 'add', effect: 'A destructible prison incapacitates its captive until the rest of the party destroys it.', sources: [CW, SET, MO], covers: 'rock-throw' },
      { name: 'Damage Down', kind: 'debuff', effect: 'The freed player can be left with a cleansable damage penalty.', sources: [CW, SET, MO], covers: 'rock-throw' },
      { name: 'Titan\'s Heart', kind: 'add', effect: 'The Heart becomes targetable during the intermission and must be destroyed before Earthen Fury.', sources: [CW, SET, MO, DATA], lethal: true, covers: 'heart' },
      { name: 'Heart phase', kind: 'transition', effect: 'A later jump leads to the Heart damage check while Titan continues using other attacks.', sources: [CW, SET, MO], covers: 'heart' },
      { name: 'Earthen Fury', kind: 'enrage', effect: 'Wipes the party if the Heart survives. Deals raid-wide damage when the check succeeds.', sources: [CW, SET, MO], lethal: true, covers: 'earthen-fury' },
      { name: 'Mountain Buster', kind: 'cast', effect: 'Heavy frontal damage aimed at the main tank in the final phase.', sources: [CW, SET, MO], covers: 'mountain-buster' },
      { name: 'Post-Heart cycle', kind: 'transition', effect: 'After Earthen Fury, Titan adds Mountain Buster and can overlap bombs with Landslide.', sources: [CW, SET, MO], covers: 'mountain-buster' },
      { name: 'Auto-attack', kind: 'cast', effect: 'Ordinary damage from Titan while the tank holds him.', sources: [DATA], omit: 'No separate response beyond tanking and healing.' },
      { name: 'Bury', kind: 'cast', effect: 'Bomb boulders can deal damage as they land. Move clear of their drop sites.', sources: [DATA, THONKY], covers: 'bomb-boulders' },
      { name: 'Burst', kind: 'cast', effect: 'A bomb boulder detonates around its position in spawn order.', sources: [DATA, CW, THONKY], covers: 'bomb-boulders' },
      { name: 'Fetters', kind: 'debuff', effect: 'The player trapped in a Granite Gaol cannot act until freed.', sources: [DATA, CW], covers: 'rock-throw' },
      { name: 'Heart of the Mountain', kind: 'debuff', effect: 'Titan\'s body is protected while his Heart is exposed. Switch to the Heart.', sources: [DATA, THONKY, FIRST], covers: 'heart' },
      { name: 'Granite Sepulchre', kind: 'cast', effect: 'A cast from the Granite Gaol. The captive is the target. Destroy the Gaol promptly.', sources: [DATA, THONKY], covers: 'rock-throw' },
    ],
  }],
};
