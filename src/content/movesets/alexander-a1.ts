import type { Moveset } from '../moveset';

const LOD = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/5877d34ab3d/';
const PATCH = 'https://na.finalfantasyxiv.com/lodestone/topics/detail/633c5405feceb6aff0726fc6ffc79b08edff54a8';
const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Father';
const GE = 'https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Fist_of_the_Father';
const DATA = 'https://ffxivguide.akurosia.org/hw/alexander-the-fist-of-the-father.html';
const FIRST = 'https://dindeen.wordpress.com/2015/07/07/ffxiv-3-0-alexander-fist-of-the-father-bosses/';
const GAME8 = 'https://game8.jp/ff14/307121';
const researchedOn = '2026-11-30';

export const alexanderA1Moveset: Moveset = {
  dutyId: 'alexander-a1',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'The Lodestone — Alexander - The Fist of the Father', url: LOD, supports: 'Official duty name, level, and party composition.', accessed: researchedOn },
    { title: 'The Lodestone — Patch 3.01 Notes', url: PATCH, supports: 'Release patch and unlock requirements.', accessed: researchedOn },
    { title: 'Console Games Wiki — Alexander - The Fist of the Father', url: CW, supports: 'Steam hazard, Faust, normal-mode phases and player responses.', accessed: researchedOn },
    { title: 'Gamer Escape — Alexander - The Fist of the Father', url: GE, supports: 'Faust and Oppressor attacks and targeting.', accessed: researchedOn },
    { title: 'Akurōsia — A1 Normal combat data', url: DATA, supports: 'In-game action and status names for A1 Normal.', accessed: researchedOn },
    { title: 'Mochiworx — Fist of the Father Bosses', url: FIRST, supports: 'Firsthand normal-mode positioning, missile handling and linked-boss recovery window.', accessed: researchedOn },
    { title: 'Game8 — Alexander: Gordias 1 (Normal)', url: GAME8, supports: 'In-game missile screenshots and Faust’s stacking damage check.', accessed: researchedOn },
  ],
  sourceGap: 'Sources disagree on the exact Oppressor 0.5 trigger, Self-Detonate window, and outcome of high Nanoparticles stacks. The exact unshrunk-missile debuff, Particle Collision effect and source of Invincibility remain unverified.',
  audit: {
    on: researchedOn,
    by: 'GPT-6 (/root/a1_moveset_audit)',
    method: 'subagent',
    encounters: ['engine-room', 'faust', 'oppressor'],
    added: 1,
    notes: 'Added Invincibility. Its recipient and trigger, Particle Collision, the Nanoparticles outcome, the missile impact status and exact phase/enrage timing remain unconfirmed.',
  },
  encounters: [
    {
      encounterId: 'engine-room',
      entries: [
        { name: 'Heart of the Father blocks', kind: 'arena', effect: 'Metal blocks obstruct the path through Engine Room #262 and intermittently vent steam.', sources: [CW, DATA], covers: 'steam-release' },
        { name: 'Steam Release', kind: 'cast', effect: 'Nearby steam deals minor damage and knocks players back from the blocks.', sources: [CW, DATA], covers: 'steam-release' },
      ],
    },
    {
      encounterId: 'faust',
      entries: [
        { name: 'Attack', kind: 'cast', effect: 'Faust and the Sturm Dolls deal ordinary attacks to their targets.', sources: [DATA], omit: 'Routine damage on the current target with no separate mechanic response.' },
        { name: 'Kaltstrahl', kind: 'cast', effect: 'Faust and the Sturm Dolls strike in front of themselves.', sources: [CW, GE, DATA], covers: 'kaltstrahl' },
        { name: 'Sturm Doll', kind: 'add', effect: 'Multiple dolls spawn over the course of the fight and can be picked up by the off-tank.', sources: [CW, GE, DATA, FIRST], covers: 'pressure-increase' },
        { name: 'Pressure Increase', kind: 'cast', effect: 'Faust gains increased damage as the fight goes on, creating a soft enrage.', sources: [GE, DATA, GAME8], covers: 'pressure-increase' },
        { name: 'Damage Up', kind: 'debuff', effect: 'Stacking damage buff on Faust adds pressure to the tank as the encounter continues.', sources: [GE, DATA, GAME8], covers: 'pressure-increase' },
      ],
    },
    {
      encounterId: 'oppressor',
      entries: [
        { name: 'Attack', kind: 'cast', effect: 'Both Oppressors deal ordinary attacks to their tanks.', sources: [DATA], omit: 'Routine damage on the current target with no separate mechanic response.' },
        { name: 'Royal Fount', kind: 'cast', effect: 'Oppressor hits in a wide frontal cone.', sources: [GE, DATA], covers: 'royal-fount' },
        { name: 'Gunnery Pod', kind: 'cast', effect: 'Unavoidable damage hits the whole party.', sources: [CW, GE, DATA], covers: 'gunnery-pod' },
        { name: 'Photon Spaser', kind: 'cast', effect: 'Oppressor aims a long line attack at a player.', sources: [CW, GE, DATA], covers: 'photon-spaser' },
        { name: 'Resin Bomb', kind: 'cast', effect: 'Circular AoEs appear underneath several players.', sources: [CW, GE, DATA], covers: 'resin-bomb' },
        { name: 'Bleeding', kind: 'debuff', effect: 'It deals damage over time. Combat data lists it with Resin Bomb.', sources: [DATA], covers: 'resin-bomb' },
        { name: 'Burns', kind: 'debuff', effect: 'It deals fire damage over time. Combat data lists it with Photon Spaser.', sources: [DATA], covers: 'photon-spaser' },
        { name: 'Hydrothermal Missile', kind: 'cast', effect: 'Repeated impacts hit the marked player and can catch nearby party members.', sources: [CW, GE, DATA], covers: 'hydrothermal-missile' },
        { name: 'Prey', kind: 'debuff', effect: 'A red marker identifies the target of the repeated Hydrothermal Missile hits.', sources: [CW, GE, DATA], covers: 'hydrothermal-missile' },
        { name: 'Emergency Deployment', kind: 'cast', effect: 'Alarum adds appear beside the boss. More can appear in the two-boss phase.', sources: [CW, GE, DATA, FIRST], covers: 'emergency-deployment' },
        { name: 'Alarum', kind: 'add', effect: 'Each add links to the first player to hit it and chases that player.', sources: [CW, DATA, FIRST], covers: 'emergency-deployment' },
        { name: 'Needle Spaser', kind: 'cast', effect: 'Alarum uses a single-target attack while alive.', sources: [DATA], omit: 'Routine single-target add damage. Emergency Deployment already teaches how to handle its source.' },
        { name: 'Particle Collision', kind: 'cast', effect: 'The combat data records this Alarum action. Its separate effect is unclear in the normal-mode sources.', sources: [DATA] },
        { name: 'Nanoparticles', kind: 'debuff', effect: 'Alarum builds stacks on the tethered player. High stacks can put that player in danger.', sources: [CW, DATA], lethal: true, covers: 'emergency-deployment' },
        { name: 'Alarum death field', kind: 'arena', effect: 'A defeated Alarum leaves a field that shrinks players and incoming missiles.', sources: [CW, FIRST], covers: 'emergency-deployment' },
        { name: 'Minimum', kind: 'debuff', effect: 'The field shrinks players, reducing movement speed and damage dealt while increasing damage taken.', sources: [CW, DATA, FIRST], covers: 'emergency-deployment' },
        { name: 'Distress Signal', kind: 'transition', effect: 'An alarm precedes a second Oppressor entering from the north.', sources: [CW, DATA, FIRST], covers: 'distress-signal' },
        { name: 'Oppressor 0.5', kind: 'add', effect: 'The second boss must be picked up and kept away from the original.', sources: [CW, DATA, FIRST], covers: 'distress-signal' },
        { name: 'Damage Up', kind: 'debuff', effect: 'The Oppressors link and gain stacking damage when they stay close.', sources: [CW, DATA, FIRST], covers: 'distress-signal' },
        { name: 'Missile landing beams', kind: 'arena', effect: 'Vertical beams mark where a missile will land, allowing a death field to be placed at the impact point.', sources: [CW, FIRST, GAME8], covers: 'missile' },
        { name: '3000-Tonze Missile', kind: 'cast', effect: 'Unshrunk missiles deal heavy party damage and can wipe the group. Console Games Wiki reports an unnamed debuff. A death field under each beam shrinks the missile.', sources: [CW, DATA, FIRST, GAME8], lethal: true, covers: 'missile' },
        { name: 'Quick Landing', kind: 'cast', effect: 'Both bosses take off and land near each other. The proximity markers show where damage will be strongest.', sources: [CW, GE, FIRST], covers: 'quick-landing' },
        { name: 'Invincibility', kind: 'debuff', effect: 'The normal-mode combat extract records this immunity status without a confirmed recipient or trigger.', sources: [DATA] },
        { name: 'Self-Detonate', kind: 'enrage', effect: 'The surviving Oppressor starts a wipe cast when its partner dies. The cast also serves as a hard enrage.', sources: [CW, DATA, FIRST], lethal: true, covers: 'self-detonate' },
      ],
    },
  ],
};
