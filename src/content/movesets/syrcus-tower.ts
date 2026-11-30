import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower';
const DATA = 'https://ffxivguide.akurosia.org/arr/syrcus-tower.html';
const ACTIONS = 'https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/Action.csv';
const FIRST = 'https://jp.finalfantasyxiv.com/lodestone/character/172216/blog/1398123/';
const FORUM = 'https://forum.square-enix.com/ffxiv/threads/178764';
const GLASYA = 'https://www.gameskinny.com/tips/ffxiv-syrcus-tower-glasya-labolas-boss-guide/';
const AMON = 'https://www.gameskinny.com/tips/ffxiv-syrcus-tower-amon-boss-guide/';
const XANDE = 'https://www.gameskinny.com/tips/ffxiv-syrcus-tower-xande-boss-guide/';
const WIKI = 'https://finalfantasy.fandom.com/wiki/Syrcus_Tower_(Final_Fantasy_XIV_duty)';
const LOG = 'https://forum.square-enix.com/ffxiv/threads/501858';
const researchedOn = '2026-11-30';

export const syrcusTowerMoveset: Moveset = {
  dutyId: 'syrcus-tower',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — Syrcus Tower', url: CW, supports: 'Per-boss abilities, adds, debuffs, intermissions and HP triggers.', accessed: researchedOn },
    { title: "Akurōsia — Syrcus Tower combat data", url: DATA, supports: "English action and enemy names, associated effects, and combat data.", accessed: researchedOn },
    { title: "XIVAPI — extracted Action sheet", url: ACTIONS, supports: "Action types, targeting, ranges and cast cues.", accessed: researchedOn },
    { title: "The Lodestone — Scylla and Glasya progression notes", url: FIRST, supports: "Firsthand orb handling, separate Daybreak pads and rare Glasya mechanics.", accessed: researchedOn },
    { title: "Square Enix forum — Scylla progression discussion", url: FORUM, supports: "Firsthand discussion of the staff line and donut.", accessed: researchedOn },
    { title: "GameSkinny — Glasya Labolas", url: GLASYA, supports: "Launch-era experience with charge, adds and the outer-platform cycle.", accessed: researchedOn },
    { title: "GameSkinny — Amon", url: AMON, supports: "Launch-era experience with the bomb debuff, transformations and snake adds.", accessed: researchedOn },
    { title: "GameSkinny — Xande", url: XANDE, supports: "Launch-era experience with starting attacks, meteors and levitation.", accessed: researchedOn },
    { title: "Final Fantasy Wiki — Syrcus Tower", url: WIKI, supports: "Post-Daybreak add names and phase behavior.", accessed: researchedOn },
    { title: "Square Enix forum — Syrcus Tower freezing log", url: LOG, supports: "Combat log evidence identifying Midwinter Tragedy.", accessed: researchedOn },
  ],
  sourceGap: 'The exact cast name of the outer-platform bombardment, the specific effect of every #99 and the exact HP thresholds of the meteor intermissions could not be corroborated. The guide uses observable cues.',
  audit: {
    on: researchedOn, by: 'Codex independent audit session audit_syrcus', method: 'subagent',
    encounters: ['scylla', 'glasya-labolas', 'amon', 'xande'], added: 25,
    notes: 'Cross-checked launch-era encounter accounts and combat data. Reconciled orb and water behavior, charge and launch mechanics, Amon action names, and meteor targets.',
  },
  encounters: [
    {
      encounterId: 'scylla',
      entries: [
        { name: "Ice orb", kind: 'add', effect: "Trails and freezes its target. If it resolves in an existing puddle, it can freeze other players in that water.", sources: [CW, FIRST], covers: 'fire-and-ice' },
        { name: 'Flame orb', kind: 'add', effect: 'Chases a marked player and detonates; thaws frozen players, leaving a water puddle.', sources: [CW], covers: 'fire-and-ice' },
        { name: 'Ancient Flare', kind: 'cast', effect: 'Heavy raidwide fire damage; standing in a water puddle reduces it to a fraction.', sources: [CW], covers: 'fire-and-ice', lethal: true },
        { name: 'Lightning orb', kind: 'add', effect: 'Follows a player; run it into a pillar to charge it, or it detonates for heavy raidwide damage.', sources: [CW], covers: 'daybreak' },
        { name: 'Daybreak', kind: 'transition', effect: 'Petrifies the alliance unless at least four players stand on each of the three charged floor pads, separate from the pillars.', sources: [CW, FIRST], covers: 'daybreak', lethal: true },
        { name: 'Unholy', kind: 'cast', effect: 'Fairly heavy raidwide AoE.', sources: [CW], covers: 'unholy' },
        { name: "Staff of Eldering", kind: 'add', effect: "Summoned staves use Searing Chain and Infinite Anguish.", sources: [CW, DATA, FORUM], covers: 'infinite-anguish' },
        { name: "Oceanus", kind: 'add', effect: "Appears after Daybreak if the fight lasts into this phase.", sources: [WIKI, DATA], covers: 'daybreak-adds' },
        { name: "Firewalker", kind: 'cast', effect: "Short frontal hit from Scylla.", sources: [DATA, ACTIONS], covers: 'firewalker' },
        { name: "Topple", kind: 'cast', effect: "Circle around Scylla; players can dodge out.", sources: [DATA, ACTIONS], covers: 'topple' },
        { name: "Searing Chain", kind: 'cast', effect: "A Staff of Eldering casts a line through the arena.", sources: [DATA, FORUM], covers: 'searing-chain' },
        { name: "Infinite Anguish", kind: 'cast', effect: "A Staff of Eldering covers the space around it while leaving a safe area close to the staff.", sources: [DATA, FORUM], covers: 'infinite-anguish' },
        { name: "Lightning pillars", kind: 'arena', effect: "Each pillar is charged by three lightning orbs for Daybreak.", sources: [CW, FIRST], covers: 'daybreak' },
        { name: "Water puddles", kind: 'arena', effect: "Thawed ice leaves water that reduces Ancient Flare damage. Fire evaporates it and ice can refreeze players in it.", sources: [CW, FIRST], covers: 'fire-and-ice' },
        { name: "Dark General", kind: 'add', effect: "Appears if the fight continues after Daybreak.", sources: [WIKI, DATA], covers: 'daybreak-adds' },
      ],
    },
    {
      encounterId: 'glasya-labolas',
      entries: [
        { name: 'Clockwork Wright', kind: 'add', effect: 'Tethers to Glasya; a DPS or healer in the shaded area intercepts the line so the Wright can die.', sources: [CW], covers: 'wrights' },
        { name: 'Clockwork Squire', kind: 'add', effect: 'Linked to Glasya through energy nodes; while linked, Glasya reflects damage. Intercept the lines.', sources: [CW], covers: 'deathstream' },
        { name: "Deathstream", kind: 'cast', effect: "The later Deathstream kills players left on the middle platform.", sources: [CW, GLASYA], covers: 'deathstream', lethal: true },
        { name: 'Aura', kind: 'cast', effect: 'Three circular AoEs under random players.', sources: [CW], covers: 'aura' },
        { name: "Vile Utterance", kind: 'cast', effect: "Telegraphed frontal cone. Sidestep it.", sources: [CW, ACTIONS], covers: 'vile-utterance' },
        { name: "Blood Moon", kind: 'cast', effect: "Unavoidable raidwide damage.", sources: [CW, DATA], covers: 'blood-moon' },
        { name: "Spanner-rook", kind: 'add', effect: "Kill the add on the outer platform before taking the next launch pad.", sources: [CW, GLASYA], covers: 'outer-platforms' },
        { name: "Outer-platform bombardment", kind: 'cast', effect: "Glasya periodically hits an outer platform with electricity. Advance promptly after killing the add.", sources: [CW], covers: 'outer-platforms' },
        { name: "Spiral Spin", kind: 'cast', effect: "After the return to the middle, the boss hits players outside its safe centre.", sources: [CW], covers: 'spiral-spin' },
        { name: "Hunter's Moon", kind: 'arena', effect: "Orange discs move through the arena and damage players they touch.", sources: [CW, DATA], covers: 'hunters-moon' },
        { name: "Astral Punch", kind: 'cast', effect: "Short frontal hit.", sources: [DATA, ACTIONS], covers: 'astral-punch' },
        { name: 'Deathstream (first cast)', kind: 'cast', effect: 'Arena-wide damage scales with charge; stop the Wrights and group for healing.', sources: [CW, GLASYA], covers: 'deathstream-charge' },
        { name: "Charge gauge", kind: 'arena', effect: "Clockwork Wrights contribute energy; the first Deathstream deals more damage with more charge.", sources: [CW, GLASYA], covers: 'wrights' },
        { name: "Energy nodes", kind: 'arena', effect: "Position Squires to intercept the power tethers from pairs of nodes.", sources: [CW, GLASYA], covers: 'deathstream' },
        { name: "Launch pads", kind: 'arena', effect: "Defeating linked Squires unlocks escape from the middle; outer pads move players one way.", sources: [CW, GLASYA], covers: 'outer-platforms' },
        { name: "Outer-platform intermission", kind: 'transition', effect: "Escape Deathstream, kill Spanner-rooks and use the pads to advance until returning to the centre.", sources: [CW, GLASYA], covers: 'outer-platforms' },
      ],
    },
    {
      encounterId: 'amon',
      entries: [
        { name: 'Curtain Call', kind: 'cast', effect: 'After three players are iced, hide behind an ice block away from Amon. No blocks means a wipe.', sources: [CW], covers: 'curtain-call', lethal: true },
        { name: 'Ice block', kind: 'debuff', effect: 'One random player per party is encased in ice; the blocks are the Curtain Call cover.', sources: [CW], covers: 'curtain-call' },
        { name: 'Dimensional Compression', kind: 'cast', effect: 'Purple orbs tether to a player; on contact they apply Mini and Kum Kum spawn.', sources: [CW], covers: 'dimensional-compression' },
        { name: 'Kum Kum', kind: 'add', effect: 'Strong adds; off-tanks pick them up.', sources: [CW], covers: 'dimensional-compression' },
        { name: 'Thundaga Forte', kind: 'cast', effect: 'Ground AoEs under random players; overlaps deal massive damage and apply Electrocution.', sources: [CW], covers: 'thundaga-forte' },
        { name: 'Experimental By-products', kind: 'add', effect: '#33, #66, #99 march toward Amon and inflict raidwide Pacification or Silence on arrival.', sources: [CW], covers: 'experiment-adds' },
        { name: 'Blizzaga Forte', kind: 'cast', effect: 'Large AoE centred on Amon; applies Heavy.', sources: [CW], covers: 'blizzaga-forte' },
        { name: "Firaga Forte", kind: 'cast', effect: "Unavoidable raidwide fire damage.", sources: [CW, DATA], covers: 'firaga-forte' },
        { name: "Coloratura", kind: 'cast', effect: "Heavy short frontal cleave; stay behind or beside Amon except when tanking.", sources: [CW, DATA], covers: 'coloratura', lethal: true },
        { name: "Aetherochemical Bomb", kind: 'debuff', effect: "A player detonates repeatedly, causing nearby damage and knockback. Esuna removes it.", sources: [DATA, AMON, CW], covers: 'pyrotechnics' },
        { name: "Fire Toad", kind: 'debuff', effect: "A transformed player has access to Toad Breath and draws a Kichiknebik.", sources: [DATA, AMON], covers: 'ranine-comedy', lethal: true },
        { name: "Kichiknebik", kind: 'add', effect: "Snake pursuing a transformed player; kill it before it reaches them.", sources: [CW, AMON], covers: 'ranine-comedy' },
        { name: "Midwinter Tragedy", kind: 'cast', effect: "Freezes players before Curtain Call.", sources: [DATA, LOG], covers: 'curtain-call' },
        { name: "Pyrotechnics", kind: 'cast', effect: "Inflicts the Aetherochemical Bomb debuff.", sources: [DATA, CW], covers: 'pyrotechnics' },
        { name: "Ranine Comedy", kind: 'cast', effect: "Transforms targeted players into Fire Toads.", sources: [DATA, AMON], covers: 'ranine-comedy' },
        { name: "Toad Breath", kind: 'cast', effect: "The action available to Fire Toads can melt ice and damage the snakes; preserve the ice used for Curtain Call.", sources: [DATA, AMON], covers: 'ranine-comedy' },
        { name: "The Last Song", kind: 'cast', effect: "An experiment reaching Amon can inflict raidwide Silence.", sources: [DATA, CW], covers: 'experiment-adds' },
        { name: "The Last Bout", kind: 'cast', effect: "An experiment reaching Amon can inflict raidwide Pacification.", sources: [DATA, CW], covers: 'experiment-adds' },
        { name: "Darkness", kind: 'cast', effect: "Kum Kum AoE around the add; spreading the adds away from the group limits exposure.", sources: [DATA, ACTIONS], covers: 'dimensional-compression' },
      ],
    },
    {
      encounterId: 'xande',
      entries: [
        { name: 'Knuckle Press', kind: 'cast', effect: 'Centred on Xande; moderate damage with severe knockback.', sources: [CW], covers: 'knuckle-press' },
        { name: 'Aetherochemical Explosion', kind: 'cast', effect: 'Golden orbs detonate; standing in an orb’s small radius reduces the hit.', sources: [CW], covers: 'aetherochemical-explosion' },
        { name: "Meteor intermissions", kind: 'transition', effect: "Xande withdraws as the outer and central meteor targets appear. The central failure can wipe the raid.", sources: [CW, XANDE], covers: 'attractors', lethal: true },
        { name: "Imperium", kind: 'cast', effect: "One stack per party shares damage and leaves a levitation field that protects from Ancient Quaga.", sources: [CW, DATA], covers: 'ancient-quaga' },
        { name: 'Ancient Quaga', kind: 'cast', effect: 'Raidwide over 5k, nullified by floating.', sources: [CW], covers: 'ancient-quaga', lethal: true },
        { name: "Burning Rave", kind: 'cast', effect: "Circular ground AoEs, which can overlap.", sources: [DATA, XANDE, ACTIONS], covers: 'burning-rave' },
        { name: "Ancient Quake", kind: 'cast', effect: "Unavoidable raidwide damage later in the fight.", sources: [CW, DATA], covers: 'ancient-quake' },
        { name: "Aura Cannon", kind: 'cast', effect: "A long line AoE fires from Xande.", sources: [DATA, XANDE], covers: 'aura-cannon' },
        { name: "Double Axe Handle", kind: 'cast', effect: "Single-target strike on the tank.", sources: [DATA, ACTIONS], covers: 'double-axe-handle' },
        { name: "Aetherial Mine", kind: 'arena', effect: "Standing in a golden ring triggers the local Aetherochemical Reaction instead of the unsoaked explosion.", sources: [DATA, XANDE], covers: 'aetherochemical-explosion' },
        { name: "Stonefall Circle", kind: 'add', effect: "Outer targets must be destroyed before their meteors land.", sources: [DATA, XANDE], covers: 'attractors' },
        { name: "Starfall Circle", kind: 'add', effect: "Central target must be destroyed before the large meteor lands.", sources: [DATA, XANDE], covers: 'attractors', lethal: true },
      ],
    },
  ],
};
