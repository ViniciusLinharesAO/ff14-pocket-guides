import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_(Hard)';
const INFO = 'https://www.ffxivinfo.com/trials/garuda-hard';
const AGS = 'https://www.allgamestaff.it/final-fantasy-xiv-a-realm-reborn/primals-the-howling-eye-hard/';
const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b74b4328a17/';
const DATA = 'https://github.com/Akurosia/DevFFXIVPocketGuide/blob/main/_posts/2_arr_new/trial/2013-08-27--2.0--2000700013--goetterdaemmerung_garuda.md';
const FIRST = 'https://eu.finalfantasyxiv.com/lodestone/freecompany/9234490298434869227/forum/95089/?order=2';
const researchedOn = '2026-11-30';

export const howlingEyeMoveset: Moveset = {
  dutyId: 'howling-eye',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — The Howling Eye (Hard)', url: CW, supports: 'Ability list, cover, adds and recurring wind patterns.', accessed: researchedOn },
    { title: 'FFXIV Info — Garuda Hard', url: INFO, supports: 'Cover, pillar preservation, tether colors, late plumes and rotating tornadoes.', accessed: researchedOn },
    { title: 'Allgamestaff — The Howling Eye (Hard)', url: AGS, supports: 'Cross-check for early and late moves, sisters, and tornadoes.', accessed: researchedOn },
    { title: 'The Lodestone — The Howling Eye (Hard)', url: LOD, supports: 'Official duty name, entry level and party size.', accessed: researchedOn },
    { title: 'Akurōsia — Garuda Hard combat data', url: DATA, supports: 'Action and enemy names, Featherlance and buffs.', accessed: researchedOn },
    { title: 'The Lodestone — Mount Olympus Garuda Hard strategy', url: FIRST, supports: 'Firsthand cover positioning, clone priority and rotating wind patterns.', accessed: researchedOn },
  ],
  sourceGap: 'The exact number of Sleep targets differs between progression accounts. The combat data does not assign Volley Fire to a Hard-mode enemy, and it is not corroborated in encounter accounts.',
  audit: {
    on: researchedOn, by: 'Codex subagent arr_moveset_audit', method: 'subagent',
    encounters: ['garuda'], added: 2,
    notes: 'Added Featherlance and routine attacks. Identified Monolith, Rehabilitation and Damage Up. Cross-checked line-of-sight cover and late add and wind patterns.',
  },
  encounters: [{
    encounterId: 'garuda',
    entries: [
      { name: 'Downburst', kind: 'cast', effect: 'Instant frontal cleave. Keep the boss facing away from the group.', sources: [CW, AGS], covers: 'downburst' },
      { name: 'Friction', kind: 'cast', effect: 'Instant splash at a random player that can also damage nearby pillars.', sources: [CW, AGS], covers: 'friction' },
      { name: 'Wicked Wheel', kind: 'cast', effect: 'Instant damage around Garuda that can also hit nearby pillars.', sources: [CW, AGS], covers: 'wicked-wheel' },
      { name: 'Slipstream', kind: 'cast', effect: 'Frontal column without a ground indicator that stuns players caught in it.', sources: [CW, AGS], covers: 'slipstream' },
      { name: 'Stun', kind: 'debuff', effect: 'Players hit by Slipstream temporarily lose control.', sources: [CW, AGS], covers: 'slipstream' },
      { name: 'Monolith (stone pillar)', kind: 'arena', effect: 'Block line-of-sight blasts and reduce Aerial Blast damage when intact. Garuda and Razor Plumes can damage them.', sources: [CW, INFO, AGS, DATA], covers: 'razor-plumes' },
      { name: 'Mistral Song', kind: 'cast', effect: 'Garuda jumps to the north edge and blasts players in her line of sight.', sources: [CW, INFO, AGS], lethal: true, covers: 'mistral-song' },
      { name: 'Mistral Shriek', kind: 'cast', effect: 'Garuda can return to the center for a line-of-sight blast. Sisters can also use it if left alive.', sources: [CW, AGS, FIRST], lethal: true, covers: 'mistral-shriek' },
      { name: 'Razor Plume', kind: 'add', effect: 'Early waves attack pillars. Later waves can damage players.', sources: [CW, INFO, AGS], covers: 'razor-plumes' },
      { name: 'Aerial Blast', kind: 'cast', effect: 'Hits the entire party, with greater damage if pillars have been destroyed.', sources: [CW, INFO, AGS], lethal: true, covers: 'aerial-blast' },
      { name: 'Aerial Blast transition', kind: 'transition', effect: 'The fight switches from maintaining pillar cover to wind hazards and add waves.', sources: [CW, INFO, AGS], covers: 'aerial-blast' },
      { name: 'Eye of the Storm', kind: 'arena', effect: 'A large ring of wind blocks the outside, leaving the center playable while active.', sources: [CW, AGS], lethal: true, covers: 'eye-of-the-storm' },
      { name: 'Great Whirlwind', kind: 'arena', effect: 'Separate tornadoes occupy parts of the arena and later move around it.', sources: [CW, INFO, AGS, FIRST], lethal: true, covers: 'great-whirlwind' },
      { name: 'Suparna', kind: 'add', effect: 'Garuda lookalike with its own attacks and a green or red tether.', sources: [CW, INFO, AGS], covers: 'sisters' },
      { name: 'Chirada', kind: 'add', effect: 'Garuda lookalike with its own attacks and the complementary tether color.', sources: [CW, INFO, AGS], covers: 'sisters' },
      { name: 'Rehabilitation (green tether)', kind: 'debuff', effect: 'The linked sister continually heals Garuda. Kill that sister first.', sources: [CW, INFO, AGS, DATA], covers: 'sisters' },
      { name: 'Damage Up (red tether)', kind: 'debuff', effect: 'The linked sister increases damage dealt by Garuda while alive.', sources: [CW, INFO, AGS, DATA], covers: 'sisters' },
      { name: 'Satin Plume', kind: 'add', effect: 'Appears among later plumes and can put players to Sleep.', sources: [CW, INFO, AGS, FIRST], covers: 'satin-plume' },
      { name: 'Sleep', kind: 'debuff', effect: 'Satin Plume can temporarily incapacitate players.', sources: [CW, INFO, AGS, FIRST], covers: 'satin-plume' },
      { name: 'Wind and add repeats', kind: 'transition', effect: 'The late cycle brings back stationary wind, rotating tornadoes, and add waves if Garuda survives.', sources: [CW, INFO, AGS], covers: 'great-whirlwind' },
      { name: 'Featherlance', kind: 'cast', effect: 'A Razor Plume area attack. Clear the plumes that threaten the pillars and prioritize Satin Plume when it appears.', sources: [DATA], covers: 'razor-plumes' },
      { name: 'Auto-attack', kind: 'cast', effect: 'Routine damage from Garuda and the sisters while active.', sources: [DATA], omit: 'No distinct response beyond normal tanking and healing.' },
    ],
  }],
};
