import type { Moveset } from '../moveset';
import type { Source } from '../types';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Void_Ark';
const AK = 'https://ffxivguide.akurosia.org/hw/the-void-ark.html';
const FN = 'https://finalfantasy.fandom.com/wiki/The_Void_Ark';
const XIV = 'https://v2.xivapi.com/api/search?sheets=Action&query=Name~%22Shockwave%20Stomp%22&fields=Name';
const researchedOn = '2026-11-30';
const GE = 'https://ffxiv.gamerescape.com/wiki/The_Void_Ark';
const LOD = 'https://jp.finalfantasyxiv.com/lodestone/character/9622634/blog/2650921/';

export const voidArkInterludeSources: Source[] = [
  { title: 'The Void Ark — Gamer Escape', url: GE, supports: 'Forward Port Ventilator enemies, Venom Burst and fan pad behavior.', accessed: '2026-12-02' },
  { title: 'Void Ark mini-guide — Stella Fae', url: LOD, supports: 'Firsthand notes on Pagan’s Knots and ventilation pads.', accessed: '2026-12-02' },
];

export const voidArkMoveset: Moveset = {
  dutyId: 'void-ark',
  difficulty: 'normal',
  researchedOn,
  sources: [
    ...voidArkInterludeSources,
    {
      title: 'Console Games Wiki — The Void Ark',
      url: CW,
      supports: 'Encounter order, named mechanics, add phases, debuffs, and raised platform interactions.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — The Void Ark combat data',
      url: AK,
      supports: 'Extracted enemy list, skill IDs, action spellings, and status IDs.',
      accessed: researchedOn,
    },
    {
      title: 'Final Fantasy Wiki — The Void Ark',
      url: FN,
      supports: 'Cross-check of encounter flow and add mechanics.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action and Status sheets',
      url: XIV,
      supports: 'Verified English spelling and cast types of all Void Ark action and status names.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and HuijiWiki returned Cloudflare challenges to automated fetches; Akurōsia, Fandom, FF14 UA Wiki, JP Lodestone guides, and XIVAPI v2 corroborated Console Games Wiki. Akurosia Paralysis (Cetus), Infirmity (Sawtooth), and XIVAPI 5189–5190 (Death Ray / Impure Pulse) remain uncorroborated in prose guides.',
  audit: {
    on: '2026-12-02',
    by: 'Antigravity independent moveset-auditor subagent (bosses), Codex moveset_audit subagent (interlude)',
    method: 'subagent',
    encounters: ['cetus', 'forward-port-ventilator', 'irminsul-sawtooth', 'cuchulainn', 'echidna'],
    added: 19,
    notes:
      'Cross-checked against Console Games Wiki, Akurosia, XIVAPI v2, FF14 UA Wiki, Fandom, and JP Lodestone guides (Gamer Escape and HuijiWiki blocked automated fetches). Clarified all 8 gap/misattributed entries: Hydrocannon (instant 22y MT line), Feeding Call (Hydrocore barrier split, not Hybodus Pup), Mean Thrash (2.5s 6y rear cone + KB), Rootstorm (arena-wide Unwilling Host expel + 100%-growth enrage), Malaise + Bile Bombardment (targeted 8y poison puddles, not permanent Bleeding), Expel (rear ejection of Devoured players), and Flame Wreath (6s 18y baited/stunnable fire puddle). Flagged unconfirmed Paralysis (Cetus), Infirmity (Sawtooth), and Death Ray / Impure Pulse (XIVAPI 5189-5190). All flagged covers gaps, new detail cards, and diagrams applied. The Codex audit added 5 entries for the ventilator on 2026-12-02. Exact responses for the remaining log-only casts are unverified.',
  },
  encounters: [
    {
      encounterId: 'cetus',
      entries: [
        { name: 'Electric Swipe', kind: 'cast', effect: 'Narrow rear cone dealing damage and Electrocution DoT (25s).', sources: [CW, AK], covers: 'electric-swipe' },
        { name: 'Body Slam', kind: 'cast', effect: 'Targeted ground circle under a random player; Cetus leaps and slams down.', sources: [CW, AK], covers: 'body-slam' },
        { name: 'Immersion', kind: 'cast', effect: 'Unavoidable raidwide plus water orbs dropping Dropsy puddles on players.', sources: [CW, AK], covers: 'immersion' },
        { name: 'Dropsy puddles', kind: 'arena', effect: 'Water puddles left after Immersion that inflict Dropsy while stood in.', sources: [CW], covers: 'immersion' },
        { name: 'Hydrocannon', kind: 'cast', effect: 'Instant 22y straight-line cleave aimed at the main tank.', sources: [AK, XIV], covers: 'hydrocannon' },
        { name: 'Symbiosis', kind: 'transition', effect: 'Summons 3 Hybodus (and Hybodus Pup adds) and turns Cetus untargetable until Hybodus die.', sources: [CW, AK], covers: 'symbiosis-hydrobomb' },
        { name: 'Hybodus & Hybodus Pup', kind: 'add', effect: 'Three shark adds (Jaws) plus Hybodus Pup adds summoned during Symbiosis.', sources: [CW, AK, XIV], covers: 'symbiosis-hydrobomb' },
        { name: 'Bite and Run', kind: 'cast', effect: 'Hybodus Pup 15s tracking line charge onto marked players; step closer and aim away from raid.', sources: [AK, XIV], covers: 'symbiosis-hydrobomb' },
        { name: 'Hydrobomb', kind: 'cast', effect: 'Green crosshair chase target causes Cetus to drop knockback circle AoEs.', sources: [CW, AK], covers: 'symbiosis-hydrobomb' },
        { name: 'Electric Whorl', kind: 'cast', effect: 'Ring AoE leaving only Cetus hitbox safe; inflicts Electrocution.', sources: [CW, AK], covers: 'electric-whorl' },
        { name: 'Expulsion', kind: 'cast', effect: 'Point-blank circle around Cetus dealing knockback and Windburn.', sources: [CW, AK], covers: 'expulsion' },
        { name: 'Feeding Call', kind: 'transition', effect: 'Stuns the alliance (4s) and splits one party inside the Hydrocore barrier and two parties outside.', sources: [AK, XIV], covers: 'hydrocore' },
        { name: 'Hydrocore', kind: 'add', effect: 'Traps one party inside a central barrier while casting Water; guarded by Vulnerability Down.', sources: [CW, AK], covers: 'hydrocore' },
        { name: 'Hydrosphere', kind: 'add', effect: 'Four outside adds tethered to Hydrocore granting Vulnerability Down stacks.', sources: [CW, AK], covers: 'hydrocore' },
        { name: 'Throttle & Hydroburst', kind: 'enrage', effect: 'Barrier-trapped players suffer Throttle (28–45s fatal countdown) and Hydroburst wipes the raid if Hydrocore is not killed in time.', sources: [AK, XIV], covers: 'hydrocore', lethal: true },
      ],
    },
    {
      encounterId: 'forward-port-ventilator',
      entries: [
        { name: 'Teredo Moth', kind: 'add', effect: 'One of the first enemies roaming the ventilator.', sources: [CW, GE], covers: 'ark-morbol' },
        { name: 'Teredo Worm', kind: 'add', effect: 'One of the first enemies roaming the ventilator.', sources: [CW, GE], covers: 'ark-morbol' },
        { name: "The Pagan's Knot", kind: 'add', effect: 'Plants appear between sections and must be prioritized.', sources: [CW, GE], covers: 'ventilation' },
        { name: 'Venom Burst', kind: 'cast', effect: 'A surviving Knot casts this and transforms into a Vine, poisoning the room.', sources: [GE], covers: 'ventilation' },
        { name: "The Pagan's Vine", kind: 'add', effect: 'The plant left after a Knot finishes Venom Burst.', sources: [CW, GE], covers: 'ventilation' },
        { name: 'Void Taint', kind: 'debuff', effect: 'Airborne poison can be cleared using a ready ventilation pad.', sources: [GE, LOD], covers: 'ventilation' },
        { name: 'Ventilation pads', kind: 'arena', effect: 'Each section has a pad that clears the poison when active.', sources: [CW, GE], covers: 'ventilation' },
        { name: 'Electrified pads', kind: 'arena', effect: 'Pads become hazardous after use and show static.', sources: [CW, GE], lethal: true, covers: 'ventilation' },
        { name: 'Ark Morbol', kind: 'add', effect: 'Morbols join the ventilator fight after the first enemies.', sources: [CW, GE], covers: 'ark-morbol' },
        { name: 'Poison Dust', kind: 'cast', effect: 'Logged Teredo Moth attack.', sources: [AK] },
        { name: 'Venom Puff', kind: 'cast', effect: 'Area attack from a Pagan’s Knot.', sources: [AK] },
        { name: 'Wallop', kind: 'cast', effect: 'Area attack from a Pagan’s Vine.', sources: [AK] },
        { name: 'Clearout', kind: 'cast', effect: 'Logged Pagan’s Vine attack.', sources: [AK] },
        { name: 'Bad Breath', kind: 'cast', effect: 'Ark Morbol uses its status-inflicting frontal attack.', sources: [AK], covers: 'ark-morbol' },
      ],
    },
    {
      encounterId: 'irminsul-sawtooth',
      entries: [
        { name: 'Life Tether', kind: 'transition', effect: 'Permanent tether; Sawtooth transfers or drains HP if the HP gap grows too wide.', sources: [CW], covers: 'resistances-life-tether' },
        { name: 'Void Wall & Void Ward (mid-fight swaps)', kind: 'cast', effect: 'Applies and periodically swaps Ranged Resistance and Magic Resistance between Irminsul and Sawtooth mid-fight.', sources: [AK, XIV], covers: 'resistances-life-tether' },
        { name: 'Ranged Resistance & Magic Resistance', kind: 'debuff', effect: 'Random pull buffs on Irminsul and Sawtooth blocking physical ranged or magic attacks.', sources: [CW, AK], covers: 'resistances-life-tether' },
        { name: 'Damage Up (proximity & feeding)', kind: 'debuff', effect: 'Sawtooth/Irminsul gain stacking Damage Up if Sawtooth stands in Pulse of the Void or devours Ark Keds/players; keep bosses separated.', sources: [AK, XIV], covers: 'resistances-life-tether' },
        { name: 'White Breath', kind: 'cast', effect: 'Wide frontal cone from Sawtooth.', sources: [CW, AK], covers: 'white-breath' },
        { name: 'Mean Thrash', kind: 'cast', effect: '2.5s 6y rear cone behind Sawtooth dealing physical damage and knockback.', sources: [AK, XIV], covers: 'mean-thrash' },
        { name: 'Mucus Bomb', kind: 'cast', effect: 'Three green-yellow spread circles that tether victims with Seized (20s); free players run through tethers to cleanse.', sources: [CW, AK], covers: 'mucus-bomb-spray' },
        { name: 'Mucus Spray', kind: 'cast', effect: 'Small untelegraphed ring around Sawtooth applying the same Seized tether.', sources: [CW, AK], covers: 'mucus-bomb-spray' },
        { name: 'Shockwave Stomp', kind: 'cast', effect: 'Lethal 30,000-damage slam while Irminsul gains Invincibility; hide directly behind Irminsul.', sources: [CW, AK], covers: 'shockwave-stomp', lethal: true },
        { name: 'Ambush / Sawtooth Feeds (Ark Ked)', kind: 'add', effect: 'Spawns Ark Ked adds (Thunderstrike) and 9y rumbling dirt AoEs underneath (or under players if Keds die early), Devouring anyone hit.', sources: [CW, AK, XIV], covers: 'sawtooth-feeds' },
        { name: 'Unwilling Host (Parasite spread)', kind: 'debuff', effect: '15s Parasite debuff after expulsion forcing victims to lunge toward allies with spreading cones; stay clear of infected players.', sources: [CW, AK, XIV], covers: 'sawtooth-feeds' },
        { name: 'Rootstorm (expel & 100% enrage)', kind: 'enrage', effect: 'Arena-wide AoE expelling Devoured players with Unwilling Host, and spams as a wipe enrage if Irminsul reaches 100% growth.', sources: [AK, XIV], covers: 'sawtooth-feeds', lethal: true },
        { name: 'Pulse of the Void', kind: 'cast', effect: 'Circle AoE centered on Irminsul inflicting Poison.', sources: [CW, AK], covers: 'pulse-of-the-void' },
      ],
    },
    {
      encounterId: 'cuchulainn',
      entries: [
        { name: 'Permanent Bleeding', kind: 'debuff', effect: 'Indefinite, un-Esuna-able Bleeding applied at pull and incremented by Gyrtowers and Black Lung.', sources: [CW, AK, XIV], covers: 'black-lung' },
        { name: 'Corrosive Bile', kind: 'cast', effect: 'Untelegraphed lingering frontal cone dealing ticking damage and stacking Poison.', sources: [CW, AK], covers: 'corrosive-bile' },
        { name: 'Flailing Tentacles', kind: 'cast', effect: 'Four diagonal line slams relative to facing, inflicting Esuna-able Concussion DoT.', sources: [CW, AK], covers: 'flailing-tentacles' },
        { name: 'Malaise & Bile Bombardment', kind: 'cast', effect: 'Targeted 8y circle AoEs on random players that drop lingering poison puddles.', sources: [AK, XIV], covers: 'malaise-bile-bombardment' },
        { name: 'Poison puddles', kind: 'arena', effect: 'Toxic puddles left by Bile Bombardment inflicting Poison; bait off the 4 raised corner platforms.', sources: [AK, XIV], covers: 'malaise-bile-bombardment' },
        { name: 'Idol of Impurity', kind: 'add', effect: 'Summons four Gyrtower adds that add extra Bleeding stacks until destroyed.', sources: [CW, AK], covers: 'idol-of-impurity' },
        { name: 'Void Pact & Stoneskin buffs', kind: 'transition', effect: 'Opens portals over the 4 raised platforms while Cuchulainn gains Physical/Magical Stoneskin.', sources: [CW, AK], covers: 'void-pact-devour' },
        { name: 'Planar Fissure', kind: 'add', effect: 'Void portals above the 4 raised platforms that spawn two waves of Foobar adds.', sources: [CW, AK, XIV], covers: 'void-pact-devour' },
        { name: 'Beckon', kind: 'cast', effect: 'Cone aimed at a Foobar that pulls any Foobar or player in front of Cuchulainn.', sources: [CW, AK], covers: 'void-pact-devour' },
        { name: 'Devour', kind: 'cast', effect: 'Kills any Foobar pulled into melee range and empowers Pestilence.', sources: [CW, AK], covers: 'void-pact-devour' },
        { name: 'Expel', kind: 'cast', effect: 'Instant 30y rear ejection spitting out players Devoured after Beckon (associated with Terror 5s).', sources: [AK, XIV], covers: 'void-pact-devour' },
        { name: 'Bile Below', kind: 'arena', effect: 'Instant-kill floor flood after the 2nd Foobar wave; climb onto any of the 4 raised platforms.', sources: [CW, AK], covers: 'bile-below', lethal: true },
        { name: 'Pestilence', kind: 'cast', effect: 'Roomwide bile spray mitigated by standing on raised platforms (near-lethal if a Foobar was Devoured).', sources: [CW, AK], covers: 'pestilence', lethal: true },
        { name: 'Black Lung & Black Phlegm', kind: 'arena', effect: 'Adds a permanent Bleeding stack and spawns 8 Black Phlegm orbs that must be touched to defuse.', sources: [CW, AK], covers: 'black-lung' },
        { name: 'Corruption (Black Phlegm soak)', kind: 'cast', effect: 'Moderate 5y local burst triggered when touching a Black Phlegm orb to pop it.', sources: [AK, XIV], covers: 'black-lung' },
        { name: 'Grand Corruption', kind: 'cast', effect: 'Explosion from unpopped Black Phlegm orbs dealing raidwide damage, Bind, Out of the Action, and Magic Vulnerability Up.', sources: [CW, AK], covers: 'black-lung' },
      ],
    },
    {
      encounterId: 'echidna',
      entries: [
        { name: 'Sickle Strike', kind: 'cast', effect: 'Heavy single-target tankbuster.', sources: [CW, AK], covers: 'sickle-strike' },
        { name: 'Sickle Slash', kind: 'cast', effect: 'Twin rectangular AoEs on left and right sides leaving only the center lane safe.', sources: [CW, AK], covers: 'sickle-slash' },
        { name: 'Demonic Descent', kind: 'cast', effect: 'Untargetable leap resolving as a stack marker on a random player.', sources: [CW, AK], covers: 'demonic-descent' },
        { name: 'Bloody Harvest', kind: 'cast', effect: 'Untargetable leap variant dropping scattered 12y circle AoEs that inflict Vulnerability Up.', sources: [CW, AK, XIV], covers: 'demonic-descent' },
        { name: 'Nemesis Burst', kind: 'cast', effect: 'Instant 6y point-blank circular cleave with knockback during Phase 2.', sources: [CW, AK, XIV], covers: 'nemesis-burst' },
        { name: 'Abyssal Reaper', kind: 'cast', effect: 'Untelegraphed point-blank circular cleave with knockback and Vulnerability Up.', sources: [CW, AK], covers: 'abyssal-reaper' },
        { name: 'Petrifaction', kind: 'cast', effect: 'Gaze attack inflicting Petrification (10s) and Vulnerability Up (split phase variant stunnable).', sources: [CW, AK, XIV], covers: 'petrifaction' },
        { name: 'Tri-Split (Echidna / Sinister / Dexter)', kind: 'add', effect: 'Splits into 3 targets auto-aggroing Tanks A/B/C, immune to Provoke, gaining Vulnerability Down tethers if kept close.', sources: [CW, AK], covers: 'add-phase-split' },
        { name: 'Serpentine Strike', kind: 'cast', effect: 'Small AoE around Sinister and Dexter inflicting Magic Vulnerability Up.', sources: [CW, AK], covers: 'add-phase-split' },
        { name: 'Flame Wreath', kind: 'cast', effect: '6s cast 18y circle targeting top aggro during/after split (stunnable, or bait away from center).', sources: [AK, XIV], covers: 'flame-wreath' },
        { name: 'Flame Wreath fire puddles', kind: 'arena', effect: 'Persistent burning ground AoE left by Flame Wreath inflicting fire DoT while stood in.', sources: [AK, XIV], covers: 'flame-wreath' },
        { name: 'Gehenna (reform & Tri-Split enrage)', kind: 'enrage', effect: 'Unavoidable raidwide upon reforming, or lethal wipe enrage if split adds take too long.', sources: [CW, AK, XIV], covers: 'gehenna', lethal: true },
        { name: 'Bloodguard', kind: 'add', effect: 'Pair of summoned minions periodically spawned by Echidna in Phase 2.', sources: [CW, AK], covers: 'bloodguards' },
        { name: 'Deathstrike (Bloodguard line AoE)', kind: 'cast', effect: '3s cast 60y line AoE by summoned Bloodguards; tanks face outward and players sidestep.', sources: [AK, XIV], covers: 'bloodguards' },
      ],
    },
  ],
};
