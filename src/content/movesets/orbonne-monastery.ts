import type { Moveset, MovesetEntry, MovesetKind } from '../moveset';

const CW = "https://ffxiv.consolegameswiki.com/wiki/Orbonne_Monastery";
const GE = "https://ffxiv.gamerescape.com/wiki/The_Orbonne_Monastery";
const AK = "https://ffxivguide.akurosia.org/sb/the-orbonne-monastery.html";
const JP = "https://ff14a.net/raids-orbonne";
const FF = "https://finalfantasy.fandom.com/wiki/The_Orbonne_Monastery_(Final_Fantasy_XIV)";
const BG = "https://nowff14.blogspot.com/2021/02/The-Orbonne-Monastery.html";
const PT = "https://na.finalfantasyxiv.com/lodestone/topics/detail/9ee566b4cad525c8330bfb3c09591b3f63f433fd";
const researchedOn = '2026-12-03';

function entry(name: string, kind: MovesetKind, effect: string, sources: string[], options?: Pick<MovesetEntry, 'covers' | 'omit' | 'lethal'>): MovesetEntry {
  return { name, kind, effect, sources, ...options };
}

export const orbonneMonasteryMoveset: Moveset = {
  dutyId: 'orbonne-monastery',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "FFXIV Online Community Wiki — The Orbonne Monastery", url: CW, supports: "Encounter phases, checks, debuffs and player responses.", accessed: researchedOn },
    { title: "Gamer Escape — The Orbonne Monastery", url: GE, supports: "Ability tables for the four bosses and advice on variations.", accessed: researchedOn },
    { title: "Akurōsia — The Orbonne Monastery combat data", url: AK, supports: "Enemy, cast and status names from combat records.", accessed: researchedOn },
    { title: "攻略:ark — The Orbonne Monastery", url: JP, supports: "Arena visuals and cues for tethers, mines and duty actions.", accessed: researchedOn },
    { title: "Final Fantasy Wiki — The Orbonne Monastery", url: FF, supports: "Encounter descriptions and cast names.", accessed: researchedOn },
    { title: "いまさら攻略FF14 — The Orbonne Monastery", url: BG, supports: "Visual tells and alternate action names for the Thunder God’s sword patterns.", accessed: researchedOn },
    { title: "Square Enix — Patch 5.21 notes", url: PT, supports: "Later changes to the damage or debuffs from Shadowblade, Duskblade and Burst.", accessed: researchedOn },
  ],
  sourceGap: "The exact link between the Aspersory data and the ewers remains provisional, as do the encounter cues for Holy and the Dominions’ Bombardment and Ray of Light.",
  audit: {
    on: researchedOn,
    by: "Codex independent Orbonne moveset auditor",
    method: 'subagent',
    encounters: ["mustadio", "agrias", "thunder-god", "ultima"],
    added: 4,
    notes: "Cross-checked encounter tables, combat records, visual references and official patch 5.21 changes. Added the Ephemeral Knight and three Ultima entries. Resolved duty action names, Crush Helm, Thunder God sword aliases and the Cataclysm knockback. Three Ultima entries still lack exact cast associations.",
  },
  encounters: [
    {
      encounterId: 'mustadio',
      entries: [
        entry("Energy Burst", 'cast', "Unavoidable alliance-wide damage.", [CW, AK, GE], { covers: 'energy-burst' }),
        entry("Arm Shot", 'cast', "Single-target tankbuster.", [CW, AK, GE], { covers: 'arm-shot' }),
        entry("Leg Shot and Paralysis", 'cast', "Mines land at selected player positions and explode if stepped on, applying Paralysis.", [CW, AK, GE, JP], { covers: 'leg-shot' }),
        entry("Left Handgonne", 'cast', "Cleaves the left side and part of the front. The opener can pair with Right Handgonne.", [CW, AK, GE], { covers: 'handgonne' }),
        entry("Right Handgonne", 'cast', "Cleaves the right side and part of the front. Watch for the paired second cast.", [CW, AK, GE], { covers: 'handgonne' }),
        entry("Maintenance", 'cast', "Orange tethers activate line attacks from the rim. Blue tethers activate quadrant attacks from inner turrets; later casts use both.", [CW, AK, GE, JP], { covers: 'maintenance' }),
        entry("Iron Construct and Compress", 'add', "An activated edge robot traces a line across the arena.", [CW, AK, JP], { covers: 'maintenance' }),
        entry("Early Turret and Satellite Beam", 'add', "An activated interior turret covers its quadrant.", [CW, AK, JP], { covers: 'maintenance' }),
        entry("Ballistic Missile and Ballistic Impact", 'cast', "Spread targeted missile impacts away from other players.", [CW, AK, GE], { covers: 'missile' }),
        entry("Searchlight", 'cast', "Ground circles follow marked players briefly before settling and exploding.", [CW, AK, GE, JP], { covers: 'searchlight' }),
        entry("Analysis and Unseen statuses", 'debuff', "Back Unseen, Left Unseen and Right Unseen identify the gap in each player’s ring.", [CW, AK, GE, JP], { covers: 'analysis' }),
        entry("Last Testament", 'cast', "Point your ring gap toward Mustadio to survive the shot. Correct positioning still takes damage and can stun.", [CW, AK, GE, JP], { covers: 'analysis', lethal: true }),
        entry("Analysis transition and Flashbang", 'transition', "Mustadio leaves the arena, briefly stuns players and lines up his shot. Only the first use shows the cutscene.", [CW, GE, JP], { covers: 'analysis' }),
      ],
    },
    {
      encounterId: 'agrias',
      entries: [
        entry("Divine Light", 'cast', "Alliance-wide damage.", [CW, AK, GE], { covers: 'divine-light' }),
        entry("Thunder Slash", 'cast', "A red marker on the tank previews a very heavy frontal cone.", [CW, AK, GE], { covers: 'thunder-slash', lethal: true }),
        entry("Shieldbearer and Heavenly Shield", 'arena', "Gold sigils grant Heavenly Shield, a directional guard. Movement or another action ends it.", [CW, AK, GE, JP], { covers: 'judgment' }),
        entry("Swordbearer and Heavenly Sword", 'arena', "Silver sigils grant Heavenly Sword, a short frontal duty action that breaks shielded targets and prisons.", [CW, AK, GE, JP], { covers: 'cleansing-strike' }),
        entry("Judgment Blade", 'cast', "Heavy damage and knockback. Use Heavenly Shield while facing Agrias.", [CW, AK, GE, JP], { covers: 'judgment' }),
        entry("Cleansing Flame", 'cast', "Spread the assigned pink circles. Some walkthroughs call this Cleansing Blade.", [CW, AK, GE, FF], { covers: 'cleansing-flame' }),
        entry("Cleansing Strike and Doom", 'transition', "One alliance is drawn into a separate chamber with Doom. Clearing the chamber removes it.", [CW, AK, GE, JP], { covers: 'cleansing-strike', lethal: true }),
        entry("Tainted Soul", 'add', "Rushes toward the chamber center and deals alliance damage if it reaches it.", [CW, GE, JP], { covers: 'cleansing-strike' }),
        entry("Taintless Soul and Dark Flare", 'add', "Break its damage resistance with Heavenly Sword before it casts dangerous room damage.", [CW, AK, GE, JP], { covers: 'cleansing-strike' }),
        entry("Consecration and Halidom", 'add', "Another alliance is trapped. Free players use Heavenly Sword on the prisons before the knight lines.", [CW, AK, GE, JP], { covers: 'consecration', lethal: true }),
        entry("Northswain's Strike", 'cast', "Knights send lethal line attacks through the trapped players.", [CW, AK, GE], { covers: 'consecration' }),
        entry("Hallowed Bolt", 'cast', "Marked players bait a circle and donut in succession. Read which shape appears first.", [CW, AK, GE], { covers: 'hallowed-bolt' }),
        entry("Divine Ruination", 'cast', "Tethers aim dangerous lines or narrow cones. Face the source with Heavenly Shield.", [CW, AK, GE], { covers: 'divine-ruination' }),
        entry("Sword Knight and Mortal Blow", 'add', "Two sword knights use large point-blank attacks. Guard toward the knight or move out.", [CW, AK, GE], { covers: 'heavenly-judgment' }),
        entry("Shield Knight and Emblazoned Shield", 'add', "Use Heavenly Sword on the shield adds, then finish the now-vulnerable Shield Knight.", [CW, GE, JP], { covers: 'heavenly-judgment' }),
        entry("Holy Blade phase and Heavenly Judgment", 'enrage', "The three knights fuel a gauge. Defeat the knights before it fills and heal the resulting raidwide.", [CW, AK, GE], { covers: 'heavenly-judgment', lethal: true }),
        entry("Ephemeral Knight", 'add', "Untargetable knights line up Northswain’s Strike through the Halidom prisons.", [CW, AK, JP], { covers: 'consecration', lethal: true }),
      ],
    },
    {
      encounterId: 'thunder-god',
      entries: [
        entry("Three-party auto-attacks", 'arena', "The boss attacks the leading threat target in each alliance. Each tank holds threat for its own party.", [CW, GE], { covers: 'party-tanks' }),
        entry("T.G. Holy Sword (planted swords)", 'cast', "Blades planted near the boss warn players to stay in the inner arc of their platforms.", [CW, AK, GE], { covers: 'sword-in' }),
        entry("T.G. Holy Sword (sideways swords)", 'cast', "Blades held outward warn players to move to the far edge of their platforms.", [CW, AK, GE], { covers: 'sword-out' }),
        entry("T.G. Holy Sword (raised swords)", 'cast', "Raised swords mark whole platforms and the nearby connecting paths. A later pattern rotates.", [CW, AK, GE], { covers: 'sword-platform' }),
        entry("Cleansing Strike and Doom", 'cast', "The raid drops to 1 HP. Restore each player to full health to clear Doom before it kills them.", [CW, AK, GE], { covers: 'cleansing-strike', lethal: true }),
        entry("Duskblade", 'cast', "Six towers need three players each to prevent the failure damage.", [CW, AK, GE, PT], { covers: 'duskblade' }),
        entry("Shadowblade and Bleeding", 'cast', "Marked players drop expanding spheres. Overlap inflicts heavy stacking alliance-wide Bleeding.", [CW, AK, GE, PT], { covers: 'shadowblade', lethal: true }),
        entry("Crush Helm and Physical Vulnerability Up", 'cast', "Each party tank receives brief Esuna-removable Physical Vulnerability Up stacks before the final hit.", [AK, GE], { covers: 'crush-helm' }),
        entry("Crush Armor and Physical Vulnerability Up", 'cast', "Four tether hits apply vulnerability. Hand off between hits and keep the tether off tanks.", [CW, AK, GE, JP], { covers: 'crush-armor', lethal: true }),
        entry("Crush Weapon", 'cast', "Marked players bait four chasing ground hits along a relatively straight route away from allies.", [CW, AK, GE], { covers: 'crush-weapon' }),
        entry("Colosseum and Ephemeral Knight", 'transition', "Three parties are moved to a flat arena. Each must defeat its knight before full Swordplay.", [CW, AK, GE], { covers: 'colosseum', lethal: true }),
        entry("Hallowed Bolt (circle and donut)", 'cast', "Marked players place paired in/out blasts. Hits leave Electrocution.", [CW, AK, GE], { covers: 'knight-bolt' }),
        entry("Hallowed Bolt (stack)", 'cast', "One stack is assigned to each party. Keep them separated.", [CW, GE], { covers: 'knight-stack' }),
        entry("Divine Ruination", 'cast', "The add aims a wide line at a tethered player. Bait it outward away from the other groups.", [CW, AK, GE], { covers: 'knight-line' }),
        entry("Balance Asunder", 'enrage', "Damage scales with Swordplay and a full gauge wipes the alliance.", [CW, AK, GE], { covers: 'colosseum', lethal: true }),
        entry("Crush Accessory and Frostbite", 'arena', "The cast covers the floor with dangerous ice. Move to the backs of the platforms before it resolves.", [CW, AK, GE], { covers: 'crush-accessory', lethal: true }),
        entry("Icewolf and Burst", 'add', "Kill the wolves on safe platforms before Burst deals heavy room damage. Killing them clears the ice.", [CW, AK, GE, PT], { covers: 'crush-accessory' }),
        entry("Judgment Blade", 'cast', "The planted-sword version of T.G. Holy Sword resolves as this outer hit.", [AK, BG], { covers: 'sword-in' }),
        entry("Northswain's Strike", 'cast', "The horizontal-sword version of T.G. Holy Sword resolves as this inner hit.", [AK, BG], { covers: 'sword-out' }),
      ],
    },
    {
      encounterId: 'ultima',
      entries: [
        entry("Holy IV", 'cast', "Spread targeted circles and move out of ground circles, including after Auralight.", [CW, AK, GE], { covers: 'holy' }),
        entry("Auralight and ice walls", 'arena', "A close burst and three lines divide the arena with impassable ice walls.", [CW, AK, GE], { covers: 'auralight' }),
        entry("Flare IV", 'cast', "Proximity marks should be taken away from one another and the group.", [CW, AK, GE], { covers: 'flare' }),
        entry("Grand Cross, Auracite Shard and Plummet", 'cast', "Dodge three falling shards and their crossing lines. In the last phase, account for the shift of the first two.", [CW, AK, GE], { covers: 'grand-cross', lethal: true }),
        entry("Demi-Aquarius and Dark Ewer", 'add', "Demi-Famfrit sends moving ewers along straight lines while Ultima uses Auralight.", [CW, AK, GE], { covers: 'aquarius' }),
        entry("Demi-Aries and Time Eruption", 'add', "Demi-Belias marks fast and slow clocks. Move into the fast tiles after they explode.", [CW, AK, GE], { covers: 'aries' }),
        entry("Demi-Leo, Sanction and Towerfall", 'add', "Demi-Hashmal cuts towers that fall along the slope side.", [CW, AK, GE], { covers: 'leo', lethal: true }),
        entry("Dark Cannonade", 'debuff', "One set of adds marks players with triangles. Pair with another marked player.", [CW, AK, GE], { covers: 'demi-triangles' }),
        entry("Earth Hammer and Hammerfall", 'cast', "A falling weight leaves a proximity impact during the combo.", [CW, AK, GE], { covers: 'demi-hammer' }),
        entry("Extreme Edge", 'cast', "Hashmal charges across the side of the burning arm while ewers and Eruption restrict movement.", [CW, AK, GE], { covers: 'extreme-edge', lethal: true }),
        entry("Eruption", 'cast', "Belias places consecutive ground bursts under marked players.", [CW, AK, GE], { covers: 'extreme-edge' }),
        entry("Demis' ultimate casts", 'transition', "All three cast Landwaster, Tsunami and Hellfire, then are interrupted by allied NPCs.", [CW, AK], { covers: 'ultimate-illusion' }),
        entry("Ultimate Illusion and Barrier", 'cast', "Shelter in the temporary barrier before the platform outside it is destroyed.", [CW, AK, GE], { covers: 'ultimate-illusion', lethal: true }),
        entry("Ruination", 'add', "Destroy the attackable serpent within the barrier before its gauge drains.", [CW, GE], { covers: 'ultimate-illusion', lethal: true }),
        entry("Barrier damage and checkpoint", 'transition', "Heal continuous raid damage during the barrier sequence. The new arena begins a checkpoint.", [CW, GE], { covers: 'ultimate-illusion' }),
        entry("Redemption", 'cast', "Single-target tankbuster in the last phase.", [CW, AK, GE], { covers: 'redemption' }),
        entry("Demi-Virgo (Dominion lines)", 'add', "Edge adds telegraph parallel lines that shift sideways with the March cast.", [CW, AK, GE], { covers: 'march-lines' }),
        entry("Eastward March", 'cast', "Moves summoned hazards east before they resolve.", [CW, AK, GE], { covers: 'march-lines' }),
        entry("Westward March", 'cast', "Moves summoned hazards west before they resolve.", [CW, AK, GE], { covers: 'march-lines' }),
        entry("Demi-Virgo (Dominion clashes)", 'add', "Follow floor arrows into final circles, one player per circle, to intercept falling adds and avoid Ultimate Flare.", [CW, AK, GE], { covers: 'virgo-clash', lethal: true }),
        entry("Clashing, Penultima and Fearless", 'debuff', "The player who intercepts a circle takes the clash hit and gains a damage buff.", [CW, AK, GE], { covers: 'virgo-clash' }),
        entry("Demi-Virgo (Life Drain tether)", 'add', "The Dominion tethers to one player. Another player can intercept the tether.", [CW, AK, GE], { covers: 'life-drain' }),
        entry("Embrace and Bind", 'arena', "Faint blue floor traps expand into binding circles when stepped on.", [CW, AK, GE], { covers: 'embrace' }),
        entry("Cataclysm", 'cast', "A knockback begins the ice-wall maze. Reach the lit area under Ultima to regain actions before the rear-to-front AoE catches you.", [CW, AK, GE], { covers: 'cataclysm', lethal: true }),
        entry("Acceleration Bomb", 'debuff', "Stop moving and acting as the die expires, then continue through the maze.", [CW, GE], { covers: 'cataclysm' }),
        entry("Maze circles and final marks", 'arena', "Dodge the maze hazards. Players marked by Holy IV or Flare IV move away from the group at the exit.", [CW, GE], { covers: 'cataclysm' }),
        entry("Holy", 'cast', "The combat roster records Holy. Its exact player-facing cue is unconfirmed.", [AK]),
        entry("Shockwave", 'cast', "Knockback sends players to the back of the room at the start of the Cataclysm maze.", [AK, FF, CW], { covers: 'cataclysm' }),
        entry("Dominion Bombardment and Ray of Light", 'cast', "Combat data names two area casts by Dominions. Their exact assignment to line and maze hazards remains unconfirmed.", [AK]),
        entry("Aspersory, Materialize and Prevailing Current", 'add', "Combat data records these water effects near the Demi-Aquarius actions. Their precise relation to the moving ewers is unconfirmed.", [AK, CW]),
        entry("Out of the Action", 'debuff', "Player abilities are unavailable in the maze until they reach the lit patch under Ultima.", [AK, CW, GE], { covers: 'cataclysm' }),
        entry("Guardians’ Aegis", 'debuff', "The barrier protects players who shelter inside it for Ultimate Illusion.", [AK, CW, GE], { covers: 'ultimate-illusion', lethal: true }),
      ],
    },
  ],
};
