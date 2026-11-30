import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients';
const researchedOn = '2026-11-30';

export const labyrinthOfTheAncientsMoveset: Moveset = {
  dutyId: 'labyrinth-of-the-ancients',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'Console Games Wiki — The Labyrinth of the Ancients', url: CW, supports: 'Per-boss mechanics, adds, arena hazards and phase triggers.', accessed: researchedOn },
  ],
  sourceGap:
    'Gamer Escape returned HTTP 403 to automated fetches and the Console Games Wiki boss pages carry lore only. Cross-check this inventory against footage or Gamer Escape before approval. Several attacks are unnamed in the source and use descriptive labels.',
  encounters: [
    {
      encounterId: 'bone-dragon',
      entries: [
        { name: 'Platinal', kind: 'add', effect: 'Three waves of skeletons spawn on the platforms and must be killed.', sources: [CW], covers: 'platinals' },
        { name: 'Platinal revival charge', kind: 'transition', effect: 'When the dragon dies, every skeleton revives and runs at it. Each one that arrives deals 1000 unblockable raid damage.', sources: [CW], covers: 'platinals', lethal: true },
        { name: 'Poison', kind: 'arena', effect: 'Poison periodically fills the lower floor. The raised areas stay safe.', sources: [CW] },
        { name: 'Rotting Eyes', kind: 'add', effect: 'Spawn instead of skeletons on the second revival. The usual advice is to ignore them.', sources: [CW] },
        { name: 'Third kill', kind: 'transition', effect: 'The dragon must be killed three times; the skeleton phase repeats once.', sources: [CW] },
      ],
    },
    {
      encounterId: 'atomos',
      entries: [
        { name: 'Atomos platforms', kind: 'arena', effect: 'Four players on a lane’s coloured platform remove another lane’s Atomos barrier.', sources: [CW], covers: 'platforms', lethal: true },
        { name: 'Valefor and Dira', kind: 'add', effect: 'Spawn continually from Atomos and head for the platform unless aggroed; tanks must pick them up.', sources: [CW] },
        { name: 'Iron Giant', kind: 'add', effect: 'Spawns and quickly wipes the raid when a sector lacks enough players for its platform.', sources: [CW], lethal: true },
      ],
    },
    {
      encounterId: 'thanatos',
      entries: [
        { name: 'Astral Realignment', kind: 'debuff', effect: 'Green lines from a Magic Pot grant the buff that lets a party damage Thanatos. Party A receives it first.', sources: [CW], covers: 'astral-realignment' },
        { name: 'Magic Pot', kind: 'add', effect: 'Friendly. If all three die, Thanatos cannot be harmed and the raid wipes.', sources: [CW], covers: 'astral-realignment', lethal: true },
        { name: 'Thanatos cleave', kind: 'cast', effect: 'Unnamed frontal cleave. Face it away from the group and the pots; tanks swap when the buff moves.', sources: [CW] },
        { name: 'Sandman and Nemesis', kind: 'add', effect: 'Spawn throughout the fight, charge the Magic Pots and attack them.', sources: [CW] },
        { name: 'Pot pull (red line)', kind: 'cast', effect: 'A red line links an add to a pot and Thanatos chains the pot in. Kill the linked add immediately and heal the pot.', sources: [CW] },
      ],
    },
    {
      encounterId: 'allagan-bomb',
      entries: [
        { name: 'Allagan Napalm', kind: 'add', effect: 'May spawn; highest kill priority.', sources: [CW], covers: 'vassago' },
        { name: 'Allagan Balloon', kind: 'add', effect: 'Explodes on reaching the centre and enlarges the Allagan Bomb.', sources: [CW], covers: 'vassago' },
        { name: 'Allagan Bomb growth', kind: 'transition', effect: 'The central bomb grows with each balloon and wipes the raid when it gets too large.', sources: [CW], covers: 'vassago', lethal: true },
        { name: 'Vassago', kind: 'add', effect: 'One per party, does not aggro by itself; killed after the bomb adds.', sources: [CW], covers: 'vassago' },
        { name: 'Vassago frontal cleave', kind: 'cast', effect: 'Untelegraphed frontal cleave. Only the tank stands in front.', sources: [CW] },
      ],
    },
    {
      encounterId: 'king-behemoth',
      entries: [
        { name: 'Ecliptic Meteor', kind: 'cast', effect: 'Cast after King Behemoth stands up. Players not behind a comet die.', sources: [CW], covers: 'ecliptic-meteor', lethal: true },
        { name: 'Comet', kind: 'debuff', effect: 'Green marker; the marked player drops a comet, which only protects when placed outside the targeting ring.', sources: [CW], covers: 'comet' },
        { name: 'Iron Giant', kind: 'add', effect: 'Untelegraphed frontal cleaves that destroy comets. All comets gone means a wipe.', sources: [CW], covers: 'iron-giant', lethal: true },
        { name: 'Towers', kind: 'arena', effect: 'Interactable towers that a ranged DPS or healer activates when they glow. Often ignored in Duty Finder.', sources: [CW] },
        { name: 'Puroboros', kind: 'add', effect: 'Bomb adds that move toward the towers and must die first.', sources: [CW] },
      ],
    },
    {
      encounterId: 'phlegethon',
      entries: [
        { name: 'Ancient Flare', kind: 'cast', effect: 'At about 40-50% HP, Phlegethon moves to the centre. Too few players on any platform wipes the raid.', sources: [CW], covers: 'ancient-flare', lethal: true },
        { name: 'Second Ancient Flare', kind: 'transition', effect: 'Repeats at about 5-15% HP. Run back, or burn the boss if the cast starts very low.', sources: [CW], covers: 'ancient-flare', lethal: true },
        { name: 'Iron Claws', kind: 'add', effect: 'Stuns a nearby player until killed.', sources: [CW], covers: 'iron-claws' },
        { name: 'Phlegethon frontal cleave', kind: 'cast', effect: 'Untelegraphed frontal cleave; non-tanks stay out of the front.', sources: [CW] },
        { name: 'Telegraphed AoEs', kind: 'cast', effect: 'Unnamed, clearly telegraphed ground AoEs.', sources: [CW] },
        { name: 'Platform Iron Giants', kind: 'add', effect: 'One spawns on each platform once the barrier forms and must be killed.', sources: [CW] },
        { name: 'Slow', kind: 'debuff', effect: 'Slowing Phlegethon lengthens the Ancient Flare cast by 20%.', sources: [CW] },
      ],
    },
  ],
};
