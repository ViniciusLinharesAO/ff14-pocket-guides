import { angleTo, polar } from '../../diagram/geometry';
import {
  FULL_PARTY, addsAppear, circlesUnder, frontalCone, inOrOut,
  linesPattern, players, proximityAway, raidwide, ring, soakTowers,
  spreadOut, stackOn, staging, tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';

const alliance = 'One 8-player party of the 24-player alliance shown.';
const schematic = `${alliance} Positions and sizes are schematic.`;
const round = { shape: 'circle' } satisfies ArenaDef;
const temple = { shape: 'square' } satisfies ArenaDef;
const stagingPositions = staging(FULL_PARTY);
const start = FULL_PARTY.map(({ id }) => stagingPositions[id]!);

const around = (at: Vec, radius = 13) => ring(FULL_PARTY.length, radius, 20, at);
const positions = (frame: Vec[]) => Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, frame[i]!]));
const boss = (pos: Vec | Vec[] = [0, 0], facing?: number): Entity => ({ kind: 'boss', id: 'boss', pos, facing });
const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({
  kind: 'add', id, pos, label, steps, size: 3,
});

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  entities: Entity[];
  effects: Effect[];
  arena?: ArenaDef;
  note?: string;
  keyStep?: number;
}): DiagramDef {
  return {
    arena: opts.arena ?? round,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2300 })),
    entities: [
      ...opts.entities,
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)]))),
    ],
    effects: opts.effects,
    alt: opts.alt,
    note: opts.note ?? schematic,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
  };
}

const spiral = Array.from({ length: 16 }, (_, i) => polar(i * 34, 6 + i * 2.6));
const iceSpiral = scene({
  captions: ['Unbind: the skater starts on the ice spiral', 'Kill the sphere and collect the small Water Orb', 'Clear the track as the skater passes'],
  alt: 'A skater advances along a spiral. Destroy your Aqua Sphere and touch Water Orbs ahead of the skater, then step off the marked track.',
  // One sector and one orb are pictured. The spiral path is representative.
  note: `${alliance} One sector and an illustrative spiral are shown.`,
  frames: [around([-25, -19], 10), [[-28, -20], [-25, -4], [-16, -31], [-27, -33], [-33, 6], [-13, -11], [-36, -10], [-37, 18]],
    [[-34, -18], [-28, -9], [-18, -33], [-32, -31], [-34, 15], [-13, -11], [-41, -9], [-37, 24]]],
  entities: [add('skater', [spiral[0]!, spiral[10]!, spiral[15]!], 'Skater'), add('aqua', [-18, -23], 'Aqua Sphere', [0, 1]), add('water', [-33, 6], 'Water Orb', [0, 1])],
  effects: [
    ...spiral.slice(1).map((point, i): Effect => ({ kind: 'arrow', from: spiral[i]!, to: point, tone: 'ice' })),
    { kind: 'circle', at: 'aqua', r: 7, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'water', r: 5, tone: 'safe', steps: [0, 1] },
  ],
});

const waterSpouts = scene({
  captions: ['Water Spout: plug it before the skater arrives', 'Three players stand together inside the spout', 'Missed spout? Break the tethering Blizzard III'],
  alt: 'Three players stand inside a water spout to stop it from freezing. In the alternate outcome, switch to the tethering Blizzard III pillar before The White Whisper.',
  keyStep: 1,
  frames: [start, [[-22, -4], [-29, 3], [-15, 3], [5, 12], [17, 11], [27, 21], [10, 26], [-5, 30]], around([0, 12])],
  entities: [boss([0, -24]), add('pillar', [-22, 0], 'Blizzard III', [2, 2])],
  effects: [
    { kind: 'tower', at: [-22, 0], r: 13, tone: 'ice', resolve: 1, steps: [0, 1] },
    { kind: 'tether', from: 'pillar', to: 'd4', tone: 'ice', steps: [2, 2] },
    { kind: 'marker', marker: 'target', on: 'pillar', steps: [2, 2] },
  ],
});

const iceImpacts: Vec[] = [[-28, -20], [20, -25], [30, 15]];
const blizzard = scene({
  captions: ['Dualcast: Blizzard IV marks several impacts', 'Find a gap far from the first impacts', 'Stay clear for the second Blizzard IV'],
  alt: 'Find open floor far from the ice proximity markers and stay clear as Blizzard IV repeats.',
  frames: [start, around([-20, 25], 11), around([-20, 25], 11)],
  entities: [boss([0, -6])],
  effects: [
    ...iceImpacts.map((at): Effect => ({ kind: 'circle', at, r: 18, tone: 'ice', resolve: 1, steps: [0, 1] })),
    ...iceImpacts.map((at): Effect => ({ kind: 'circle', at, r: 18, tone: 'ice', resolve: 2, steps: [1, 2] })),
  ],
});

const breathing = scene({
  captions: ['Breathless stacks while Flume Toads are alive', 'Kill the toad to open an air pocket', 'Touch an air pocket before ten stacks'],
  alt: 'Kill a Flume Toad to open an air pocket, then pass through that pocket to reset Breathless before ten stacks.',
  frames: [start, around([-17, 15]), [[-14, 9], [-32, 12], [-22, 12], [-20, 21], [-9, 17], [-8, 26], [-17, 30], [-28, 28]]],
  entities: [boss([0, -24]), add('toad', [-17, 15], 'Flume Toad', [0, 1])],
  effects: [
    { kind: 'marker', marker: 'target', on: 'toad', steps: [0, 1] },
    { kind: 'circle', at: [-17, 15], r: 11, tone: 'safe', steps: [2, 2] },
    { kind: 'arrow', from: [-36, -4], to: [-23, 6], steps: [2, 2] },
  ],
});

const snowpierce = scene({
  captions: ['Snowpierce: an Icicle tracks a marked player', 'Aim the line away from the air pocket', 'Sidestep the locked line'],
  alt: 'Move the player-targeted Snowpierce line to the side of the air pocket, then leave the line before it hits.',
  frames: [start, [...start.slice(0, 7), [31, 17]], [[-14, -13], [-2, 19], [-24, 18], [-29, 28], [-10, 29], [-21, 37], [4, 31], [25, 30]]],
  entities: [add('icicle', [0, -41], 'Icicle')],
  effects: [
    { kind: 'circle', at: [-14, 20], r: 10, tone: 'safe' },
    { kind: 'line', from: 'icicle', dir: 'd4', width: 8, length: 98, steps: [0, 1] },
    { kind: 'line', from: 'icicle', dir: angleTo([0, -41], [31, 17]), width: 8, length: 98, steps: [2, 2], resolve: 2 },
  ],
});

const chill = scene({
  captions: ['Chill: an ice sphere tethers and follows', 'Kite outward and turn the cone away', 'Sidestep the ice cone once it locks'],
  alt: 'A tethered player leads their Blizzard Sphere toward open space and dodges the narrow ice attack without aiming it through the group.',
  frames: [[...around([-19, 7]).slice(0, 7), [14, 4]], [...around([-19, 7]).slice(0, 7), [40, 8]], [...around([-19, 7]).slice(0, 7), [39, 23]]],
  entities: [boss(), add('sphere', [[20, -14], [25, 2], [25, 2]], 'Blizzard Sphere')],
  effects: [
    { kind: 'tether', from: 'sphere', to: 'd4', tone: 'ice', steps: [0, 1] },
    { kind: 'cone', at: 'sphere', dir: angleTo([25, 2], [40, 8]), angle: 27, r: 34, tone: 'ice', resolve: 2, steps: [1, 2] },
  ],
  note: `${alliance} The cone points out of the arena in this example.`,
});

const guardSpots: Vec[] = [[-27, -20], [27, -20], [0, 34]];
const frostwave = scene({
  captions: ['Three Azure Guards spawn as Aether rises', 'Split the guards and kill one per alliance', 'Frostwave: regroup for shields and heals'],
  alt: 'Keep the three Azure Guards separated and defeat them before the Aether gauge fills. Regroup for Frostwave once the guards are down.',
  keyStep: 1,
  frames: [start, around([-27, -20], 10), around([0, 19], 12)],
  entities: [boss(), ...guardSpots.map((at, i) => add(`guard-${i}`, at, 'Azure Guard', [0, 1]))],
  effects: [
    ...guardSpots.map((at): Effect => ({ kind: 'circle', at, r: 13, tone: 'warn', steps: [0, 1] })),
    { kind: 'raidwide', tone: 'ice', steps: [2, 2], resolve: 2 },
  ],
});

const jaggedDrops: Vec[] = [[13, 22], [27, 25], [37, 10]];
const jaggedEdge = scene({
  captions: ['Jagged Edge marks players for ground AoEs', 'Bait the first circle away from allies', 'Keep moving as the next circle lands', 'Leave the last circle behind you'],
  alt: 'A marked player keeps running away from nearby players, leaving three successive ground circles behind.',
  frames: [...jaggedDrops, [37, -10] as Vec].map((at) => [...around([-17, 0]).slice(0, 7), at]),
  entities: [boss()],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    ...jaggedDrops.map((at, i): Effect => ({ kind: 'circle', at, r: 8, steps: [i, i + 1], resolve: i + 1 })),
  ],
  note: `${alliance} One targeted player’s route is shown.`,
});

const controlTower = linesPattern({
  captions: ['Sanction: read the slope of the sliced tower', 'Step across and out of the falling lane'],
  lines: [{ from: [-25, -22], dir: 120, width: 13, length: 78 }],
  extraEntities: [add('tower', [-25, -22], 'Control Tower')],
  safe: positions(around([0, 25])),
  alt: 'A sliced Control Tower falls toward the low side of its cut. The party steps sideways out of its fall lane.',
  note: `${alliance} One tower and fall direction are shown.`,
});

const extremeEdge = scene({
  captions: ['Extreme Edge: Hashmal lights one arm', 'Sprint to the unlit half before the charge'],
  alt: 'Hashmal crosses from the west in this example. His burning arm sweeps the north half, so the party moves south.',
  frames: [around([0, 0], 20), around([0, 25])],
  entities: [boss([[-42, 0], [42, 0]], 90)],
  effects: [
    { kind: 'circle', at: [-42, -10], r: 5, tone: 'fire', steps: [0, 0] },
    { kind: 'half', at: [0, 0], dir: 0, tone: 'fire', resolve: 1 },
    { kind: 'arrow', from: [-38, 0], to: [37, 0], steps: [0, 0] },
  ],
});

const commandTower = scene({
  captions: ['Command Tower: clear the center before it rises', 'Wait in the gaps between the first cones', 'Rotate into the lanes that just resolved', 'Landwaster: destroy the tower and heal the hit'],
  alt: 'Clear the center as the tower rises, wait in the gaps of its first set of cones, then rotate into the cleared lanes. Destroy the tower before the Mana gauge fills.',
  keyStep: 2,
  frames: [around([0, 0], 15), [20, 100, 140, 220, 260, 340, 112, 250].map((angle, i) => polar(angle, i < 6 ? 33 : 44)),
    [40, 80, 160, 200, 280, 320, 72, 192].map((angle, i) => polar(angle, i < 6 ? 33 : 44)), around([0, 17])],
  entities: [add('command', [0, 0], 'Command Tower', [0, 2]), { ...boss(), steps: [3, 3] }],
  effects: [
    { kind: 'knockback', at: 'command', r: 16, tone: 'warn', resolve: 1, steps: [0, 1] },
    ...[60, 180, 300].map((dir): Effect => ({ kind: 'cone', at: 'command', dir, angle: 58, r: 50, resolve: 1, steps: [0, 1] })),
    ...[0, 120, 240].map((dir): Effect => ({ kind: 'cone', at: 'command', dir, angle: 58, r: 50, resolve: 2, steps: [1, 2] })),
    { kind: 'raidwide', steps: [3, 3], resolve: 3 },
  ],
});

const submission = scene({
  captions: ['Submission Tower: three columns lean inward', 'Enter your sector before the towers fall', 'Stay off the burning lanes'],
  alt: 'Three towers fall from the rim toward the center. Enter your alliance’s sector before the impacts and stay off the lanes that continue burning.',
  frames: [start, around([0, 28], 12), around([0, 28], 12)],
  entities: [0, 120, 240].map((angle, i) => add(`tower-${i}`, polar(angle, 45), 'Tower', [0, 1])),
  effects: [
    ...[0, 120, 240].map((angle): Effect => ({ kind: 'line', from: polar(angle, 49), dir: angle + 180, width: 10, length: 50, resolve: 1, steps: [0, 1] })),
    ...[0, 120, 240].map((angle): Effect => ({ kind: 'line', from: polar(angle, 49), dir: angle + 180, width: 10, length: 50, tone: 'fire', steps: [2, 2] })),
  ],
});

const chariot = scene({
  captions: ['Chariot: Rofocale aims at a player', 'Bait close to the boss, then sidestep'],
  alt: 'The targeted player shortens Rofocale’s charge by baiting it close, then sidesteps the lane before the dash.',
  frames: [[...start.slice(0, 7), [0, 31]], [[-13, -14], [-10, 10], [22, 5], [30, 12], [-22, 6], [-22, 21], [18, 20], [10, 10]]],
  entities: [boss([[0, -12], [0, 8]], 180)],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
    { kind: 'line', from: [0, -12], dir: 180, width: 8, length: 43, resolve: 1 },
    { kind: 'arrow', from: [0, 30], to: [0, 2], steps: [0, 0] },
  ],
});

const trample = scene({
  captions: ['Trample: the figure-eight path lights up', 'Stand in a loop or outside the whole path'],
  alt: 'Rofocale charges along a figure-eight. The party moves into the open centers of the loops or outside the entire path.',
  frames: [start, [[-7, -20], [7, -20], [-7, 20], [7, 20], [-34, -10], [-34, 10], [34, -10], [34, 10]]],
  entities: [boss([[0, 0], [18, 20]], 90)],
  effects: [
    // Two touching rings plus the narrow crossing show the figure-eight lane.
    { kind: 'donut', at: [0, -19], inner: 13, outer: 23, resolve: 1 },
    { kind: 'donut', at: [0, 19], inner: 13, outer: 23, resolve: 1 },
    { kind: 'circle', at: [0, 0], r: 5, resolve: 1 },
  ],
});

const maverickFive = linesPattern({
  captions: ['Maverick: five copies line up at the rim', 'Stand in the gaps beyond the outer copies'],
  lines: [-22, -11, 0, 11, 22].map((x) => ({ from: [x, -45], dir: 180, width: 11 })),
  extraEntities: [-22, -11, 0, 11, 22].map((x, i) => add(`copy-${i}`, [x, -38], '')),
  safe: positions([[-35, -15], [-35, -4], [-35, 7], [-35, 18], [35, -15], [35, -4], [35, 7], [35, 18]]),
  bossAt: null,
  alt: 'Five copies charge across the arena in parallel. Move outside the outermost charge lines.',
  note: schematic,
});

const demonSpots: Vec[] = [[0, -29], [25, 17], [-25, 17]];
const archaeodemons = scene({
  captions: ['Archaeodemons: enter one enclosure per alliance', 'Face Karma out and dodge the add’s circles'],
  alt: 'Enter the enclosure for your alliance before it seals. Its tank faces Karma away while the party avoids the cone and Unholy Darkness.',
  frames: [around([0, 0], 13), [[8, -41], [0, -13], [-9, -16], [9, -16], [-13, -25], [13, -25], [-7, -33], [7, -30]]],
  entities: demonSpots.map((at, i) => add(`demon-${i}`, at, 'Archaeodemon')),
  effects: [
    ...demonSpots.map((at): Effect => ({ kind: 'circle', at, r: 18, tone: 'safe' })),
    { kind: 'donut', at: [0, 0], inner: 44, outer: 50, tone: 'warn' },
    { kind: 'cone', at: 'demon-0', dir: 0, angle: 55, r: 20, resolve: 1 },
    { kind: 'circle', at: [0, -23], r: 6, resolve: 1 },
  ],
});

const darkCircles: Vec[] = [[-28, -16], [28, -16], [-23, 23], [23, 23]];
const darkGeas = scene({
  captions: ['Dark Geas: darkness hides the next charge', 'Interact with the Dark Circles to lift it', 'Dodge the revealed Maverick charges'],
  alt: 'Spread to touch all the Dark Circle interactables while the room is dark, then move outside the revealed charge lanes.',
  frames: [start, [[-16, -6], [16, -6], [-28, -16], [28, -16], [-23, 23], [23, 23], [-9, 21], [9, 21]],
    [[-35, -11], [-34, 1], [-36, 11], [-35, 21], [35, -11], [34, 1], [36, 11], [35, 21]]],
  entities: [-22, -11, 0, 11, 22].map((x, i) => add(`copy-${i}`, [x, -39], '', [2, 2])),
  effects: [
    { kind: 'raidwide', tone: 'poison', steps: [0, 1] },
    ...darkCircles.map((at): Effect => ({ kind: 'circle', at, r: 7, tone: 'safe', steps: [0, 1] })),
    ...[-22, -11, 0, 11, 22].map((x): Effect => ({ kind: 'line', from: [x, -48], dir: 180, width: 11, length: 97, steps: [2, 2], resolve: 2 })),
  ],
  note: `${alliance} Dark Circle count and locations are illustrative.`,
});

function command(turn: boolean): DiagramDef {
  const tell = turn ? 'Turn' : 'Flee';
  const white = around([0, 0], 25);
  const moving = white.map((_, i) => polar(i * 45 + 40, 28));
  return scene({
    arena: temple,
    captions: [`${tell}: white mask means obey`, turn ? 'White mask: face away from Argath' : 'White mask: keep moving',
      `${tell}: dark mask means reverse`, turn ? 'Dark mask: face Argath' : 'Dark mask: stop movement and actions'],
    alt: turn ? 'For Turn, face away from Argath with the white mask and toward him with the dark mask.' : 'For Flee, move with the white mask and stop movement, attacks and casts with the dark mask.',
    frames: [white, turn ? white : moving, white, white],
    entities: [boss()],
    keyStep: 1,
    effects: [
      ...white.map((spot, i): Effect => ({ kind: 'arrow', from: spot, to: turn ? polar(angleTo([0, 0], spot), 36) : moving[i]!, steps: [1, 1] })),
      ...white.map((spot): Effect => turn
        ? { kind: 'arrow', from: spot, to: polar(angleTo([0, 0], spot), 14), steps: [3, 3] }
        : { kind: 'circle', at: spot, r: 6, tone: 'safe', steps: [3, 3] }),
      ...(turn ? [{ kind: 'marker', marker: 'gaze', on: 'boss' } satisfies Effect] : []),
    ],
  });
}

const crossSafe: Vec[] = [[-21, -18], [-20, 18], [19, -18], [21, 18], [-30, -15], [-31, 16], [30, -15], [31, 16]];
const judgmentBlade = scene({
  arena: temple,
  captions: ['Judgment Blade: swords mark players', 'Bring the sword marks to the middle', 'Dodge the crosses and Bleeding squares'],
  alt: 'Players marked by swords overlap their placements at center, then everyone moves out of the cross lanes and the square ground hazards.',
  frames: [crossSafe, [[-21, -18], [-20, 18], [19, -18], [21, 18], [-30, -15], [-31, 16], [-5, -4], [5, 4]], crossSafe],
  entities: [boss([0, -22])],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 1] },
    ...([[-34, -41], [34, -41], [-34, 27], [34, 27]] as Vec[]).map((from): Effect => ({ kind: 'line', from, dir: 180, width: 14, length: 14, tone: 'poison' })),
    { kind: 'line', from: [-50, 0], dir: 90, width: 13, length: 100, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: [0, -50], dir: 180, width: 13, length: 100, steps: [1, 2], resolve: 2 },
  ],
  note: `${alliance} The overlapping cross and square positions are representative.`,
});

const safeCircle: Vec = [20, -15];
const circleEntry = around(safeCircle, 11);
const misdirection = scene({
  arena: { ...temple, edge: 'deadly' },
  captions: ['Gnawing Dread: arrows spin while you are still', 'Coldblood: wait until your arrow points at safety', 'Move into the small circle and avoid the rim'],
  alt: 'Stop so the arrow rotates. Start moving only when it points into the Coldblood safe circle, and remain clear of the glowing boundary.',
  frames: [start, start, circleEntry],
  entities: [],
  effects: [
    { kind: 'donut', at: safeCircle, inner: 17, outer: 115, steps: [1, 2], resolve: 2 },
    { kind: 'circle', at: safeCircle, r: 17, tone: 'safe', steps: [1, 2] },
    { kind: 'arrow', from: [0, 25], to: [-10, 15], steps: [0, 0] },
    { kind: 'arrow', from: [0, 25], to: [15, -4], steps: [1, 1] },
  ],
});

export const rabanastreVisuals: Record<string, DiagramDef> = {
  'mateus/ice-azers': scene({
    captions: ['Hypothermal Combustion: Ice Azers die', 'Step away from the Azer’s death burst'],
    alt: 'An Ice Azer explodes when killed. Step out of the nearby ice circle.',
    frames: [around([-14, 12], 11), around([22, 19])], entities: [boss([0, -15]), add('azer', [-14, 12], 'Ice Azer', [0, 0])],
    effects: [{ kind: 'circle', at: [-14, 12], r: 15, tone: 'ice', resolve: 1 }],
  }),
  'mateus/flash-freeze': frontalCone({ captions: ['Flash-Freeze: Mateus aims forward', 'The party stands behind or to the sides'], alt: 'The tank keeps Mateus facing away while other players leave his frontal cleave.', note: schematic }),
  'mateus/unbind': iceSpiral,
  'mateus/water-spouts': waterSpouts,
  'mateus/blizzard-iv': blizzard,
  'mateus/breathless': breathing,
  'mateus/snowpierce': snowpierce,
  'mateus/chill': chill,
  'mateus/frostwave': frostwave,
  'mateus/late-puddles': circlesUnder({ targets: ['h2', 'd4'], captions: ['Late ground AoEs appear beneath players', 'Move into open ground'], alt: 'Move out of newly marked circles and stay away from the damage-over-time puddles.', note: schematic }),

  'hashmal/quake-iv': raidwide({ caption: 'Quake IV: mitigate and heal the alliance', note: alliance }),
  'hashmal/jagged-edge': jaggedEdge,
  'hashmal/control-tower': controlTower,
  'hashmal/extreme-edge': extremeEdge,
  'hashmal/rock-cutter': frontalCone({ tankbuster: true, captions: ['Rock Cutter: cone tankbuster', 'Main tank mitigates; the party stays behind'], alt: 'The tank mitigates the frontal cone aimed at them and keeps it turned away from allies.', note: schematic }),
  'hashmal/earth-hammer': proximityAway({ at: [-25, -23], captions: ['Earth Hammer: a shadow marks an impact', 'Move away from the shadow'], alt: 'Use the hammer shadows to anticipate where the proximity attacks land and run away from them.', note: `${alliance} One hammer impact is shown.` }),
  'hashmal/command-tower': commandTower,
  'hashmal/sand-spheres': addsAppear({
    adds: [{ id: 'nw-sphere', pos: [-28, -24], label: 'Sand Sphere' }, { id: 'ne-sphere', pos: [28, -24], label: 'Sand Sphere' }, { id: 's-sphere', pos: [0, 33], label: 'Sand Sphere' }],
    captions: ['Sand Spheres appear in three sectors', 'Kill one sphere per alliance before To Dust'],
    alt: 'Three Sand Spheres appear in the northwest, northeast and south. Each alliance attacks the sphere in its sector.',
    moves: positions(around([0, 30], 12)), note: schematic, bossAt: null,
  }),
  'hashmal/falling-boulder': stackOn({ target: 'd4', at: [0, 23], captions: ['Falling Boulder: one mark per alliance', 'Stack with your own alliance'], alt: 'Gather around your own party’s stack marker. The other alliances use their own markers in separate sectors.', note: alliance }),
  'hashmal/golems': addsAppear({
    adds: [{ id: 'golem-west', pos: [-21, -9], label: 'Pennantstone' }, { id: 'golem-east', pos: [21, -9], label: 'Pennantstone' }],
    captions: ['Summon: two Pennantstone Golems appear', 'Off-tanks pick them up; everyone switches'],
    alt: 'Pick up both golems and focus them down before successive Demolish casts overwhelm the alliance.',
    moves: { t2: [-21, -18], d1: [-19, 11], d2: [-9, 13], d3: [19, 11], d4: [9, 13] }, note: schematic,
  }),
  'hashmal/submission-tower': submission,
  'hashmal/falling-rock': spreadOut({ targets: ['h1', 'd1', 'd3'], r: 7, captions: ['Falling Rock marks individual players', 'Spread after moving to the safe half'], alt: 'Keep the individual circles separated after moving clear of Extreme Edge.', note: schematic }),

  'rofocale/crush-helm': tankbuster({ caption: 'Crush Helm: mitigate through the last hit', alt: 'Rofocale repeatedly hits the main tank. Keep mitigation and healing through the stronger final hit.', note: alliance }),
  'rofocale/chariot': chariot,
  'rofocale/cry-of-victory': scene({ captions: ['Cry of Victory: Rofocale swings forward', 'Get behind Rofocale before the hit'], alt: 'Rofocale sweeps his front. Move around him into the rear half.', frames: [around([0, 0], 18), around([0, 24])], entities: [boss([0, 0], 0)], effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 180, r: 53, resolve: 1 }] }),
  'rofocale/crush-weapon': circlesUnder({ targets: ['d2', 'd4'], captions: ['Crush Weapon marks the players’ positions', 'Dodge the circles as they appear'], alt: 'Step out of the circles dropped under selected players, and keep later drops clear of allies.', note: schematic }),
  'rofocale/trample': trample,
  'rofocale/maverick-five': maverickFive,
  'rofocale/archaeodemons': archaeodemons,
  'rofocale/heavenly-subjugation': linesPattern({
    captions: ['Heavenly Subjugation: the final pass begins', 'Move clear to the sides before it hits'],
    lines: [{ from: [0, -50], dir: 180, width: 27 }], bossAt: null,
    safe: positions([[-26, -14], [-35, -4], [-26, 8], [-34, 20], [26, -14], [35, -4], [26, 8], [34, 20]]),
    alt: 'Move to the outside of Rofocale’s final pass. The attack grows with the gauge, and a full gauge wipes the alliance.', note: schematic,
  }),
  'rofocale/embrace': scene({
    captions: ['Embrace: blue traps briefly pulse', 'Give each trap room to expand'], alt: 'Remember where the blue circles flashed and stay away. Triggering one creates a larger Bind circle.',
    frames: [start, around([0, 25])], entities: [boss([0, -7])],
    effects: [[-26, 1], [25, -3]].flatMap(([x, y]): Effect[] => [
      { kind: 'circle', at: [x!, y!], r: 7, tone: 'ice' },
      { kind: 'circle', at: [x!, y!], r: 13, tone: 'warn', steps: [1, 1] },
    ]),
  }),
  'rofocale/pomp': scene({
    captions: ['Pomp and Circumstance marks Rofocale', 'Move away from the proximity blast'],
    alt: 'Run away from the blast at Rofocale’s current location.',
    frames: [start, around([-24, 23], 11)], entities: [boss([25, -23])],
    effects: [{ kind: 'circle', at: 'boss', r: 30, resolve: 1 }, { kind: 'circle', at: 'boss', r: 13, tone: 'fire', resolve: 1 }],
  }),
  'rofocale/maverick-two': linesPattern({
    lines: [{ from: [0, -47], dir: 180, width: 14 }, { from: [0, 47], dir: 0, width: 14 }],
    captions: ['Maverick: two copies face across the center', 'Use either side of the center lane'],
    safe: positions([[-21, -20], [-30, -6], [-30, 8], [-21, 20], [21, -20], [30, -6], [30, 8], [21, 20]]),
    extraEntities: [add('north', [0, -42], 'Copy'), add('south', [0, 42], 'Copy')], bossAt: null,
    alt: 'Two copies charge through the center from opposite sides. Move off the center lane.', note: schematic,
  }),
  'rofocale/dark-geas': darkGeas,

  'argath/crippling-blow': tankbuster({ caption: 'Crippling Blow: mitigate the main-tank hit', alt: 'Argath hits the main tank. Mitigate and heal the single-target attack.', arena: temple, note: alliance }),
  'argath/crush-weapon': circlesUnder({ targets: ['d2', 'd4'], captions: ['Crush Weapon marks circles under players', 'Step out of the circles'], alt: 'Step away from the targeted ground circles and leave clear space for others.', arena: temple, note: schematic }),
  'argath/soulfix': inOrOut({ shape: 'circle', r: 21, captions: ['Soulfix: Argath marks a point-blank circle', 'Move outside the circle'], alt: 'Leave the point-blank area around Argath before Soulfix resolves.', arena: temple, note: schematic }),
  'argath/command-turn': command(true),
  'argath/command-flee': command(false),
  'argath/trepidation': soakTowers({
    towers: [{ at: [-27, -18] }, { at: [25, -18] }, { at: [-24, 21] }, { at: [24, 21] }],
    assign: { t2: 0, h2: 1, d1: 2, d4: 3 }, captions: ['Trepidation: meteor circles appear', 'One player steps into each empty circle'],
    alt: 'Each meteor needs one player to stand inside its circle and soak the impact.', arena: temple,
    note: `${alliance} Meteor count and positions are illustrative.`,
  }),
  'argath/unrelenting': scene({
    arena: temple, captions: ['Unrelenting: five narrow cones fan out', 'Step into a gap or behind Argath'],
    alt: 'Leave the five frontal cones by stepping into a gap or behind Argath.', frames: [around([0, 0], 17), around([0, 26])], entities: [boss([0, 0], 0)],
    effects: [-64, -32, 0, 32, 64].map((dir): Effect => ({ kind: 'cone', at: 'boss', dir, angle: 17, r: 58, resolve: 1 })),
  }),
  'argath/judgment-blade': judgmentBlade,
  'argath/coldblood-proximity': proximityAway({ at: [-36, -35], captions: ['Coldblood: a corner proximity mark appears', 'Run to clear floor away from the corner'], alt: 'Move away from the marked corner while avoiding any lingering floor squares.', arena: temple, note: schematic }),
  'argath/royal-blood': addsAppear({
    adds: [{ id: 'shade-one', pos: [[-27, -10], [-4, 16]], label: 'Shade' }, { id: 'shade-two', pos: [[25, -10], [5, 16]], label: 'Shade' }],
    tethers: [['shade-one', 'h1'], ['shade-two', 'd4']], moves: positions(around([0, 16], 13)),
    captions: ['Royal Blood: Shades tether to players', 'Group near center and cleave down the Shades'],
    alt: 'Tethered players group in the middle so nearby players can quickly defeat the Shades before Unholy Sacrifice.', arena: temple, note: schematic,
  }),
  'argath/empty-soul': scene({
    arena: temple, captions: ['Empty Soul: Shards of Emptiness appear', 'Kill the shards before full Emptiness', 'Dark Ultima: regroup and mitigate'],
    frames: [start, around([0, 12], 16), around([0, 12])], entities: [add('shard-one', [-6, 9], 'Shard', [0, 1]), add('shard-two', [7, 13], 'Shard', [0, 1]), { ...boss([0, -25]), steps: [2, 2] }],
    effects: [{ kind: 'marker', marker: 'target', on: 'shard-one', steps: [0, 1] }, { kind: 'marker', marker: 'target', on: 'shard-two', steps: [0, 1] }, { kind: 'raidwide', tone: 'poison', resolve: 2, steps: [2, 2] }],
    alt: 'Switch to the Shards of Emptiness. Destroy them before full gauge, then shield and heal through Dark Ultima.', keyStep: 1,
    note: `${alliance} Shard count and positions are illustrative.`,
  }),
  'argath/coldblood-misdirection': misdirection,
  'argath/fire-iv': raidwide({ caption: 'Fire IV: mitigate and heal the alliance', arena: temple, note: alliance }),
};
