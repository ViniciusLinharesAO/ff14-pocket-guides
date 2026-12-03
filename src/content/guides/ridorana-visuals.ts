import {
  FULL_PARTY, addsAppear, clockTiles, linesPattern, players, raidwide, ring,
  spreadOut, stackOn, staging, tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';

const alliance = 'One 8-player party of the 24-player alliance shown.';
const schematic = `${alliance} Positions and sizes are schematic.`;
const circle = { shape: 'circle' } satisfies ArenaDef;
const grid = { shape: 'square', grid: true } satisfies ArenaDef;
const start = FULL_PARTY.map(({ id }) => staging(FULL_PARTY)[id]!);
const group = (at: Vec, r = 13) => ring(8, r, 22, at);
const positions = (frame: Vec[]) => Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, frame[i]!]));
const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): BossEntity => ({ kind: 'boss', id: 'boss', pos, facing });
const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({ kind: 'add', id, pos, label, size: 3, steps });

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
  note?: string;
}): DiagramDef {
  return {
    arena: opts.arena ?? circle,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2300 })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)]))),
    ],
    effects: opts.effects,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    alt: opts.alt,
    note: opts.note ?? schematic,
  };
}

const allWide = (caption: string, arena?: ArenaDef) => raidwide({ caption, note: alliance, arena });
const singleBuster = (caption: string, alt: string, arena?: ArenaDef) => tankbuster({ caption, alt, note: alliance, arena });

const tsunami = scene({
  captions: ['Tsunami begins with a push from the center', 'Read the mouth of the ewer after the push', 'Move to the side before the water pours'],
  alt: 'The initial knockback pushes players outward. Watch where the jug opens and leave that direction before the water stream.',
  frames: [ring(8, 19, 22), ring(8, 39, 22), group([0, 25])],
  entities: [boss([0, 0], 0)],
  effects: [
    { kind: 'donut', at: [0, 0], inner: 45, outer: 50, tone: 'ice' },
    { kind: 'knockback', at: 'boss', r: 30, tone: 'warn', steps: [0, 1], resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 53, tone: 'ice', steps: [1, 2], resolve: 2 },
  ],
});

const ewerPaths: Vec[][] = [
  [[-38, -21], [32, -21], [8, 0], [0, -8]],
  [[-45, 0], [39, 0], [0, 21], [20, 0]],
  [[-38, 21], [32, 21], [-36, 0], [0, 36]],
];
const ewers = scene({
  captions: ['Dark Ewer: ewers at the rim cross in lanes', 'Stand in the gaps as the ewers pass', 'Staggered ewers follow separate rings', 'Move out of the path of each moving ewer'],
  alt: 'Ewers that appear in a group at the wall travel straight across. Ewers that start at different radii circle their own rings. Stand clear of the moving water.',
  frames: [start, [[-32, -10], [-18, -10], [0, -10], [16, -10], [-32, 10], [-18, 10], [0, 10], [16, 10]], start, group([23, 19], 10)],
  entities: ewerPaths.map((path, i) => add(`ewer-${i}`, path, 'Ewer')),
  effects: [
    ...ewerPaths.map((_, i): Effect => ({ kind: 'circle', at: `ewer-${i}`, r: 7, tone: 'ice' })),
    ...ewerPaths.map((path): Effect => ({ kind: 'arrow', from: path[0]!, to: path[1]!, steps: [0, 0] })),
    ...ewerPaths.map((path): Effect => ({ kind: 'arrow', from: path[2]!, to: path[3]!, steps: [2, 2] })),
  ],
  note: `${alliance} The path direction and spacing are illustrative.`,
});

const trianglePair = scene({
  captions: ['Dark Cannonade marks two players here', 'Pair up with another marked player'],
  alt: 'A pair of triangle-marked players come together to avoid the knock-up. Unmarked players stay clear.',
  frames: [start, [[-21, -9], [-29, 4], [-17, 8], [-27, 17], [16, 13], [23, 15], [-14, 22], [-5, 24]]],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 1] },
    { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 1] },
    { kind: 'circle', at: [19, 14], r: 8, tone: 'safe', steps: [1, 1] },
  ],
});

const timeEruption = clockTiles({
  captions: ['Time Eruption: clocks spin at two speeds', 'Wait on slow tiles during the first bursts', 'Step into the cleared fast tiles'],
  alt: 'Wait on tiles with slow clocks until the fast clocks burst. Then enter the emptied fast tiles to avoid the slow explosions.',
  note: `${alliance} This example shows one clock pattern.`,
});

const crimson = scene({
  arena: grid,
  captions: ['Crimson Cyclone: two clones line up', 'Watch each clone reach its turn arrow', 'Stay out of the new charge lanes'],
  alt: 'Two copies dash to their floor arrows, then turn as indicated. Stand clear of both segments of both paths.',
  frames: [start, group([0, 0], 10), group([0, 0], 10)],
  entities: [add('west', [[-46, -20], [-23, -20], [-23, 41]], 'Clone'), add('east', [[46, 20], [23, 20], [23, -41]], 'Clone')],
  effects: [
    { kind: 'line', from: [-49, -20], dir: 90, length: 26, width: 12, steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [49, 20], dir: 270, length: 26, width: 12, steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [-23, -20], to: [-23, -5], steps: [0, 1] },
    { kind: 'arrow', from: [23, 20], to: [23, 5], steps: [0, 1] },
    { kind: 'line', from: [-23, -20], dir: 180, length: 70, width: 12, steps: [1, 2], resolve: 2 },
    { kind: 'line', from: [23, 20], dir: 0, length: 70, width: 12, steps: [1, 2], resolve: 2 },
  ],
});

const handOfTime = scene({
  arena: grid,
  captions: ['The Hand of Time: a nail tethers a player', 'Run far from the nail and keep its line clear'],
  alt: 'The tethered player runs away from their nail. Allies avoid stepping across the tether.',
  frames: [[...group([-20, 19]).slice(0, 7), [19, -18]], [...group([-22, 19]).slice(0, 7), [32, 37]]],
  entities: [boss(), add('nail', [33, -34], 'Nail')],
  effects: [{ kind: 'tether', from: 'nail', to: 'd4' }, { kind: 'arrow', from: [23, -3], to: [29, 28], steps: [0, 0] }],
  note: `${alliance} One illustrated nail and tether.`,
});

function baitedCircles(name: string, arena?: ArenaDef): DiagramDef {
  const drops: Vec[] = [[12, 26], [28, 22], [37, 7]];
  return scene({
    arena,
    captions: [`${name} tracks a selected player`, 'Drop the first circle away from the group', 'Keep moving as the next circle hits', 'Leave the final circle behind you'],
    alt: 'The marked player baits successive ground circles away from the others, then steps out of the last circle.',
    frames: [...drops, [35, -13] as Vec].map((at) => [...group([-19, 5]).slice(0, 7), at]),
    effects: drops.map((at, i) => ({ kind: 'circle', at, r: 8, steps: [i, i + 1], resolve: i + 1 })),
  });
}

const timeBomb = scene({
  arena: grid,
  captions: ['Time Bomb: watch the clock hand', 'Stay outside the cone it points toward'],
  alt: 'A clock hand indicates the direction of a cone attack. Move away from that cone and read the new direction if someone turns the hand.',
  frames: [start, group([-23, 21])],
  entities: [boss([0, -32]), add('clock', [13, 0], 'Clock')],
  effects: [
    { kind: 'arrow', from: [13, 0], to: [34, -12], steps: [0, 1] },
    { kind: 'cone', at: 'clock', dir: 60, angle: 90, r: 67, tone: 'fire', resolve: 1 },
  ],
  note: `${alliance} One of the four clocks is illustrated.`,
});

const mixedStack = scene({
  captions: ['Accelerate marks a stack and spread targets', 'Stack clear of the marked circles'],
  alt: 'The player with a stack marker groups with allies. The two example circle targets spread away from that stack and one another.',
  frames: [start, [[0, 8], [1, 26], [-9, 15], [9, 15], [-5, 23], [7, 23], [-35, 10], [35, 10]]],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'h2', resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd3', r: 9, resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd4', r: 9, resolve: 1 },
  ],
});

const pulverize = scene({
  captions: ['Pulverize: move away from Construct 7', 'Dodge circles that appear under distant players'],
  alt: 'Leave the point-blank blast. Keep clear of the extra circles that appear under distant players.',
  frames: [start, [[-20, -14], [-24, -2], [-19, 13], [-8, 24], [8, 24], [19, 13], [24, -2], [20, -14]]],
  effects: [
    { kind: 'circle', at: 'boss', r: 16, resolve: 1 },
    { kind: 'circle', at: [-32, 11], r: 8, steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [32, 11], r: 8, steps: [0, 1], resolve: 1 },
  ],
});

const compress = scene({
  captions: ['Compress: a line goes through the boss', 'Later Compress covers more lanes', 'Stand in the open spaces between the lines'],
  alt: 'Avoid a single charge lane early. In the later cross formation leave all lines and stand in the gaps.',
  frames: [start, group([0, 24], 11), group([0, 24], 11)],
  effects: [
    { kind: 'line', from: [-49, 0], dir: 90, length: 98, width: 10, steps: [0, 0] },
    ...[45, 135, 225, 315].map((dir): Effect => ({ kind: 'line', from: 'boss', dir, length: 65, width: 7, steps: [1, 2], resolve: 2 })),
  ],
});

const cogs: Vec[] = [[-27, -22], [0, -28], [27, -22], [-27, 22], [0, 28], [27, 22]];
const ignite = scene({
  captions: ['Ignite: read the dive lane between loose cogs', 'Stay off the lane and spread in open ground'],
  alt: 'Move out of the line the boss faces. Place marked circles apart on floor clear of the cog puddles.',
  frames: [start, [[-28, -11], [-6, -16], [8, -17], [28, -10], [-16, 19], [11, 19], [-27, 10], [28, 9]]],
  entities: [boss([[-46, 0], [46, 0]], 90)],
  effects: [
    ...cogs.map((at): Effect => ({ kind: 'puddle', at, r: 8, tone: 'poison' })),
    { kind: 'line', from: [-49, 0], dir: 90, length: 98, width: 10, resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'h1', r: 7, resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd4', r: 7, resolve: 1 },
  ],
});

const dispose = scene({
  captions: ['Dispose: Construct 7 prepares a frontal blast', 'Move in behind the robot', 'Follow its back as it rotates'],
  alt: 'Move close behind the robot and rotate with its back away from the long beam. The rotation can go in either direction.',
  frames: [start, group([0, 18], 11), group([-18, 0], 11)],
  entities: [boss([0, 0], [0, 0, 90])],
  effects: [
    { kind: 'cone', at: 'boss', dir: 0, angle: 45, r: 55, steps: [0, 1], resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 90, angle: 45, r: 55, steps: [2, 2], resolve: 2 },
  ],
  note: `${alliance} Two hits are shown from a longer rotation.`,
});

const pads: Vec[] = [[-25, -20], [25, -20], [-25, 20], [25, 20]];
const math = scene({
  captions: ['Subtract sets HP to a single digit', 'Example: with 2 HP, Divide by Three uses +1 or +4'],
  alt: 'Use the numbered floor circle to change your HP to the required number. A player with two HP can use plus one or plus four to reach three or six.',
  frames: [start, [[-29, -23], [-21, -23], [-29, -16], [-21, -16], [21, 17], [29, 17], [21, 24], [29, 24]]],
  entities: [boss([0, -36]), ...pads.map((p, i) => add(`pad-${i}`, p, `+${i + 1}`))],
  effects: pads.map((at, i): Effect => ({ kind: 'circle', at, r: 11, tone: i === 0 || i === 3 ? 'safe' : 'neutral' })),
  note: `${alliance} This example gives the party 2 starting HP. Pad spacing is schematic.`,
});

const tartarus = scene({
  captions: ['Tartarus Mode: fight your Construct 7.1', 'Defeat it before the check runs out', 'Enter the return orb'],
  alt: 'Each alliance defeats its Construct 7.1 and then enters the glowing orb to leave the test chamber.',
  frames: [start, group([-12, 9]), [[4, -28], [-5, -20], [5, -16], [14, -20], [18, -29], [14, -38], [4, -40], [-5, -35]]],
  entities: [add('test', [0, 0], 'Construct 7.1', [0, 1]), add('return', [5, -28], 'Return orb', [2, 2])],
  effects: [{ kind: 'marker', marker: 'target', on: 'test', steps: [0, 1] }, { kind: 'circle', at: 'return', r: 14, tone: 'safe', steps: [2, 2] }],
});

const ferrofluid = scene({
  captions: ['Ferrofluid links marked partners', 'Match signs together and separate opposite signs'],
  alt: 'The west pair has matching signs and comes together. The east pair has opposite signs and moves apart.',
  frames: [[[-33, -14], [-13, 15], [-2, 19], [9, 23], [-10, -16], [20, -10], [22, 2], [-13, 28]],
  [[-26, -8], [-13, 15], [-2, 19], [9, 23], [-18, -9], [26, -28], [32, 24], [-13, 28]]],
  entities: [boss([0, 0])],
  effects: [{ kind: 'tether', from: 't1', to: 'd1', tone: 'safe' }, { kind: 'tether', from: 'd2', to: 'd3', tone: 'warn' }],
  note: `${alliance} Green shows matching signs. Yellow shows opposite signs.`,
});

const bomb = scene({
  captions: ['Acceleration Bomb: stop before zero'],
  alt: 'When the die is about to run out, stop all movement, casts and auto-attacks until it disappears.',
  frames: [start], effects: [{ kind: 'marker', marker: 'target', on: 'd1' }], note: alliance,
});

const charge = scene({
  captions: ['Rake: watch the first orange arrow', 'Dodge away from the first charge lane', 'Keep reading arrows as Yiazmat turns'],
  alt: 'Leave the route pointed out by the orange arrows, then dodge the next segment as the boss turns.',
  frames: [start, group([-24, 13], 10), group([-24, 13], 10)],
  entities: [boss([[0, -24], [0, 18], [32, 18]], [180, 90, 90])],
  effects: [
    { kind: 'line', from: [0, -25], dir: 180, width: 16, length: 45, steps: [0, 1], resolve: 1 },
    { kind: 'arrow', from: [0, 18], to: [26, 18], steps: [1, 1] },
    { kind: 'line', from: [0, 18], dir: 90, width: 16, length: 45, steps: [1, 2], resolve: 2 },
  ],
});

const polarity = scene({
  captions: ['Magnetic Lysis assigns signs to floor and players', 'Plus goes to minus. Minus goes to plus.', 'Stay grounded through Cyclone'],
  alt: 'Go to the floor half with the opposite sign. Players with Magnetic Levitation are ejected by Cyclone.',
  frames: [start, [[17, -17], [-17, -17], [14, -2], [-14, -2], [22, 8], [-22, 8], [16, 23], [-16, 23]],
    [[17, -17], [-17, -17], [14, -2], [-14, -2], [22, 8], [-22, 8], [16, 23], [-16, 23]]],
  entities: [boss(), add('positive', [-34, -2], '+'), add('negative', [34, -2], '−')],
  effects: [
    { kind: 'half', at: [0, 0], dir: 270, tone: 'fire', steps: [0, 1] },
    { kind: 'half', at: [0, 0], dir: 90, tone: 'ice', steps: [0, 1] },
    { kind: 'raidwide', steps: [2, 2], resolve: 2 },
  ],
  keyStep: 1,
  note: `${alliance} The signs can appear on different sides.`,
});

const demonSpots: Vec[] = [[-26, -21], [26, -21], [0, 34]];
const heart = scene({
  captions: ['Separate the three Archaeodemons', 'Switch to the Heart of the Dragon', 'Solar Storm: regroup for heals'],
  alt: 'Keep the demons separated and kill one per alliance. Destroy the revealed heart before the gauge fills, then regroup for Solar Storm.',
  frames: [group([0, 27], 10), group([0, 0], 13), group([0, 16], 12)],
  entities: [...demonSpots.map((at, i) => add(`demon-${i}`, at, 'Archaeodemon', [0, 0])), add('heart', [0, 0], 'Heart', [1, 1]), { ...boss([0, -13]), steps: [2, 2] }],
  effects: [
    { kind: 'marker', marker: 'target', on: 'heart', steps: [1, 1] },
    { kind: 'raidwide', steps: [2, 2], resolve: 2 },
  ],
  keyStep: 1,
});

const windAzers = scene({
  captions: ['Wind Azers tether to selected players', 'Aim Ancient Aero away from allies', 'Sidestep the lane and kill the azer'],
  alt: 'Give the tethered wind attack a clear path away from the party. Sidestep the line and kill the add.',
  frames: [[...group([-22, 12], 11).slice(0, 7), [10, -1]], [...group([-22, 12], 11).slice(0, 7), [21, 21]], [...group([-22, 12], 11).slice(0, 7), [36, 17]]],
  entities: [boss(), add('wind', [21, -30], 'Wind Azer')],
  effects: [
    { kind: 'tether', from: 'wind', to: 'd4', steps: [0, 1] },
    { kind: 'line', from: 'wind', dir: 180, width: 10, length: 65, steps: [1, 2], resolve: 2 },
  ],
  note: `${alliance} One of the tethered azers is illustrated.`,
});

export const ridoranaVisuals: Record<string, DiagramDef> = {
  'famfrit/tide-pod': singleBuster('Tide Pod targets the main tank', 'The main tank mitigates the single-target water hit.'),
  'famfrit/water-iv': allWide('Water IV hits the whole alliance'),
  'famfrit/briny-cannonade': spreadOut({ targets: ['h1', 'd1', 'd4'], r: 9, captions: ['Briny Cannonade marks players with circles', 'Spread marked circles away from others'], alt: 'Marked players spread for the water circles.', note: schematic }),
  'famfrit/tsunami': tsunami,
  'famfrit/dark-rain': baitedCircles('Dark Rain'),
  'famfrit/dark-ewer': ewers,
  'famfrit/darkening-deluge': addsAppear({
    adds: [{ id: 'rain-west', pos: [-27, -22], label: 'Dark Rain' }, { id: 'rain-east', pos: [27, -22], label: 'Dark Rain' }, { id: 'rain-south', pos: [0, 32], label: 'Dark Rain' }],
    captions: ['Darkening Deluge brings out the rain blobs', 'Destroy the blobs before they explode'],
    alt: 'Every alliance switches to a nearby Dark Rain blob and defeats it before Explosion.', moves: positions(group([0, 29], 11)), note: schematic,
  }),
  'famfrit/dark-cannonade': trianglePair,
  'belias/fire': singleBuster('Fire targets the main tank', 'The main tank mitigates Belias’s single-target Fire.', grid),
  'belias/fire-iv': allWide('Fire IV hits the whole alliance', grid),
  'belias/time-eruption': timeEruption,
  'belias/crimson-cyclone': crimson,
  'belias/hand-of-time': handOfTime,
  'belias/eruption': baitedCircles('Eruption', grid),
  'belias/hellfire': scene({
    arena: grid, captions: ['Gigas spawn and begin charging Mana', 'Hold the Gigas apart and kill them', 'Regroup for Hellfire'],
    alt: 'Keep the three Gigas away from one another, defeat them before the gauge fills and regroup to heal Hellfire.',
    frames: [start, group([0, 28]), group([0, 18])], entities: [boss(), ...demonSpots.map((at, i) => add(`gigas-${i}`, at, 'Gigas', [0, 1]))],
    effects: [{ kind: 'raidwide', tone: 'fire', steps: [2, 2], resolve: 2 }], keyStep: 1,
  }),
  'belias/time-bomb': timeBomb,
  'construct-7/destroy': singleBuster('Destroy targets the main tank', 'Mitigate the heavy target-specific strike.'),
  'construct-7/accelerate': mixedStack,
  'construct-7/pulverize': pulverize,
  'construct-7/compress': compress,
  'construct-7/ignite': ignite,
  'construct-7/lithobrake': scene({
    captions: ['Lithobrake places a center proximity marker', 'Move outward for the impact'],
    alt: 'Move toward the outside of the arena to take less damage, then return for Dispose.',
    frames: [start, ring(8, 40, 22)], effects: [{ kind: 'circle', at: [0, 0], r: 29, resolve: 1 }],
  }),
  'construct-7/dispose': dispose,
  'construct-7/computation': math,
  'construct-7/incinerate': allWide('Incinerate follows Subtract. Restore HP first.'),
  'construct-7/tartarus': tartarus,
  'construct-7/ferrofluid': ferrofluid,
  'construct-7/missiles': linesPattern({
    lines: [{ from: [-46, -17], dir: 90, width: 9 }, { from: [46, 17], dir: 270, width: 9 }], safe: positions(group([0, 0], 10)),
    extraEntities: [add('missile-west', [-43, -17], 'Missile'), add('missile-east', [43, 17], 'Missile')],
    captions: ['Ballistic Missile: look for missiles at the rim', 'Move into the space between their routes'],
    alt: 'Step away from the missiles crossing alliance B’s test chamber.', note: schematic,
  }),
  'construct-7/acceleration-bomb': bomb,
  'yiazmat/rake-buster': {
    ...singleBuster('Rake: give the main tank room', 'The targeted tank mitigates the circle and everyone else gives them space.'),
    effects: [{ kind: 'circle', at: 't1', r: 9 }, { kind: 'marker', marker: 'tankbuster', on: 't1' }],
  },
  'yiazmat/rake-charge': charge,
  'yiazmat/gust': baitedCircles('Gust Front'),
  'yiazmat/stone': scene({
    captions: ['Stone Breath: Yiazmat rears up', 'Move behind the frontal cone'], alt: 'When Yiazmat rears up, run behind it to avoid the petrifying cone.',
    frames: [start, group([0, 24])], entities: [boss([0, 0], 0)], effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 148, r: 58, resolve: 1 }],
  }),
  'yiazmat/white': scene({
    captions: ['White Breath leaves the hitbox open', 'Get inside Yiazmat’s hitbox'], alt: 'The only safe place is inside the boss’s hitbox.',
    frames: [ring(8, 31), ring(8, 12)], entities: [{ ...boss(), size: 14 }], effects: [{ kind: 'donut', at: 'boss', inner: 15, outer: 52, tone: 'ice', resolve: 1 }],
  }),
  'yiazmat/dust': allWide('Dust Storm hits the alliance. Stay grounded.'),
  'yiazmat/polarity': polarity,
  'yiazmat/wind': windAzers,
  'yiazmat/solar-storm': heart,
  'yiazmat/death-strike': stackOn({ target: 'h2', captions: ['Death Strike marks a stack', 'Share your alliance’s stack'], alt: 'Share the marked hit. In the add phase, keep your party stack away from the other alliance stacks.', note: alliance }),
  'yiazmat/threat': scene({ captions: ['Growing Threat increases Yiazmat’s damage'], alt: 'The orange glow signals a Damage Up buff. Finish the fight and be ready for stronger hits.', frames: [start], effects: [{ kind: 'circle', at: 'boss', r: 13, tone: 'warn' }], note: alliance }),
  'yiazmat/gale-gaol': scene({
    captions: ['Gale Gaol marks players for tornadoes', 'Place the marks apart along the rim', 'Stay clear of the lingering tornadoes'],
    alt: 'Marked players drop the circles away from others. Leave the permanent wind patches around the chosen edges.',
    frames: [start, [[0, -14], [11, -10], [14, 3], [11, 14], [1, 18], [-11, 15], [-35, 17], [35, 17]], group([0, 15])],
    effects: [{ kind: 'marker', marker: 'spread', on: 'd3', r: 9, steps: [0, 1], resolve: 1 }, { kind: 'marker', marker: 'spread', on: 'd4', r: 9, steps: [0, 1], resolve: 1 },
    { kind: 'puddle', at: [-35, 17], r: 9, steps: [2, 2] }, { kind: 'puddle', at: [35, 17], r: 9, steps: [2, 2] }],
  }),
  'yiazmat/turbulence': scene({
    captions: ['Turbulence: a tornado moves across the floor', 'Sidestep its route and let it pass'],
    alt: 'Step off the moving tornado’s route to avoid damage and knockback.', frames: [start, group([0, 24])],
    entities: [boss(), add('tornado', [[-39, 0], [39, 0]], 'Tornado')],
    effects: [{ kind: 'circle', at: 'tornado', r: 8 }, { kind: 'arrow', from: [-35, 0], to: [34, 0], steps: [0, 0] }],
  }),
};
