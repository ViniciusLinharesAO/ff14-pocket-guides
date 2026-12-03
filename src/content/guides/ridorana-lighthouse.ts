import type { Guide } from '../types';
import { ridoranaVisuals } from './ridorana-visuals';
import { withVisuals } from './shared';

const researchedOn = '2026-12-03';

const guide: Guide = {
  dutyId: 'ridorana-lighthouse',
  difficulty: 'normal',
  sources: [
    { title: "FFXIV Online Community Wiki — The Ridorana Lighthouse", url: "https://ffxiv.consolegameswiki.com/wiki/The_Ridorana_Lighthouse", supports: "Encounter order, major casts, debuffs and add checks.", accessed: researchedOn },
    { title: "FFXIV Pocket Guide — The Ridorana Lighthouse", url: "https://ffxiv.guide/sb/the-ridorana-lighthouse", supports: "Alternative patterns, markers and player responses.", accessed: researchedOn },
    { title: "Akurōsia — The Ridorana Lighthouse combat data", url: "https://ffxivguide.akurosia.org/sb/the-ridorana-lighthouse.html", supports: "Enemy, cast and status names from combat records.", accessed: researchedOn },
    { title: "攻略:ark — The Ridorana Lighthouse", url: "https://ff14a.net/raids-ridorana", supports: "Launch-era visual cues and the water and computation sequences.", accessed: researchedOn },
    { title: "Cham Miyan — Ridorana Lighthouse combat notes", url: "https://jp.finalfantasyxiv.com/lodestone/character/753030/blog/3805085/", supports: "Original player account of Yiazmat’s add phase, late tornadoes, and AoEs.", accessed: researchedOn },
    { title: "Square Enix — The Ridorana Lighthouse", url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/390fb10fd68/", supports: "Official duty name, level and item-level requirement.", accessed: researchedOn },
  ],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: "Four bosses. Detailed phase orders remain approximate where the fight repeats or skips mechanics. Wind Azer Explosion and Face Off have unconfirmed player-facing tells.",
  },
  encounters: [
    {
      id: 'famfrit',
      name: "Famfrit, the Darkening Cloud",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Watch where the ewer points after knockback. During the rain check, focus the blobs and find a partner for red triangle markers.",
      mechanics: [
        {
          id: 'tide-pod',
          name: "Tide Pod",
          tell: "Famfrit casts a single-target water attack.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Mitigate the hit on the main tank.",
        },
        {
          id: 'water-iv',
          name: "Water IV",
          tell: "Famfrit casts Water IV, including near the add check.",
          categories: ["raidwide"], severity: 'moderate', summary: false,
          action: "Mitigate and heal the alliance-wide damage.",
        },
        {
          id: 'briny-cannonade',
          name: "Briny Cannonade",
          tell: "Purple markers and circles appear on selected players.",
          categories: ["spread"], severity: 'high', summary: true,
          action: "Take the marked circles away from allies and from each other.",
        },
        {
          id: 'tsunami',
          name: "Tsunami",
          tell: "Famfrit moves to center, knocks the raid away, and turns the ewer overhead.",
          categories: ["knockback", "cone", "arena"], severity: 'lethal', summary: true,
          action: "Stay on the floor after the push and move away from the ewer’s mouth before it pours.",
          details: [
            "The mouth can point to the same side again. Read it each time and stay clear of the damaging rim. The stream can hit and knock back repeatedly.",
          ],
        },
        {
          id: 'dark-rain',
          name: "Dark Rain / Darkening Rainfall",
          tell: "Small circles follow selected players. Larger pools can appear around the rain phase.",
          categories: ["puddle", "arena"], severity: 'high', summary: true,
          action: "Keep moving out of the player-baited circles and avoid the puddles left around the arena.",
          details: [
            "Leave a clear route when baiting circles near other water hazards.",
          ],
        },
        {
          id: 'dark-ewer',
          name: "Dark Ewer",
          tell: "Ewers appear at the rim or on separate rings and pour water beneath them.",
          categories: ["arena", "aoe"], severity: 'high', summary: true,
          action: "Step out of moving water. Check whether the ewers cross the arena or follow rings.",
          details: [
            "Ewers starting together at the rim cross the floor in straight paths. Ewers separated by radius travel around their respective rings.",
          ],
        },
        {
          id: 'darkening-deluge',
          name: "Darkening Deluge / Dark Rain",
          tell: "Attackable blobs emerge among the rain puddles.",
          categories: ["adds", "enrage", "raidwide"], severity: 'lethal', summary: true,
          action: "Switch to the Dark Rain blobs and kill them before Explosion.",
          details: [
            "One blob per alliance is a common distribution when there are three. Explosion hits the alliance and applies Magic Vulnerability Up, which makes surviving blasts more dangerous.",
          ],
          roles: {
            dps: "Switch to the nearest unchecked blob promptly.",
            healer: "Prepare for Water IV around the add sequence.",
          },
        },
        {
          id: 'dark-cannonade',
          name: "Dark Cannonade",
          tell: "Red triangles appear over selected players.",
          categories: ["stack"], severity: 'high', summary: true,
          action: "If you get a red triangle, pair up with another player who also has a triangle.",
          details: [
            "Two marked players are enough. A lone marked player is thrown into the air and takes more damage.",
          ],
        },
      ],
      phases: [
        {
          id: 'opening', name: "Water attacks", order: 'variable',
          sequence: [{ mechanic: 'tide-pod' }, { mechanic: 'water-iv' }, { mechanic: 'briny-cannonade' }, { mechanic: 'tsunami' }, { mechanic: 'dark-rain' }, { mechanic: 'dark-ewer' }],
        },
        {
          id: 'rain', name: "Rain check and repeats", order: 'variable',
          sequence: [{ mechanic: 'dark-rain' }, { mechanic: 'darkening-deluge' }, { mechanic: 'dark-cannonade' }, { mechanic: 'water-iv' }, { mechanic: 'tsunami' }],
        },
      ],
    },
    {
      id: 'belias',
      name: "Belias, the Gigas",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Read the speed of the clocks and the direction of charge arrows. Spread the Gigas apart when the Mana gauge appears.",
      mechanics: [
        {
          id: 'fire',
          name: "Fire",
          tell: "Belias casts Fire at the main tank.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Mitigate the single-target hit.",
        },
        {
          id: 'fire-iv',
          name: "Fire IV",
          tell: "Belias casts Fire IV.",
          categories: ["raidwide"], severity: 'moderate', summary: false,
          action: "Mitigate and heal the whole party.",
        },
        {
          id: 'time-eruption',
          name: "Time Eruption",
          tell: "The floor fills with clocks that spin at two speeds.",
          categories: ["arena", "aoe"], severity: 'high', summary: true,
          action: "Start on a slow clock. After the fast clocks explode, step into a cleared fast tile.",
        },
        {
          id: 'crimson-cyclone',
          name: "Crimson Cyclone",
          tell: "Two copies appear at the edge with turn arrows on the grid.",
          categories: ["line", "arena"], severity: 'high', summary: true,
          action: "Find a tile clear of both clones’ incoming lines and the turns indicated by the arrows.",
        },
        {
          id: 'hand-of-time',
          name: "The Hand of Time",
          tell: "Nails place long tethers on random players.",
          categories: ["tether", "debuff"], severity: 'high', summary: true,
          action: "If tethered, move well away from your nail. Everyone else, stay out of the tethers.",
          details: [
            "Burns and Slow are stronger near the nail. Crossing another player’s tether can inflict Stop.",
          ],
        },
        {
          id: 'eruption',
          name: "Eruption",
          tell: "Ground circles reappear beneath selected moving players.",
          categories: ["puddle"], severity: 'moderate', summary: false,
          action: "Walk successive circles away from the group.",
        },
        {
          id: 'hellfire',
          name: "Gigas / Hellfire",
          tell: "Three Gigas appear and the Mana gauge begins to rise.",
          categories: ["adds", "enrage", "raidwide"], severity: 'lethal', summary: true,
          action: "Separate and kill the Gigas before full Mana, then regroup for Hellfire.",
          details: [
            "Nearby Gigas shield each other. Hellfire gets stronger as the gauge fills.",
          ],
          roles: {
            tank: "Pull your alliance’s Gigas away from the other adds and Belias.",
            healer: "Mitigate and heal Hellfire after the adds die.",
          },
        },
        {
          id: 'time-bomb',
          name: "Time Bomb",
          tell: "Four clocks appear and each points toward the area it will attack.",
          categories: ["cone", "arena"], severity: 'high', summary: true,
          action: "Find an open tile outside the directions shown by the clock hands.",
          details: [
            "Stepping onto a clock can rotate its hand. If you change a clock, recheck where it now points before the attack resolves.",
          ],
        },
      ],
      phases: [
        {
          id: 'clocks', name: "Clocks and charges", order: 'variable',
          sequence: [{ mechanic: 'fire' }, { mechanic: 'fire-iv' }, { mechanic: 'time-eruption' }, { mechanic: 'crimson-cyclone' }, { mechanic: 'hand-of-time' }, { mechanic: 'eruption' }],
        },
        {
          id: 'mana', name: "Mana check", order: 'fixed',
          sequence: [{ mechanic: 'hellfire' }],
        },
        {
          id: 'late', name: "Overlapping patterns", order: 'variable',
          sequence: [{ mechanic: 'time-bomb' }, { mechanic: 'crimson-cyclone' }, { mechanic: 'time-eruption' }, { mechanic: 'hand-of-time' }, { mechanic: 'fire-iv' }],
        },
      ],
    },
    {
      id: 'construct-7',
      name: "Construct 7",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Follow the boss’s back during Dispose. During Computation Mode, use the numbered pads to make your current HP satisfy the command.",
      mechanics: [
        {
          id: 'destroy',
          name: "Destroy",
          tell: "Construct 7 casts Destroy on the main tank.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Mitigate the main-tank hit.",
        },
        {
          id: 'accelerate',
          name: "Accelerate",
          tell: "A stack marker and player-targeted circle marks appear together.",
          categories: ["stack", "spread"], severity: 'high', summary: true,
          action: "Take orange marks away and share the stack with unmarked players.",
        },
        {
          id: 'pulverize',
          name: "Pulverize",
          tell: "Construct 7 prepares a close burst, often followed by ground circles and Compress.",
          categories: ["aoe", "puddle"], severity: 'high', summary: true,
          action: "Step clear of melee range, then dodge any circles under distant players.",
        },
        {
          id: 'compress',
          name: "Compress",
          tell: "Construct 7 aims a line, with additional lines after the later Annihilation Mode.",
          categories: ["line"], severity: 'high', summary: true,
          action: "Step sideways out of the charge lane. Read every lane when the later pattern crosses.",
        },
        {
          id: 'ignite',
          name: "Ignite / Loose Cogs",
          tell: "Cog circles cover parts of the floor and Construct 7 appears at the rim.",
          categories: ["line", "arena", "spread"], severity: 'high', summary: true,
          action: "Leave the dive path and spread marked circles on clear floor between the cog hazards.",
          details: [
            "Watch the direction the boss faces. The cogs can inflict Paralysis.",
          ],
        },
        {
          id: 'lithobrake',
          name: "Lithobrake",
          tell: "A center proximity marker appears after the dive sequence.",
          categories: ["proximity"], severity: 'high', summary: true,
          action: "Get away from the center impact, then return close for Dispose.",
        },
        {
          id: 'dispose',
          name: "Dispose",
          tell: "Construct 7 moves to center and turns its upper body before firing.",
          categories: ["cone", "arena"], severity: 'lethal', summary: true,
          action: "Get behind Construct 7 and follow its back until the whole rotation ends.",
          details: [
            "The arena-long frontal blast has no ground telegraph. Ventilate is a close knockback that can signal a repeat. A red glow later means extra hits and faster turns.",
          ],
        },
        {
          id: 'computation',
          name: "Computation Mode / Subtract",
          tell: "Your HP drops to a single digit and four pads appear, marked +1 through +4.",
          categories: ["arena", "debuff"], severity: 'high', summary: true,
          action: "Read your current HP and stand in the pad that makes it match the command. Stay off the pads if it already matches.",
          details: [
            "Divide by Three, Four or Five means the resulting HP must be a multiple of that number. Indivisible asks for a prime. One is not prime.",
            "The pad bonus lasts only while you stand on it. For example, with 2 HP and a multiple-of-three command, stand on +1 or +4. Recalculate for each command.",
            "Computation Boost increases damage dealt. Computation Error increases damage taken.",
          ],
        },
        {
          id: 'incinerate',
          name: "Incinerate",
          tell: "The math phase ends but players keep their low current HP.",
          categories: ["raidwide"], severity: 'lethal', summary: true,
          action: "Restore HP immediately when Subtract wears off, then mitigate the raidwide.",
          roles: {
            healer: "Prepare a party heal for the end of Subtract.",
          },
        },
        {
          id: 'tartarus',
          name: "Tartarus Mode",
          tell: "Each alliance is teleported to its own chamber.",
          categories: ["adds", "enrage"], severity: 'lethal', summary: true,
          action: "Kill your Construct 7.1 and enter the return orb before the check ends.",
          details: [
            "Each chamber has a different test. A uses polarity tethers, B uses missiles and C uses Acceleration Bomb.",
          ],
        },
        {
          id: 'ferrofluid',
          name: "Alliance A / Ferrofluid",
          tell: "Construct 7.1 gives paired players plus or minus markers.",
          categories: ["tether", "debuff"], severity: 'high', summary: true,
          action: "Bring matching signs together. Move apart from a tethered player with the opposite sign.",
        },
        {
          id: 'missiles',
          name: "Alliance B / Ballistic Missile",
          tell: "Missiles travel across the separate test chamber.",
          categories: ["adds", "line"], severity: 'moderate', summary: false,
          action: "Watch the missile paths and move away before they pass.",
        },
        {
          id: 'acceleration-bomb',
          name: "Alliance C / Acceleration Bomb",
          tell: "Construct 7.1 applies a countdown debuff with a die over your head.",
          categories: ["debuff"], severity: 'high', summary: true,
          action: "Stop moving, casting and attacking before the die reaches zero.",
          details: [
            "Stop auto-attacks too and wait for the debuff to disappear.",
          ],
        },
      ],
      phases: [
        {
          id: 'opening', name: "Annihilation Mode", order: 'variable',
          sequence: [{ mechanic: 'destroy' }, { mechanic: 'accelerate' }, { mechanic: 'pulverize' }, { mechanic: 'compress' }, { mechanic: 'ignite' }, { mechanic: 'lithobrake' }, { mechanic: 'dispose' }],
        },
        {
          id: 'math', name: "Computation Mode", order: 'fixed',
          sequence: [{ mechanic: 'computation' }, { mechanic: 'incinerate' }],
        },
        {
          id: 'chambers', name: "Tartarus Mode", order: 'variable',
          sequence: [{ mechanic: 'tartarus' }, { mechanic: 'ferrofluid' }, { mechanic: 'missiles' }, { mechanic: 'acceleration-bomb' }],
        },
        {
          id: 'late', name: "Enhanced Annihilation Mode", order: 'variable',
          sequence: [{ mechanic: 'accelerate' }, { mechanic: 'compress' }, { mechanic: 'ignite' }, { mechanic: 'lithobrake' }, { mechanic: 'dispose' }],
        },
      ],
    },
    {
      id: 'yiazmat',
      name: "Yiazmat",
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: "Stand on the floor half opposite your charge. Separate the Archaeodemons and break the heart before Mana fills.",
      mechanics: [
        {
          id: 'rake-buster',
          name: "Rake (tankbuster)",
          tell: "Rake targets the main tank without a ground route of arrows.",
          categories: ["tankbuster", "aoe"], severity: 'high', summary: true,
          action: "Mitigate the circular buster and give the main tank space.",
        },
        {
          id: 'rake-charge',
          name: "Rake (charge)",
          tell: "A large arrow shows the initial direction. Further arrows show the turns.",
          categories: ["line", "aoe"], severity: 'high', summary: true,
          action: "Read each arrow and get off the charge path before Yiazmat turns and stomps.",
          details: [
            "A hit can inflict Damage Down.",
          ],
        },
        {
          id: 'gust',
          name: "Gust Front",
          tell: "Successive ground circles follow selected players.",
          categories: ["puddle"], severity: 'moderate', summary: false,
          action: "Move out of the circles and leave each new drop away from other players.",
        },
        {
          id: 'stone',
          name: "Stone Breath",
          tell: "Yiazmat turns and stands on its hind legs.",
          categories: ["cone"], severity: 'high', summary: true,
          action: "Move behind Yiazmat when it rears up.",
          details: [
            "The frontal hit Petrifies players.",
          ],
        },
        {
          id: 'white',
          name: "White Breath",
          tell: "The boss prepares an icy breath across the room outside its hitbox.",
          categories: ["donut"], severity: 'high', summary: true,
          action: "Get inside Yiazmat’s hitbox.",
        },
        {
          id: 'dust',
          name: "Dust Storm",
          tell: "Yiazmat prepares room-wide damage, sometimes during Magnetic Lysis.",
          categories: ["raidwide"], severity: 'moderate', summary: false,
          action: "Stay grounded and heal the raidwide.",
        },
        {
          id: 'polarity',
          name: "Magnetic Lysis / Cyclone",
          tell: "Plus and minus signs appear on players as the floor divides into two charges.",
          categories: ["arena", "debuff", "raidwide"], severity: 'lethal', summary: true,
          action: "Match your symbol to the opposite floor half and stay grounded for Cyclone.",
          details: [
            "Plus players go to the minus half. Minus players go to the plus half. Crossing to the opposite side clears Magnetic Levitation.",
            "Levitation can persist when the floor markings disappear. Fix your position while the halves are still visible. Cyclone ejects levitating players and also hits the grounded raid.",
          ],
          roles: {
            healer: "Top off your group for Cyclone.",
          },
        },
        {
          id: 'wind',
          name: "Summon / Wind Azers",
          tell: "Wind Azers spawn and tether to players.",
          categories: ["adds", "line", "tether"], severity: 'high', summary: true,
          action: "Kill the azers and aim their Ancient Aero lines away from the group if tethered.",
        },
        {
          id: 'solar-storm',
          name: "Heart of the Dragon / Solar Storm",
          tell: "After Cyclone, Yiazmat becomes untargetable and three demons start filling a Mana gauge.",
          categories: ["adds", "raidwide", "enrage"], severity: 'lethal', summary: true,
          action: "Separate and kill the Archaeodemons, break the heart and regroup for Solar Storm.",
          details: [
            "Dodge Karma’s frontal cone and Unholy Darkness circles. When the demons die, switch to the exposed heart. Breaking it reduces Yiazmat’s maximum HP.",
            "Solar Storm gets stronger with Mana. A full gauge can wipe the alliance.",
          ],
          roles: {
            tank: "Take one demon per alliance and keep them apart.",
            healer: "Shield and heal Solar Storm after the heart breaks.",
          },
        },
        {
          id: 'death-strike',
          name: "Death Strike",
          tell: "A stack marker appears. During the add phase, each alliance can get its own.",
          categories: ["stack"], severity: 'high', summary: true,
          action: "Share the stack. During the demon phase, keep the alliance stacks separate.",
        },
        {
          id: 'threat',
          name: "Growing Threat",
          tell: "Yiazmat glows as it gains Damage Up and its maximum HP decreases.",
          categories: ["debuff"], severity: 'moderate', summary: false,
          action: "Finish the fight promptly and prepare for stronger incoming hits.",
        },
        {
          id: 'gale-gaol',
          name: "Gale Gaol",
          tell: "Rare late circle marks leave stationary tornadoes when they fall.",
          categories: ["puddle", "spread"], severity: 'high', summary: true,
          action: "Drop the marked circles apart near the edge and stay clear of their tornadoes.",
        },
        {
          id: 'turbulence',
          name: "Turbulence",
          tell: "A tornado crosses the floor and knocks back players it touches.",
          categories: ["arena", "knockback"], severity: 'high', summary: true,
          action: "Stand off the moving tornado’s path.",
        },
      ],
      phases: [
        {
          id: 'opening', name: "Breaths and polarity", order: 'variable',
          sequence: [{ mechanic: 'rake-buster' }, { mechanic: 'gust' }, { mechanic: 'stone' }, { mechanic: 'dust' }, { mechanic: 'white' }, { mechanic: 'polarity' }, { mechanic: 'wind' }, { mechanic: 'rake-charge' }],
        },
        {
          id: 'heart', name: "Mana check", order: 'variable',
          sequence: [{ mechanic: 'solar-storm' }, { mechanic: 'death-strike' }],
        },
        {
          id: 'late', name: "Later repeats and tornadoes", order: 'variable',
          sequence: [{ mechanic: 'threat' }, { mechanic: 'polarity' }, { mechanic: 'death-strike' }, { mechanic: 'turbulence' }, { mechanic: 'gale-gaol' }, { mechanic: 'rake-charge' }],
        },
      ],
    },
  ],
};

export const ridoranaLighthouse = withVisuals(guide, ridoranaVisuals);
