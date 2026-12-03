import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Father';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-fist-of-the-father.html';
const FG = 'https://ffxiv.guide/hw/a1';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=4370,4371,4372,4374,4375,4376,4377,4379,4380,4381,4382,4383,4384,4385,4386,4387,4388,4389,4390,4391,4392,4393,4828&fields=Name,Cast100ms,EffectRange,XAxisModifier,CastType,Unknown15';
const researchedOn = '2026-12-02';

export const alexander1Moveset: Moveset = {
  dutyId: 'alexander-1',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Fist of the Father',
      url: CW,
      supports: 'Steam Room maze, Faust, Oppressor Phase 1 & Phase 2 mechanics, Alarum/Minimum interaction, Quick Landing, and Self-detonate.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Fist of the Father combat data',
      url: AK,
      supports: 'Enemy/add roster (Faust, Sturm Doll, Oppressor, Oppressor 0.5, Alarum), action IDs, and status durations.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV.guide — Alexander - The Fist of the Father',
      url: FG,
      supports: 'Cross-check of Normal-mode Oppressor 0.5 spawn, Quick Landing one-side proximity markers, and Alarum/missile handling.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Gordias A1)',
      url: XIV,
      supports: 'Exact English action spellings, cast times, effect ranges, line widths, Heavy/Light Impact, and Jet Exhaust.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, FFXIV.guide, and XIVAPI v2 corroborated the Normal-mode encounters.',
  audit: {
    on: '2026-12-02',
    by: 'antigravity/subagent (session 5cb4fbb9-48ea-4ba9-a22f-b50f63658b35)',
    method: 'subagent',
    encounters: ['faust', 'oppressor'],
    added: 4,
    notes:
      'Fixed Quick Landing effect (both bosses land next to each other on one side of the room, not opposite sides); added Oppressor 0.5 add, Heavy Impact/Light Impact (0x1121/0x1122), and Jet Exhaust (0x1124, XIVAPI-only/unlogged in Akurosia); detailed Particle Collision on Alarum and Distress Signal (0x111E) on Oppressor 0.5 spawn. Confirmed Hypercompressed Plasma and persistent Resin slow puddles are Savage-only.',
  },
  encounters: [
    {
      encounterId: 'faust',
      entries: [
        {
          name: 'Steam Room blocks (Steam Release)',
          kind: 'arena',
          effect: "Pre-boss corridor blocks periodically emit 4y Steam Release, dealing minor damage and knockback mitigated by Arm's Length or Surecast.",
          sources: [CW, AK, XIV],
          omit: "Pre-boss corridor traversal hazard before Faust; minor damage and easily walked past or negated with knockback immunity.",
        },
        {
          name: 'Kaltstrahl (Faust)',
          kind: 'cast',
          effect: "Instant 6y frontal cone cleave on Faust's main tank; face Faust away from the party.",
          sources: [CW, AK, XIV],
          covers: 'kaltstrahl',
        },
        {
          name: 'Sturm Doll',
          kind: 'add',
          effect: 'Mechanical adds that spawn repeatedly during the Faust fight; off-tank picks them up away from the raid while DPS burn Faust.',
          sources: [CW, AK, FG],
          covers: 'sturm-doll-adds',
        },
        {
          name: 'Kaltstrahl (Sturm Doll)',
          kind: 'cast',
          effect: '6y frontal cone cleave used by Sturm Dolls; off-tank faces adds away from teammates.',
          sources: [CW, AK, XIV],
          covers: 'sturm-doll-adds',
        },
        {
          name: 'Pressure Increase',
          kind: 'enrage',
          effect: 'Periodic self-buff stacking Damage Up (up to 16 stacks) on Faust over time, acting as a DPS-check soft/hard enrage (usually skipped by geared roulette groups).',
          sources: [AK, XIV],
          covers: 'pressure-increase',
          lethal: true,
        },
      ],
    },
    {
      encounterId: 'oppressor',
      entries: [
        {
          name: 'Royal Fount',
          kind: 'cast',
          effect: 'Instant 17y frontal cone cleave on the primary target; keep each Oppressor faced away from the party.',
          sources: [AK, XIV],
          covers: 'royal-fount',
        },
        {
          name: 'Gunnery Pod',
          kind: 'cast',
          effect: 'Unavoidable 80y raidwide AoE damage; heal through.',
          sources: [CW, AK, XIV],
          covers: 'gunnery-pod',
        },
        {
          name: 'Photon Spaser',
          kind: 'cast',
          effect: '3.0s cast firing a 60y × 10y line AoE that deals damage and inflicts Esuna-able Burns; sidestep the telegraph.',
          sources: [CW, AK, XIV],
          covers: 'photon-spaser',
        },
        {
          name: 'Hydrothermal Missile & Prey',
          kind: 'debuff',
          effect: 'Marks a random player with Prey and bombards them with repeated missiles; target moves away from allies while healers spot-heal.',
          sources: [CW, AK, XIV],
          covers: 'hydrothermal-missile',
        },
        {
          name: 'Resin Bomb',
          kind: 'cast',
          effect: '4.0s boss cast placing 3.0s 5y circle AoEs beneath 4 party members, dealing damage and inflicting Esuna-able Bleeding; step out of circles.',
          sources: [CW, AK, XIV],
          covers: 'resin-bomb',
        },
        {
          name: 'Emergency Deployment',
          kind: 'cast',
          effect: '3.0s cast summoning 2 Alarum adds per Oppressor (2 in Phase 1, 4 total in Phase 2).',
          sources: [CW, AK, XIV],
          covers: 'alarum-adds',
        },
        {
          name: 'Alarum (Needle Spaser, Particle Collision & Nanoparticles)',
          kind: 'add',
          effect: 'Tether to the first player who hits them (DPS, never a tank), inflicting stacking Nanoparticles (fatal at 8 stacks); if left alive too long they cast 3.0s Particle Collision (3y AoE inflicting Minimum without leaving a puddle).',
          sources: [CW, AK, XIV],
          covers: 'alarum-adds',
          lethal: true,
        },
        {
          name: 'Minimum puddle',
          kind: 'arena',
          effect: 'Small purple puddle left where an Alarum dies; shrinks players who step in it (Minimum) and shrinks 3000-tonze Missiles when placed under their beams.',
          sources: [CW, AK, FG],
          covers: 'alarum-adds',
        },
        {
          name: 'Oppressor 0.5 spawn (Distress Signal)',
          kind: 'transition',
          effect: 'After ~90 seconds, Oppressor casts Distress Signal (0x111E) to summon Oppressor 0.5 with matching HP; off-tank grabs it immediately and pulls it north.',
          sources: [CW, AK, FG, XIV],
          covers: 'oppressor-split',
        },
        {
          name: 'Oppressor 0.5',
          kind: 'add',
          effect: 'Co-boss duplicate spawned in Phase 2 that mirrors Oppressor’s moveset (Royal Fount, Gunnery Pod, Photon Spaser, Resin Bomb, Emergency Deployment, 3000-tonze Missile, Quick Landing, Self-detonate).',
          sources: [CW, AK, FG],
          covers: 'oppressor-split',
        },
        {
          name: 'Damage Up (Oppressor proximity)',
          kind: 'debuff',
          effect: 'Keeping Oppressor and Oppressor 0.5 close together rapidly grants both stacking Damage Up; tanks must keep them separated north and south.',
          sources: [CW, AK, FG],
          covers: 'oppressor-split',
          lethal: true,
        },
        {
          name: '3000-tonze Missile',
          kind: 'cast',
          effect: 'Two blue-then-orange vertical laser beams summon falling missiles that must be shrunk by killing an Alarum beneath each beam.',
          sources: [CW, AK, FG, XIV],
          covers: '3000-tonze-missile',
          lethal: true,
        },
        {
          name: 'Heavy Impact',
          kind: 'cast',
          effect: 'Instant 80y raidwide AoE (0x1121) triggered if a 3000-tonze Missile hits un-shrunk, dealing massive/lethal raid damage and debuffs.',
          sources: [CW, XIV],
          covers: '3000-tonze-missile',
          lethal: true,
        },
        {
          name: 'Light Impact',
          kind: 'cast',
          effect: 'Instant 5y AoE (0x1122) triggered when a 3000-tonze Missile is shrunk by an Alarum Minimum puddle, harmlessly mitigating the blast.',
          sources: [CW, XIV],
          covers: '3000-tonze-missile',
        },
        {
          name: 'Emergency Liftoff & Quick Landing',
          kind: 'cast',
          effect: 'Both Oppressors leap off-arena and place two proximity-falloff landing AoEs next to each other on one side of the room; run to the opposite side, then tanks rapidly re-separate the bosses upon landing.',
          sources: [CW, FG, XIV],
          covers: 'emergency-liftoff',
        },
        {
          name: 'Jet Exhaust',
          kind: 'cast',
          effect: 'Instant 8y AoE (0x1124) around each Oppressor during Emergency Liftoff / Quick Landing (present in Normal XIVAPI action block; unlogged in fast roulette clears).',
          sources: [XIV],
          covers: 'emergency-liftoff',
        },
        {
          name: 'Self-detonate',
          kind: 'enrage',
          effect: '16.0s wipe cast triggered by the surviving Oppressor when its partner dies (or by both as a hard enrage); kill both Oppressors together.',
          sources: [CW, AK, XIV],
          covers: 'self-detonate',
          lethal: true,
        },
      ],
    },
  ],
};
