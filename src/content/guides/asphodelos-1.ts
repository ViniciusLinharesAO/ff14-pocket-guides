import { FULL_PARTY, players, raidwide, sideCleave, tankbuster } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import type { Guide, Mechanic } from '../types';
import { ACCESSED, wiki, xivapi } from './shared';

const P1N_SRC = wiki('Asphodelos:_The_First_Circle', 'P1N abilities, Intemperance rules, Shining Cells wedges.');
const P1S_SRC = wiki(
  'Asphodelos:_The_First_Circle_(Savage)',
  'P1S abilities, phase order, cube rules, pre-assigned positions convention, Lethe enrage.',
);

// ─────────────────────────── Shared shapes ───────────────────────────

const heavyHand = tankbuster({
  caption: 'Single-target hit on the main tank. Mitigate.',
  alt: 'Single-target tankbuster on the main tank; the rest of the party is unaffected.',
});

const warders = raidwide({ caption: 'Unavoidable raid-wide damage. Mitigate and heal.' });

/** Shining Cells floor: alternating wedges, inner ring opposite colour. */
const cells: DiagramDef['arena'] = {
  shape: 'circle',
  wedges: { colors: ['red', 'blue', 'red', 'blue', 'red', 'blue', 'red', 'blue'], inner: 22 },
};

const aetherchain: DiagramDef = {
  arena: cells,
  steps: [
    { caption: 'Orbs around the boss show the colour that will explode', duration: 2000 },
    { caption: 'Stand in a wedge of the other colour', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'orb1', pos: [10, -4], size: 2.4 },
    { kind: 'add', id: 'orb2', pos: [-10, 4], size: 2.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], polar45(45, 35)],
      t2: [[0, 14], polar45(225, 35)],
      h1: [[-14, 0], polar45(135, 35)],
      h2: [[14, 0], polar45(315, 35)],
      d1: [[10, -10], polar45(0, 12)],
      d2: [[-10, 10], polar45(180, 12)],
      d3: [[-10, -10], polar45(90, 12)],
      d4: [[10, 10], polar45(270, 12)],
    }),
  ],
  // Orbs are red: outer red wedges (0,2,4,6) and inner red wedges (1,3,5,7) explode.
  effects: [
    { kind: 'wedge', indices: [0, 2, 4, 6], ring: 'outer', resolve: 1, tone: 'fire' },
    { kind: 'wedge', indices: [1, 3, 5, 7], ring: 'inner', resolve: 1, tone: 'fire' },
  ],
  alt: 'Shining Cells floor with alternating red and blue wedges; inner wedges are the opposite colour of outer ones. Red orbs mean red wedges explode, so everyone stands on blue.',
  keyStep: 1,
};

function polar45(deg: number, r: number): Vec {
  const a = (deg * Math.PI) / 180;
  return [Math.sin(a) * r, -Math.cos(a) * r];
}

// ─────────────────────────── P1N ───────────────────────────

const p1nFlail = sideCleave({
  dangerDir: 90,
  captions: ['Flail spins in one hand', 'Move to the half that is not hit'],
  alt: 'Gaoler\'s Flail hits one entire half of the arena. Everyone moves to the other half.',
});

const pitiless: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Line marker follows a random player', duration: 1900 },
    { caption: 'Target hugs the boss; others leave the line', duration: 2100 },
    { caption: 'Knockback, then the target gets a stack marker', duration: 2200 },
    { caption: 'Everyone stacks on them', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: [180, 180] },
    ...players(FULL_PARTY, {
      t1: [[0, -22], [0, -22]],
      t2: [[-12, 8], [-14, 4], [-14, 4], [-3, 20]],
      h1: [[-16, 18], [-18, 14], [-18, 14], [-4, 25]],
      h2: [[16, 18], [18, 14], [18, 14], [4, 25]],
      d1: [[2, 10], [0, -2], [0, 22], [0, 22]],
      d2: [[12, 8], [14, 4], [14, 4], [3, 20]],
      d3: [[-6, 24], [-12, 22], [-12, 22], [-3, 26]],
      d4: [[8, 24], [12, 22], [12, 22], [5, 21]],
    }),
  ],
  effects: [
    { kind: 'line', from: 'boss', dir: 'd1', width: 9, length: 70, steps: [0, 2], resolve: 2 },
    { kind: 'marker', marker: 'stack', on: 'd1', steps: [2, 3], resolve: 3, r: 7 },
  ],
  alt: 'Pitiless Flail aims a line at one player and knocks them back. The target stands close to the boss so they are not pushed far; everyone else leaves the line, then stacks on the target.',
  keyStep: 1,
};

const p1nIntemperance: DiagramDef = {
  arena: { shape: 'square', grid: true },
  steps: [
    { caption: 'Hot Spell (red) or Cold Spell (blue) on each player', duration: 2200 },
    { caption: 'Stand under crystals of the opposite colour', duration: 2400 },
    { caption: 'Your debuff flips: switch to the other colour', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], size: 5 },
    ...players(FULL_PARTY, {
      t1: [[-6, -6], [-33, -33], [-33, 33]],
      d1: [[6, -6], [-28, -36], [-28, 36]],
      h1: [[-6, 6], [33, 33], [33, -33]],
      d2: [[6, 6], [28, 36], [28, -36]],
    }),
  ],
  effects: [
    { kind: 'cell', cell: [0, 0], tone: 'ice', steps: [1, 1], resolve: 1 },
    { kind: 'cell', cell: [2, 2], tone: 'fire', steps: [1, 1], resolve: 1 },
    { kind: 'cell', cell: [0, 2], tone: 'fire', steps: [2, 2], resolve: 2 },
    { kind: 'cell', cell: [2, 0], tone: 'ice', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Arena splits into a grid. Red-debuff players stand where the ice crystal breaks, blue-debuff players where the fire crystal breaks. Debuffs flip after each hit, so players swap to the other colour. Never stand on the purple lines.',
  keyStep: 1,
};

const p1nMechanics: Mechanic[] = [
  {
    id: 'heavy-hand',
    name: 'Heavy Hand',
    tell: 'Cast on the main tank.',
    categories: ['tankbuster'],
    severity: 'high',
    action: 'Tank: mitigate. Everyone else: nothing to do.',
    roles: { tank: 'Use a defensive cooldown.', healer: 'Shield/heal the tank.' },
    diagram: heavyHand,
    summary: true,
  },
  {
    id: 'warders-wrath',
    name: "Warder's Wrath",
    tell: 'Slow cast.',
    categories: ['raidwide'],
    severity: 'moderate',
    action: 'Heal through heavy raid-wide damage.',
    roles: { healer: 'Shield before it lands.' },
    diagram: warders,
    summary: true,
    uncertain: "The Normal wiki page spells it Warden's Wrath; game data has Warder's Wrath.",
  },
  {
    id: 'gaolers-flail',
    name: "Gaoler's Flail",
    tell: 'He spins the flail in his left or right hand.',
    categories: ['cleave'],
    severity: 'high',
    action: 'Move to the half of the arena that is not hit.',
    consequence: 'Heavy damage to anyone on the struck half.',
    details: [
      'The cleave covers the entire left or right half relative to where he faces.',
      'Later he uses it without a cast bar during Intemperate Torment and Aetherchain — watch his hands.',
    ],
    diagram: p1nFlail,
    summary: true,
    uncertain:
      'The wiki says the opposite half from the spinning hand is hit but also says to move away from the spinning side. Verify which side is safe in footage before approval; the diagram shows a generic half-cleave.',
  },
  {
    id: 'pitiless-flail',
    name: 'Pitiless Flail',
    tell: 'Line AoE that tracks one random player.',
    categories: ['line', 'knockback', 'stack'],
    severity: 'high',
    action: 'Targeted: hug the boss (or use knockback immunity). Others: leave the line, then stack on the target.',
    consequence: 'Players in the line are knocked back too.',
    diagram: pitiless,
    summary: true,
  },
  {
    id: 'intemperance',
    name: 'Intemperance',
    tell: 'Everyone gets Hot Spell (red) or Cold Spell (blue); the floor splits into quarters with three crystals above each.',
    categories: ['debuff', 'arena'],
    severity: 'lethal',
    action: 'Stand where the crystal of the OPPOSITE colour to your debuff breaks. Never stand on the purple cross.',
    consequence: 'Same-colour hit deals extra damage; the purple cross is instant death.',
    details: [
      'Intemperate Torment breaks the bottom crystal of each quarter three times.',
      'After each hit your debuff flips to the element you were just hit by, so you alternate colours.',
      'Some quarters have mixed stacks, so you may not need to move.',
      'After the first Intemperance, a no-cast Gaoler\'s Flail also makes half the arena unsafe — pick the safe side first, then the right colour.',
    ],
    diagram: p1nIntemperance,
    summary: true,
    uncertain: 'The Normal wiki names the cast "Intemperate Torrent"; game data only lists Intemperate Torment.',
  },
  {
    id: 'shining-cells',
    name: 'Shining Cells',
    tell: 'Arena shrinks and the floor becomes red and blue wedges.',
    categories: ['raidwide', 'arena'],
    severity: 'moderate',
    action: 'Heal through the hit; get ready to read wedge colours.',
    summary: true,
  },
  {
    id: 'aetherchain',
    name: 'Aetherchain',
    tell: 'Coloured orbs circle the boss.',
    categories: ['aoe', 'arena'],
    severity: 'high',
    action: 'Stand in a wedge of the colour the orbs are NOT.',
    diagram: aetherchain,
    summary: true,
  },
  {
    id: 'aetherflail',
    name: 'Aetherflail',
    tell: 'Orbs circle the boss while he whirls the flail toward one half.',
    categories: ['cleave', 'aoe', 'arena'],
    severity: 'high',
    action: 'Find an opposite-colour wedge on the half the flail does not hit.',
    summary: true,
  },
  {
    id: 'slam-shut',
    name: 'Slam Shut',
    tell: 'Ends the Shining Cells phase.',
    categories: ['raidwide'],
    severity: 'moderate',
    action: 'Heal through the hit.',
    summary: false,
  },
];

export const p1n: Guide = {
  dutyId: 'asphodelos-1',
  difficulty: 'normal',
  encounters: [
    {
      id: 'erichthonios',
      name: 'Erichthonios',
      subtitle: 'Warder of the Condemned',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Watch his hands for the half-arena flail, read colours for Intemperance and Shining Cells, and stack after Pitiless Flail.',
      mechanics: p1nMechanics,
      phases: [
        {
          id: 'p1n-opening',
          name: 'Opening',
          order: 'variable',
          sequence: [
            { mechanic: 'heavy-hand' },
            { mechanic: 'warders-wrath' },
            { mechanic: 'gaolers-flail' },
            { mechanic: 'pitiless-flail' },
          ],
        },
        {
          id: 'p1n-intemperance',
          name: 'Intemperance',
          order: 'fixed',
          sequence: [
            { mechanic: 'intemperance' },
            { note: 'Intemperate Torment breaks crystals three times; move to the opposite colour each time.' },
            { mechanic: 'gaolers-flail', note: 'After the first Intemperance, a no-cast flail also hits half the arena.' },
          ],
        },
        {
          id: 'p1n-cells',
          name: 'Shining Cells',
          order: 'fixed',
          sequence: [
            { mechanic: 'shining-cells' },
            { mechanic: 'aetherchain' },
            { mechanic: 'aetherflail', note: 'After two Aetherchains: flail half + wedge colours at once.' },
            { mechanic: 'slam-shut' },
          ],
        },
      ],
    },
  ],
  sources: [P1N_SRC, xivapi],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    notes: "Detailed order is partial: the wiki gives phase contents but not a complete cast timeline. Gaoler's Flail safe side needs footage verification.",
  },
};

// ─────────────────────────── P1S ───────────────────────────

/** Pre-assigned positions convention: tanks/melee cardinals, healers/ranged intercardinals. */
const CARD = 13;
const INTER = 38;
const assigned: Record<string, Vec> = {
  t1: [0, -CARD],
  d1: [CARD, 0],
  t2: [0, CARD],
  d2: [-CARD, 0],
  h1: polar45(315, INTER),
  d3: polar45(45, INTER),
  h2: polar45(225, INTER),
  d4: polar45(135, INTER),
};

const shackles: DiagramDef = {
  arena: { shape: 'square' },
  steps: [
    { caption: 'Red (Loneliness) and purple (Companionship) chains on two players', duration: 2200 },
    { caption: 'Red → far corner. Purple → cardinal by the boss. Others fill the rest', duration: 2600 },
    { caption: 'Red hits the 3 farthest; purple hits the 3 closest', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], size: 6 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], assigned.t1!],
      d1: [[12, -10], assigned.d1!],
      t2: [[0, 16], assigned.t2!],
      d2: [[-12, -10], assigned.d2!],
      h1: [[-10, 12], assigned.h1!],
      d3: [[10, 12], assigned.d3!],
      h2: [[-16, 2], assigned.h2!],
      d4: [[16, 2], assigned.d4!],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd3', steps: [0, 1] },
    { kind: 'marker', marker: 'proximity', on: 'd1', steps: [0, 1], r: 4 },
    { kind: 'circle', at: 'h1', r: 14, tone: 'fire', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: 'h2', r: 14, tone: 'fire', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: 'd4', r: 14, tone: 'fire', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: 't1', r: 7, tone: 'poison', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: 't2', r: 7, tone: 'poison', steps: [2, 2], resolve: 2 },
    { kind: 'circle', at: 'd2', r: 7, tone: 'poison', steps: [2, 2], resolve: 2 },
  ],
  alt: 'The red-chained player goes to a far corner and the purple-chained player to a cardinal next to the boss. Everyone else fills the remaining corners and cardinals. Red hits the three farthest players with big circles; purple hits the three closest with small circles; nobody is hit by both.',
  keyStep: 1,
};

const flailBallChakram: DiagramDef = {
  arena: { shape: 'square' },
  steps: [
    { caption: 'Spike ball first: get out', duration: 2200 },
    { caption: 'Chakram next: get in', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], size: 6 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => {
          const a = i * 45;
          return [m.id, [polar45(a, 18), polar45(a, 9)]];
        }),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: 'boss', r: 13, steps: [0, 0], resolve: 0 },
    { kind: 'donut', at: 'boss', inner: 11, outer: 80, steps: [1, 1], resolve: 1 },
  ],
  alt: 'Spike ball is a point-blank circle slightly larger than the boss: stand just outside it. Chakram is a donut starting outside his hitbox: move in close.',
  keyStep: 0,
};

const intemperanceS: DiagramDef = {
  arena: { shape: 'square', grid: true },
  steps: [
    { caption: 'Every outer square needs one player when the first crystal breaks', duration: 2600 },
    { caption: 'Second crystal: east/west are poison, north fire, south ice', duration: 2600 },
    { caption: 'Every outer square occupied again for the third crystal', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], size: 4.5 },
    ...players(FULL_PARTY, {
      t1: [[0, -33], [0, -33], [0, -33]],
      d1: [[33, 0], [8, 0], [33, 0]],
      t2: [[0, 33], [0, 33], [0, 33]],
      d2: [[-33, 0], [-8, 0], [-33, 0]],
      h1: [[-33, -33], [-4, -28], [-33, -33]],
      d3: [[33, -33], [4, -28], [33, -33]],
      h2: [[-33, 33], [-4, 28], [-33, 33]],
      d4: [[33, 33], [4, 28], [33, 33]],
    }),
  ],
  effects: [],
  custom: {
    id: 'p1s-intemperance',
    params: {
      direction: 'top-down',
      breakSteps: [0, 1, 2],
      stacks: {
        '1,0': ['fire', 'fire', 'ice'],
        '1,2': ['ice', 'ice', 'fire'],
        '0,1': ['ice', 'poison', 'ice'],
        '2,1': ['fire', 'poison', 'fire'],
      },
    },
  },
  alt: 'Example cube: three crystals above each outer square break top to bottom. All outer squares must be occupied for the first and third break, and north and south for the second. East and west have poison as their second crystal, so those players step toward the middle. Corner crystals are omitted because their colours are not documented in the source.',
  keyStep: 0,
};

const p1sMechanics: Mechanic[] = [
  { ...p1nMechanics[0]!, roles: { tank: 'Mitigate; tank swap as your group plans.', healer: 'Shield/heal the tank.' } },
  { ...p1nMechanics[1]!, uncertain: undefined },
  {
    id: 'aetherial-shackles',
    name: 'Aetherial Shackles',
    tell: 'Two players get chains: red Shackles of Loneliness and purple Shackles of Companionship.',
    categories: ['debuff', 'proximity', 'spread'],
    severity: 'lethal',
    action: 'Red goes to a far corner, purple to a cardinal next to the boss; everyone else takes the remaining spots.',
    consequence: 'Red hits the 3 farthest, purple the 3 closest. Anyone hit by both takes massive damage.',
    details: ["Warder's Wrath is cast right after the chains appear, before you spread — heal it first."],
    diagram: shackles,
    summary: true,
  },
  {
    id: 'gaolers-flail-s',
    name: "Gaoler's Flail",
    tell: 'He throws out two flails and swings them in the same order: spike ball + chakram, or two hooks.',
    categories: ['aoe', 'donut', 'cleave'],
    severity: 'high',
    action: 'Spike ball: get out. Chakram: get in. Hook: go to the side it does not cover.',
    details: [
      'Spike ball: point-blank AoE slightly larger than his hitbox.',
      'Chakram: donut starting just outside his hitbox.',
      'Two hooks resolve one after another; follow the order he threw them.',
    ],
    diagram: flailBallChakram,
    summary: true,
    uncertain:
      'Exact hook coverage differs between sources (half arena vs everything except a 90° wedge). Not drawn until verified.',
  },
  {
    id: 'pitiless-flails',
    name: 'Pitiless Flail of Grace / Purgation',
    tell: 'Tankbuster with knockback on the main tank.',
    categories: ['tankbuster', 'knockback', 'stack', 'proximity'],
    severity: 'lethal',
    action: 'Tanks swap right after the knockback. Grace: party shares the follow-up on the tank. Purgation: get away from the tank.',
    consequence: 'The hit tank gets a magic vulnerability debuff; taking the second hit can kill.',
    roles: {
      tank: 'Swap immediately after the knockback.',
      dps: 'Grace → stack with the tank. Purgation → move away from the tank.',
      healer: 'Grace → stack with the tank. Purgation → move away from the tank.',
    },
    summary: true,
    uncertain: 'The source does not name the Grace follow-up or its exact shape.',
  },
  {
    id: 'intemperance-s',
    name: 'Intemperate Torment',
    tell: 'Floor becomes a 3×3 grid with three fire, ice or poison crystals above each outer square. His hand glows high (top breaks first) or low (bottom first).',
    categories: ['debuff', 'arena'],
    severity: 'lethal',
    action:
      'Occupy every outer square for the 1st and 3rd crystal; north and south must be occupied for the 2nd. Take the opposite element to your debuff and avoid poison.',
    consequence: 'Empty squares at the wrong time deal massive raid damage. The purple cross and poison crystals hurt heavily.',
    details: [
      'The 1st and 3rd crystals are always fire or ice. The 2nd is poison on east/west, fire on north, ice on south.',
      'If your square\'s top and bottom match, run to north or south for the opposite debuff in between; otherwise wait in the middle.',
      "Warder's Wrath follows the 1st and 2nd crystal in the first set. The second set adds spike ball + chakram flails instead.",
    ],
    diagram: intemperanceS,
    summary: true,
  },
  {
    id: 'shining-cells-s',
    name: 'Shining Cells',
    tell: 'Arena shrinks; red and blue wedges appear.',
    categories: ['raidwide', 'arena'],
    severity: 'moderate',
    action: 'Heal through; read the wedges.',
    summary: false,
  },
  {
    id: 'aetherflail-s',
    name: 'Aetherflail',
    tell: 'Coloured orbs circle the boss while he telegraphs two flails back to back (second is always a hook).',
    categories: ['aoe', 'cleave', 'arena'],
    severity: 'lethal',
    action: 'Find the one wedge that is safe for both the orb colour and both flails.',
    details: [
      'Spike ball hits all inner wedges; chakram hits all outer wedges.',
      'The hook leaves wedges on the side opposite it safe.',
    ],
    diagram: aetherchain,
    summary: true,
  },
  {
    id: 'shackles-of-time',
    name: 'Shackles of Time',
    tell: 'One player is wrapped in purple chains.',
    categories: ['debuff', 'arena'],
    severity: 'high',
    action: 'Debuffed player stands on one colour; everyone else on the other.',
    consequence: 'After the next tankbuster, every wedge of the debuffed player\'s colour explodes.',
    summary: true,
  },
  {
    id: 'fourfold-shackles',
    name: 'Fourfold Shackles',
    tell: 'Every player gets red or purple chains with 3, 8, 13 or 18 second timers.',
    categories: ['debuff', 'proximity'],
    severity: 'lethal',
    action: 'Go to your pre-assigned corner or cardinal for your timer and stay put.',
    consequence: 'Red hits the three farthest, purple the three closest; double hits are massive.',
    details: ['Assign a position per timer before the pull (wiki convention).'],
    summary: true,
  },
  {
    id: 'lethe',
    name: 'Lethe',
    tell: 'Around 10 minutes in.',
    categories: ['enrage'],
    severity: 'lethal',
    action: 'Enrage — the boss must die before this.',
    summary: false,
  },
  { ...p1nMechanics[8]!, id: 'slam-shut-s' },
];

export const p1s: Guide = {
  dutyId: 'asphodelos-1',
  difficulty: 'savage',
  strategies: [
    {
      id: 'wiki-positions',
      name: 'Cardinals & corners',
      description:
        'Tanks and melee on the cardinals just outside the hitbox; healers and ranged on the intercardinal corners. Used for Shackles spreads and cube start squares.',
      convention: true,
    },
  ],
  defaultStrategy: 'wiki-positions',
  encounters: [
    {
      id: 'erichthonios-s',
      name: 'Erichthonios',
      subtitle: 'Savage',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview:
        'Fixed positions solve most of this fight: tanks/melee on cardinals, healers/ranged on corners. Watch the flail order and cube crystal colours.',
      mechanics: p1sMechanics,
      phases: [
        {
          id: 'p1s-1',
          name: 'Phase 1',
          order: 'fixed',
          sequence: [
            { mechanic: 'heavy-hand' },
            { mechanic: 'warders-wrath' },
            { mechanic: 'aetherial-shackles' },
            { mechanic: 'gaolers-flail-s' },
            { mechanic: 'pitiless-flails' },
          ],
        },
        {
          id: 'p1s-2',
          name: 'Phase 2',
          order: 'fixed',
          sequence: [
            { mechanic: 'intemperance-s', note: "Warder's Wrath after the 1st and 2nd crystal." },
            { mechanic: 'shining-cells-s' },
            { mechanic: 'aetherflail-s' },
            { mechanic: 'shackles-of-time' },
            { mechanic: 'slam-shut-s' },
            { mechanic: 'fourfold-shackles' },
          ],
        },
        {
          id: 'p1s-3',
          name: 'Phase 3',
          order: 'fixed',
          sequence: [
            { mechanic: 'intemperance-s', note: 'Second cube: flails start after the 2nd crystal; return to your square for the last.' },
            { mechanic: 'shining-cells-s' },
            {
              note: 'Opens with either Pitiless Flails + Shackles of Time, or Aetherial Shackles on the wedges (red player and three others outer, purple and three others inner).',
            },
            { mechanic: 'aetherflail-s', note: "Repeats with Warder's Wrath until enrage." },
            { mechanic: 'lethe' },
          ],
        },
      ],
    },
  ],
  sources: [P1S_SRC, xivapi],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    notes:
      'Cube diagram uses an illustrative crystal layout consistent with the stated rules, not a specific pull. Hook coverage and the Grace follow-up name need verification.',
  },
};
