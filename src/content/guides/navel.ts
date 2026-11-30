import { addsAppear, cluster, FULL_PARTY, players, raidwide, ring, staging } from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { navelMoveset } from '../movesets/navel';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: 'navel',
  difficulty: 'hard',
  sources: navelMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: navelMoveset.researchedOn,
    notes: 'Hard-mode sources support the three bomb patterns and the Heart check. The exact effect of Granite Sepulchre still needs in-game confirmation.',
  },
  encounters: [{
    id: 'titan',
    name: 'Titan',
    subtitle: 'Lord of Crags',
    coverage: { summary: 'complete', detailed: 'partial' },
    overview: 'Dodge Landslide sideways, stay just inside the red ring on jumps, and destroy Titan’s Heart before Earthen Fury.',
    mechanics: [
      {
        id: 'landslide', name: 'Landslide', categories: ['line', 'knockback'], severity: 'lethal', summary: true,
        tell: 'A narrow line extends from Titan toward a player.',
        action: 'Step sideways out of the line before it resolves.',
        consequence: 'The knockback can send you off the platform once the edge is exposed.',
        details: ['Keep space to either side even while dodging bombs. Once the walls are gone, a fall is fatal.'],
      },
      {
        id: 'geocrush', name: 'Geocrush', categories: ['proximity', 'raidwide', 'arena'], severity: 'lethal', summary: true,
        tell: 'Titan jumps and a red ring marks the rim that will break off.',
        action: 'Move away from the middle and stop just inside the red ring.',
        consequence: 'The red rim drops away. The closer you are to the center, the harder the hit.',
        roles: { healer: 'Heal the party after Titan lands and before it spreads again.' },
        details: ['Each Geocrush leaves a smaller platform. Use the new red ring to find the surviving edge each time.'],
      },
      {
        id: 'heart', name: 'Titan’s Heart', categories: ['adds', 'enrage'], severity: 'lethal', summary: true,
        tell: 'After the last Geocrush, Titan’s Heart becomes targetable while his body is protected.',
        action: 'Switch to Titan’s Heart and destroy it before Earthen Fury.',
        roles: { dps: 'Keep the Heart as your target. Free players from Gaols quickly so they can help meet the check.' },
        details: ['Keep dodging Titan’s attacks during the check. If a Gaol is still up when the Heart dies, break it promptly.'],
      },
      {
        id: 'earthen-fury', name: 'Earthen Fury', categories: ['raidwide', 'enrage'], severity: 'lethal', summary: true,
        tell: 'Titan jumps at the end of the Heart phase.',
        action: 'Destroy the Heart before the jump. Mitigate and heal the whole party through the hit.',
        consequence: 'If the Heart survives, Earthen Fury wipes the party.',
        roles: { healer: 'Top up and shield the party before the hit, then restore missing health.' },
      },
      {
        id: 'bomb-boulders', name: 'Bomb Boulders', categories: ['adds', 'aoe', 'knockback'], severity: 'high', summary: true,
        tell: 'Boulders drop in a pattern and explode in their arrival order.',
        action: 'Watch what lands first. Wait in a late or clear area, dodge Landslide, then move into cleared space.',
        details: [
          'Rows — Wait by the last side row. Dodge Landslide and move into the middle once the middle row explodes.',
          'Ring — Wait by the last boulders on the rim. Move into the space left by the first rim blasts.',
          'Cross — Use a clear pocket along the rim between bomb positions.',
          'Give the drops space. Bury can hit as a boulder lands and Burst is the explosion that follows.',
        ],
      },
      {
        id: 'rock-throw', name: 'Rock Throw', categories: ['adds', 'debuff', 'cleanse'], severity: 'high', summary: true,
        tell: 'A clock-like mark appears beneath the player Titan will imprison.',
        action: 'Break the Granite Gaol promptly, then cleanse Damage Down from the freed player.',
        consequence: 'The captive cannot act while trapped.',
        roles: { dps: 'Switch to the Granite Gaol to free the trapped player.', healer: 'Use Esuna on the freed player if Damage Down remains.' },
        details: ['The Gaol can cast Granite Sepulchre. Break the prison promptly, especially when Earthen Fury is near.'],
        uncertain: 'Sources differ on the exact effect of Granite Sepulchre in Hard.',
      },
      {
        id: 'mountain-buster', name: 'Mountain Buster', categories: ['tankbuster', 'cleave'], severity: 'high', summary: true,
        tell: 'Titan adds a heavy frontal hit after Earthen Fury.',
        action: 'Mitigate on the main tank. Everyone else stays away from Titan’s front.',
        roles: { tank: 'Keep Titan facing away from the group and use a defensive cooldown for the hit.', healer: 'Watch the main tank’s health as the final phase begins.' },
      },
      {
        id: 'weight-of-the-land', name: 'Weight of the Land', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Circular sand swirls appear under several players.',
        action: 'Leave the swirls immediately and check that your destination is clear.',
        details: ['Several circles can overlap. Make room to dodge as the arena shrinks.'],
      },
      {
        id: 'tumult', name: 'Tumult', categories: ['raidwide'], severity: 'moderate', summary: true,
        tell: 'Titan stomps repeatedly, damaging everyone with each hit.',
        action: 'Stay in healing range and heal through the full set of stomps.',
        roles: { healer: 'Prepare for longer strings of stomps later in the fight.' },
      },
      {
        id: 'rock-buster', name: 'Rock Buster', categories: ['cleave'], severity: 'moderate', summary: false,
        tell: 'Titan strikes the active tank and the area in front of him.',
        action: 'Keep Titan pointed away from the party. Stand at his side or rear.',
      },
    ],
    phases: [
      { id: 'opening', name: 'Opening platform', order: 'variable', sequence: [
        { mechanic: 'rock-buster' }, { mechanic: 'landslide' }, { mechanic: 'tumult' }, { mechanic: 'geocrush' },
      ] },
      { id: 'first-jump', name: 'After the first Geocrush', order: 'variable', sequence: [
        { mechanic: 'weight-of-the-land' }, { mechanic: 'landslide' }, { mechanic: 'tumult' }, { mechanic: 'geocrush' },
      ] },
      { id: 'second-jump', name: 'After the second Geocrush', order: 'variable', sequence: [
        { mechanic: 'landslide' }, { mechanic: 'weight-of-the-land' }, { mechanic: 'bomb-boulders' },
        { mechanic: 'rock-throw' }, { mechanic: 'tumult' }, { mechanic: 'geocrush' },
      ] },
      { id: 'heart', name: 'Heart check', trigger: 'After the third Geocrush', order: 'variable', sequence: [
        { mechanic: 'heart' }, { mechanic: 'rock-throw' }, { mechanic: 'landslide' },
        { mechanic: 'weight-of-the-land' }, { mechanic: 'tumult' }, { mechanic: 'earthen-fury' },
      ] },
      { id: 'late', name: 'After Earthen Fury', order: 'variable', sequence: [
        { mechanic: 'mountain-buster' }, { mechanic: 'tumult' }, { mechanic: 'weight-of-the-land' },
        { mechanic: 'bomb-boulders', note: 'Watch for a Landslide during the bomb pattern.' },
        { mechanic: 'rock-throw' }, { mechanic: 'landslide' },
      ] },
    ],
  }],
};

const platform: ArenaDef = { shape: 'circle', edge: 'deadly' };
const party = staging(FULL_PARTY);
const titan: Entity = { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 };

// The line width and position illustrate a single target, not a fixed facing.
const landslide: DiagramDef = {
  arena: platform,
  steps: [
    { caption: 'Landslide aims a line at a player' },
    { caption: 'Sidestep to avoid the knockback' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -27], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [0, -41], t2: [-17, -10], h1: [[0, 11], [15, 10]], h2: [-16, 22],
      d1: [-16, 4], d2: [15, -9], d3: [14, 30], d4: [-24, 12],
    }),
  ],
  effects: [{ kind: 'line', from: 'boss', dir: 180, width: 14, length: 80, resolve: 1 }],
  alt: 'Titan targets a line that can knock players off the platform. Sidestep out of the line before it goes off.',
  note: 'Line width and target are illustrative.',
  keyStep: 1,
};

const jumpPositions = ring(8, 30, 22.5);
const geocrush: DiagramDef = {
  arena: { ...platform, scale: [1, 1, 0.77] },
  steps: [
    { caption: 'Geocrush marks the rim as Titan jumps' },
    { caption: 'Spread out just inside the red ring' },
    { caption: 'The marked outer rim falls away' },
  ],
  entities: [
    { ...titan, steps: [1, 2] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, [party[id]!, jumpPositions[i]!]]))),
  ],
  // The ring marks the section that falls. Inner shading conveys proximity damage.
  effects: [
    { kind: 'donut', at: [0, 0], inner: 38.5, outer: 50, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [0, 0], r: 19, resolve: 1, steps: [0, 1] },
  ],
  alt: 'Titan slams the middle and breaks off the marked outer ring. Stand just inside the red ring, away from the middle, to take less damage without falling.',
  note: 'Proximity and shrinking rim widths are illustrative.',
  keyStep: 1,
};

const weightPositions: Record<string, Vec | Vec[]> = {
  t1: [0, -24], t2: [-12, 6], h1: [[-23, 17], [-24, 33]], h2: [[23, 17], [24, 33]],
  d1: [[-25, -8], [-32, -22]], d2: [[25, -8], [32, -22]], d3: [-8, 27], d4: [8, 27],
};
const weight: DiagramDef = {
  arena: platform,
  steps: [{ caption: 'Weight of the Land swirls under players' }, { caption: 'Step into clear ground before the swirls burst' }],
  entities: [titan, ...players(FULL_PARTY, weightPositions)],
  // Positions and sizes are illustrative; four example targets dodge in different directions.
  effects: ['h1', 'h2', 'd1', 'd2'].map((id) => ({ kind: 'circle', at: (weightPositions[id] as Vec[])[0]!, r: 9, resolve: 1 })),
  note: 'Example puddle placement and radius.',
  alt: 'Circles form beneath several players. Move out of every circle before they erupt.',
  keyStep: 1,
};

const bombRows = [0, -25, 25].map((x) => [-22, 0, 22].map((y): Vec => [x, y]));
const rowHits = [2, 3, 4];
const boulders: Entity[] = bombRows.flatMap((row, i) => row.map((pos, j): Entity => ({
  kind: 'add', id: 'bomb-' + i + '-' + j, pos, size: 4, steps: [0, rowHits[i]!],
})));
const lastRowSpots: Vec[] = [[22, -27], [34, -27], [22, 27], [34, 27], [22, -12], [34, -12], [22, 12], [34, 12]];
const clearedRowSpots: Vec[] = [[-6, -27], [6, -27], [-6, 27], [6, 27], [-6, -12], [6, -12], [-6, 12], [6, 12]];
const bombStaging: Vec[] = [[-33, -10], [-17, -13], [-14, 10], [17, 10], [-33, 12], [12, -14], [-12, 22], [13, 24]];
const bombs: DiagramDef = {
  arena: platform,
  steps: [
    { caption: 'Bomb Boulders land in three rows' },
    { caption: 'Dodge Landslide by the last row to drop' },
    { caption: 'Wait for the middle row to explode' },
    { caption: 'Move into the cleared middle' },
    { caption: 'Stay clear until the final row explodes' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [-39, 0], facing: 90 },
    ...boulders,
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(
      ({ id }, i) => [id, [bombStaging[i]!, lastRowSpots[i]!, lastRowSpots[i]!, clearedRowSpots[i]!]],
    ))),
  ],
  // The example shows rows and a sideward Landslide. Hit areas are schematic.
  effects: [
    { kind: 'line', from: 'boss', dir: 90, width: 12, length: 90, resolve: 1, steps: [0, 1] },
    ...bombRows.flatMap((row, i) => row.map((at): Effect => ({
      kind: 'circle', at, r: 14, resolve: rowHits[i]!, steps: [0, rowHits[i]!],
    }))),
  ],
  note: 'Rows shown. Blast radii and line width are illustrative.',
  alt: 'For rows of bombs, wait near the last row to land and dodge Landslide. When the middle bombs explode, step into the cleared middle.',
  keyStep: 3,
};

const captive: Vec = [27, 10];
const gaol: DiagramDef = {
  arena: platform,
  steps: [
    { caption: 'Rock Throw marks a player for Granite Gaol' },
    { caption: 'Destroy the Gaol to free the captive' },
    { caption: 'Cleanse Damage Down after the rescue' },
  ],
  entities: [
    titan,
    { kind: 'add', id: 'gaol', pos: captive, label: 'Gaol', size: 8, steps: [1, 1] },
    ...players(FULL_PARTY, {
      t1: [0, -15], t2: [-15, 10], h1: [-24, 20], h2: [[1, 29], [12, 22], [16, 25]],
      d1: [[-22, -5], [17, 2]], d2: [[-9, 19], [27, -8]], d3: [[12, 13], [37, 0]], d4: captive,
    }),
  ],
  // The warn ring indicates the selected player without inventing a modern stack or spread marker.
  effects: [
    { kind: 'circle', at: captive, r: 9, tone: 'warn', steps: [0, 0] },
    { kind: 'tether', from: 'h2', to: 'd4', tone: 'safe', steps: [2, 2] },
  ],
  alt: 'Titan traps the marked player in a Granite Gaol. Other players destroy the prison, and a healer cleanses Damage Down if it remains.',
  note: 'Example target. Green line represents Esuna.',
  keyStep: 1,
};

const heart = addsAppear({
  arena: platform, bossAt: [0, -28],
  adds: [{ id: 'heart', pos: [0, -13], label: 'Heart' }],
  extra: [{ kind: 'circle', at: 'heart', r: 8, tone: 'warn', steps: [1, 1] }],
  moves: { t1: [0, -42], t2: [-16, -11], d1: [-10, 1], d2: [10, 1], d3: [-16, 11], d4: [18, -9] },
  captions: ['Titan’s Heart becomes targetable', 'Destroy the Heart before Earthen Fury'],
  alt: 'When Titan’s Heart appears as a separate target, switch to it immediately and destroy it to survive Earthen Fury.',
});
// Keep the main tank out of the Heart graphic in both frames.
heart.entities = heart.entities.map((entity) => entity.id === 't1' ? { ...entity, pos: [0, -42] } : entity);

// Both Busters strike in front. Width and range are illustrative.
const rockBuster: DiagramDef = {
  arena: platform,
  steps: [{ caption: 'Rock Buster hits in front of Titan' }],
  entities: [titan, ...players(FULL_PARTY, party)],
  effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 35, resolve: 0 }],
  alt: 'The main tank takes Rock Buster in front of Titan. Everyone else stays out of the frontal hit.',
  note: 'Cleave width and range are illustrative.',
};

const stomps = raidwide({
  arena: platform,
  caption: 'Tumult hits the whole party with each stomp',
  alt: 'Titan repeatedly hits the whole party. Stay in healing range through the entire set of stomps.',
});
const groupSpots = cluster(8, [0, 20], 15);
const titanRaidwide: DiagramDef = {
  ...stomps,
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, groupSpots[i]!]))),
  ],
};

export const navel = withVisuals(guide, {
  landslide,
  geocrush,
  heart,
  'earthen-fury': {
    ...titanRaidwide,
    steps: [{ caption: 'Earthen Fury hits everyone after the Heart check' }],
    alt: 'Destroy the Heart before Earthen Fury. The surviving party takes unavoidable damage and needs group healing.',
  },
  'bomb-boulders': bombs,
  'rock-throw': gaol,
  'mountain-buster': {
    ...rockBuster,
    steps: [{ caption: 'Mountain Buster hits the tank and Titan’s front' }],
    alt: 'The main tank mitigates Mountain Buster, and everyone else stays out of Titan’s frontal hit.',
  },
  'weight-of-the-land': weight,
  tumult: titanRaidwide,
  'rock-buster': rockBuster,
});
