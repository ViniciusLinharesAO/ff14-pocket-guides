import {
  addsAppear, circlesUnder, cleanse, cluster, FULL_PARTY, inOrOut, lineAt, players, raidwide, soakTowers, staging, tankbuster,
} from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { ALLIANCE_NOTE, dodgeCone, frontalHit, hideBehindCover, ILLUSTRATIVE } from './crystal-tower-visuals';
import { withVisuals } from './shared';

const researchedOn = '2026-11-30';
const stagingSpots = staging(FULL_PARTY);
const boss = { kind: 'boss', id: 'boss', pos: [0, 0] as Vec, facing: 0 } as const;

const water: Vec = [24, 20];
const puddleSpots = cluster(8, water, 11);
// One ice target and one fire tether show the water interaction.
const fireAndIce: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Ice freezes a player. A fire orb tethers to another' },
    { caption: 'Lead the fire orb to the ice to make water' },
    { caption: 'Ancient Flare: shelter in the water', duration: 2400 },
  ],
  entities: [
    boss,
    { kind: 'add', id: 'fire-orb', label: 'Fire', pos: [[-30, -18], water], steps: [0, 1] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => {
      const start = id === 'h1' ? water : id === 'd1' ? [-13, -15] as Vec : stagingSpots[id]!;
      const thaw = id === 'd1' ? [16, 22] as Vec : start;
      return [id, [start, thaw, puddleSpots[i]!]];
    }))),
  ],
  effects: [
    { kind: 'puddle', at: water, r: 6, tone: 'ice', steps: [0, 0] },
    { kind: 'tether', from: 'fire-orb', to: 'd1', tone: 'fire', steps: [0, 1] },
    { kind: 'puddle', at: water, r: 13, tone: 'safe', steps: [1, 2] },
    { kind: 'raidwide', tone: 'fire', resolve: 2, steps: [1, 2] },
  ],
  alt: 'Take a fire orb to a frozen player to thaw them and make a puddle. Keep active fire and ice orbs out of existing water, then stand in a puddle for Ancient Flare.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} One puddle and its footprint are illustrative.`,
};

// Three sectors need charge. The exact angles and distances are schematic.
const lightningPillars: Vec[] = [[-32, -21], [0, -35], [32, -21]];
const lightningPillar = lightningPillars[0]!;
const daybreakPads: Vec[] = [[-24, 10], [0, 28], [24, 10]];
const daybreak: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Lead purple lightning orbs to your pillar' },
    { caption: 'Lightning orbs charge the pillar' },
    { caption: 'Daybreak: group on your charged platform', duration: 2400 },
  ],
  entities: [
    boss,
    { kind: 'add', id: 'orb', label: 'Lightning', pos: [[-24, 22], lightningPillar], steps: [0, 1] },
    ...players(FULL_PARTY, Object.fromEntries(cluster(8, daybreakPads[0]!, 10).map((end, i) => {
      const id = FULL_PARTY[i]!.id;
      const start = stagingSpots[id]!;
      const charge: Vec = id === 'd1' ? [-24, -16] : start;
      return [id, [start, charge, end]];
    }))),
  ],
  effects: [
    ...lightningPillars.map((at) => ({ kind: 'tower' as const, at, r: 13, tone: 'warn' as const, steps: [0, 1] as [number, number] })),
    { kind: 'tether', from: 'orb', to: 'd1', tone: 'warn', steps: [0, 1] },
    { kind: 'arrow', from: [-22, 18], to: [-30, -12], steps: [1, 1] },
    { kind: 'raidwide', resolve: 2, steps: [1, 2] },
    ...daybreakPads.map((at) => ({ kind: 'puddle' as const, at, r: 13, tone: 'safe' as const, steps: [2, 2] as [number, number] })),
  ],
  alt: 'Guide purple lightning orbs into a lightning pillar to charge it. If Scylla casts Daybreak, at least four players stand on each separate glowing floor pad to block petrification.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} Pillar and floor-pad positions are schematic.`,
};

const wright: Vec = [-28, 15];
const wrightIntercept: Vec = [-19, 10];
const squire: Vec = [0, -25];
const launch: Vec = [0, -34];
const outerPlatform: Vec = [0, -40];
const squireGroup = cluster(8, [0, -20], 11);
// One launch route is shown. Pad spacing and platform sizes are schematic.
const deathstream: DiagramDef = {
  arena: { shape: 'circle', noCompass: true },
  steps: [
    { caption: 'Clockwork Squire: line it up with the nodes' },
    { caption: 'Kill the connected Squire to open a launch pad' },
    { caption: 'Deathstream: take the pad to the outer ring', duration: 2400 },
  ],
  entities: [
    boss,
    { kind: 'add', id: 'squire', label: 'Squire', pos: [[-9, -21], squire], steps: [0, 1] },
    { kind: 'add', id: 'left-node', label: 'Node', pos: [-17, -27], steps: [0, 1] },
    { kind: 'add', id: 'right-node', label: 'Node', pos: [17, -27], steps: [0, 1] },
    ...players(FULL_PARTY, Object.fromEntries(cluster(8, outerPlatform, 9).map((end, i) => {
      const id = FULL_PARTY[i]!.id;
      return [id, [stagingSpots[id]!, squireGroup[i]!, end]];
    }))),
  ],
  effects: [
    { kind: 'tether', from: 'left-node', to: 'boss', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'right-node', to: 'boss', tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'left-node', to: 'squire', tone: 'safe', steps: [1, 1] },
    { kind: 'tether', from: 'right-node', to: 'squire', tone: 'safe', steps: [1, 1] },
    { kind: 'circle', at: [0, 0], r: 28, resolve: 2, steps: [1, 2] },
    { kind: 'tower', at: launch, r: 4, tone: 'warn', steps: [2, 2] },
    { kind: 'puddle', at: outerPlatform, r: 10, tone: 'safe' },
    { kind: 'arrow', from: [17, -20], to: [8, -37], steps: [2, 2] },
  ],
  alt: 'On a slow pull, move each Clockwork Squire between two nodes and kill it once it intercepts their tethers. Use the activated launch pads to leave the central platform before the lethal Deathstream.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} One launch route illustrated. Platform geometry is schematic.`,
};

const floatZone: Vec = [0, 29];
const floatSpots = cluster(7, floatZone, 11);
const ancientQuaga: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Imperium: stack on your party’s marker' },
    { caption: 'The hit leaves a levitation field under the stack' },
    { caption: 'Ancient Quaga: stay in the field until it lands', duration: 2400 },
  ],
  entities: [
    boss,
    ...players(FULL_PARTY, {
      ...Object.fromEntries(FULL_PARTY.filter(({ id }) => id !== 'd2').map(({ id }, i) => [
        id, [stagingSpots[id]!, floatSpots[i]!, floatSpots[i]!],
      ])),
      d2: floatZone,
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'd2', r: 14, resolve: 1, steps: [0, 1] },
    { kind: 'raidwide', resolve: 2, steps: [1, 2] },
    { kind: 'puddle', at: floatZone, r: 13, tone: 'safe', steps: [1, 2] },
  ],
  alt: 'Gather at your own Imperium marker to split damage, keeping the other stacks separate. Its levitation field lets you float over Ancient Quaga. Stay inside until the cast ends.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} One of the three stacks shown. Field size is schematic.`,
};

/** Reuse base dodge patterns with a Staff of Eldering as the source. */
function fromStaff(diagram: DiagramDef): DiagramDef {
  return {
    ...diagram,
    entities: diagram.entities.map((entity) => entity.kind === 'boss'
      ? { kind: 'add', id: entity.id, pos: entity.pos, label: 'Staff' }
      : entity),
  };
}

// One example path for a roaming disk. Other disks travel independently.
const movingDiscs: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Hunter’s Moon: orange disks cross the arena' },
    { caption: 'Move perpendicular to the disk’s path', duration: 2400 },
  ],
  entities: [
    boss,
    { kind: 'add', id: 'disk', pos: [[-36, 8], [16, 8]], size: 2.5 },
    ...players(FULL_PARTY, {
      ...stagingSpots,
      t2: [[13, 12], [28, 25]],
      d4: [[-16, 11], [-29, 22]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: 'disk', r: 7, tone: 'danger' },
    { kind: 'arrow', from: [-29, 8], to: [11, 8] },
  ],
  alt: 'The orange Hunter’s Moon disks travel around the arena. Watch their movement and step to the side of each disk’s path.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} One disk and its route shown schematically.`,
};

// Two representative platforms and a single direction through the route.
const rookPlatform: Vec = [-25, 0];
const nextPlatform: Vec = [25, 0];
const rookParty = cluster(8, rookPlatform, 11);
const nextParty = cluster(8, nextPlatform, 11);
const outerRoute: DiagramDef = {
  arena: { shape: 'circle', noCompass: true },
  steps: [
    { caption: 'A Spanner-rook guards each outer platform' },
    { caption: 'Defeat the rook with your group' },
    { caption: 'Take the next one-way launch pad', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'rook', label: 'Spanner-rook', pos: rookPlatform, steps: [0, 1] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
      id, [rookParty[i]!, rookParty[i]!, nextParty[i]!],
    ]))),
  ],
  effects: [
    { kind: 'puddle', at: rookPlatform, r: 16, tone: 'safe' },
    { kind: 'puddle', at: nextPlatform, r: 16, tone: 'safe' },
    { kind: 'tower', at: [-12, 0], r: 4, tone: 'warn', steps: [1, 2] },
    { kind: 'arrow', from: [-8, 0], to: [11, 0], steps: [2, 2] },
  ],
  alt: 'Kill the Spanner-rook on your platform and move through the next one-way launch pad. Repeat with your group to return to the middle.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} Two platforms shown schematically.`,
};

// One player is isolated away from the alliance before the cleanse.
const bombTarget: Vec = [32, 16];
const pyrotechnicsBase = cleanse({
  targets: ['d2'],
  captions: ['Pyrotechnics applies Aetherochemical Bomb', 'Move away and cleanse the debuff'],
  alt: 'Aetherochemical Bomb repeatedly knocks back players near its target. The affected player moves away, and a healer removes it with Esuna.',
  note: ILLUSTRATIVE,
});
const pyrotechnics: DiagramDef = {
  ...pyrotechnicsBase,
  entities: pyrotechnicsBase.entities.map((entity) => {
    if (entity.id === 'd2') return { ...entity, pos: [stagingSpots.d2!, bombTarget] };
    if (entity.id === 'h1') return { ...entity, pos: [stagingSpots.h1!, [21, 21]] };
    return entity;
  }),
  effects: [
    { kind: 'circle', at: 'd2', r: 8, resolve: 1 },
    ...pyrotechnicsBase.effects,
  ],
};

const base: Guide = {
  dutyId: 'syrcus-tower',
  difficulty: 'normal',
  encounters: [
    {
      id: 'scylla',
      name: 'Scylla',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Use fire to thaw ice and make water for Ancient Flare. Take purple orbs to lightning pillars.',
      mechanics: [
        {
          id: 'fire-and-ice', name: 'Elemental orbs & Ancient Flare', tell: 'Blue and red orbs tether to players. Watch for the Ancient Flare cast bar.',
          categories: ['tether', 'puddle', 'raidwide'], severity: 'high', summary: true,
          action: 'Lead red orbs to frozen players to create water. Stand in the water for Ancient Flare.',
          consequence: 'Ancient Flare deals heavy fire damage outside water. Ice spreads through water, and fire orbs evaporate existing puddles.',
          details: ['If an ice orb follows you, stay clear of the group and out of puddles. After your orb resolves, use a puddle for the cast.'],
        },
        {
          id: 'daybreak', name: 'Lightning orbs & Daybreak', tell: 'Purple orbs follow players. Lights on the ground show a pillar’s charges.',
          categories: ['tether', 'arena', 'raidwide'], severity: 'high', summary: true,
          action: 'Lead purple orbs into a lightning pillar. If Scylla casts Daybreak, put at least four players on each glowing floor pad.',
          consequence: 'An unused lightning orb bursts across the raid. Daybreak petrifies players outside the shield.',
          details: ['A pillar needs three charges. The glowing floor pads are separate from the pillars. Fast Duty Finder groups usually defeat Scylla before Daybreak.'],
        },
        {
          id: 'unholy', name: 'Unholy', tell: 'Scylla sends out a blast that reaches the whole raid.', categories: ['raidwide'], severity: 'moderate', summary: true,
          action: 'Mitigate the raidwide hit and heal the party afterward.',
        },
        {
          id: "firewalker", name: "Firewalker",
          tell: "Scylla breathes fire in front without a floor marker.",
          categories: ["cleave"], severity: "moderate", summary: true,
          action: "Tank Scylla facing away. Stand at her sides or rear.",
        },
        {
          id: "topple", name: "Topple",
          tell: "A circular telegraph forms around Scylla.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Step out of the circle.",
        },
        {
          id: "searing-chain", name: "Searing Chain",
          tell: "A Staff of Eldering projects a long, straight telegraph.",
          categories: ["line","adds"], severity: "high", summary: true,
          action: "Sidestep the line coming from the staff.",
        },
        {
          id: "infinite-anguish", name: "Infinite Anguish",
          tell: "A Staff of Eldering marks a wide ring around itself.",
          categories: ["donut","adds"], severity: "high", summary: true,
          action: "Stand close to the casting staff, inside the ring’s safe centre.",
        },
        {
          id: "daybreak-adds", name: "Oceanus & Dark General",
          tell: "Reinforcements can spawn after Scylla’s Daybreak phase.",
          categories: ["adds"], severity: "moderate", summary: true,
          action: "Pick up and defeat the adds, then return to Scylla.",
          roles: {"tank":"Pick up loose reinforcements before they reach the healers."},
        },
      ],
      phases: [{
        id: 'elemental-orbs', name: 'Elemental orbs and staff attacks', order: 'variable',
        sequence: [{ mechanic: 'fire-and-ice' }, { mechanic: 'daybreak', note: 'Charge pillars while the orbs are spawning. The Daybreak cast is often skipped.' }, { mechanic: 'unholy' }, { mechanic: 'firewalker' }, { mechanic: 'topple' }, { mechanic: 'searing-chain' }, { mechanic: 'infinite-anguish' }],
      }, { id: 'scylla-reinforcements', name: 'After Daybreak', order: 'variable', sequence: [{ mechanic: 'daybreak-adds' }] }],
    },
    {
      id: 'glasya-labolas',
      name: 'Glasya Labolas',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Dodge the floor attacks. If adds appear, watch for their tethers. The outer-platform phase is uncommon in Duty Finder.',
      mechanics: [
        {
          id: 'wrights', name: 'Clockwork Wrights', tell: 'A Wright tethers to the boss with a shaded circle next to the add.',
          categories: ['adds', 'tether'], severity: 'high', summary: true,
          action: 'One player stands in the shaded circle to intercept the tether. Everyone else kills that Wright.',
          consequence: 'The intercepting player is stunned. Wrights left alive contribute charge to the first Deathstream.',
          roles: { dps: 'If no one is on the circle, intercept the tether. Otherwise, kill the exposed Wright.' },
        },
        {
          id: 'deathstream', name: 'Clockwork Squires & Deathstream', tell: 'On slower pulls, Clockwork Squires and linked energy nodes appear before the platform phase.',
          categories: ['adds', 'tether', 'arena'], severity: 'lethal', summary: true,
          action: 'Stop hitting Glasya while the node links reflect damage. Kill connected Squires and take the launch pads for the later Deathstream.',
          consequence: 'The launch pads stay inactive until the Squires are handled. The platform-phase Deathstream kills anyone left in the centre.',
          roles: { tank: 'Position the Squires so each intercepts the nearby pair of node tethers.' },
          details: ['The later cast leaves the centre dangerous. Stay on the outer route until the final pad returns you to the middle.', 'Kill Spanner-rooks on the outer platforms and advance using the one-way pads until you return to the centre.'],
        },
        {
          id: 'aura', name: 'Aura', tell: 'Circular ground telegraphs appear under players.',
          categories: ['aoe'], severity: 'moderate', summary: true,
          action: 'Step out of the circles and avoid overlapping telegraphs.',
        },
        {
          id: 'deathstream-charge', name: 'Deathstream (first cast)',
          tell: 'Glasya builds up energy while the Clockwork Wrights remain active.',
          categories: ['raidwide'], severity: 'high', summary: true,
          action: 'Kill Wrights early to limit the charge, then group for healing and mitigation.',
        },
        {
          id: "astral-punch", name: "Astral Punch",
          tell: "Glasya uses a close frontal punch without a floor marker.",
          categories: ["cleave"], severity: "moderate", summary: true,
          action: "Keep the boss facing away from the group. Stand to his side or behind him.",
        },
        {
          id: "vile-utterance", name: "Vile Utterance",
          tell: "Glasya turns and marks a long frontal cone.",
          categories: ["cone"], severity: "high", summary: true,
          action: "Move to either side of the cone, including if you are tanking.",
        },
        {
          id: "blood-moon", name: "Blood Moon",
          tell: "Blood Moon deals damage across the arena.",
          categories: ["raidwide"], severity: "moderate", summary: true,
          action: "Group within healing range and recover after the hit.",
        },
        {
          id: "outer-platforms", name: "Spanner-rooks & outer launch pads",
          tell: "After escaping Deathstream, the outer platforms have Spanner-rooks and one-way launch pads.",
          categories: ["adds","arena"], severity: "high", summary: true,
          action: "Kill the rook on your platform and take the one-way pad. Keep moving with your group until you return to the centre.",
          details: ["Glasya can periodically strike an outer platform with electricity. Move on as soon as your path is clear."],
        },
        {
          id: "spiral-spin", name: "Spiral Spin",
          tell: "After the outer platforms, Glasya creates a donut around himself.",
          categories: ["donut"], severity: "high", summary: true,
          action: "Move in close to Glasya, inside the donut’s safe centre.",
        },
        {
          id: "hunters-moon", name: "Hunter’s Moon",
          tell: "Orange disks travel independently across the arena.",
          categories: ["arena","aoe"], severity: "moderate", summary: true,
          action: "Watch the moving disks and step out of their path.",
        },
      ],
      phases: [
        { id: 'main-platform', name: 'Main platform', order: 'variable', sequence: [{ mechanic: 'aura' }, { mechanic: 'vile-utterance' }, { mechanic: 'astral-punch' }, { mechanic: 'blood-moon' }, { mechanic: 'wrights' }, { mechanic: 'deathstream-charge' }] },
        { id: 'outer-ring', name: 'Outer platforms', trigger: 'If the fight reaches the platform phase', order: 'fixed', sequence: [{ mechanic: 'deathstream' }, { mechanic: 'outer-platforms' }] },
        { id: 'glasya-return', name: 'Return to the centre', order: 'variable', sequence: [{ mechanic: 'spiral-spin' }, { mechanic: 'hunters-moon', note: 'The disks can appear as early as the first Deathstream.' }] },
      ],
    },
    {
      id: 'amon',
      name: 'Amon',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Keep the ice intact for Curtain Call, dodge overlapping spells and switch to dangerous adds.',
      mechanics: [
        {
          id: 'curtain-call', name: 'Curtain Call', tell: 'Midwinter Tragedy freezes players into blocks, then Amon starts a long cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Put an ice block between you and Amon. If transformed into a toad, leave the ice intact for this cast.',
          consequence: 'Curtain Call kills exposed players.',
          details: ['Use a block away from Amon’s hitbox. Move to the side farthest from him and stay there until the cast ends. Healers can keep frozen players alive so the ice stays available.'],
        },
        {
          id: 'dimensional-compression', name: 'Dimensional Compression', tell: 'A purple orb tethers to a player as Kum Kums appear.',
          categories: ['tether', 'adds', 'debuff'], severity: 'high', summary: true,
          action: 'Guide your purple orb into a Kum Kum to shrink the add. Stay clear of orbs tethered to other players.',
          consequence: 'An orb that reaches a player inflicts Minimum.',
          roles: { tank: 'Pick up Kum Kums and keep their Darkness away from the group.', dps: 'Kill the shrunken Kum Kums to clear the adds.' },
        },
        {
          id: 'thundaga-forte', name: 'Thundaga Forte', tell: 'Lightning circles appear under players.',
          categories: ['aoe', 'debuff'], severity: 'high', summary: true,
          action: 'Step out of all circles, especially where they overlap.',
          consequence: 'Overlapping hits can kill. A hit also inflicts Electrocution.',
        },
        {
          id: 'experiment-adds', name: '#33, #66 & #99', tell: 'Numbered experiment adds move from the outer edge toward Amon.',
          categories: ['adds', 'debuff'], severity: 'high', summary: true,
          action: 'Stun and kill the numbered adds before they reach Amon.',
          consequence: 'Adds that reach Amon can use The Last Song (raidwide Silence) or The Last Bout (raidwide Pacification).',
          roles: { dps: 'Switch to the numbered adds quickly. Use a stun if available.' },
        },
        {
          id: 'blizzaga-forte', name: 'Blizzaga Forte', tell: 'Amon starts casting a point-blank ice attack.',
          categories: ['aoe', 'debuff'], severity: 'moderate', summary: true,
          action: 'Move away from Amon until the cast resolves.',
          consequence: 'This deals damage and inflicts Heavy.',
        },
        {
          id: "firaga-forte", name: "Firaga Forte",
          tell: "Amon detonates fire across the arena.",
          categories: ["raidwide"], severity: "moderate", summary: true,
          action: "Stay within healing range and heal up after the hit.",
        },
        {
          id: "coloratura", name: "Coloratura",
          tell: "Amon hits the area in front of him without a floor marker.",
          categories: ["cleave"], severity: "high", summary: true,
          action: "Keep only the active tank in front of Amon. Everyone else stays to the side or behind.",
          roles: {"tank":"Face Amon away from the alliance and mitigate heavy incoming damage."},
        },
        {
          id: "pyrotechnics", name: "Pyrotechnics",
          tell: "A player gains Aetherochemical Bomb and begins exploding repeatedly.",
          categories: ["debuff","cleanse","knockback"], severity: "high", summary: true,
          action: "Healers use Esuna on Aetherochemical Bomb. If affected, move away from others until cleansed.",
        },
        {
          id: "ranine-comedy", name: "Ranine Comedy & Kichiknebik",
          tell: "Some players turn into Fire Toads. Snakes chase the transformed players.",
          categories: ["debuff","adds"], severity: "high", summary: true,
          action: "If transformed, kite your snake away. Everyone else switches to the snakes. Preserve the ice used for Curtain Call.",
          details: ["Fire Toads can use Toad Breath against the snakes or thaw players during the earlier ice wave. Save the blocks for Curtain Call."],
        },
      ],
      phases: [
        { id: 'spells-and-adds', name: 'Spells and adds', order: 'variable', sequence: [{ mechanic: 'blizzaga-forte' }, { mechanic: 'thundaga-forte' }, { mechanic: 'experiment-adds' }, { mechanic: 'dimensional-compression' }, { mechanic: 'firaga-forte' }, { mechanic: 'coloratura' }, { mechanic: 'pyrotechnics' }] },
        { id: 'toads', name: 'Fire Toads and snakes', order: 'variable', sequence: [{ mechanic: 'ranine-comedy' }] },
        { id: 'curtain', name: 'Curtain Call', order: 'fixed', sequence: [{ mechanic: 'curtain-call' }] },
      ],
    },
    {
      id: 'xande',
      name: 'Xande',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Cover the golden circles, destroy the Attractors, and stay in a levitation field for Ancient Quaga.',
      mechanics: [
        {
          id: 'ancient-quaga', name: 'Imperium & Ancient Quaga', tell: 'One stack marker per party detonates and leaves a levitation field.',
          categories: ['stack', 'arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Share your party’s stack away from the other stacks. Stay in its levitation field until Ancient Quaga lands.',
          consequence: 'An unshared stack can kill the target. Ancient Quaga hits anyone who is still on the ground.',
          details: ['Stay in the field even after the stack marker disappears. Then spread out and leave the next ground telegraphs.'],
        },
        {
          id: 'attractors', name: 'Meteor Attractors', tell: 'Xande leaves the arena. Attractors appear at the edge with a larger one in the centre.',
          categories: ['adds', 'enrage'], severity: 'lethal', summary: true,
          action: 'Destroy your outer Stonefall Circles, then help kill the central Starfall Circle before the meteors land.',
          consequence: 'Missed outer meteors deal heavy raidwide damage. The central meteor can wipe the raid.',
          roles: { dps: 'Switch targets as soon as Attractors appear. Move to the centre after your outer targets die.' },
          details: ['The first wave has three Stonefall Circles. The second has six. Both have one Starfall Circle.'],
        },
        {
          id: 'aetherochemical-explosion', name: 'Aetherochemical Explosion', tell: 'Aetherial Mines appear as golden orbs inside golden circles.',
          categories: ['tower', 'raidwide'], severity: 'high', summary: true,
          action: 'Put at least one player in every golden circle and stay until the orb fades.',
          consequence: 'An occupied circle triggers the local Aetherochemical Reaction. An empty circle triggers raidwide Aetherochemical Explosion.',
        },
        {
          id: 'knuckle-press', name: 'Knuckle Press', tell: 'A circular area lights up around Xande.',
          categories: ['aoe', 'knockback'], severity: 'moderate', summary: true,
          action: 'Move out of the circle around Xande to avoid the knockback.',
        },
        {
          id: "aura-cannon", name: "Aura Cannon",
          tell: "A wide, straight telegraph extends from Xande.",
          categories: ["line"], severity: "high", summary: true,
          action: "Step sideways out of the line.",
        },
        {
          id: "burning-rave", name: "Burning Rave",
          tell: "Circular telegraphs appear under players. Multiple circles can overlap.",
          categories: ["aoe"], severity: "high", summary: true,
          action: "Step out of every circle, especially after levitation ends.",
        },
        {
          id: "double-axe-handle", name: "Double Axe Handle",
          tell: "Xande strikes his active target directly.",
          categories: ["tankbuster"], severity: "moderate", summary: true,
          action: "Keep the active tank healthy during Xande’s direct hits.",
        },
        {
          id: "ancient-quake", name: "Ancient Quake",
          tell: "Xande deals arena-wide damage later in the fight.",
          categories: ["raidwide"], severity: "moderate", summary: true,
          action: "Stay in healing range and heal through the hit.",
        },
      ],
      phases: [
        { id: 'opening', name: 'Opening', order: 'variable', sequence: [{ mechanic: 'knuckle-press' }, { mechanic: 'double-axe-handle' }, { mechanic: 'aura-cannon' }, { mechanic: 'burning-rave' }, { mechanic: 'aetherochemical-explosion' }] },
        { id: 'meteor-intermissions', name: 'Meteor intermissions', trigger: 'Xande withdraws to his throne', order: 'fixed', sequence: [{ mechanic: 'attractors' }] },
        { id: 'return', name: 'After Xande returns', order: 'variable', sequence: [{ mechanic: 'ancient-quaga' }, { mechanic: 'burning-rave' }, { mechanic: 'ancient-quake' }, { mechanic: 'aetherochemical-explosion' }, { note: 'Repeat the Attractors if Xande withdraws again. The later intermission can have additional outer targets.' }] },
      ],
    },
  ],
  sources: [
    { title: 'Scylla and Glasya Labolas — firsthand progression notes', url: 'https://jp.finalfantasyxiv.com/lodestone/character/172216/blog/1398123/', supports: 'Daybreak pads, staff attacks, Squires and the outer-platform phase.', accessed: researchedOn },
    { title: 'Amon and Xande — firsthand progression notes', url: 'https://jp.finalfantasyxiv.com/lodestone/character/172216/blog/1398127/', supports: 'Ice and toad cycles, bomb debuff, meteor targets and named attacks.', accessed: researchedOn },
    { title: 'Akurōsia — Syrcus Tower combat data', url: 'https://ffxivguide.akurosia.org/arr/syrcus-tower.html', supports: 'English action and status names.', accessed: researchedOn },
    { title: 'The Lodestone — Syrcus Tower', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/47eb1d018b6/', supports: 'Official duty name, level, entry item level and party size.', accessed: researchedOn },
    { title: 'Salendrak — Syrcus Tower full run', url: 'https://www.youtube.com/watch?v=HawQv6Ldyew', supports: 'Matchmade examples and commentary for Scylla’s orbs, Amon’s ice and Xande’s levitation.', accessed: researchedOn },
    { title: 'Myao Rose — Level-synced Syrcus Tower progression', url: 'https://na.finalfantasyxiv.com/lodestone/character/18161534/blog/4168843/', supports: 'Firsthand account of Daybreak and the Clockwork Squire tether prerequisite on lower-item-level pulls.', accessed: researchedOn },
    { title: 'Console Games Wiki — Syrcus Tower', url: 'https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower', supports: 'Boss order, mechanic cues, target priorities and the rarely seen Scylla and Glasya Labolas phases.', accessed: researchedOn },
  ],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    reviewedBy: 'rannieryjesuino',
    notes: 'The independently audited inventory is covered in Summary and Detailed. Rare-phase HP thresholds, the outer electrical strike name and the individual #99 effect remain unconfirmed. Patch-specific gameplay validation is pending.',
  },
};

export const syrcusTower = withVisuals(base, {
  'fire-and-ice': fireAndIce,
  daybreak,
  unholy: raidwide({ caption: 'Unholy: unavoidable raidwide damage', note: ALLIANCE_NOTE }),
  wrights: addsAppear({
    adds: [{ id: 'wright', label: 'Wright', pos: wright }],
    moves: { h1: wrightIntercept, d1: [-26, 5], d2: [-31, 24], d3: [-17, 22] },
    extra: [
      { kind: 'tower', at: wrightIntercept, r: 6, tone: 'warn', resolve: 1 },
      { kind: 'tether', from: 'wright', to: 'boss', steps: [0, 0] },
      { kind: 'tether', from: 'wright', to: 'h1', tone: 'safe', steps: [1, 1] },
    ],
    captions: ['Clockwork Wrights tether to Glasya Labolas', 'Intercept the tether so the group can kill the Wright'],
    alt: 'One player stands on the shaded spot between a Clockwork Wright and Glasya Labolas. The tether stuns that player and the rest of the party kills the Wright.',
    note: `${ALLIANCE_NOTE} One Wright and its intercept area shown schematically.`,
  }),
  deathstream,
  'deathstream-charge': raidwide({ caption: 'First Deathstream: damage scales with charge', alt: 'The first Deathstream hits the whole alliance and grows stronger while Clockwork Wrights are active. Kill them quickly and group for healing.', note: ALLIANCE_NOTE }),
  aura: circlesUnder({
    // Target positions and circle sizes are representative.
    targets: ['h1', 'd4'], r: 6,
    captions: ['Aura: circles appear under players', 'Step clear of every telegraph'],
    alt: 'Glasya Labolas places circular Aura telegraphs under players. Leave them before they resolve.',
    note: `${ALLIANCE_NOTE} Representative circles shown.`,
  }),
  'curtain-call': hideBehindCover(
    ['Curtain Call: Amon casts while players are frozen', 'Hide on the far side of an intact ice block'], 'ice',
    'Amon casts Curtain Call while some players are frozen. Put an intact ice block between you and Amon, using a block clear of his hitbox.',
  ),
  'dimensional-compression': addsAppear({
    adds: [
      { id: 'kum-kum', label: 'Kum Kum', pos: [-24, -11] },
      { id: 'orb', label: 'Orb', pos: [[-30, 20], [-24, -11]] },
    ],
    moves: { t2: [-32, -14], d1: [-17, -23], d2: [-15, -7] },
    extra: [
      { kind: 'tether', from: 'orb', to: 'd1', tone: 'warn', steps: [0, 0] },
      { kind: 'circle', at: 'kum-kum', r: 7, tone: 'safe', resolve: 1, steps: [1, 1] },
    ],
    captions: ['Dimensional Compression: a purple orb tethers', 'Put a Kum Kum in the orb’s path to shrink it'],
    alt: 'A purple orb follows a player. Lead it through a Kum Kum to shrink the add, then kill the add.',
    note: `${ALLIANCE_NOTE} One orb and one Kum Kum shown.`,
  }),
  'thundaga-forte': circlesUnder({
    // Target positions and circle sizes are representative.
    targets: ['h1', 'd4'], r: 6,
    captions: ['Thundaga Forte: lightning circles under players', 'Step out of the circles before the hit'],
    alt: 'Thundaga Forte places circular lightning telegraphs under players. Leave them, especially where the circles overlap.',
    note: `${ALLIANCE_NOTE} Representative circles shown.`,
  }),
  'experiment-adds': addsAppear({
    // One numbered add illustrates the route from the edge towards Amon.
    adds: [{ id: 'experiment', label: '#33', pos: [[31, -24], [24, -17]] }],
    moves: { d1: [17, -15], d2: [28, -10], d3: [18, -25] },
    captions: ['#33 heads toward Amon from the edge', 'Stun and kill the add before it reaches Amon'],
    alt: 'The numbered experiment adds advance toward Amon. Stun and kill them before they get to the boss and apply raidwide debuffs.',
    note: `${ALLIANCE_NOTE} One add and its route are illustrative.`,
  }),
  'blizzaga-forte': inOrOut({
    // The radius is illustrative. The dodge is out from the boss.
    shape: 'circle', r: 21,
    captions: ['Blizzaga Forte: ice spreads out from Amon', 'Move clear of the point-blank circle'],
    alt: 'Amon casts a circular ice attack around himself. Move out to avoid Blizzaga Forte and Heavy.',
    note: `${ALLIANCE_NOTE} Radius illustrative.`,
  }),
  'ancient-quaga': ancientQuaga,
  attractors: addsAppear({
    // A single outer sector is illustrated before the central target.
    bossAt: null,
    adds: [
      { id: 'outer-attractor', label: 'Outer', pos: [-31, -24] },
      { id: 'central-attractor', label: 'Centre', pos: [0, 0] },
    ],
    moves: { t1: [-32, -10], h1: [-16, -10], d1: [-38, -24], d2: [-22, -21], d3: [-22, -32] },
    captions: ['Meteor Attractors appear while Xande is away', 'Destroy your outer targets, then kill the central one'],
    alt: 'Kill the outer Attractors in your party’s sector, then help destroy the large centre Attractor before its meteor lands.',
    note: `${ALLIANCE_NOTE} One outer Attractor of the current wave is shown.`,
  }),
  'aetherochemical-explosion': soakTowers({
    // The number and positions of golden circles are representative.
    bossAt: [0, 0],
    towers: [{ at: [-28, -16] }, { at: [32, 4] }, { at: [-22, 33] }],
    assign: { h1: 0, d1: 1, d4: 2 },
    captions: ['Aetherochemical Explosion: golden circles appear', 'Stand in each circle until the orb resolves'],
    alt: 'Xande drops golden orbs with circles around them. Put at least one player into each circle to prevent the orb from blasting the raid.',
    note: `${ALLIANCE_NOTE} Orb count and positions illustrative.`,
  }),
  'knuckle-press': inOrOut({
    // The radius is illustrative. The dodge is out from the boss.
    shape: 'circle', r: 18,
    captions: ['Knuckle Press: circular knockback around Xande', 'Move out of the circle to avoid the knockback'],
    alt: 'Knuckle Press knocks back players around Xande. Step out of the point-blank circle before it resolves.',
    note: `${ALLIANCE_NOTE} Radius illustrative.`,
  }),
  "firewalker": frontalHit('Firewalker: frontal fire hit', 'Firewalker hits in front of Scylla. Keep her turned away and stand at her sides or rear.'),
  "topple": inOrOut({ shape: 'circle', r: 15, captions: ['Topple marks a circle around Scylla', 'Leave the circle before it resolves'], alt: 'Topple covers a small area around Scylla. Move out of the circle.', note: ILLUSTRATIVE }),
  "searing-chain": fromStaff(lineAt({ target: 't1', width: 8, captions: ['Searing Chain: a staff projects a line', 'Sidestep the line'], alt: 'A Staff of Eldering projects a straight line of damage. Step sideways out of it.', note: ILLUSTRATIVE })),
  "infinite-anguish": fromStaff(inOrOut({ shape: 'donut', r: 18, captions: ['Infinite Anguish: a donut around the staff', 'Move into the safe centre beside the staff'], alt: 'A Staff of Eldering covers the ground around itself. Move inside its marked ring to dodge Infinite Anguish.', note: ILLUSTRATIVE })),
  "daybreak-adds": addsAppear({
    adds: [{ id: 'oceanus', label: 'Oceanus', pos: [-30, -16] }, { id: 'general', label: 'Dark General', pos: [30, -16] }],
    moves: { t2: [-33, -7], d1: [-22, -13], d2: [-26, -25], d3: [22, -13] },
    captions: ['Oceanus and Dark General can appear after Daybreak', 'Pick up the reinforcements and defeat them'],
    alt: 'If Scylla lives through Daybreak, reinforcements appear. Free tanks pick them up and DPS defeat them.',
    note: ILLUSTRATIVE,
  }),
  "astral-punch": frontalHit('Astral Punch: close frontal hit', 'Glasya Labolas uses an untelegraphed close cleave. Keep only the active tank in front.'),
  "vile-utterance": dodgeCone(['Vile Utterance: long frontal cone', 'Sidestep the cone before it hits'], 'Glasya Labolas telegraphs a large cone in front. Step out to either side.', 54, 90),
  "blood-moon": raidwide({ caption: 'Blood Moon: unavoidable raidwide damage', alt: 'Blood Moon damages the alliance. Stay in healing range and recover after the hit.', note: ALLIANCE_NOTE }),
  'outer-platforms': outerRoute,
  "spiral-spin": inOrOut({ shape: 'donut', r: 17, captions: ['Spiral Spin: donut around Glasya Labolas', 'Move in close to avoid the spin'], alt: 'Spiral Spin covers the floor around the boss. Move inside the donut before it resolves.', note: ILLUSTRATIVE }),
  "hunters-moon": movingDiscs,
  "firaga-forte": raidwide({ caption: 'Firaga Forte: unavoidable fire damage', alt: 'Firaga Forte deals damage to the alliance. Stay in range of party healing.', note: ALLIANCE_NOTE }),
  "coloratura": frontalHit('Coloratura: heavy frontal hit', 'Coloratura hits in front of Amon. Keep the boss turned away from the alliance.'),
  pyrotechnics,
  "ranine-comedy": addsAppear({
    adds: [{ id: 'snake', label: 'Kichiknebik', pos: [[32, 15], [23, 24]] }],
    moves: { d2: [12, 41], d1: [20, 17], d3: [15, 25] },
    tethers: [['snake', 'd2']],
    extra: [{ kind: 'marker', marker: 'target', on: 'd2' }],
    captions: ['Ranine Comedy: snakes chase Fire Toads', 'Kite away and switch to the snake'],
    alt: 'A snake pursues a transformed Fire Toad. Kite it while other players defeat it. Preserve usable ice cover for Curtain Call.',
    note: `${ALLIANCE_NOTE} One snake and its route shown schematically.`,
  }),
  "aura-cannon": lineAt({ target: 't1', width: 15, captions: ['Aura Cannon marks a wide line', 'Sidestep out of the beam'], alt: 'Xande aims a long line AoE. Move sideways out of the telegraph before Aura Cannon resolves.', note: ILLUSTRATIVE }),
  "burning-rave": circlesUnder({ targets: ['t1', 'd2'], r: 6, tone: 'fire', captions: ['Burning Rave: circles appear beneath players', 'Leave every circle before the explosions'], alt: 'Burning Rave drops circular explosions beneath players. Move out of the marked circles.', note: ILLUSTRATIVE }),
  "double-axe-handle": tankbuster({ caption: 'Double Axe Handle strikes the active tank', alt: 'Xande deals a direct strike to the active tank. Keep that tank healthy.', note: ALLIANCE_NOTE }),
  "ancient-quake": raidwide({ caption: 'Ancient Quake: unavoidable raidwide damage', alt: 'Ancient Quake deals damage across the arena. Heal the group through it.', note: ALLIANCE_NOTE }),
});
