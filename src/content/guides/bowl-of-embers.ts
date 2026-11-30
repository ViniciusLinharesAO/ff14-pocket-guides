import { angleTo, polar } from '../../diagram/geometry';
import { cluster, FULL_PARTY, players, raidwide, ring, staging } from '../../diagram/templates';
import type { DiagramDef, Entity, Vec } from '../../diagram/types';
import { bowlOfEmbersMoveset } from '../movesets/bowl-of-embers';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: 'bowl-of-embers',
  difficulty: 'hard',
  sources: bowlOfEmbersMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: bowlOfEmbersMoveset.researchedOn,
    notes: 'Hard-mode sources agree on the nail check and late charge pattern. Eruption targeting and stun resistance are not presented as fixed. No patch-specific gameplay verification.',
  },
  encounters: [{
    id: 'ifrit',
    name: 'Ifrit',
    subtitle: 'Lord of the Inferno',
    coverage: { summary: 'complete', detailed: 'complete' },
    overview: 'Destroy all four nails before Hellfire. Watch the floor for plumes and the arena rim for charging Ifrits.',
    mechanics: [
      {
        id: 'infernal-nails', name: 'Infernal Nail', categories: ['adds', 'enrage'], severity: 'lethal', summary: true,
        tell: 'Four targetable nails appear around the middle.',
        action: 'Switch to the nails and destroy all four before Ifrit jumps away.',
        consequence: 'A surviving nail makes Hellfire a party wipe.',
        roles: { tank: 'Keep Ifrit facing away from players attacking the nails.', dps: 'Switch immediately. Check that the last nail is down before returning to Ifrit.' },
      },
      {
        id: 'hellfire', name: 'Hellfire', categories: ['raidwide', 'enrage'], severity: 'lethal', summary: true,
        tell: 'Ifrit leaves the floor at the end of the nail phase.',
        action: 'After all four nails are down, group for healing and prepare for the raidwide hit.',
        roles: { healer: 'Top the party up before the hit and recover the group immediately afterward.' },
        details: ['Hellfire still hits everyone when the nail check succeeds. Keep the group clear of the main tank as Ifrit resumes his attacks.'],
      },
      {
        id: 'full-plume', name: 'Radiant Plume (near-full arena)', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'After Hellfire, the inner and outer patterns are followed by Eruption and a much larger field of plumes.',
        action: 'Dodge the cracks toward Ifrit, then get into the small clear pocket behind him.',
        details: ['Find the clear floor next to Ifrit as the circles appear. Look to the rim again for the charge sequence afterward.'],
      },
      {
        id: 'crimson-cyclone', name: 'Crimson Cyclone', categories: ['line'], severity: 'high', summary: true,
        tell: 'Ifrit leaps to the rim and crouches facing across the arena. Copies can appear beside him.',
        action: 'Move out of every charge lane and hold clear until the last Ifrit passes.',
        details: ['The first pattern uses one Ifrit. Later patterns can use two, then three after Hellfire. The leftmost of the three goes first. Watch the bosses’ facing and move sideways out of their paths.'],
      },
      {
        id: 'radiant-plume', name: 'Radiant Plume', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Glowing circles appear around the outside or across the middle.',
        action: 'Go inward for outer plumes. Move back out when the middle lights up.',
        details: ['Move by the active floor tell. After the ring and middle patterns, watch for Eruption.'],
      },
      {
        id: 'eruption', name: 'Eruption', categories: ['aoe'], severity: 'high', summary: true,
        tell: 'Glowing cracks open under players.',
        action: 'Step off the cracks as soon as they appear. Keep moving if fresh cracks form.',
        roles: { tank: 'A stun can stop a cast while Ifrit is susceptible. Be ready to dodge.' },
        details: ['Later Eruptions can cover several spots. Ifrit can resist repeated stuns.'],
      },
      {
        id: 'incinerate', name: 'Incinerate', categories: ['cone', 'cleave'], severity: 'moderate', summary: true,
        tell: 'Ifrit breathes fire straight ahead without a floor warning.',
        action: 'Stay at Ifrit’s flank or rear. The main tank points his head away from the group.',
      },
      {
        id: 'vulcan-burst', name: 'Vulcan Burst', categories: ['aoe', 'knockback'], severity: 'moderate', summary: false,
        tell: 'An instant burst around Ifrit pushes nearby players away.',
        action: 'Stay well back if you can attack from range. Reposition after the push if caught.',
      },
      {
        id: 'sear', name: 'Sear', categories: ['aoe'], severity: 'low', summary: false,
        tell: 'Ifrit starts using a small, instant burst around himself in the Plume phase.',
        action: 'Keep range when possible and heal any chip damage on players in melee.',
      },
    ],
    phases: [
      { id: 'opening', name: 'Opening attacks', order: 'variable', sequence: [
        { mechanic: 'incinerate' }, { mechanic: 'vulcan-burst' }, { mechanic: 'eruption' },
        { mechanic: 'crimson-cyclone', note: 'One Ifrit charges at first.' },
      ] },
      { id: 'plumes', name: 'Plumes and a second charger', trigger: 'Ifrit begins using Radiant Plume', order: 'variable', sequence: [
        { mechanic: 'radiant-plume', note: 'Outer plumes precede the inner pattern.' }, { mechanic: 'sear' },
        { mechanic: 'eruption' }, { mechanic: 'crimson-cyclone', note: 'Watch for a second Ifrit.' },
      ] },
      { id: 'nails', name: 'Nail check', trigger: 'Four Infernal Nails appear', order: 'fixed', sequence: [
        { mechanic: 'infernal-nails' }, { mechanic: 'hellfire' },
      ] },
      { id: 'late', name: 'After Hellfire', trigger: 'Ifrit returns after Hellfire', order: 'variable', sequence: [
        { mechanic: 'radiant-plume' }, { mechanic: 'eruption' }, { mechanic: 'full-plume' },
        { mechanic: 'crimson-cyclone', note: 'The late pattern uses Ifrit and two copies.' },
      ] },
    ],
  }],
};

const party = staging(FULL_PARTY);

// The breath and instant bursts have no ground telegraph. Shaded ranges are illustrative.
const incinerate: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Incinerate hits in front of Ifrit' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, ...players(FULL_PARTY, party)],
  effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 36, tone: 'fire', resolve: 0 }],
  alt: 'The main tank faces Ifrit away. The other seven players stay out of his frontal breath.',
  note: 'Breath width and range are illustrative.',
};

const burstParty = {
  t1: [0, -15], t2: [-27, 1], h1: [-25, 24], h2: [25, 24],
  d1: [-12, 11], d2: [12, 11], d3: [-11, 34], d4: [11, 34],
} satisfies Record<string, Vec>;
const sear: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Sear deals minor damage close to Ifrit' }],
  entities: [{ kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 }, ...players(FULL_PARTY, burstParty)],
  effects: [{ kind: 'circle', at: 'boss', r: 20, tone: 'fire', resolve: 0 }],
  alt: 'Sear hits the tank and nearby melee players. Ranged players and healers can stand outside the burst.',
  note: 'Burst radius is illustrative.',
};
const vulcanBurst: DiagramDef = {
  ...sear,
  steps: [{ caption: 'Vulcan Burst pushes nearby players away' }],
  effects: [{ kind: 'knockback', at: 'boss', r: 21, tone: 'warn', resolve: 0 }],
  alt: 'Vulcan Burst immediately pushes players close to Ifrit away. Ranged players can stay outside its reach.',
};

// Charge start angles and line widths are schematic. The late pattern has three runners.
const chargers = [-30, 0, 30].map((angle) => ({
  start: polar(angle, 44),
  end: polar(angle + 180, 44),
}));
const chargeEntities: Entity[] = chargers.map(({ start, end }, i) => ({
  kind: 'boss', id: 'charge-' + i, facing: angleTo(start, end), size: 5,
  pos: Array.from({ length: 4 }, (_, step) => step > i ? end : start),
  steps: [0, i + 1],
}));
const flank = ring(8, 13, 0, [30, 8]);
const cyclone: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Crimson Cyclone starts at the rim' },
    { caption: 'Wait to the side as the left Ifrit charges' },
    { caption: 'Stay clear of the next charge' },
    { caption: 'Wait until the final charge passes' },
  ],
  entities: [...chargeEntities, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(
    ({ id }, i) => [id, [party[id]!, flank[i]!]],
  )))],
  effects: chargers.map(({ start, end }, i) => ({
    kind: 'line', from: start, dir: angleTo(start, end), width: 13, length: 88, resolve: i + 1, steps: [0, i + 1],
  })),
  alt: 'Ifrit and his copies charge from the rim one after another. Move to the side of the lines and stay clear until all charges finish.',
  note: 'Late pattern. Charge angles and widths are illustrative.',
  keyStep: 1,
};

const ifritAt: Vec = [0, -35];
const innerPositions = ring(8, 16);
const outerPositions = ring(8, 39, 180);
const plumes: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Radiant Plume lights up the outer ring' },
    { caption: 'Go inward while the outer plumes explode' },
    { caption: 'Move out when the middle lights up' },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: ifritAt, facing: 0 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(
      ({ id }, i) => [id, [party[id]!, innerPositions[i]!, outerPositions[i]!]],
    ))),
  ],
  // The game uses individual flame circles. The overlays show their combined footprints.
  effects: [
    { kind: 'donut', at: [0, 0], inner: 26, outer: 50, tone: 'fire', resolve: 1, steps: [0, 1] },
    { kind: 'circle', at: [0, 0], r: 26, tone: 'fire', resolve: 2, steps: [1, 2] },
  ],
  alt: 'Outer Radiant Plumes leave the middle clear. When Radiant Plume covers the middle, move back to the cleared outer floor.',
  note: 'Shading shows the combined Plume areas. Sizes are illustrative.',
  keyStep: 1,
};
const pocket: Vec = [0, -10];
const pocketPositions = cluster(8, pocket, 14);
const fullPlume: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Radiant Plume covers nearly the whole floor' }, { caption: 'Gather in the clear pocket behind Ifrit' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: ifritAt, facing: 0 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, [party[id]!, pocketPositions[i]!]]))),
  ],
  // A donut centered on the safe pocket simplifies the overlapping flame circles.
  effects: [
    { kind: 'donut', at: pocket, inner: 20, outer: 80, tone: 'fire', resolve: 1 },
    { kind: 'circle', at: pocket, r: 20, tone: 'safe' },
  ],
  alt: 'The late Radiant Plume leaves a small gap behind Ifrit. Move into that clear pocket before the floor erupts.',
  note: 'Safe pocket size is illustrative.',
  keyStep: 1,
};

const nailsAt = ring(4, 16);
const nails: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Four Infernal Nails appear' }, { caption: 'Destroy all four before Hellfire' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: ifritAt, facing: 0 },
    ...nailsAt.map((pos, i): Entity => ({ kind: 'add', id: 'nail-' + i, pos, label: 'Nail', size: 4 })),
    ...players(FULL_PARTY, {
      t1: [0, -46], t2: [[-37, 4], [-25, -8]], h1: [-33, 20], h2: [33, 20],
      d1: [[-24, -16], [-10, -15]], d2: [[24, -16], [10, -15]],
      d3: [[-18, 25], [-11, 16]], d4: [[18, 25], [11, 16]],
    }),
  ],
  // The four targets are shown at representative spacing around the middle.
  effects: nailsAt.map((at) => ({ kind: 'circle', at, r: 7, tone: 'warn', steps: [0, 0] })),
  alt: 'Four Infernal Nails appear around the middle. The party switches to them while the main tank keeps Ifrit’s breath pointed away.',
  note: 'Nail spacing is illustrative.',
  keyStep: 1,
};

// Two sample cracks show the dodge without fixing the number of targets.
const eruption: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Eruption opens cracks under players' }, { caption: 'Leave the cracked ground before it bursts' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [0, -15], t2: [-12, 14], h1: [-24, 27], h2: [24, 27],
      d1: [[-24, 9], [-33, -7]], d2: [12, 14], d3: [0, 29], d4: [[24, 9], [33, -7]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-24, 9], r: 8, tone: 'fire', resolve: 1 },
    { kind: 'circle', at: [24, 9], r: 8, tone: 'fire', resolve: 1 },
  ],
  alt: 'Eruption marks the ground under players with bright cracks. Move off the cracked patches before they erupt.',
  note: 'Two cracks shown. Target count and sizes vary.',
  keyStep: 1,
};

const hellfire = raidwide({
  caption: 'Hellfire still hits the party after all nails fall',
  alt: 'With all four nails destroyed, Hellfire deals heavy party-wide damage. Group for healing away from the tank.',
});

export const bowlOfEmbers = withVisuals(guide, {
  'infernal-nails': nails,
  hellfire: {
    ...hellfire,
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, -16], facing: 0 },
      ...players(FULL_PARTY, staging(FULL_PARTY, [0, -16])),
    ],
  },
  'full-plume': fullPlume,
  'crimson-cyclone': cyclone,
  'radiant-plume': plumes,
  eruption,
  incinerate,
  'vulcan-burst': vulcanBurst,
  sear,
});
