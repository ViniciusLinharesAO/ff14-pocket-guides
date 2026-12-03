import type { Moveset } from '../moveset';
import type { Source } from '../types';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Weeping_City_of_Mhach';
const AK = 'https://ffxivguide.akurosia.org/hw/the-weeping-city-of-mhach.html';
const XIV = 'https://v2.xivapi.com/api/search?sheets=Action&query=Name~%22Mega%20Death%22&fields=Name';
const CB = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/alliance/weeping_city.ts';
const researchedOn = '2026-11-30';
const GE = 'https://ffxiv.gamerescape.com/wiki/The_Weeping_City_of_Mhach';
const CQ = 'https://cavendishquests.wordpress.com/instances/alliance-raids/heavensward/';

export const weepingCityInterludeSources: Source[] = [
  { title: 'The Weeping City of Mhach — Gamer Escape', url: GE, supports: 'Headstone side-room adds and Flaring Epigraph shield buttons.', accessed: '2026-12-02' },
  { title: 'Shadow of Mhach — Cavendish Quests', url: CQ, supports: 'Firsthand notes on Void Fire and the shield in the Security Corridor.', accessed: '2026-12-02' },
];

export const weepingCityMoveset: Moveset = {
  dutyId: 'weeping-city',
  difficulty: 'normal',
  researchedOn,
  sources: [
    ...weepingCityInterludeSources,
    {
      title: 'Console Games Wiki — The Weeping City of Mhach',
      url: CW,
      supports: 'Boss order, phase flows, debuffs, add priorities, Forgall Mega Death, and Ozma forms.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — The Weeping City of Mhach combat data',
      url: AK,
      supports: 'Enemy roster, exact action/status IDs, and ability names across all four bosses.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action and Status sheets',
      url: XIV,
      supports: 'Verified English spellings of all Weeping City action and status names.',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — Weeping City of Mhach raidboss timeline & triggers',
      url: CB,
      supports: 'Exact ability timings, Aethernova unsoaked orb detonation, Mana Drain transition, and Aura Burst.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Final Fantasy Wiki returned HTTP 403 to automated fetches; Akurōsia combat data, Cactbot raidboss triggers, and XIVAPI v2 corroborated Console Games Wiki. Exact Lurking Lock spawn triggers/timing remain unconfirmed in prose guides and are flagged in the card.',
  audit: {
    on: '2026-12-02',
    by: 'Antigravity independent moveset-auditor subagent (bosses), Codex moveset_audit subagent (interlude)',
    method: 'subagent',
    encounters: ['arachne-eve', 'forgall', 'headstone', 'ozma', 'calofisteri'],
    added: 13,
    notes:
      "Verified against CGW, Akurosia, XIVAPI v2, and Cactbot. Added 8 missing casts/adds/debuffs across arachne-eve (Skittering Spider/Spider Thread, The Widow's Embrace), forgall (Fire, Void Fire IV/Sweet Steel, Mow/Voidblood), and ozma (Aethernova, Ozmashade red spread markers, Pyramid splash Bleeding). Clarified calofisteri gap entries (Aura Burst 60y raidwide, Mana Drain intermission transition, Lurking Lock/Graft 5y 3s circle AoE with spawn timing unconfirmed in prose guides). All flagged covers gaps and Calofisteri detail cards updated. The Codex audit added 5 entries for Headstone on 2026-12-02. Exact responses for the remaining log-only casts are unverified.",
  },
  encounters: [
    {
      encounterId: 'arachne-eve',
      entries: [
        { name: 'Dark Spike', kind: 'cast', effect: 'Single-target tankbuster on the main tank.', sources: [CW, AK], covers: 'dark-spike' },
        { name: 'Silken Spray', kind: 'cast', effect: 'Rear cone tail swipe dealing knockback and Esuna-able Heavy.', sources: [CW, AK], covers: 'silken-spray' },
        { name: 'Arachne Web', kind: 'cast', effect: 'Orange target markers on 3 players drop sticky webs on the floor (place on outer edge in Phase 3).', sources: [CW, AK], covers: 'widows-kiss-pitfall' },
        { name: 'Sticky Wicket', kind: 'cast', effect: 'Green-yellow spread circles that tether victims with Seized until free allies run across the tether.', sources: [CW, AK], covers: 'seized-tethers' },
        { name: 'Tremblor', kind: 'cast', effect: 'Three concentric expanding AoEs (center circle + 2 donuts) after Arachne burrows.', sources: [CW, AK, CB], covers: 'burrow-return' },
        { name: 'Pitfall', kind: 'cast', effect: 'Proximity return eruption from burrow (Phase 1) and lethal center blast paired with The Widow’s Kiss (Phase 3).', sources: [CW, AK], covers: 'widows-kiss-pitfall', lethal: true },
        { name: 'Upper Web & Keyknot phase', kind: 'transition', effect: 'Pulls alliance onto the upper web; drops when all Keyknots on ground are destroyed.', sources: [CW, AK], covers: 'web-phase' },
        { name: 'Spitting Spider & Webmaiden', kind: 'add', effect: 'Spitting Spider creates a drop-down hole (Digestive Fluid / Bitter Bile); Webmaidens attack ground players (Realm Shaker, Silkscreen, Deadly Thrust, Caustic Spray).', sources: [CW, AK], covers: 'web-phase' },
        { name: 'Skittering Spider (Spider Thread)', kind: 'add', effect: 'Upper-web spider add that targets players with Spider Thread (6y targeted circle AoE).', sources: [AK, CB], covers: 'web-phase' },
        { name: 'Earth Aether & Deep Earth Aether', kind: 'add', effect: 'Blue orbs to soak (Hatch) and purple orbs to destroy on the upper web; yellow puddles inflict Digestive Fluid.', sources: [CW, AK], covers: 'web-phase' },
        { name: 'Implosion', kind: 'cast', effect: 'Repeated unavoidable roomwide damage during upper web phase.', sources: [CW, AK], covers: 'web-phase' },
        { name: 'Hourglass tether return', kind: 'debuff', effect: 'Orange hourglass marker returns a ground player back up to the web.', sources: [CW], covers: 'web-phase' },
        { name: 'Shadow Burst', kind: 'cast', effect: 'Phase 3 stack marker.', sources: [CW, AK], covers: 'shadow-burst' },
        { name: 'Frond Affeared', kind: 'cast', effect: 'Phase 3 gaze attack inflicting Hysteria if looked at.', sources: [CW, AK], covers: 'frond-affeared' },
        { name: "The Widow's Kiss", kind: 'cast', effect: 'Roomwide tornado suction pulling players to center before lethal Pitfall; stand on outer Arachne Web to anchor.', sources: [CW, AK, XIV], covers: 'widows-kiss-pitfall', lethal: true },
        { name: "The Widow's Embrace", kind: 'cast', effect: 'Instantaneous 60y pull-in resolution immediately following The Widow’s Kiss before Pitfall erupts.', sources: [AK, CB], covers: 'widows-kiss-pitfall' },
      ],
    },
    {
      encounterId: 'forgall',
      entries: [
        { name: 'Fire', kind: 'cast', effect: 'Instant single-target filler spell on the main tank.', sources: [AK, CB], omit: 'Unavoidable single-target tank auto/filler spell with no special tell or swap requirement.' },
        { name: 'Shriveled Talon', kind: 'add', effect: 'Undead adds summoned before Necropurge.', sources: [CW, AK], covers: 'necropurge-puddles' },
        { name: 'Necropurge', kind: 'cast', effect: 'Drops green puddles granting Gradual Zombification (2+ stacks = Zombification).', sources: [CW, AK], covers: 'necropurge-puddles' },
        { name: 'Punishing Ray', kind: 'cast', effect: 'Purple/red towers requiring one soaker each; inflicts minor Bleeding.', sources: [CW, AK], covers: 'punishing-ray' },
        { name: 'Megiddo Flame', kind: 'cast', effect: 'Multiple vertical column line AoEs across the arena.', sources: [CW, AK], covers: 'megiddo-flame' },
        { name: 'Brand of the Fallen', kind: 'cast', effect: 'Marks selected players who must stack together or suffer heavy damage and Toad.', sources: [CW, AK], covers: 'brand-of-the-fallen' },
        { name: 'Evil Mist & Poison Mist', kind: 'cast', effect: 'Raidwide that spawns Poison Mist orbs which burst via fast Necropurge into green puddles.', sources: [CW, AK], covers: 'evil-mist' },
        { name: 'Void Call (Succubus / Haagenti / Dahak)', kind: 'add', effect: 'Summons 3 adds: Succubus (Beguiling Mist Seduce — stun & kill first), Haagenti (Mortal Ray gaze Doom — Esuna-able), Dahak (Tail Drive rear cone / Rotten Breath front cone).', sources: [CW, AK], covers: 'void-call-adds', lethal: true },
        { name: 'Void Fire IV & Sweet Steel (Summoned Succubus)', kind: 'cast', effect: 'Summoned Succubus casts Void Fire IV (targeted circle inflicting Burns + Vulnerability Up) and Sweet Steel (frontal cone cleave).', sources: [AK, XIV], covers: 'void-call-adds' },
        { name: 'Mow & Voidblood (Summoned Haagenti)', kind: 'cast', effect: 'Summoned Haagenti casts Mow (frontal cleave) and Voidblood (AoE inflicting Poison + Concentrated Poison healing-down).', sources: [AK, XIV], covers: 'void-call-adds' },
        { name: 'Mana Explosion / Mana Eruption', kind: 'cast', effect: 'Unavoidable roomwide damage resolving once Void Call adds die.', sources: [CW, AK, CB], covers: 'void-call-adds' },
        { name: 'Mega Death', kind: 'cast', effect: 'Phase 3 instant-kill wipe for anyone lacking Gradual Zombification or Zombification.', sources: [CW, AK], covers: 'mega-death', lethal: true },
        { name: 'Dark Eruption', kind: 'cast', effect: 'Orange target markers drop fire puddles.', sources: [CW, AK], covers: 'dark-eruption' },
        { name: 'Hell Wind', kind: 'cast', effect: 'Phase 3 roomwide dropping everyone to critically low HP.', sources: [CW, AK], covers: 'hell-wind' },
      ],
    },
    {
      encounterId: 'headstone',
      entries: [
        { name: 'Security Corridor split', kind: 'transition', effect: 'Parties take three platforms. Walls separate the side groups while their adds are alive.', sources: [CW, GE], covers: 'void-fire' },
        { name: 'Void Fire', kind: 'add', effect: 'Fire adds appear in the side rooms and must be destroyed before Big Burst.', sources: [CW, CQ], covers: 'void-fire' },
        { name: 'Big Burst', kind: 'cast', effect: 'The side-room Void Fire charges a damaging burst.', sources: [CW], covers: 'void-fire' },
        { name: 'Parthenope', kind: 'add', effect: 'The side-room enemies must die to bring down the separating walls.', sources: [CW, GE], covers: 'void-fire' },
        { name: 'Shield buttons', kind: 'arena', effect: 'Three circles need a player each to activate the central shield.', sources: [CW, GE], covers: 'flaring-epigraph' },
        { name: 'Flaring Epigraph', kind: 'cast', effect: 'The alliance must shelter under the shield in the middle.', sources: [CW, GE, CQ], lethal: true, covers: 'flaring-epigraph' },
        { name: 'Epigraph', kind: 'cast', effect: 'Logged Headstone AoE.', sources: [AK] },
        { name: 'Fiery Epigraph', kind: 'cast', effect: 'Logged targeted Headstone hit.', sources: [AK] },
        { name: 'Trembling Epigraph', kind: 'cast', effect: 'Logged Headstone AoE.', sources: [AK] },
        { name: 'Murderous Shriek', kind: 'cast', effect: 'Logged Parthenope AoE.', sources: [AK] },
        { name: 'Tail Slap', kind: 'cast', effect: 'Logged Parthenope attack.', sources: [AK] },
      ],
    },
    {
      encounterId: 'ozma',
      entries: [
        { name: 'Open-edge ring and 3 platforms', kind: 'arena', effect: 'No guardrails around the ring or 3 rectangular platforms; falling off kills and drops Sphere meteors at the platform back.', sources: [CW], covers: 'meteor-spread', lethal: true },
        { name: 'Transfiguration (Pyramid / Cube / Sphere)', kind: 'transition', effect: 'Untelegraphed shape shifts (no cast bar) dictating positioning before Execration, Flare Star, or Sphere phases.', sources: [CW, AK], covers: 'pyramid-execration' },
        { name: 'Meteor spread & Singularity Fragments', kind: 'cast', effect: 'Red-black spread markers spawn Singularity Fragments (Tornado AoEs) and cause lethal proximity Debris Burst + Damage Down if overlapped.', sources: [CW, AK], covers: 'meteor-spread', lethal: true },
        { name: 'Meteor stack marker', kind: 'cast', effect: 'Sphere Form stack marker applying Magic Vulnerability Up; raid rarely survives two.', sources: [CW, AK], covers: 'meteor-stack' },
        { name: 'Execration (Pyramid Form)', kind: 'cast', effect: 'Large line AoEs down all three rectangular platforms inflicting Poison, Slow, Minimum, plus splash Bleeding.', sources: [CW, AK], covers: 'pyramid-execration' },
        { name: 'Pyramid splash Bleeding', kind: 'debuff', effect: 'Random Esuna-able Bleeding hits during Pyramid Form that splash onto stacked allies; spread slightly on the ring.', sources: [CW, AK], covers: 'pyramid-execration' },
        { name: 'Acceleration Bomb', kind: 'debuff', effect: '3–2–1 dice countdown causing heavy/lethal detonation if moving, casting, or auto-attacking at zero.', sources: [CW, AK], covers: 'acceleration-bomb', lethal: true },
        { name: 'Flare Star & Cube tank lasers', kind: 'cast', effect: 'Cube Form donut hitting the connecting ring and platform back (Vulnerability Up), followed by cleaving lasers on tanks.', sources: [CW, AK], covers: 'cube-flare-star' },
        { name: 'Ozmasphere (Explosion)', kind: 'add', effect: 'Orbs floating around the ring that tanks soak (Explosion splash damage) so they do not detonate.', sources: [CW, AK], covers: 'cube-flare-star' },
        { name: 'Aethernova', kind: 'cast', effect: '60y raidwide blast triggered when an unsoaked Ozmasphere detonates on its own.', sources: [CB, XIV], covers: 'cube-flare-star' },
        { name: 'Holy', kind: 'cast', effect: 'Cube Form raidwide with knockback toward the platform back edge.', sources: [CW, AK], covers: 'holy' },
        { name: 'Black Hole & Singularity Echo pads', kind: 'transition', effect: 'Pulls alliance inside; each party holds weight on its pad to let other parties kill Singularity Echo, Trace, and Ripple adds.', sources: [CW, AK], covers: 'ozmashade-doomsday' },
        { name: 'Assimilation (Singularity Gaol)', kind: 'cast', effect: 'Ozmashade gaze inflicts Assimilation and traps players who keep looking in a breakable Singularity Gaol.', sources: [CW, AK], covers: 'ozmashade-doomsday' },
        { name: 'Ozmashade red spread markers', kind: 'debuff', effect: 'Red spread markers on random players during Ozmashade that drop proximity AoEs at outer corners.', sources: [CW], covers: 'ozmashade-doomsday' },
        { name: 'Doomsday', kind: 'enrage', effect: 'Hard wipe timer if Ozmashade is not defeated in time.', sources: [CW], covers: 'ozmashade-doomsday', lethal: true },
      ],
    },
    {
      encounterId: 'calofisteri',
      entries: [
        { name: 'Bloodied Nail & Split End', kind: 'cast', effect: 'Bloodied Nail cleaves frontal targets; Split End cleaves whichever side has transformed into a hair blade.', sources: [CW, AK], covers: 'haircut' },
        { name: 'Coif Change & Haircut', kind: 'cast', effect: 'One side of hair forms a blade and sweeps that half-arena inflicting Esuna-able Flesh Wound.', sources: [CW, AK], covers: 'haircut' },
        { name: 'Extension & Entanglement (Garrote)', kind: 'add', effect: 'Pull-in telegraphs spawn Entanglement tentacles that kill trapped players via Garrote unless broken fast.', sources: [CW, AK], covers: 'extension', lethal: true },
        { name: 'Bijou & Grand Bijou (Energize / Recharge)', kind: 'add', effect: 'Add phase triggered when drawing power from her jewel; kill small Bijous first to weaken Dancing Mad.', sources: [CW, AK], covers: 'bijous-dancing-mad' },
        { name: 'Mana Drain', kind: 'cast', effect: 'End-of-Bijous transition cast draining remaining energy from surviving Bijous 4s before Dancing Mad.', sources: [AK, XIV, CB], covers: 'bijous-dancing-mad' },
        { name: 'Dancing Mad', kind: 'cast', effect: 'Heavy raidwide empowered by each Energize/Recharge cast from surviving Bijous.', sources: [CW, AK], covers: 'bijous-dancing-mad' },
        { name: 'Feint Particle Beam (Chasing AoE)', kind: 'cast', effect: 'Chasing AoE headmarker during Bijous phase kited along the arena edge.', sources: [CW, AK, CB], covers: 'chasing-aoe' },
        { name: 'Living Lock — Axe (Evil Curl) & Bulb (Evil Tress)', kind: 'add', effect: 'Axe flowers cast donut AoEs (stand near); Bulb flowers cast circle knockups inflicting Vulnerability Up.', sources: [CW, AK], covers: 'living-locks-flowers' },
        { name: 'Blade flowers (Evil Switch beam)', kind: 'cast', effect: 'Two opposite blade flowers shoot red beams across the center inflicting Vulnerability Up.', sources: [CW, AK], covers: 'blade-flowers-beam' },
        { name: 'Penetration', kind: 'cast', effect: 'Looking pulls players into 3 central bulb flowers; looking away pushes outward toward open space.', sources: [CW, AK], covers: 'penetration' },
        { name: 'Depth Charge', kind: 'cast', effect: '5s 10y linear dash to the arena wall immediately followed by Haircut.', sources: [CW, AK, CB], covers: 'depth-charge' },
        { name: 'Aura Burst', kind: 'cast', effect: 'Unavoidable 60y roomwide AoE cast periodically during Phase 1 and Phase 2.', sources: [AK, XIV, CB], covers: 'aura-burst' },
        { name: 'Lurking Lock (Graft)', kind: 'add', effect: 'Lurking Lock add casting Graft (3s 5y orange circle AoE); exact spawn trigger uncorroborated in prose guides.', sources: [AK, XIV], covers: 'lurking-lock' },
      ],
    },
  ],
};
