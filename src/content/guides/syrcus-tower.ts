import {
  addsAppear, circlesUnder, cluster, FULL_PARTY, inOrOut, players, raidwide, soakTowers, staging,
} from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { ALLIANCE_NOTE, hideBehindCover } from './crystal-tower-visuals';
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
    ...players(FULL_PARTY, Object.fromEntries(cluster(8, lightningPillar, 10).map((end, i) => {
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
    ...lightningPillars.map((at) => ({ kind: 'puddle' as const, at, r: 13, tone: 'safe' as const, steps: [2, 2] as [number, number] })),
  ],
  alt: 'Guide purple lightning orbs into a lightning pillar to charge it. If Scylla casts Daybreak, each party gathers on a charged platform to block the petrification.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} Pillar positions and footprints are schematic.`,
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

const base: Guide = {
  dutyId: 'syrcus-tower',
  difficulty: 'normal',
  encounters: [
    {
      id: 'scylla',
      name: 'Scylla',
      coverage: { summary: 'partial', detailed: 'partial' },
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
          action: 'Lead purple orbs into a lightning pillar. If Scylla casts Daybreak, gather on your party’s charged platform.',
          consequence: 'An unused lightning orb bursts across the raid. Daybreak petrifies players outside the shield.',
          details: ['A pillar needs three charges. Fast Duty Finder groups usually defeat Scylla before Daybreak.'],
        },
        {
          id: 'unholy', name: 'Unholy', categories: ['raidwide'], severity: 'moderate', summary: false,
          action: 'Mitigate the raidwide hit and heal the party afterward.',
        },
      ],
      phases: [{
        id: 'elemental-orbs', name: 'Elemental orbs', order: 'variable',
        sequence: [{ mechanic: 'fire-and-ice' }, { mechanic: 'daybreak', note: 'Charge pillars while the orbs are spawning. The Daybreak cast is often skipped.' }, { mechanic: 'unholy' }],
      }],
    },
    {
      id: 'glasya-labolas',
      name: 'Glasya Labolas',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Dodge the floor attacks. If adds appear, watch for their tethers. The outer-platform phase is uncommon in Duty Finder.',
      mechanics: [
        {
          id: 'wrights', name: 'Clockwork Wrights', tell: 'A Wright tethers to the boss with a shaded circle next to the add.',
          categories: ['adds', 'tether'], severity: 'high', summary: true,
          action: 'One player stands in the shaded circle to intercept the tether. Everyone else kills that Wright.',
          consequence: 'The player on the circle is stunned while they block the tether.',
          roles: { dps: 'If no one is on the circle, intercept the tether. Otherwise, kill the exposed Wright.' },
        },
        {
          id: 'deathstream', name: 'Clockwork Squires & Deathstream', tell: 'On slower pulls, Clockwork Squires and linked energy nodes appear before the platform phase.',
          categories: ['adds', 'tether', 'arena'], severity: 'lethal', summary: true,
          action: 'Move Squires between paired nodes and kill them once connected. Use the launch pads to leave the centre before the lethal Deathstream.',
          consequence: 'The launch pads stay inactive until the Squires are handled. The platform-phase Deathstream kills anyone left in the centre.',
          roles: { tank: 'Position the Squires so each intercepts the nearby pair of node tethers.' },
          details: ['An earlier Deathstream is unavoidable raidwide damage. Use the launch pads for the later cast when the platform phase begins.', 'Kill Spanner-rooks on the outer platforms and advance using the one-way pads until you return to the centre.'],
        },
        {
          id: 'aura', name: 'Aura', tell: 'Circular ground telegraphs appear under players.',
          categories: ['aoe'], severity: 'moderate', summary: true,
          action: 'Step out of the circles and avoid overlapping telegraphs.',
        },
      ],
      phases: [
        { id: 'main-platform', name: 'Main platform', order: 'variable', sequence: [{ mechanic: 'aura' }, { mechanic: 'wrights' }] },
        { id: 'outer-ring', name: 'Outer platforms', trigger: 'If the fight reaches the platform phase', order: 'fixed', sequence: [{ mechanic: 'deathstream' }] },
      ],
    },
    {
      id: 'amon',
      name: 'Amon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Keep the ice intact for Curtain Call, dodge overlapping spells and switch to dangerous adds.',
      mechanics: [
        {
          id: 'curtain-call', name: 'Curtain Call', tell: 'Players freeze into blocks and Amon begins a long cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Put an ice block between you and Amon. If transformed into a toad, leave the ice intact for this cast.',
          consequence: 'Curtain Call kills exposed players.',
          details: ['Use a block away from Amon’s hitbox. Move to the side farthest from him and stay there until the cast ends.'],
        },
        {
          id: 'dimensional-compression', name: 'Dimensional Compression', tell: 'A purple orb tethers to a player as Kum Kums appear.',
          categories: ['tether', 'adds', 'debuff'], severity: 'high', summary: true,
          action: 'Guide your purple orb into a Kum Kum to shrink the add. Stay clear of orbs tethered to other players.',
          consequence: 'An orb that reaches a player inflicts Mini.',
          roles: { tank: 'Pick up the Kum Kums when they appear.', dps: 'Kill the shrunken Kum Kums to clear the adds.' },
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
          consequence: 'Adds that reach Amon can inflict raidwide Silence or Pacification.',
          roles: { dps: 'Switch to the numbered adds quickly. Use a stun if available.' },
        },
        {
          id: 'blizzaga-forte', name: 'Blizzaga Forte', tell: 'Amon starts casting a point-blank ice attack.',
          categories: ['aoe', 'debuff'], severity: 'moderate', summary: false,
          action: 'Move away from Amon until the cast resolves.',
          consequence: 'This deals damage and inflicts Heavy.',
        },
      ],
      phases: [
        { id: 'spells-and-adds', name: 'Spells and adds', order: 'variable', sequence: [{ mechanic: 'blizzaga-forte' }, { mechanic: 'thundaga-forte' }, { mechanic: 'experiment-adds' }, { mechanic: 'dimensional-compression' }] },
        { id: 'curtain', name: 'Curtain Call', order: 'fixed', sequence: [{ mechanic: 'curtain-call' }] },
      ],
    },
    {
      id: 'xande',
      name: 'Xande',
      coverage: { summary: 'partial', detailed: 'partial' },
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
          action: 'Destroy your party’s outer Attractors, then help kill the central one before the meteors land.',
          consequence: 'Missed outer meteors deal heavy raidwide damage. The central meteor can wipe the raid.',
          roles: { dps: 'Switch targets as soon as Attractors appear. Move to the centre after your outer targets die.' },
        },
        {
          id: 'aetherochemical-explosion', name: 'Aetherochemical Explosion', tell: 'Golden orbs appear inside small golden circles.',
          categories: ['tower', 'raidwide'], severity: 'high', summary: true,
          action: 'Put at least one player in every golden circle and stay until the orb fades.',
          consequence: 'Each empty circle adds another hit to the whole raid.',
        },
        {
          id: 'knuckle-press', name: 'Knuckle Press', tell: 'A circular area lights up around Xande.',
          categories: ['aoe', 'knockback'], severity: 'moderate', summary: false,
          action: 'Move out of the circle around Xande to avoid the knockback.',
        },
      ],
      phases: [
        { id: 'opening', name: 'Opening', order: 'variable', sequence: [{ mechanic: 'knuckle-press' }, { mechanic: 'aetherochemical-explosion' }] },
        { id: 'meteor-intermissions', name: 'Meteor intermissions', trigger: 'Xande withdraws to his throne', order: 'fixed', sequence: [{ mechanic: 'attractors' }] },
        { id: 'return', name: 'After Xande returns', order: 'variable', sequence: [{ mechanic: 'ancient-quaga' }, { mechanic: 'aetherochemical-explosion' }, { note: 'Repeat the Attractors if Xande withdraws again. The later intermission can have additional outer targets.' }] },
      ],
    },
  ],
  sources: [
    { title: 'The Lodestone — Syrcus Tower', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/47eb1d018b6/', supports: 'Official duty name, level, entry item level and party size.', accessed: researchedOn },
    { title: 'Salendrak — Syrcus Tower full run', url: 'https://www.youtube.com/watch?v=HawQv6Ldyew', supports: 'Matchmade examples and commentary for Scylla’s orbs, Amon’s ice and Xande’s levitation.', accessed: researchedOn },
    { title: 'Myao Rose — Level-synced Syrcus Tower progression', url: 'https://na.finalfantasyxiv.com/lodestone/character/18161534/blog/4168843/', supports: 'Firsthand account of Daybreak and the Clockwork Squire tether prerequisite on lower-item-level pulls.', accessed: researchedOn },
    { title: 'Console Games Wiki — Syrcus Tower', url: 'https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower', supports: 'Boss order, mechanic cues, target priorities and the rarely seen Scylla and Glasya Labolas phases.', accessed: researchedOn },
  ],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: 'Summary and Detailed coverage are partial: see the moveset inventory (src/content/movesets/) for uncovered mechanics. Daybreak and the outer-platform phase are marked as uncommon in Duty Finder. Patch-specific gameplay validation is pending.',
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
});
