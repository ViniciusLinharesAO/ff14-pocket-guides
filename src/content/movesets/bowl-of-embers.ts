import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_(Hard)';
const GOUKI = 'https://gouki.com/Story/Details/ffxivarr-ifrit-hard-mode-battle-guide';
const PRIMA = 'https://primagames.com/TIPS/FINAL-FANTASY-14-REALM-REBORN-HOW-DO-I-BEAT-HARD-MODE-IFRIT';
const DATA = 'https://ffxivguide.akurosia.org/arr/the-bowl-of-embers-hard.html';
const FIRST = 'https://fr.finalfantasyxiv.com/lodestone/freecompany/9234490298434869227/forum/95088/';
const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/2640986aff3/';
const researchedOn = '2026-11-30';

export const bowlOfEmbersMoveset: Moveset = {
  dutyId: 'bowl-of-embers',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — The Bowl of Embers (Hard)', url: CW, supports: 'Ability list, four nails, Hellfire and late Radiant Plume patterns.', accessed: researchedOn },
    { title: 'Gouki — Ifrit Hard progression guide', url: GOUKI, supports: 'Firsthand account of Cyclone copies, Plume patterns and the nail check.', accessed: researchedOn },
    { title: 'Prima Games — Hard Mode Ifrit', url: PRIMA, supports: 'Firsthand coverage of the opening attacks, Sear, Eruption and post-Hellfire patterns.', accessed: researchedOn },
    { title: 'The Lodestone — The Bowl of Embers (Hard)', url: LOD, supports: 'Official duty name, entry level and party size.', accessed: researchedOn },
    { title: 'Akurōsia — Ifrit Hard combat data', url: DATA, supports: 'Boss action names, auto-attack and Infernal Nail.', accessed: researchedOn },
    { title: 'The Lodestone — Mount Olympus Ifrit Hard strategy', url: FIRST, supports: 'Firsthand observations of the charge copies, Eruption and the nail phase.', accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex subagent arr_moveset_audit', method: 'subagent',
    encounters: ['ifrit'], added: 1,
    notes: 'Added the auto-attack and corrected the late charge count to three Ifrits in total. Eruption target counts and stun resistance vary across historical accounts.',
  },
  encounters: [{
    encounterId: 'ifrit',
    entries: [
      { name: 'Incinerate', kind: 'cast', effect: 'Instant fire breath cleaves in front of Ifrit.', sources: [CW, PRIMA], covers: 'incinerate' },
      { name: 'Vulcan Burst', kind: 'cast', effect: 'Immediate damage and knockback around Ifrit.', sources: [CW, GOUKI, PRIMA], covers: 'vulcan-burst' },
      { name: 'Eruption', kind: 'cast', effect: 'Red cracks open under players and then erupt, with more placements possible later.', sources: [CW, PRIMA], covers: 'eruption' },
      { name: 'Crimson Cyclone', kind: 'cast', effect: 'Ifrit crouches at the rim and charges across the room in a line. Additional copies join successive patterns.', sources: [CW, GOUKI, PRIMA, FIRST], covers: 'crimson-cyclone' },
      { name: 'Radiant Plume', kind: 'cast', effect: 'Glowing circular flames cover the outside or the middle in different casts.', sources: [CW, GOUKI, PRIMA], covers: 'radiant-plume' },
      { name: 'Radiant Plume (near-full arena)', kind: 'cast', effect: 'A late pattern leaves a small safe area beside Ifrit instead of a broad inner or outer safe area.', sources: [CW, GOUKI, PRIMA], covers: 'full-plume' },
      { name: 'Sear', kind: 'cast', effect: 'Instant minor point-blank fire damage around Ifrit.', sources: [CW, PRIMA], covers: 'sear' },
      { name: 'Infernal Nail', kind: 'add', effect: 'Four targetable nails spawn around the middle and must all be destroyed.', sources: [CW, GOUKI, PRIMA], lethal: true, covers: 'infernal-nails' },
      { name: 'Hellfire', kind: 'enrage', effect: 'Heavy party damage after the nail check, lethal if a nail remains.', sources: [CW, GOUKI, PRIMA], lethal: true, covers: 'hellfire' },
      { name: 'First Plume phase', kind: 'transition', effect: 'Ifrit adds Radiant Plume and Sear, and adds a copy to Crimson Cyclone.', sources: [CW, GOUKI, PRIMA], covers: 'radiant-plume' },
      { name: 'Post-Hellfire cycle', kind: 'transition', effect: 'Ifrit resumes his attacks and can add a near-full Plume pattern and a three-charge sequence (Ifrit and two copies).', sources: [CW, GOUKI, PRIMA], covers: 'full-plume' },
      { name: 'Auto-attack', kind: 'cast', effect: 'Routine damage while Ifrit is active.', sources: [DATA], omit: 'No distinct tell or response beyond keeping Ifrit facing away and healing the active tank.' },
    ],
  }],
};
