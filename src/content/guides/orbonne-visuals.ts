import { angleTo, polar } from '../../diagram/geometry';
import {
  FULL_PARTY, clockTiles, frontalCone, linesPattern, players, proximityAway, raidwide, ring,
  spreadOut, stackOn, staging, tankbuster,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';

const alliance = 'One 8-player party of the 24-player alliance shown.';
const schematic = `${alliance} Positions and sizes are schematic.`;
const square = { shape: 'square' } satisfies ArenaDef;
const circle = { shape: 'circle' } satisfies ArenaDef;
const start = FULL_PARTY.map(({ id }) => staging(FULL_PARTY)[id]!);
const group = (center: Vec, r = 13) => ring(8, r, 22, center);
const spots = (frame: Vec[]) => Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, frame[i]!]));
const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[]): BossEntity => ({ kind: 'boss', id: 'boss', pos, facing });
const add = (id: string, pos: Vec | Vec[], label: string, steps?: [number, number]): Entity => ({ kind: 'add', id, pos, label, steps, size: 3 });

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
    arena: opts.arena ?? square,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2300 })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map(frame => frame[i]!)]))),
    ],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: opts.note ?? schematic,
  };
}

const single = (caption: string, alt: string, arena: ArenaDef = square) => tankbuster({ caption, alt, arena, note: alliance });
const wide = (caption: string, arena: ArenaDef = square) => raidwide({ caption, arena, note: alliance });

const mines: Vec[] = [[-25, 4], [14, -13], [28, 17]];
const legShot = scene({
  captions: ['Leg Shot plants mines under players', 'Leave the mines alone and use open floor'],
  alt: 'Avoid touching the mines dropped on player positions. An activated mine can paralyze nearby players.',
  frames: [start, group([-7, 25])],
  effects: mines.map((at): Effect => ({ kind: 'circle', at, r: 7, tone: 'poison', resolve: 1 })),
});

const handgonne = scene({
  captions: ['Left Handgonne: Mustadio aims left', 'Get to the right, clear of the front', 'Right Handgonne: switch to the left'],
  alt: 'The opening pair fires on the left and then right relative to Mustadio. Move to the opposite flank each time, staying clear of the front overlap.',
  frames: [start, group([26, 11], 12), group([-26, 11], 12)],
  entities: [boss([0, 0], 0)],
  effects: [{ kind: 'cone', at: 'boss', dir: 285, angle: 210, r: 67, resolve: 1, steps: [0, 1] },
  { kind: 'cone', at: 'boss', dir: 75, angle: 210, r: 67, resolve: 2, steps: [1, 2] }],
});

const maintenance = scene({
  captions: ['Maintenance: orange lines, blue quadrants', 'Find a tile outside both attack patterns'],
  alt: 'Orange rim tethers fire along rows or columns. Blue inner tethers mark quadrants. Find a tile clear of both.',
  frames: [start, group([29, 27], 11)],
  entities: [boss(), add('north', [-12, -46], 'Robot'), add('west', [-46, -12], 'Robot'), add('turret', [-25, -25], 'Turret')],
  effects: [
    ...[-25, 0, 25].flatMap((p): Effect[] => [
      { kind: 'line', from: [p, -50], dir: 180, width: 0.6, length: 100, tone: 'neutral' },
      { kind: 'line', from: [-50, p], dir: 90, width: 0.6, length: 100, tone: 'neutral' },
    ]),
    { kind: 'tether', from: 'boss', to: 'north', steps: [0, 0] }, { kind: 'tether', from: 'boss', to: 'west', steps: [0, 0] },
    { kind: 'tether', from: 'boss', to: 'turret', tone: 'ice', steps: [0, 0] },
    { kind: 'line', from: [-12, -50], dir: 180, width: 17, length: 100, resolve: 1 },
    { kind: 'line', from: [-50, -12], dir: 90, width: 17, length: 100, resolve: 1 },
    { kind: 'line', from: [-25, -50], dir: 180, width: 50, length: 50, tone: 'ice', resolve: 1 },
  ],
});

function chasingCircles(name: string, arena?: ArenaDef): DiagramDef {
  const drops: Vec[] = [[13, 24], [28, 23], [39, 10]];
  return scene({
    arena,
    captions: [`${name} follows a marked player`, 'Keep the circles clear of the party', 'Run past the next drop', 'Leave the last telegraph behind you'],
    alt: 'Move along open floor, away from the party, so each ground circle falls behind you.',
    frames: [...drops, [39, -10] as Vec].map(at => [...group([-18, 2]).slice(0, 7), at]),
    effects: drops.map((at, i) => ({ kind: 'circle', at, r: 8, steps: [i, i + 1], resolve: i + 1 })),
    note: `${alliance} One target and an illustrative sequence are shown.`,
  });
}

const perch: Vec = [34, -43];
const sniperPlayers = group([0, 8], 26);
const analysis = scene({
  captions: ['Analysis: each ring has an open side', 'Turn your open side toward Mustadio'],
  alt: 'Find the sniper on the rim. Rotate your character so the gap in the ring points at Mustadio.',
  frames: [sniperPlayers, sniperPlayers], entities: [boss(perch, 220)],
  effects: sniperPlayers.flatMap((at, i): Effect[] => {
    const gap = angleTo(at, perch);
    return [
      { kind: 'cone', at, dir: gap + 180 + (i % 3 === 0 ? 90 : -90), angle: 270, r: 6, tone: 'warn', steps: [0, 0] },
      { kind: 'cone', at, dir: gap + 180, angle: 270, r: 6, tone: 'warn', steps: [1, 1] },
      { kind: 'arrow', from: polar(gap, 5, at), to: polar(gap, 13, at), steps: [1, 1] },
    ];
  }),
  note: `${alliance} Arrows show the open sides facing the sniper.`,
});

const shieldSigils: Vec[] = [[-24, 12], [24, 12]];
const defenders = group([0, 18], 14);
const judgment = scene({
  arena: circle,
  captions: ['Judgment Blade: pick up the shield action', 'Face Agrias and hold Heavenly Shield'],
  alt: 'Touch a gold sigil to gain Heavenly Shield. Face Agrias and hold the action without moving through the attack.',
  frames: [start, defenders], entities: [boss([0, -18])],
  effects: [
    ...shieldSigils.map((at): Effect => ({ kind: 'tower', at, r: 9, tone: 'warn', steps: [0, 0] })),
    { kind: 'raidwide', resolve: 1 },
    ...defenders.map((at, i): Effect => ({ kind: 'cone', at: FULL_PARTY[i]!.id, dir: angleTo(at, [0, -18]), angle: 110, r: 7, tone: 'safe', steps: [1, 1] })),
  ],
});

const agriasDoom = scene({
  arena: circle,
  captions: ['Cleansing Strike gives the side party Doom', 'Stop the rushers and sword the shielded souls'],
  alt: 'Stop the Tainted Souls moving inward. Touch the silver sigil and use Heavenly Sword on a Taintless Soul to clear the chamber before Doom.',
  frames: [start, [[0, -14], [-13, 5], [-25, -5], [17, 16], [-13, 15], [-6, 21], [25, 5], [28, 13]]],
  entities: [add('tainted', [[0, -37], [0, -22]], 'Tainted Soul'), add('taintless', [24, -22], 'Taintless Soul')],
  effects: [
    { kind: 'tower', at: [25, 14], r: 8, tone: 'safe' },
    { kind: 'arrow', from: [0, -34], to: [0, -15], steps: [0, 0] },
    { kind: 'marker', marker: 'doom', on: 'h1', steps: [0, 0] },
    { kind: 'arrow', from: [25, 5], to: [24, -17], steps: [1, 1] },
  ],
});

const rescue = scene({
  arena: circle,
  captions: ['Consecration traps another alliance', 'Use Heavenly Sword on the prisons', 'Move out of Northswain’s Strike'],
  alt: 'Pick up Heavenly Sword and break the prisons along the knight’s line, then move with the freed players away from that line.',
  frames: [[...start.slice(0, 6), [-18, -12], [18, -12]], [...start.slice(0, 5), [0, -3], [-18, -12], [18, -12]], group([0, 19])],
  entities: [boss([0, -30]), add('knight', [-40, -12], 'Knight')],
  effects: [
    { kind: 'tower', at: [0, 10], r: 8, tone: 'safe', steps: [0, 1] },
    { kind: 'circle', at: 'd3', r: 7, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'd4', r: 7, tone: 'warn', steps: [0, 1] },
    { kind: 'arrow', from: [0, -3], to: [-14, -11], steps: [1, 1] },
    { kind: 'line', from: [-49, -12], dir: 90, width: 10, length: 98, steps: [1, 2], resolve: 2 },
  ],
  note: `${alliance} Two example prisons show the rescue.`,
});

function bolt(arena: ArenaDef, tell: string): DiagramDef {
  const at: Vec = [21, -14];
  return scene({
    arena,
    captions: [tell, 'Use the donut’s hole while the ring hits', 'Leave the center before the circle hits'],
    alt: 'The marked location gets a circle and a donut. In this example the donut lands first, then anyone using the hole steps out before the circle hits.',
    frames: [[...group([-17, 16], 11).slice(0, 7), at], [...group([-17, 16], 11).slice(0, 7), [24, -12]],
    [...group([-17, 16], 11).slice(0, 7), [16, 5]]],
    entities: [boss([-4, -25])],
    effects: [
      { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 0] },
      { kind: 'donut', at, inner: 13, outer: 36, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at, r: 13, resolve: 2, steps: [1, 2] },
    ],
    note: `${alliance} A donut-first example is shown.`,
  });
}

const agriasLine = scene({
  arena: circle,
  captions: ['Divine Ruination aims at a tethered player', 'Face Agrias and block with Heavenly Shield'],
  alt: 'Take the tether line away from the party, face its source and activate Heavenly Shield. The party stays out of the line.',
  frames: [[...group([-18, 6]).slice(0, 7), [12, 3]], [...group([-18, 6]).slice(0, 7), [27, 19]]],
  entities: [boss([0, -22])],
  effects: [
    { kind: 'tether', from: 'boss', to: 'd4', steps: [0, 0] },
    { kind: 'line', from: 'boss', dir: angleTo([0, -22], [27, 19]), length: 70, width: 10, resolve: 1 },
    { kind: 'cone', at: 'd4', dir: angleTo([27, 19], [0, -22]), angle: 110, r: 9, tone: 'safe', steps: [1, 1] },
  ],
});

const holyBlade = scene({
  arena: circle,
  captions: ['Holy Blade: two Sword Knights and one Shield Knight', 'Guard Mortal Blow and sword the shields', 'Defeat the knights before Heavenly Judgment'],
  alt: 'Use Heavenly Shield toward a casting Sword Knight or stay beyond its range. Use Heavenly Sword on the shields, then kill the Shield Knight and prepare for Heavenly Judgment.',
  frames: [start, group([0, 26], 10), group([0, 17])],
  entities: [boss(), add('west', [-32, -5], 'Sword Knight', [0, 1]), add('east', [32, -5], 'Sword Knight', [0, 1]),
  add('shield', [0, 34], 'Shield Knight', [0, 1]), add('shields', [15, 29], 'Shield', [1, 1])],
  effects: [
    { kind: 'circle', at: 'west', r: 23, resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: 'east', r: 23, resolve: 1, steps: [0, 1] },
    { kind: 'tether', from: 'shields', to: 'shield', steps: [1, 1] },
    { kind: 'tower', at: [7, 18], r: 7, tone: 'safe', steps: [1, 1] },
    { kind: 'raidwide', steps: [2, 2], resolve: 2 },
  ],
  keyStep: 1,
});

// The six platforms and bridges are schematic. Both role groups below stay on
// the two adjacent platforms assigned to the illustrated alliance.
const bridges = [0, 60, 120, 180, 240, 300].map(dir => polar(dir, 33));
const platformFloor: Effect[] = bridges.flatMap((at, i): Effect[] => [
  { kind: 'line', from: at, dir: angleTo(at, bridges[(i + 1) % 6]!), length: 33, width: 7, tone: 'neutral' },
  { kind: 'circle', at, r: 15, tone: 'neutral' },
]);
const platformParty = (r: number) => [...ring(4, 5.5, 15, polar(120, r)), ...ring(4, 5.5, 15, polar(180, r))];
const platformNote = `${alliance} Platform edges and connectors are schematic.`;

function swordDistance(moveIn: boolean): DiagramDef {
  return scene({
    arena: circle,
    captions: moveIn ? ['T.G. Holy Sword: swords planted', 'Move to the inner arcs'] : ['T.G. Holy Sword: blades held horizontal', 'Move to the outer arcs'],
    alt: moveIn ? 'When the blades are planted, move toward the inner side of your platform.' : 'When the blades are held horizontally, move to the far outside of your platform.',
    frames: [platformParty(33), platformParty(moveIn ? 23 : 42)],
    entities: [{ ...boss(), size: 14 }],
    effects: [...platformFloor, moveIn ? { kind: 'donut', at: 'boss', inner: 30, outer: 53, resolve: 1 } : { kind: 'circle', at: 'boss', r: 35, resolve: 1 }],
    note: platformNote,
  });
}

const raisedSwords = scene({
  arena: circle,
  captions: ['T.G. Holy Sword points at entire platforms', 'Leave the indicated platforms and their joins'],
  alt: 'The boss points swords at several platforms. Move fully onto an unmarked platform before the attacks land.',
  frames: [platformParty(33), group(bridges[3]!, 12)],
  entities: [{ ...boss(), size: 14 }],
  effects: [...platformFloor, ...[0, 2, 4].map((i): Effect => ({ kind: 'circle', at: bridges[i]!, r: 18, resolve: 1 }))],
  note: `${platformNote} One raised-sword pattern is shown.`,
});

const towerSpots = [0, 60, 120, 180, 240, 300].map(dir => polar(dir, 24));
const duskblade = scene({
  arena: circle,
  captions: ['Duskblade creates a tower on each platform', 'Put three players in each of your towers'],
  alt: 'Three players stand together in each of the two towers assigned to the illustrated alliance. Other players cover the remaining platforms.',
  frames: [platformParty(34), [...ring(3, 4.8, 0, towerSpots[2]!), ...ring(3, 4.8, 0, towerSpots[3]!), polar(120, 40), polar(180, 40)]],
  entities: [{ ...boss(), size: 13 }],
  effects: [...platformFloor, ...towerSpots.map((at, i): Effect => ({ kind: 'tower', at, r: 7, resolve: 1, tone: i === 2 || i === 3 ? 'safe' : 'warn' }))],
  note: platformNote,
});

const shadowblade = scene({
  arena: circle,
  captions: ['Shadowblade places marks for growing spheres', 'Place marks on different outer platforms', 'Move clear of both expanding spheres'],
  alt: 'Spread the marks to separate outer platforms so the spheres cannot overlap. Step out as they expand.',
  frames: [platformParty(31), [...platformParty(26).slice(0, 6), polar(120, 42), polar(180, 42)],
  [...ring(4, 5, 10, polar(120, 23)), ...ring(4, 5, 10, polar(180, 23))]],
  entities: [{ ...boss(), size: 14 }], effects: [...platformFloor,
  { kind: 'marker', marker: 'spread', on: 'd3', r: 7, steps: [0, 1], resolve: 1 }, { kind: 'marker', marker: 'spread', on: 'd4', r: 7, steps: [0, 1], resolve: 1 },
  ...[120, 180].map((dir): Effect => ({ kind: 'puddle', at: polar(dir, 42), r: 13, tone: 'poison', steps: [2, 2] })),
  ],
  note: platformNote,
});

const crushArmor = scene({
  arena: circle,
  captions: ['Crush Armor: a tether strikes its holder', 'After the hit, a fresh player intercepts', 'Pass it again after the next hit'],
  alt: 'Pass the tether between fresh non-tanks so each takes no more than one hit. Keep it away from the party tank and repeat until four hits resolve.',
  frames: [platformParty(32), [[-11, 27], [13, 31], [1, 25], [11, 38], [-7, 39], [1, 34], [20, 27], [27, 18]],
  [[-11, 27], [13, 31], [10, 27], [11, 38], [-7, 39], [0, 23], [20, 27], [27, 18]]],
  entities: [{ ...boss(), size: 14 }], effects: [...platformFloor,
  { kind: 'tether', from: 'boss', to: 'd1', steps: [0, 0] },
  { kind: 'tether', from: 'boss', to: 'h1', steps: [1, 1] },
  { kind: 'tether', from: 'boss', to: 'd2', steps: [2, 2] },
  ],
  note: `${platformNote} The example shows two of the handoffs.`,
});

const chaseDrops: Vec[] = [[0, 33], [16, 27], [30, 20], [39, 10]];
const crushWeapon = scene({
  arena: circle,
  captions: ['Crush Weapon marks a runner', 'Take the first hit along a clear route', 'Keep moving past the next circle', 'Leave room to escape the fourth circle', 'Move away from the last burst'],
  alt: 'Run the four chasing ground circles away from the party, along a clear route between adjacent platforms.',
  frames: [...chaseDrops, [35, -2] as Vec].map(at => [...group([-20, 33], 9).slice(0, 7), at]),
  entities: [{ ...boss(), size: 14 }],
  effects: [...platformFloor, ...chaseDrops.map((at, i): Effect => ({ kind: 'circle', at, r: 7, steps: [i, i + 1], resolve: i + 1 }))],
  note: platformNote,
});

const colosseum = scene({
  arena: circle,
  captions: ['Colosseum sends each party to a knight', 'Defeat the knights before full Swordplay', 'Balance Asunder: mitigate the raidwide'],
  alt: 'Fight one knight per party before the Swordplay gauge fills, then mitigate Balance Asunder.',
  frames: [start, group([0, 26], 11), group([0, 17])],
  entities: [add('west', [-27, -20], 'Knight', [0, 1]), add('east', [27, -20], 'Knight', [0, 1]), add('south', [0, 32], 'Knight', [0, 1]), { ...boss([0, -16]), steps: [2, 2] }],
  effects: [{ kind: 'marker', marker: 'target', on: 'south', steps: [1, 1] }, { kind: 'raidwide', steps: [2, 2], resolve: 2 }], keyStep: 1,
});

const crushAccessory = scene({
  arena: circle,
  captions: ['Crush Accessory covers the connecting floor', 'Reach the safe backs and kill the Icewolves'],
  alt: 'Get onto the outer backs of the platforms before the ice hits. Kill the Icewolves on safe areas before they cast Burst.',
  frames: [platformParty(30), platformParty(44)],
  entities: [{ ...boss(), size: 13 }, ...([0, 120, 240].map((dir, i) => add(`wolf-${i}`, polar(dir, 42), 'Icewolf')))],
  effects: [...platformFloor, { kind: 'circle', at: 'boss', r: 37, tone: 'ice', resolve: 1 }],
  note: platformNote,
});

const auralight = scene({
  captions: ['Auralight marks a burst and three wall lines', 'Choose clear ground in a larger sector', 'Stay in your sector and dodge Holy IV'],
  alt: 'Move away from Ultima and clear the three ice lanes before they become walls. Leave yourself room for later circles.',
  frames: [start, group([2, 25], 12), group([2, 25], 12)],
  entities: [boss([0, -38], 180)],
  effects: [
    { kind: 'circle', at: 'boss', r: 25, resolve: 1, steps: [0, 1] },
    ...[[-37, 0, 180], [33, 0, 180], [-49, -18, 90]].flatMap(([x, y, dir]): Effect[] => [
      { kind: 'line', from: [x!, y!], dir: dir!, width: 6, length: dir === 90 ? 100 : 50, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [x!, y!], dir: dir!, width: 6, length: dir === 90 ? 100 : 50, tone: 'ice', steps: [2, 2] },
    ]),
  ],
});

const flares = scene({
  captions: ['Flare IV marks two players for a proximity blast', 'Take the flares to separate corners'],
  alt: 'The two marked players move far from the group and from one another before the proximity damage.',
  frames: [start, [...group([0, 30], 12).slice(0, 6), [-36, -31], [36, -31]]],
  entities: [boss([0, -36])],
  effects: [{ kind: 'marker', marker: 'flare', on: 'd3', r: 13, resolve: 1 }, { kind: 'marker', marker: 'flare', on: 'd4', r: 13, resolve: 1 }],
});

const shards: Vec[] = [[-36, -13], [-12, 12], [12, 36]];
const grandCross = scene({
  captions: ['Grand Cross: avoid the falling shards', 'Find the row and column without a shard', 'Stand in the open square during the crosses'],
  alt: 'Three shards fall and fire crosses through their rows and columns. Move into the one square outside both kinds of line.',
  frames: [start, group([36, -37], 8), group([36, -37], 8)],
  entities: [boss([0, -44]), ...shards.map((at, i) => add(`shard-${i}`, at, 'Shard', [1, 2]))],
  effects: [
    ...shards.map(([x, y]): Effect => ({ kind: 'line', from: [x, y - 9], dir: 180, width: 18, length: 18, steps: [0, 1], resolve: 1 })),
    ...shards.flatMap(([x, y]): Effect[] => [
      { kind: 'line', from: [x, -50], dir: 180, width: 20, length: 100, steps: [1, 2], resolve: 2 },
      { kind: 'line', from: [-50, y], dir: 90, width: 20, length: 100, steps: [1, 2], resolve: 2 },
    ]),
  ],
  note: `${alliance} One pattern before the checkpoint is shown.`,
});

const aries = clockTiles({
  captions: ['Demi-Aries fills the floor with fast and slow clocks', 'Wait on a slow clock through the first hits', 'Move onto an already cleared tile'],
  alt: 'Wait on a slow clock until the fast tiles go off, then move into a tile that has already exploded.',
  source: add('belias', [0, -43], 'Demi-Belias'),
  note: `${alliance} One of several clock layouts is shown.`,
});

const ultimateBarrier = scene({
  captions: ['Ultimate Illusion: a barrier appears to the north', 'Enter the barrier before the floor breaks', 'Kill Ruination before the shield gives out'],
  alt: 'Get inside the northern barrier to survive the floor breaking. Heal through the damage and defeat Ruination before the barrier is destroyed.',
  frames: [start, group([1, -30], 12), group([1, -30], 12)],
  entities: [boss([0, -45]), add('ruination', [0, -29], 'Ruination', [2, 2])],
  effects: [
    { kind: 'donut', at: [0, -30], inner: 18, outer: 132, steps: [0, 1], resolve: 1 },
    { kind: 'circle', at: [0, -30], r: 18, tone: 'safe' },
    { kind: 'marker', marker: 'target', on: 'ruination', steps: [2, 2] },
    { kind: 'raidwide', steps: [2, 2], resolve: 2 },
  ],
  keyStep: 1,
});

const march = scene({
  captions: ['Demi-Virgo marks parallel Dominion lanes', 'Eastward March shifts the lines sideways', 'Stand clear of the lanes where they end up'],
  alt: 'The edge Dominions slide east in this example. Avoid the lanes after the movement rather than the initial telegraphs.',
  frames: [start, start, [[-32, -20], [-31, -8], [-32, 4], [-31, 17], [-10, -19], [-10, -6], [-10, 7], [-10, 20]]],
  entities: [-31, -10, 11].map((x, i) => add(`dominion-${i}`, [[x, -41], [x, -41], [x + 11, -41]], 'Dominion')),
  effects: [
    ...[-31, -10, 11].map((x): Effect => ({ kind: 'line', from: [x, -49], dir: 180, width: 8, length: 98, steps: [0, 1] })),
    ...[-20, 1, 22].map((x): Effect => ({ kind: 'line', from: [x, -49], dir: 180, width: 8, length: 98, steps: [2, 2], resolve: 2 })),
    { kind: 'arrow', from: [-31, -33], to: [-20, -33], steps: [1, 1] },
    { kind: 'arrow', from: [-10, -33], to: [1, -33], steps: [1, 1] },
    { kind: 'arrow', from: [11, -33], to: [22, -33], steps: [1, 1] },
  ],
});

const maze = scene({
  captions: ['Cataclysm: Shockwave throws the party back', 'Follow the openings between ice walls', 'Pause if the bomb is about to expire', 'Reach the lit floor under Ultima'],
  alt: 'Navigate from the back of the maze to the lit floor at Ultima. Stop during the bomb expiry, avoid floor blasts and leave marked circles away from the group at the exit.',
  frames: [start, group([0, 36], 12), group([33, 8], 11), group([0, -31], 12)],
  entities: [boss([0, -37], 180)],
  effects: [
    { kind: 'knockback', at: 'boss', r: 55, tone: 'warn', steps: [0, 1], resolve: 1 },
    { kind: 'line', from: [-50, 21], dir: 90, width: 5, length: 71, tone: 'ice', steps: [1, 3] },
    { kind: 'line', from: [18, -8], dir: 270, width: 5, length: 65, tone: 'ice', steps: [1, 3] },
    { kind: 'arrow', from: [-3, 37], to: [31, 29], steps: [1, 1] },
    { kind: 'arrow', from: [32, 18], to: [32, -14], steps: [1, 2] },
    { kind: 'arrow', from: [29, -17], to: [5, -28], steps: [2, 3] },
    { kind: 'marker', marker: 'target', on: 'h1', steps: [2, 2] },
    { kind: 'circle', at: [0, -31], r: 14, tone: 'safe', steps: [3, 3] },
  ],
  note: `${alliance} One possible maze route is illustrated.`,
});

export const orbonneVisuals: Record<string, DiagramDef> = {
  'mustadio/energy-burst': wide('Energy Burst hits the alliance'),
  'mustadio/arm-shot': single('Arm Shot targets the main tank', 'Mitigate the heavy single-target shot.'),
  'mustadio/leg-shot': legShot,
  'mustadio/handgonne': handgonne,
  'mustadio/maintenance': maintenance,
  'mustadio/missile': spreadOut({ arena: square, targets: ['h1', 'd2', 'd4'], r: 8, captions: ['Ballistic Missile marks separate targets', 'Keep all marked blasts apart'], alt: 'Spread the marked missile circles away from one another.', note: schematic }),
  'mustadio/searchlight': chasingCircles('Searchlight'),
  'mustadio/analysis': analysis,

  'agrias/divine-light': wide('Divine Light hits the alliance', circle),
  'agrias/thunder-slash': frontalCone({ tankbuster: true, r: 49, angle: 80, captions: ['Thunder Slash marks the main tank', 'Aim away and keep allies out of the cone'], alt: 'The main tank mitigates and points the cone away from other players.', note: schematic }),
  'agrias/judgment': judgment,
  'agrias/cleansing-flame': spreadOut({ targets: ['h1', 'd2'], r: 9, captions: ['Cleansing Flame marks pink spread circles', 'Move away from every other circle'], alt: 'Spread the targeted circles away from other players.', note: schematic }),
  'agrias/cleansing-strike': agriasDoom,
  'agrias/consecration': rescue,
  'agrias/hallowed-bolt': bolt(circle, 'Hallowed Bolt marks two blast locations'),
  'agrias/divine-ruination': agriasLine,
  'agrias/heavenly-judgment': holyBlade,

  'thunder-god/party-tanks': single('Each alliance tank holds a threat target', 'The boss auto-attacks the leading threat target of each of the three alliances.', circle),
  'thunder-god/sword-in': swordDistance(true),
  'thunder-god/sword-out': swordDistance(false),
  'thunder-god/sword-platform': raisedSwords,
  'thunder-god/cleansing-strike': scene({
    arena: circle, captions: ['Cleansing Strike leaves 1 HP and Doom', 'Restore every player to full HP'],
    alt: 'Heal the party from one hit point all the way to full HP to remove Doom.',
    frames: [platformParty(33), platformParty(33)], entities: [{ ...boss(), size: 14 }],
    effects: [...platformFloor, { kind: 'raidwide', steps: [0, 0], resolve: 0 },
    ...FULL_PARTY.map(({ id }): Effect => ({ kind: 'marker', marker: 'doom', on: id, steps: [0, 0] })),
    { kind: 'circle', at: bridges[2]!, r: 13, tone: 'safe', steps: [1, 1] }, { kind: 'circle', at: bridges[3]!, r: 13, tone: 'safe', steps: [1, 1] }],
    note: platformNote,
  }),
  'thunder-god/duskblade': duskblade,
  'thunder-god/shadowblade': shadowblade,
  'thunder-god/crush-helm': scene({
    arena: circle, captions: ['Crush Helm gives the tank vulnerability stacks', 'Cleanse the stacks before the finishing hit'],
    alt: 'Remove the tank’s Physical Vulnerability Up before the heavy final hit.', frames: [platformParty(33), platformParty(33)], entities: [{ ...boss(), size: 14 }],
    effects: [...platformFloor, { kind: 'marker', marker: 'target', on: 't1', steps: [0, 0] }, { kind: 'tether', from: 'h1', to: 't1', tone: 'safe', steps: [1, 1] },
    { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [1, 1], resolve: 1 }], note: platformNote,
  }),
  'thunder-god/crush-armor': crushArmor,
  'thunder-god/crush-weapon': crushWeapon,
  'thunder-god/colosseum': colosseum,
  'thunder-god/knight-bolt': bolt(circle, 'The knight’s Hallowed Bolt marks a player'),
  'thunder-god/knight-stack': stackOn({ arena: circle, target: 'h1', at: [0, 22], captions: ['Hallowed Bolt marks one stack per party', 'Share your own stack away from the others'], alt: 'Each party shares its own marked hit in a separate location.', note: alliance }),
  'thunder-god/knight-line': scene({
    arena: circle, captions: ['Divine Ruination tethers a player to the knight', 'Aim the long attack away from the other parties', 'Step out of the locked lane'],
    alt: 'The tethered player points the knight toward the outside of the arena while everyone else leaves its lane.',
    frames: [[...group([-19, 12]).slice(0, 7), [6, 22]], [...group([-19, 12]).slice(0, 7), [21, 28]], [...group([-19, 12]).slice(0, 7), [33, 16]]],
    entities: [add('knight', [13, -18], 'Knight')], effects: [{ kind: 'tether', from: 'knight', to: 'd4', steps: [0, 1] },
    { kind: 'line', from: 'knight', dir: angleTo([13, -18], [21, 28]), width: 10, length: 66, steps: [1, 2], resolve: 2 }],
  }),
  'thunder-god/crush-accessory': crushAccessory,

  'ultima/holy': scene({
    captions: ['Holy IV marks ground circles and player spreads', 'Dodge the circles and take the spreads apart'],
    alt: 'Step out of the circles left on the ground. Keep the marked player-centered circles away from one another.',
    frames: [start, [...group([0, 24], 9).slice(0, 6), [-34, 14], [34, 14]]], entities: [boss([0, -37])],
    effects: [{ kind: 'circle', at: [-17, 9], r: 8, resolve: 1 }, { kind: 'circle', at: [17, 9], r: 8, resolve: 1 },
    { kind: 'marker', marker: 'spread', on: 'd3', r: 10, resolve: 1 }, { kind: 'marker', marker: 'spread', on: 'd4', r: 10, resolve: 1 }],
  }),
  'ultima/auralight': auralight,
  'ultima/flare': flares,
  'ultima/grand-cross': grandCross,
  'ultima/aquarius': linesPattern({
    arena: square, lines: [{ from: [-28, -49], dir: 180, width: 11 }, { from: [0, -49], dir: 180, width: 11 }, { from: [28, -49], dir: 180, width: 11 }],
    extraEntities: [-28, 0, 28].map((x, i) => add(`ewer-${i}`, [x, -42], 'Ewer')),
    captions: ['Demi-Aquarius brings ewers into straight lanes', 'Leave room between the moving ewers'],
    safe: spots([[-13, -25], [-13, -11], [-13, 6], [-13, 22], [13, -25], [13, -11], [13, 6], [13, 22]]),
    alt: 'Moving ewers travel along straight lanes. Stand in the gaps and keep room to dodge Auralight.', note: schematic,
  }),
  'ultima/aries': aries,
  'ultima/leo': linesPattern({
    arena: square, lines: [{ from: [-23, -16], dir: 35, width: 12, length: 68 }, { from: [22, 10], dir: 75, width: 12, length: 57 }],
    extraEntities: [add('tower-left', [-23, -16], 'Tower'), add('tower-right', [22, 10], 'Tower')],
    captions: ['Demi-Leo cuts both Control Towers', 'Step sideways out of their fall lanes'],
    alt: 'Use the cuts to predict where the towers fall, then step out of both lanes.', safe: spots(group([-9, 28])), note: schematic,
  }),
  'ultima/demi-triangles': scene({
    captions: ['Dark Cannonade marks triangle partners', 'Pair up with another marked player'], alt: 'Two triangle-marked players stand together to avoid a knock-up.',
    frames: [start, [[0, -12], [20, 0], [-22, 13], [-16, 22], [-6, 26], [6, 26], [18, 17], [24, 16]]],
    effects: [{ kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1] }, { kind: 'marker', marker: 'target', on: 'd4', steps: [0, 1] },
    { kind: 'circle', at: [21, 17], r: 8, tone: 'safe', steps: [1, 1] }],
  }),
  'ultima/demi-hammer': proximityAway({ arena: square, at: [-26, -22], captions: ['Earth Hammer casts a shadow on the floor', 'Move away from the proximity marker'], alt: 'Get as far as practical from the falling weight’s impact.', note: schematic }),
  'ultima/extreme-edge': scene({
    captions: ['Extreme Edge lights up Hashmal’s arm', 'Dodge to the unlit half and keep moving'],
    alt: 'Move to the half on the unlit arm’s side and keep moving out of Eruption circles.',
    frames: [start, group([0, 26], 12)], entities: [boss([[-44, 0], [44, 0]], 90)],
    effects: [{ kind: 'circle', at: [-44, -9], r: 5, tone: 'fire', steps: [0, 0] }, { kind: 'half', at: [0, 0], dir: 0, tone: 'fire', resolve: 1 },
    { kind: 'circle', at: [-22, 12], r: 7, resolve: 1 }, { kind: 'circle', at: [23, 10], r: 7, resolve: 1 }],
  }),
  'ultima/ultimate-illusion': ultimateBarrier,
  'ultima/redemption': single('Redemption targets the main tank', 'Mitigate the single-target tankbuster from the mobile Ultima.'),
  'ultima/march-lines': march,
  'ultima/virgo-clash': scene({
    captions: ['Demi-Virgo: follow the moving floor arrows', 'One player enters each final circle'],
    alt: 'Follow each arrow to the final circle and put one player there to intercept the falling Dominion.',
    frames: [start, [[0, -13], [12, -2], [-15, 5], [15, 17], [-23, 18], [23, 22], [-8, 24], [5, 29]]],
    entities: [boss([0, -34])], effects: [{ kind: 'arrow', from: [-34, 7], to: [-23, 18], steps: [0, 0] },
    { kind: 'arrow', from: [33, 9], to: [23, 22], steps: [0, 0] }, { kind: 'tower', at: [-23, 18], r: 7, tone: 'safe', resolve: 1 },
    { kind: 'tower', at: [23, 22], r: 7, tone: 'safe', resolve: 1 }],
    note: `${alliance} Two example circles are shown.`,
  }),
  'ultima/life-drain': scene({
    captions: ['Life Drain: a Dominion tethers to a player', 'An ally can intercept the draining tether'],
    alt: 'Heal the player linked to the Dominion or intercept its tether.',
    frames: [start, [...start.slice(0, 5), [24, 7], start[6]!, [15, 14]]], entities: [add('dominion', [31, -17], 'Dominion')],
    effects: [{ kind: 'tether', from: 'dominion', to: 'd4', steps: [0, 0] }, { kind: 'tether', from: 'dominion', to: 'd2', steps: [1, 1] }],
  }),
  'ultima/embrace': scene({
    captions: ['Embrace briefly reveals blue traps', 'Give the traps room and avoid triggering them'],
    alt: 'Avoid the blue floor traps. Triggering one creates a wider circle that can Bind nearby allies.',
    frames: [start, group([0, 27])], entities: [boss([0, -17])], effects: [
      ...([[-25, 4], [26, 2]] as Vec[]).flatMap((at): Effect[] => [{ kind: 'circle', at, r: 6, tone: 'ice' },
      { kind: 'circle', at, r: 13, tone: 'warn', steps: [1, 1] }]),
    ],
  }),
  'ultima/cataclysm': maze,
};
