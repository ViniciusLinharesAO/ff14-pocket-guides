import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower';
const researchedOn = '2026-11-30';

export const syrcusTowerMoveset: Moveset = {
  dutyId: 'syrcus-tower',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — Syrcus Tower', url: CW, supports: 'Per-boss abilities, adds, debuffs, intermissions and HP triggers.', accessed: researchedOn },
  ],
  sourceGap:
    'Gamer Escape returned HTTP 403 to automated fetches and the Console Games Wiki boss pages carry lore only. Cross-check this inventory against footage or Gamer Escape before approval. Several attacks are unnamed in the source and use descriptive labels.',
  encounters: [
    {
      encounterId: 'scylla',
      entries: [
        { name: 'Ice orb', kind: 'add', effect: 'Trails a marked player and freezes them; leaves a puddle that freezes anyone in it.', sources: [CW], covers: 'fire-and-ice' },
        { name: 'Flame orb', kind: 'add', effect: 'Chases a marked player and detonates; thaws frozen players, leaving a water puddle.', sources: [CW], covers: 'fire-and-ice' },
        { name: 'Ancient Flare', kind: 'cast', effect: 'Heavy raidwide fire damage; standing in a water puddle reduces it to a fraction.', sources: [CW], covers: 'fire-and-ice', lethal: true },
        { name: 'Lightning orb', kind: 'add', effect: 'Follows a player; run it into a pillar to charge it, or it detonates for heavy raidwide damage.', sources: [CW], covers: 'daybreak' },
        { name: 'Daybreak', kind: 'transition', effect: 'Petrifies everyone for 30 s unless the party stacks on the charged pillar’s shield.', sources: [CW], covers: 'daybreak', lethal: true },
        { name: 'Unholy', kind: 'cast', effect: 'Fairly heavy raidwide AoE.', sources: [CW], covers: 'unholy' },
        { name: 'Staves', kind: 'add', effect: 'Spawn during phase 1 and cast a donut AoE around themselves; stand adjacent.', sources: [CW] },
        { name: 'Phase 2 adds', kind: 'add', effect: 'Unnamed adds that off-tanks pick up and DPS kill.', sources: [CW] },
      ],
    },
    {
      encounterId: 'glasya-labolas',
      entries: [
        { name: 'Clockwork Wright', kind: 'add', effect: 'Tethers to Glasya; a DPS or healer in the shaded area intercepts the line so the Wright can die.', sources: [CW], covers: 'wrights' },
        { name: 'Clockwork Squire', kind: 'add', effect: 'Linked to Glasya through energy nodes; while linked, Glasya reflects damage. Intercept the lines.', sources: [CW], covers: 'deathstream' },
        { name: 'Deathstream', kind: 'cast', effect: 'High raidwide at about 2 min; in the intermission it kills anyone left on the centre platform.', sources: [CW], covers: 'deathstream', lethal: true },
        { name: 'Aura', kind: 'cast', effect: 'Three circular AoEs under random players.', sources: [CW], covers: 'aura' },
        { name: 'Vile Utterance', kind: 'cast', effect: 'Conal AoE.', sources: [CW] },
        { name: 'Blood Moon', kind: 'cast', effect: 'Minor raidwide damage.', sources: [CW] },
        { name: 'Spanner-rook', kind: 'add', effect: 'Found on the outer platforms during the intermission; DPS them down.', sources: [CW] },
        { name: 'Outer-platform bombardment', kind: 'cast', effect: 'Unnamed electricity attack dealing heavy damage to players on an outer platform.', sources: [CW] },
        { name: 'Spiral Spin', kind: 'cast', effect: 'Phase 2 raidwide; stand underneath Glasya to avoid it.', sources: [CW] },
        { name: 'Hunter’s Moon', kind: 'arena', effect: 'Phase 2: three orange discs travel the arena dealing continuous damage.', sources: [CW] },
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
        { name: 'Firaga Forte', kind: 'cast', effect: 'Raidwide blast, lighter than the other Fortes.', sources: [CW] },
        { name: 'Coloratura', kind: 'cast', effect: 'Extremely damaging frontal cleave; only the main tank in front. (Spelled "Coloatura" on the source page; verify in game.)', sources: [CW], lethal: true },
        { name: 'Bomb debuff', kind: 'debuff', effect: 'Unnamed: the target detonates repeatedly for small damage and knockback. Cleanse with Esuna.', sources: [CW] },
        { name: 'Toad transformation and Flame Breath', kind: 'debuff', effect: 'One player per party becomes a toad with only Flame Breath, which melts ice blocks. Do not use it on the blocks.', sources: [CW], lethal: true },
        { name: 'Kichiknebik', kind: 'add', effect: 'Spawns with the toads and chases one, hitting hard even after it reverts.', sources: [CW] },
      ],
    },
    {
      encounterId: 'xande',
      entries: [
        { name: 'Knuckle Press', kind: 'cast', effect: 'Centred on Xande; moderate damage with severe knockback.', sources: [CW], covers: 'knuckle-press' },
        { name: 'Aetherochemical Explosion', kind: 'cast', effect: 'Golden orbs detonate; standing in an orb’s small radius reduces the hit.', sources: [CW], covers: 'aetherochemical-explosion' },
        { name: 'Meteor Attractors', kind: 'transition', effect: 'At 70% and 40% Xande leaves; kill the edge attractors fast. The large meteor landing wipes the raid.', sources: [CW], covers: 'attractors', lethal: true },
        { name: 'Stack marker and null gravity', kind: 'debuff', effect: 'One stack per party splits ~10k damage and leaves a zone that lets players float.', sources: [CW], covers: 'ancient-quaga' },
        { name: 'Ancient Quaga', kind: 'cast', effect: 'Raidwide over 5k, nullified by floating.', sources: [CW], covers: 'ancient-quaga', lethal: true },
        { name: 'Targeted AoE', kind: 'cast', effect: 'Unnamed ~2k AoE on a target; overlaps can kill a DPS.', sources: [CW] },
        { name: 'Ancient Quake', kind: 'cast', effect: 'Light raidwide, later in the fight.', sources: [CW] },
      ],
    },
  ],
};
