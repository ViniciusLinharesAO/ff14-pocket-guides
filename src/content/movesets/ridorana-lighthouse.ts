import type { Moveset, MovesetEntry, MovesetKind } from '../moveset';

const CW = "https://ffxiv.consolegameswiki.com/wiki/The_Ridorana_Lighthouse";
const PG = "https://ffxiv.guide/sb/the-ridorana-lighthouse";
const AK = "https://ffxivguide.akurosia.org/sb/the-ridorana-lighthouse.html";
const FF = "https://finalfantasy.fandom.com/wiki/The_Ridorana_Lighthouse";
const GE = "https://ffxiv.gamerescape.com/wiki/The_Ridorana_Lighthouse";
const JP = "https://ff14a.net/raids-ridorana";
const LO = "https://jp.finalfantasyxiv.com/lodestone/character/753030/blog/3805085/";
const BG = "https://nowff14.blogspot.com/2021/02/The-Ridorana-Lighthouse.html";
const researchedOn = '2026-12-03';

function entry(name: string, kind: MovesetKind, effect: string, sources: string[], options?: Pick<MovesetEntry, 'covers' | 'omit' | 'lethal'>): MovesetEntry {
  return { name, kind, effect, sources, ...options };
}

export const ridoranaLighthouseMoveset: Moveset = {
  dutyId: 'ridorana-lighthouse',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "FFXIV Online Community Wiki — The Ridorana Lighthouse", url: CW, supports: "Encounter order, major casts, debuffs and add checks.", accessed: researchedOn },
    { title: "FFXIV Pocket Guide — The Ridorana Lighthouse", url: PG, supports: "Alternative patterns, markers and player responses.", accessed: researchedOn },
    { title: "Akurōsia — The Ridorana Lighthouse combat data", url: AK, supports: "Enemy, cast and status names from combat records.", accessed: researchedOn },
    { title: "Final Fantasy Wiki — The Ridorana Lighthouse", url: FF, supports: "Phase descriptions and action names.", accessed: researchedOn },
    { title: "Gamer Escape — The Ridorana Lighthouse", url: GE, supports: "Boss-specific strategy tables and additional cues.", accessed: researchedOn },
    { title: "攻略:ark — The Ridorana Lighthouse", url: JP, supports: "Launch-era visual cues and the water and computation sequences.", accessed: researchedOn },
    { title: "Cham Miyan — Ridorana Lighthouse combat notes", url: LO, supports: "Original player account of Yiazmat’s add phase, late tornadoes, and AoEs.", accessed: researchedOn },
    { title: "いまさら攻略FF14 — The Ridorana Lighthouse", url: BG, supports: "Late Growing Threat and Yiazmat’s HP changes.", accessed: researchedOn },
  ],
  sourceGap: "Gamer Escape was reachable through indexed excerpts. Wind Azer Explosion and the Archaeodemon’s Face Off still lack verified standalone tells.",
  audit: {
    on: researchedOn,
    by: "Codex independent moveset auditor",
    method: 'subagent',
    encounters: ["famfrit", "belias", "construct-7", "yiazmat"],
    added: 5,
    notes: "Compared independent encounter tables, combat data and launch-era play reports. Confirmed water and tornado cues, corrected Rake targeting and Computation Error, and added five missing statuses or variants. Wind Azer Explosion and Face Off remain unverified. Sources disagree on Time Bomb rotation increments.",
  },
  encounters: [
    {
      encounterId: 'famfrit',
      entries: [
        entry("Tide Pod", 'cast', "Single-target tankbuster.", [CW, PG, AK], { covers: 'tide-pod' }),
        entry("Water IV", 'cast', "Unavoidable room-wide damage.", [CW, PG, AK], { covers: 'water-iv' }),
        entry("Briny Cannonade", 'cast', "Purple markers lead to circular blasts at player locations.", [CW, PG, AK], { covers: 'briny-cannonade' }),
        entry("Tsunami", 'cast', "A center knockback is followed by repeated outward streams aimed where the ewer mouth points.", [CW, PG, AK, JP], { covers: 'tsunami', lethal: true }),
        entry("Damaging outer rim", 'arena', "The outer floor damages players pushed into it during Tsunami.", [CW], { covers: 'tsunami' }),
        entry("Dark Rain (ground circles)", 'cast', "Repeated circles appear at player positions.", [CW, PG, AK], { covers: 'dark-rain' }),
        entry("Dark Ewer and Materialize", 'add', "Moving water hazards travel in straight lanes or orbit on different rings.", [CW, PG, AK], { covers: 'dark-ewer' }),
        entry("Darkening Rainfall", 'transition', "Dark puddles restrict movement before the Dark Rain blobs appear.", [CW, PG, AK, JP], { covers: 'dark-rain' }),
        entry("Dark Rain (adds)", 'add', "Kill the rain adds before their room-wide explosions.", [CW, PG, AK], { covers: 'darkening-deluge', lethal: true }),
        entry("Explosion", 'enrage', "Surviving rain blobs explode and apply Magic Vulnerability Up. Multiple blasts can wipe the raid.", [CW, PG, AK], { covers: 'darkening-deluge', lethal: true }),
        entry("Dark Cannonade", 'debuff', "Red triangle players avoid the knock-up by pairing with another marked player.", [CW, PG, AK], { covers: 'dark-cannonade' }),
        entry("Darkening Deluge", 'cast', "The Dark Rain blobs emerge after the earlier Darkening Rainfall puddles.", [AK, JP], { covers: 'darkening-deluge' }),
        entry("Jet", 'cast', "Damage from water pouring from ewers and the sustained Tsunami stream.", [AK, JP], { covers: 'dark-ewer' }),
      ],
    },
    {
      encounterId: 'belias',
      entries: [
        entry("Fire", 'cast', "Single-target tankbuster.", [CW, PG, AK], { covers: 'fire' }),
        entry("Fire IV", 'cast', "Room-wide damage.", [CW, PG, AK], { covers: 'fire-iv' }),
        entry("Time Eruption", 'cast', "Clocks on a three-by-three floor grid explode at two speeds.", [CW, PG, AK], { covers: 'time-eruption' }),
        entry("Crimson Cyclone", 'cast', "Two copies dash to arrows and then turn in the arrows’ direction.", [CW, PG, AK], { covers: 'crimson-cyclone' }),
        entry("The Hand of Time", 'cast', "Nails tether players, who take more Burns and Slow the closer they stand. Crossing a tether inflicts Stop.", [CW, PG, AK], { covers: 'hand-of-time' }),
        entry("Eruption", 'cast', "Successive ground circles baited on players.", [PG, AK], { covers: 'eruption' }),
        entry("Gigas and Mana intermission", 'add', "Three adds charge Mana and protect one another when close. Separate and destroy them.", [CW, PG, AK], { covers: 'hellfire' }),
        entry("Hellfire", 'enrage', "Raid damage scales with the intermission gauge, with full Mana risking a wipe.", [CW, PG, AK], { covers: 'hellfire', lethal: true }),
        entry("Time Bomb", 'arena', "When a clock resolves, its hand points along the cone. Briefly stepping onto it rotates the hand.", [CW, PG, AK, JP], { covers: 'time-bomb' }),
      ],
    },
    {
      encounterId: 'construct-7',
      entries: [
        entry("Destroy", 'cast', "Single-target tankbuster.", [CW, PG, AK], { covers: 'destroy' }),
        entry("Accelerate", 'cast', "Stack marker overlaps player-targeted circles. Marked circles separate from the stack.", [CW, PG, AK], { covers: 'accelerate' }),
        entry("Pulverize", 'cast', "Point-blank blast followed by circles under distant players.", [CW, PG, AK], { covers: 'pulverize' }),
        entry("Compress", 'cast', "A line AoE that gains extra lanes in the later Annihilation Mode.", [CW, PG, AK], { covers: 'compress' }),
        entry("Loose Cog and Triboelectricity", 'arena', "Persistent cog circles constrain the arena before the divebomb and proximity hit.", [CW, PG, AK], { covers: 'ignite' }),
        entry("Ignite", 'cast', "Construct 7 charges from the rim as marked players drop circles.", [CW, PG, AK], { covers: 'ignite' }),
        entry("Lithobrake", 'cast', "A center proximity blast after the cogs and charge.", [CW, PG, AK], { covers: 'lithobrake' }),
        entry("Dispose", 'cast', "A series of increasingly dangerous rotating frontal blasts. Follow the back as it rotates.", [CW, PG, AK], { covers: 'dispose', lethal: true }),
        entry("Ventilate", 'cast', "A minor close-range knockback signals another rotation cycle.", [CW, AK], { covers: 'dispose' }),
        entry("Annihilation Mode", 'transition', "Returns to its original mode after the checks with more Compress lanes and a longer Dispose.", [CW, PG, AK], { covers: 'dispose' }),
        entry("Computation Mode and Subtract", 'transition', "HP is reduced to a single-digit number. Four floor circles add one to four to it.", [CW, PG, AK], { covers: 'computation' }),
        entry("Divide by Three", 'cast', "Current HP plus the selected pad must be divisible by three.", [CW, PG, AK], { covers: 'computation' }),
        entry("Divide by Four", 'cast', "Current HP plus the selected pad must be divisible by four.", [CW, PG, AK], { covers: 'computation' }),
        entry("Divide by Five", 'cast', "Current HP plus the selected pad must be divisible by five.", [CW, PG, AK], { covers: 'computation' }),
        entry("Indivisible", 'cast', "Current HP plus the selected pad must be prime. One is excluded.", [CW, PG, AK], { covers: 'computation' }),
        entry("Computation Boost and Computation Error", 'debuff', "A correct answer increases damage dealt. An error increases damage taken.", [CW, PG, AK], { covers: 'computation' }),
        entry("Incinerate", 'cast', "Unavoidable damage after the math phase. Heal the reduced HP once Subtract ends.", [CW, AK], { covers: 'incinerate', lethal: true }),
        entry("Tartarus Mode and Construct 7.1", 'transition', "Alliances enter separate rooms, defeat their add and use the return orb before the check expires.", [CW, PG, AK], { covers: 'tartarus', lethal: true }),
        entry("Ferrofluid, Magnetism and Ultramagnetism", 'debuff', "In alliance A, tethered players with matching charges stand together. Opposite charges separate.", [CW, PG, AK], { covers: 'ferrofluid' }),
        entry("Ballistic Missile and Explosion", 'add', "Alliance B dodges missiles traversing the test chamber.", [CW, PG, AK], { covers: 'missiles' }),
        entry("Acceleration Bomb", 'debuff', "In alliance C, stop movement and all actions when the die expires.", [CW, PG, AK], { covers: 'acceleration-bomb' }),
        entry("HP Boost +1 to +4", 'debuff', "The corresponding HP increase lasts while the player occupies a numbered circle.", [AK, GE, JP], { covers: 'computation' }),
        entry("Paralysis", 'debuff', "Triboelectricity can paralyze players caught inside a cog hazard.", [AK, JP], { covers: 'ignite' }),
      ],
    },
    {
      encounterId: 'yiazmat',
      entries: [
        entry("Rake (tankbuster)", 'cast', "A heavy circular tankbuster centered on the main tank can hit nearby allies.", [AK, LO, JP], { covers: 'rake-buster' }),
        entry("Rake (charge)", 'cast', "Arrows preview the direction of repeated charges and stomps. Hits can inflict Damage Down.", [CW, PG, AK], { covers: 'rake-charge' }),
        entry("Gust Front (Dark Gale circles)", 'cast', "Successive circles appear where selected players are standing. Guide sources use different labels for these circles.", [CW, PG, AK, FF], { covers: 'gust' }),
        entry("Stone Breath", 'cast', "Rising on its hind legs reveals a large frontal cone that can petrify.", [CW, PG, AK], { covers: 'stone' }),
        entry("White Breath", 'cast', "A room-wide donut is safe inside the boss’s hitbox.", [CW, PG, AK], { covers: 'white' }),
        entry("Dust Storm", 'cast', "Raidwide damage, increased for players who are levitating during the polarity mechanic.", [CW, PG, AK], { covers: 'dust' }),
        entry("Magnetic Lysis and Magnetic Genesis", 'cast', "Players and floor halves receive charges. Stand on the opposite charge to stay grounded.", [CW, PG, AK], { covers: 'polarity' }),
        entry("Magnetic Levitation", 'debuff', "Matching your polarity to the floor applies Magnetic Levitation, which can outlast the floor. Cross to the opposite charge to remove it.", [CW, PG, AK], { covers: 'polarity', lethal: true }),
        entry("Summon and Wind Azer", 'add', "Wind Azers tether to players and aim Ancient Aero lines along those tethers.", [CW, PG, AK], { covers: 'wind' }),
        entry("Wind Azer Explosion", 'cast', "Logged single-target Wind Azer action. Its independent cue is unconfirmed.", [AK]),
        entry("Cyclone", 'cast', "Room-wide damage throws levitating players out of the arena.", [CW, PG, AK], { covers: 'polarity', lethal: true }),
        entry("Archaeodemon intermission", 'transition', "After Cyclone, three demons charge Mana and protect one another when close.", [CW, PG, AK], { covers: 'solar-storm' }),
        entry("Karma and Unholy Darkness", 'cast', "A demon’s frontal cone and ground circle must be avoided while killing it.", [CW, AK], { covers: 'solar-storm' }),
        entry("Face Off", 'cast', "Recorded single-target Archaeodemon action with no independently verified tell.", [AK]),
        entry("Heart of the Dragon", 'add', "The targetable heart appears after the demons die. Break it before full Mana.", [CW, PG, AK], { covers: 'solar-storm', lethal: true }),
        entry("Solar Storm", 'enrage', "Alliance damage scales with Mana, with full gauge causing a wipe in normal play.", [CW, PG, AK], { covers: 'solar-storm', lethal: true }),
        entry("Death Strike", 'cast', "Stack together to share the marked hit.", [CW, PG, AK], { covers: 'death-strike' }),
        entry("Growing Threat", 'cast', "The boss gains Damage Up in its later phase.", [CW, PG, AK], { covers: 'threat' }),
        entry("Gale Gaol and Whipping Winds", 'add', "Late targeted circles place stationary damaging tornadoes. Bait them toward the rim.", [AK, LO], { covers: 'gale-gaol' }),
        entry("Turbulence", 'cast', "A moving tornado deals damage and knocks players away. Dodge its path.", [AK, LO], { covers: 'turbulence' }),
        entry("Death Strike (add phase)", 'cast', "Separate simultaneous alliance stack marks and share your own party’s hit.", [AK, LO], { covers: 'death-strike' }),
        entry("Borne Heart and Heartless", 'transition', "The heart becomes vulnerable after the demons and breaking it reduces Yiazmat’s maximum HP.", [AK, LO], { covers: 'solar-storm' }),
        entry("Threatened", 'debuff', "Yiazmat’s maximum HP decreases when the late Growing Threat buffs its damage.", [AK, BG], { covers: 'threat' }),
      ],
    },
  ],
};
