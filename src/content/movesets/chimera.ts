import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn:_The_Chimera';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/arr/a-relic-reborn-the-chimera.html';
const G8 = 'https://game8.jp/ff14/688193';
const RK = 'https://ru-eka.com/archives/7575';
const TF = 'https://tofu-games.com/ff14-tm-7/';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=1102,1103,1104,1105,1106,1107,1108,1282,1283,1284,1285,1336,1337,1338,1339,1340,1342&fields=Name,Cast100ms,EffectRange,CastType,Omen,Unknown15';
const researchedOn = '2026-11-30';

export const chimeraMoveset: Moveset = {
  dutyId: 'chimera',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — A Relic Reborn: The Chimera',
      url: CW,
      supports: 'Dhorme Chimera ability list, status effects, Blue Mage spells, and legacy cave-pull positioning.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — A Relic Reborn: the Chimera combat data',
      url: AK,
      supports: 'Action IDs, add names (Cacophony orb), and status effect durations.',
      accessed: researchedOn,
    },
    {
      title: 'Game8 JP — ドルムキマイラ討伐戦',
      url: G8,
      supports: 'Interruptibility of Voice casts and Ice/Lightning Charge escalation.',
      accessed: researchedOn,
    },
    {
      title: 'FF14予習室 — ドルムキマイラ討伐戦',
      url: RK,
      supports: 'Cacophony target marker and charged Voice behavior.',
      accessed: researchedOn,
    },
    {
      title: 'Tofu Games — ドルムキマイラ討伐戦',
      url: TF,
      supports: 'Cacophony target marker and head glow cues.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action and Status sheets',
      url: XIV,
      supports: 'Verified English action names, cast times, effect ranges, Omen shapes, interrupt flags (Unknown15), and Esuna-able status flags.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, Game8 JP, FF14予習室, Tofu Games, and XIVAPI v2 corroborated the encounter.',
  audit: {
    on: '2026-11-30',
    by: 'antigravity/subagent (session aeffcfc0-acab-49c0-8f1c-ba28d46049cb)',
    method: 'subagent',
    encounters: ['dhorme-chimera'],
    added: 2,
    notes:
      "All existing entries confirmed (cave-pull arena note is legacy/unused in modern roulette). Confirmed Snipper is an Eastern La Noscea open-world mob, not a trial add. Only Voice casts are interruptible (Unknown15=true); Breaths are stunnable only when uncharged. Updated Ram's Voice effect for 50y Ice Charge version (1285) and Akurosia URL to akurosia.github.io mirror.",
  },
  encounters: [
    {
      encounterId: 'dhorme-chimera',
      entries: [
        {
          name: "The Ram's Voice",
          kind: 'cast',
          effect:
            'Point-blank ice circle AoE centered on Dhorme Chimera dealing heavy ice damage and Frostbite: 6y (3.0s) normally (run out or interrupt/stun), expanding to 50y arena-wide (2.5s) under Ice Charge (must interrupt with Interject/Head Graze or stun).',
          sources: [CW, AK, G8, RK, XIV],
          covers: 'rams-voice',
          lethal: true,
        },
        {
          name: "The Dragon's Voice",
          kind: 'cast',
          effect:
            'Large 30y donut lightning AoE (4.5s normally, 2.0s under Lightning Charge) hitting everyone outside melee range for heavy damage and Paralysis; stack inside melee range or interrupt/stun.',
          sources: [CW, AK, G8, XIV],
          covers: 'dragons-voice',
          lethal: true,
        },
        {
          name: 'Cacophony',
          kind: 'add',
          effect: 'Instant cast spawning a floating lightning orb add tethered to a random player that chases them.',
          sources: [CW, AK, XIV],
          covers: 'cacophony',
        },
        {
          name: 'Cacophony target marker',
          kind: 'debuff',
          effect: 'Overhead target marker placed on a random player when Cacophony spawns, signaling them to take the chasing orb away from the party before Chaotic Chorus detonates.',
          sources: [RK, TF],
          covers: 'cacophony',
        },
        {
          name: 'Chaotic Chorus',
          kind: 'cast',
          effect: '6y detonation AoE when a Cacophony orb reaches its target, dealing heavy damage and Paralysis; kite away from the party.',
          sources: [CW, AK, XIV],
          covers: 'cacophony',
        },
        {
          name: "The Ram's Keeper",
          kind: 'cast',
          effect: 'Targeted 6y circle AoE under a random player (3.0s normally, 2.5s under Ice Charge) dealing ice damage and inflicting Frostbite and Heavy.',
          sources: [CW, AK, XIV],
          covers: 'rams-keeper',
        },
        {
          name: "Ice puddle (The Ram's Keeper)",
          kind: 'arena',
          effect: "Lingering icy patch left on the ground after The Ram's Keeper resolves; move out and reposition boss if needed.",
          sources: [CW],
          covers: 'rams-keeper',
        },
        {
          name: "The Dragon's Breath",
          kind: 'cast',
          effect: '6y 120-degree frontal cone dealing lightning damage and Paralysis (2.0s stunnable cast normally; instant under Lightning Charge; not interruptible).',
          sources: [CW, AK, XIV],
          covers: 'frontal-breaths',
        },
        {
          name: "The Ram's Breath",
          kind: 'cast',
          effect: '6y 120-degree frontal cone dealing ice damage and Heavy (2.0s stunnable cast normally; instant under Ice Charge; not interruptible).',
          sources: [CW, AK, XIV],
          covers: 'frontal-breaths',
        },
        {
          name: "The Lion's Breath",
          kind: 'cast',
          effect: 'Instant untelegraphed 6y frontal cone cleave on the main tank (not interruptible).',
          sources: [CW, AK, XIV],
          covers: 'frontal-breaths',
        },
        {
          name: "The Scorpion's Sting",
          kind: 'cast',
          effect: '2s 6y 90-degree rear cone AoE triggered when players stand behind the boss, inflicting Poison (not interruptible).',
          sources: [CW, AK, XIV],
          covers: 'scorpions-sting',
        },
        {
          name: 'Gelid Charge & Ice Charge',
          kind: 'debuff',
          effect: "Instant self-buff enhancing Dhorme Chimera's ice attacks, making The Ram's Breath instant, speeding up The Ram's Keeper, and expanding The Ram's Voice to 50y.",
          sources: [CW, AK, XIV],
          covers: 'charges',
        },
        {
          name: 'Static Charge & Lightning Charge',
          kind: 'debuff',
          effect: "Instant self-buff enhancing Dhorme Chimera's lightning attacks, making The Dragon's Breath instant, speeding up The Dragon's Voice to 2.0s, and enlarging Cacophony orbs.",
          sources: [CW, AK, XIV],
          covers: 'charges',
        },
        {
          name: 'Charge & Cacophony escalation',
          kind: 'transition',
          effect: "Latter-half / charged-state escalation (often skipped in fast roulette kills): glowing left/right head cues instant Breaths, Ice Charge expands The Ram's Voice to 50y, and Lightning Charge speeds up The Dragon's Voice and enlarges Cacophony.",
          sources: [G8, RK, TF, XIV],
          covers: 'charges',
        },
        {
          name: 'Esuna-able debuffs (Frostbite, Paralysis, Heavy, Poison)',
          kind: 'debuff',
          effect: 'All four combat debuffs inflicted by Dhorme Chimera and Cacophony are dispellable with Esuna.',
          sources: [CW, XIV],
          covers: 'charges',
        },
        {
          name: 'Cave vs outdoor positioning',
          kind: 'arena',
          effect: "Legacy option: pulling Dhorme Chimera out of the Weeping Saint cave onto the open snowfield gives extra room to kite Cacophony and dodge The Ram's Keeper puddles, though modern roulette groups usually fight in place.",
          sources: [CW],
          covers: 'frontal-breaths',
        },
      ],
    },
  ],
};
