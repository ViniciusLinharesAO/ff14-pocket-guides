import { angleTo, polar } from '../../diagram/geometry';
import { addsAppear, cluster, FULL_PARTY, players, raidwide, ring, staging } from '../../diagram/templates';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import { howlingEyeMoveset } from '../movesets/howling-eye';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: 'howling-eye',
  difficulty: 'hard',
  sources: howlingEyeMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: howlingEyeMoveset.researchedOn,
    notes: 'Late wind and add cycles are supported by Hard-mode progression accounts. Sleep range and precise hazard footprints are unverified.',
  },
  encounters: [{
    id: 'garuda',
    name: 'Garuda',
    subtitle: 'Lady of the Vortex',
    coverage: { summary: 'complete', detailed: 'complete' },
    overview: 'Save the stone pillars for cover and Aerial Blast. Once the pillars are gone, watch the wind and prioritize dangerous adds.',
    mechanics: [
      {
        id: 'mistral-song', name: 'Mistral Song', categories: ['arena', 'aoe'], severity: 'lethal', summary: true,
        tell: 'Garuda disappears and returns at the north rim.',
        action: 'Put an intact stone pillar directly between you and Garuda.',
        details: ['Look for her new position before choosing a pillar. Once the blast passes, move away from the stones and switch to Razor Plumes.'],
      },
      {
        id: 'mistral-shriek', name: 'Mistral Shriek', categories: ['arena', 'aoe'], severity: 'lethal', summary: true,
        tell: 'During the pillar phase, Garuda can reappear in the middle.',
        action: 'Hide on the outer side of a pillar when Garuda reappears in the middle.',
        details: ['During the later add waves, kill Suparna and Chirada promptly so they have less time to cast Mistral Shriek.'],
      },
      {
        id: 'aerial-blast', name: 'Aerial Blast', categories: ['raidwide', 'arena'], severity: 'lethal', summary: true,
        tell: 'Garuda returns to the center for her transition raidwide.',
        action: 'Preserve the pillars beforehand. Group for mitigation and healing when the blast comes.',
        consequence: 'The raidwide hits harder when less stone cover survives.',
        roles: { healer: 'Top up the group and prepare party healing for the hit.' },
        details: ['The pillars reduce the blast’s strength by surviving until the cast. The blast hits the whole arena, and the next phase replaces pillar cover with wind hazards.'],
      },
      {
        id: 'eye-of-the-storm', name: 'Eye of the Storm', categories: ['donut', 'arena'], severity: 'lethal', summary: true,
        tell: 'Wind closes in around the outside of the arena.',
        action: 'Move into the clear middle and stay inside the wind ring while it lasts.',
        details: ['Watch the floor when the ring fades. The next pattern can leave a path around the outside between individual tornadoes.'],
      },
      {
        id: 'great-whirlwind', name: 'Great Whirlwind', categories: ['aoe', 'arena'], severity: 'lethal', summary: true,
        tell: 'Large individual tornadoes appear. Later sets move around the arena.',
        action: 'Stay on clear floor. Follow the open path clockwise when the tornadoes start rotating.',
        details: ['Keep room to move while handling the later plume and sister waves. When the tornadoes vanish, head back toward the middle for the returning Eye of the Storm.'],
      },
      {
        id: 'sisters', name: 'Suparna and Chirada', categories: ['adds', 'tether'], severity: 'high', summary: true,
        tell: 'Two copies of Garuda appear with red and green tethers.',
        action: 'Kill the green-tethered sister first, then the red-tethered sister.',
        roles: {
          tank: 'Keep Garuda turned away. The off-tank picks up the red-tethered sister and faces her away too.',
          dps: 'Choose the target by tether color. Either sister can have the green tether.',
        },
        details: ['The green tether heals Garuda. The red tether increases her damage. The sisters can use frontal attacks and may cast Mistral Shriek if left alive.'],
      },
      {
        id: 'satin-plume', name: 'Satin Plume', categories: ['adds', 'debuff'], severity: 'high', summary: true,
        tell: 'A Satin Plume appears with the other plumes after Aerial Blast.',
        action: 'Switch to Satin Plume first to prevent Sleep.',
        details: ['Use the target name to identify it among the Razor Plumes. Keep moving with the clear path if tornadoes are rotating.'],
      },
      {
        id: 'razor-plumes', name: 'Razor Plume', categories: ['adds', 'arena'], severity: 'high', summary: true,
        tell: 'Early waves of plumes appear after a Mistral blast.',
        action: 'Kill early Razor Plumes before they destroy the pillars. Prioritize Satin Plume in later waves.',
        roles: {
          tank: 'Hold Garuda at the rim, facing away from the pillars and the group.',
          dps: 'Switch to the early plumes immediately. Use area damage where multiple plumes are in reach.',
        },
        details: ['Move away from pillar bases between cover calls to keep Friction and Wicked Wheel off the rocks. Later Razor Plumes can damage players with Featherlance, but Satin Plume takes priority.'],
      },
      {
        id: 'slipstream', name: 'Slipstream', categories: ['line', 'cleave', 'debuff'], severity: 'high', summary: true,
        tell: 'Garuda starts casting a frontal column without a ground marker.',
        action: 'Step out of Garuda’s front during the cast. The tank can move to her flank.',
        consequence: 'The hit deals heavy damage and stuns.',
        roles: { tank: 'Return to your original position after the hit to keep Garuda pointed away from the party.' },
      },
      {
        id: 'downburst', name: 'Downburst', categories: ['cone', 'cleave'], severity: 'moderate', summary: false,
        tell: 'Garuda strikes in front of herself without a floor warning.',
        action: 'Keep Garuda facing away. Fight from her flank or rear.',
      },
      {
        id: 'friction', name: 'Friction', categories: ['aoe'], severity: 'moderate', summary: false,
        tell: 'A burst of wind splashes around a randomly targeted player.',
        action: 'Leave some space between players and stay away from the pillars between cover calls.',
        consequence: 'The hit can damage nearby players and pillars.',
      },
      {
        id: 'wicked-wheel', name: 'Wicked Wheel', categories: ['aoe'], severity: 'moderate', summary: false,
        tell: 'Garuda strikes the area close to her without a floor warning.',
        action: 'Give Garuda space at range. Keep her away from the pillars.',
      },
    ],
    phases: [
      { id: 'pillars', name: 'Pillar phase', order: 'variable', sequence: [
        { mechanic: 'downburst' }, { mechanic: 'friction' }, { mechanic: 'wicked-wheel' }, { mechanic: 'slipstream' },
        { mechanic: 'mistral-song' }, { mechanic: 'mistral-shriek', note: 'Watch where Garuda reappears before choosing cover.' },
        { mechanic: 'razor-plumes' }, { mechanic: 'aerial-blast' },
      ] },
      { id: 'wind', name: 'Wind and add cycles', trigger: 'After Aerial Blast', order: 'variable', sequence: [
        { mechanic: 'eye-of-the-storm' }, { mechanic: 'sisters' }, { mechanic: 'great-whirlwind' },
        { mechanic: 'satin-plume' }, { mechanic: 'razor-plumes', note: 'Later Razor Plumes take lower priority.' },
        { note: 'Watch for the clear middle to return. The wind and add patterns can repeat.' },
      ] },
    ],
  }],
};

const circle = { shape: 'circle' } as const;
const pillarCenters: Vec[] = [[-13, -13], [13, -13], [-13, 13], [13, 13]];
const pillars: Effect[] = pillarCenters.map((at) => ({ kind: 'puddle', at, r: 6, tone: 'neutral' }));
const northGaruda: Vec = [0, -30];
const pillarStaging: Record<string, Vec> = {
  t1: [0, -44], t2: [-28, -17], h1: [-32, 9], h2: [32, 9],
  d1: [-11, -26], d2: [11, -26], d3: [-17, 30], d4: [17, 30],
};

// Beam widths and pillar sizes are illustrative. Each safe spot is aligned with its pillar and Garuda.
function mistralCover(at: Vec, tankStart: Vec, name: string, tell: string): DiagramDef {
  const cover = pillarCenters.flatMap((pillar) => {
    const heading = angleTo(at, pillar);
    return [polar(heading, 10, pillar), polar(heading, 21, pillar)];
  });
  return {
    arena: circle,
    steps: [{ caption: tell }, { caption: 'Break line of sight behind intact pillars' }],
    entities: [
      { kind: 'boss', id: 'boss', pos: at, facing: 180 },
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(
        ({ id }, i) => [id, [id === 't1' ? tankStart : pillarStaging[id]!, cover[i]!]],
      ))),
    ],
    effects: [
      ...pillars,
      ...pillarCenters.map((pillar): Effect => ({
        kind: 'line', from: at, dir: angleTo(at, pillar), width: 6,
        length: Math.hypot(pillar[0] - at[0], pillar[1] - at[1]) - 5.5, resolve: 1,
      })),
      ...cover.map((at): Effect => ({ kind: 'circle', at, r: 5, tone: 'safe' })),
    ],
    alt: name + ' hits players in Garuda’s line of sight. Each group moves to the far side of a stone pillar relative to Garuda.',
    note: 'Grey circles are pillars. Lines show sightlines blocked by cover.',
    keyStep: 1,
  };
}

const slipstream: DiagramDef = {
  arena: circle,
  steps: [
    { caption: 'Slipstream casts straight ahead without a floor tell' },
    { caption: 'The tank sidesteps the column' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, { ...staging(FULL_PARTY), t1: [[0, -15], [-17, -9]] }),
  ],
  // Shading illustrates the untargeted ground footprint of a cast-bar telegraph.
  effects: [{ kind: 'line', from: 'boss', dir: 0, width: 13, length: 45, resolve: 1 }],
  alt: 'Slipstream stuns anyone in Garuda’s frontal column. Move sideways to her flank until the cast finishes.',
  note: 'Column width and length are illustrative.',
  keyStep: 1,
};

const standardGaruda: DiagramDef = {
  arena: circle,
  steps: [{ caption: 'Downburst hits in front of Garuda' }],
  entities: [{ kind: 'boss', id: 'boss', pos: northGaruda, facing: 0 }, ...players(FULL_PARTY, pillarStaging)],
  // Instant attacks have no floor tell. The overlays show representative areas.
  effects: [...pillars, { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 22, resolve: 0 }],
  alt: 'The main tank faces Garuda away from the party and the stones. Everyone else stays to the side or rear.',
  note: 'Attack area is illustrative. Grey circles are pillars.',
};

const eyeOutside = ring(8, 38);
const eyeInside = ring(8, 19);
const eye: DiagramDef = {
  arena: circle,
  steps: [{ caption: 'Eye of the Storm fills the outer ring' }, { caption: 'Stay inside the clear middle' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(
      ({ id }, i) => [id, [eyeOutside[i]!, eyeInside[i]!]],
    ))),
  ],
  // The sources establish the outer ring but do not give its exact width.
  effects: [{ kind: 'donut', at: 'boss', inner: 30, outer: 50, resolve: 1 }],
  alt: 'Eye of the Storm puts wind around the edge. Move into the clear center until the ring disappears.',
  note: 'Wind ring width is illustrative.',
  keyStep: 1,
};

const whirlAngles = [[-120, 30, 155], [-95, 55, 180], [-70, 80, 205]];
const windSteps = [93, 118, 143].map((angle) => cluster(8, polar(angle, 32), 13));
const whirlwind: DiagramDef = {
  arena: circle,
  steps: [
    { caption: 'Great Whirlwind leaves gaps between tornadoes' },
    { caption: 'Follow the gap clockwise as the wind moves' },
    { caption: 'Stay on clear floor as the route rotates' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, windSteps.map((spots) => spots[i]!)]))),
  ],
  // This is an example path between hazards. Spawn angles, sizes and movement are schematic.
  effects: whirlAngles.flatMap((angles, step) => [
    ...angles.map((angle): Effect => ({ kind: 'circle', at: polar(angle, 34), r: 15, resolve: step, steps: [step, step] })),
    ...(step < 2 ? [{
      kind: 'arrow', from: polar([93, 118][step]!, 45), to: polar([118, 143][step]!, 45), steps: [step, step],
    } satisfies Effect] : []),
  ]),
  alt: 'Individual tornadoes occupy parts of the arena. Follow the clear gap clockwise as the tornadoes rotate.',
  note: 'Tornado spacing and path are illustrative.',
  keyStep: 1,
};

const sisterAdds = addsAppear({
  bossAt: [0, -26],
  adds: [
    { id: 'green-sister', pos: [-25, 1], label: 'Chirada' },
    { id: 'red-sister', pos: [25, 1], label: 'Suparna' },
  ],
  extra: [
    { kind: 'tether', from: 'green-sister', to: 'boss', tone: 'safe' },
    { kind: 'tether', from: 'red-sister', to: 'boss', tone: 'fire' },
    { kind: 'circle', at: 'green-sister', r: 8, tone: 'warn', steps: [1, 1] },
  ],
  moves: { t1: [0, -41], t2: [35, -8], h1: [-10, 10], h2: [7, 15], d1: [-16, -9], d2: [-36, -7], d3: [-23, 15], d4: [-35, 17] },
  captions: ['Suparna and Chirada tether to Garuda', 'Defeat the green-tethered sister first'],
  alt: 'The green sister heals Garuda and the red sister increases her damage. Defeat green first while the off-tank holds red away from the group.',
  note: 'Example tether assignment. The colors can swap.',
});
// The boss and its main tank start apart from the sisters' spawn locations.
sisterAdds.entities = sisterAdds.entities.map((entity) => entity.id === 't1' ? { ...entity, pos: [0, -41] } : entity);

const blast = raidwide({ caption: 'Aerial Blast hits everyone. Mitigate and heal.', alt: 'Garuda hits the entire party. Intact pillars reduce the damage, and the party groups for recovery.' });

export const howlingEye = withVisuals(guide, {
  'mistral-song': mistralCover([0, -43], [0, -31], 'Mistral Song', 'Mistral Song comes from the north rim'),
  'mistral-shriek': mistralCover([0, 0], [0, -44], 'Mistral Shriek', 'Mistral Shriek comes from the middle'),
  'aerial-blast': {
    ...blast,
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0] },
      ...players(FULL_PARTY, {
        t1: [0, -27], t2: [0, 19], h1: [-10, 24], h2: [10, 24],
        d1: [-18, 31], d2: [-6, 35], d3: [6, 35], d4: [18, 31],
      }),
    ],
    effects: [...blast.effects, ...pillars],
    note: 'Grey circles are surviving pillars.',
  },
  'eye-of-the-storm': eye,
  'great-whirlwind': whirlwind,
  sisters: sisterAdds,
  'satin-plume': addsAppear({
    adds: [
      { id: 'satin', pos: [-27, 5], label: 'Satin' },
      { id: 'razor-west', pos: [-33, -17], label: 'Razor' },
      { id: 'razor-east', pos: [30, 2], label: 'Razor' },
    ],
    extra: [{ kind: 'circle', at: 'satin', r: 7, tone: 'warn', steps: [1, 1] }],
    moves: { d1: [-27, -8], d2: [-14, 2], d3: [-22, 16], d4: [-35, 14] },
    captions: ['Satin Plume spawns among the Razor Plumes', 'Defeat Satin Plume before it casts Sleep'],
    alt: 'Satin Plume can put players to Sleep. Switch to it before the surrounding Razor Plumes.',
    // The later wake can contain other adds; these positions are schematic.
    note: 'Plume count and placements are illustrative.',
  }),
  'razor-plumes': addsAppear({
    bossAt: null,
    adds: [
      { id: 'razor-west', pos: [-25, -11], label: 'Razor' },
      { id: 'razor-east', pos: [25, -11], label: 'Razor' },
    ],
    moves: { t2: [-22, 9], d1: [-28, -1], d2: [-13, -23], d3: [28, -1], d4: [13, -23] },
    extra: pillars,
    captions: ['Razor Plumes appear near the pillars', 'Switch to the plumes and save the pillars'],
    alt: 'Razor Plumes attack the stones. The party spreads away from the pillars and defeats the plumes before the stones break.',
    // Two representative adds show the switch without prescribing a wave size.
    note: 'Two Razor Plumes shown. Grey circles are pillars.',
  }),
  slipstream,
  downburst: standardGaruda,
  friction: {
    ...standardGaruda,
    steps: [{ caption: 'Friction splashes around a player' }],
    effects: [...pillars, { kind: 'circle', at: 'h2', r: 10, resolve: 0 }],
    alt: 'Friction deals splash damage to a targeted player. Spreading away from the other players and pillars limits who and what gets hit.',
    note: 'Example target and radius. Grey circles are pillars.',
  },
  'wicked-wheel': {
    ...standardGaruda,
    steps: [{ caption: 'Wicked Wheel strikes close to Garuda' }],
    effects: [...pillars, { kind: 'circle', at: 'boss', r: 16, resolve: 0 }],
    alt: 'Wicked Wheel deals damage close to Garuda. Players at range can stay out, and the tank holds her away from the pillar bases.',
  },
});
