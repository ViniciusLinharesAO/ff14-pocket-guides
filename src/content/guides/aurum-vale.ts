import { frontalCone, inOrOut, LIGHT_PARTY, linesPattern, lineAt, players, tankbuster } from '../../diagram/templates';
import type { DiagramDef } from '../../diagram/types';
import type { Guide } from '../types';
import { ACCESSED, wiki, withVisuals, xivapi } from './shared';

const party = LIGHT_PARTY;

const fruitCleanse: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Gold Rush: Gold Lung stacks on everyone', duration: 1800 },
    { caption: 'At 2 stacks, walk to a Morbol Fruit at the edge', duration: 2400 },
    { caption: 'Eat it to clear the stacks, then return', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 0 },
    { kind: 'add', id: 'fruit1', pos: [-40, 12], label: 'Fruit', size: 3.2 },
    { kind: 'add', id: 'fruit2', pos: [40, 12], label: 'Fruit', size: 3.2 },
    ...players(party, {
      t1: [[0, -18]],
      h1: [[0, 18], [0, 18], [0, 18]],
      d1: [[-10, 8], [-36, 12], [-12, 8]],
      d2: [[10, 8], [10, 8], [10, 8]],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'warn', steps: [0, 0], resolve: 0 },
    { kind: 'circle', at: 'fruit1', r: 6, tone: 'safe', steps: [1, 2] },
    { kind: 'arrow', from: [-12, 8], to: [-34, 12], steps: [1, 1] },
  ],
  alt: 'Locksmith in the centre; Morbol Fruits grow along the arena sides. A DPS with Gold Lung walks to a fruit, eats it and returns.',
  keyStep: 1,
};

const goldDust: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Circle appears under a player', duration: 1700 },
    { caption: 'Step out before it lands', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 0 },
    ...players(party, {
      t1: [[0, -18]],
      h1: [[0, 20], [0, 20]],
      d1: [[-12, 10], [-12, 10]],
      d2: [[14, 8], [26, 16]],
    }),
  ],
  effects: [{ kind: 'circle', at: [14, 8], r: 8, resolve: 1 }],
  alt: 'A circular AoE appears under one player, who steps out of it before it resolves.',
  keyStep: 1,
};

const swipe = frontalCone({
  party,
  angle: 100,
  r: 34,
  captions: ['Mace held in one hand: frontal cone', 'Non-tanks stay out of the front'],
  alt: 'Coincounter swipes a large cone in front of him. Only the tank stays in front; everyone else stands to the sides or behind.',
});

const swing = inOrOut({
  shape: 'circle',
  r: 22,
  party,
  captions: ['Mace held in two hands: big circle', 'Everyone gets away from the boss'],
  alt: 'Coincounter swings a large circular AoE around himself. Everyone, tank included, moves out.',
});

const beholder: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Eye of the Beholder: wide AoE around the boss', duration: 1800 },
    { caption: 'Safe: right next to him or behind him', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -4], facing: 0 },
    ...players(party, {
      t1: [[0, -24], [0, -13]],
      h1: [[0, 26], [0, 12]],
      d1: [[-22, 4], [-7, 8]],
      d2: [[22, 4], [7, 8]],
    }),
  ],
  effects: [
    { kind: 'donut', at: 'boss', inner: 10, outer: 60, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 180, angle: 60, r: 45, tone: 'safe' },
  ],
  alt: 'A wide donut-like AoE around Coincounter with safe spots close to him and behind him.',
  keyStep: 1,
};

const badBreath = frontalCone({
  party,
  angle: 90,
  r: 36,
  captions: ['Bad Breath: frontal cone with many debuffs', 'Only the tank in front'],
  alt: "Miser's Mistress breathes a frontal cone. Only the tank stays in front.",
});

const seedlings: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Half HP: five strange Morbol Fruits spawn', duration: 2000 },
    { caption: 'Destroy them before they hatch', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -8], facing: 0 },
    ...[0, 72, 144, 216, 288].map(
      (a, i): DiagramDef['entities'][number] => ({
        kind: 'add',
        id: `fruit${i}`,
        pos: [Math.sin((a * Math.PI) / 180) * 30, -Math.cos((a * Math.PI) / 180) * 30 + 4],
        size: 3,
        steps: [0, 1],
      }),
    ),
    ...players(party, {
      t1: [[0, -20]],
      h1: [[0, 18], [0, 18]],
      d1: [[-8, 10], [-24, 18]],
      d2: [[8, 10], [24, 18]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'fruit0', r: 5, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'fruit1', r: 5, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'fruit2', r: 5, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'fruit3', r: 5, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'fruit4', r: 5, tone: 'warn', steps: [0, 1] },
  ],
  alt: 'Five strange Morbol Fruits spawn around the arena at half HP; DPS switch to destroy them.',
  keyStep: 1,
};

const base: Guide = {
  dutyId: 'aurum-vale',
  difficulty: 'normal',
  encounters: [
    {
      id: 'locksmith',
      name: 'Locksmith',
      subtitle: 'Boss 1 · giant ochu',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Gold Lung stacks are the whole fight: eat Morbol Fruits along the sides to clear them. Esuna does not work.',
      mechanics: [
        {
          id: 'gold-rush',
          name: 'Gold Rush',
          tell: 'Instant. Everyone gains a stack of Gold Lung (damage over time).',
          categories: ['debuff', 'cleanse'],
          severity: 'high',
          action: 'At 2 stacks of Gold Lung, walk to a Morbol Fruit at the arena edge and eat it.',
          consequence: 'Stacks keep ticking harder; letting them build can kill you.',
          roles: {
            tank: 'Keep Locksmith away from the fruits; stun if someone is interrupted while eating.',
            healer: 'Esuna does not remove Gold Lung — remind the party to eat fruit.',
          },
          details: [
            'Eating a fruit gives Morbid Meal, which blocks eating another fruit for 20 seconds.',
            'Fruits regrow over time, so stagger who eats when.',
          ],
          diagram: fruitCleanse,
          summary: true,
        },
        {
          id: 'gold-dust',
          name: 'Gold Dust',
          tell: 'Orange circle under a random player.',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Step out of the circle under you.',
          diagram: goldDust,
          summary: true,
        },
        {
          id: 'hundred-lashings',
          name: 'Hundred Lashings',
          tell: 'Melee attack on the current target.',
          categories: ['tankbuster'],
          severity: 'low',
          action: 'Tank: expect a moderate-to-heavy hit. Healers keep the tank topped.',
          summary: false,
          uncertain: 'Source gives damage but not the exact hit shape.',
        },
      ],
      phases: [
        {
          id: 'locksmith-loop',
          name: 'Ability rotation',
          order: 'variable',
          sequence: [
            { mechanic: 'gold-rush', note: 'Repeats through the fight.' },
            { mechanic: 'gold-dust' },
            { mechanic: 'hundred-lashings' },
          ],
        },
      ],
    },
    {
      id: 'coincounter',
      name: 'Coincounter',
      subtitle: 'Boss 2 · giant cyclops',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Read the mace: one hand = cone in front, two hands = circle around him. Stuns interrupt his big casts.',
      mechanics: [
        {
          id: '100-tonze-swipe',
          name: '100-tonze Swipe',
          tell: 'Mace held in one hand.',
          categories: ['cone'],
          severity: 'high',
          action: 'Get out of his front. Only the tank faces him.',
          roles: { tank: 'Keep him facing away from the party. Stun can interrupt the cast.' },
          diagram: swipe,
          summary: true,
        },
        {
          id: '100-tonze-swing',
          name: '100-tonze Swing',
          tell: 'Mace held in two hands.',
          categories: ['aoe'],
          severity: 'high',
          action: 'Everyone, tank included, run out of the circle around him.',
          consequence: 'Very large damage.',
          roles: { tank: 'Step out too, or stun to interrupt.' },
          diagram: swing,
          summary: true,
        },
        {
          id: 'eye-of-the-beholder',
          name: 'Eye of the Beholder',
          tell: 'Wide AoE around the boss with gaps close in and behind him.',
          categories: ['donut', 'debuff'],
          severity: 'moderate',
          action: 'Hug the boss or stand behind him.',
          consequence: 'Damage plus Electrocution (damage over time).',
          roles: { tank: 'Stun can interrupt the cast.' },
          diagram: beholder,
          summary: true,
          uncertain: 'Exact width of the gap behind him is approximated in the diagram.',
        },
        {
          id: 'glower',
          name: 'Glower',
          tell: 'Rectangular laser aimed at a random player.',
          categories: ['line', 'debuff'],
          severity: 'moderate',
          action: 'Sidestep the line.',
          consequence: 'Damage and Paralysis.',
          summary: true,
        },
        {
          id: '10-tonze-swipe',
          name: '10-tonze Swipe',
          tell: 'Instant frontal attack.',
          categories: ['cone'],
          severity: 'low',
          action: 'Non-tanks stay out of the front.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'coincounter-loop',
          name: 'Ability rotation',
          order: 'variable',
          sequence: [
            { mechanic: '100-tonze-swipe' },
            { mechanic: '100-tonze-swing' },
            { mechanic: 'eye-of-the-beholder' },
            { mechanic: 'glower' },
            { mechanic: '10-tonze-swipe' },
            { note: 'Stuns interrupt 100-tonze Swipe, 100-tonze Swing and Eye of the Beholder.' },
          ],
        },
      ],
    },
    {
      id: 'misers-mistress',
      name: "Miser's Mistress",
      subtitle: 'Boss 3 · morbol',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Stay out of her front, clear Burrs with fruit, and destroy the fruits that spawn at half HP.',
      mechanics: [
        {
          id: 'bad-breath',
          name: 'Bad Breath',
          tell: 'Frontal cone from the morbol.',
          categories: ['cone', 'debuff'],
          severity: 'high',
          action: 'Stay out of her front. Only the tank takes it.',
          consequence: 'Paralysis, Silence, Poison, Blind, Slow, Heavy and more. A silenced healer cannot Esuna.',
          roles: {
            tank: 'Face her away from the party.',
            healer: 'Stay well outside the cone. A Morbol Fruit clears everything at once.',
          },
          diagram: badBreath,
          summary: true,
        },
        {
          id: 'strange-fruits',
          name: 'Strange Morbol Fruits',
          tell: 'At half HP, five fruits spawn around the arena.',
          categories: ['adds'],
          severity: 'high',
          action: 'Destroy all five fruits immediately.',
          consequence: 'Fruits that hatch become Morbol Seedlings that add Burrs on every hit.',
          roles: { dps: 'Switch targets at once. A Limit Break is fine if needed.' },
          diagram: seedlings,
          summary: true,
        },
        {
          id: 'burr-burrow',
          name: 'Burr Burrow',
          tell: 'Damage that scales with your Burrs stacks.',
          categories: ['debuff', 'cleanse'],
          severity: 'high',
          action: 'Eat a Morbol Fruit at 2–3 stacks of Burrs.',
          details: ['Esuna does not remove Burrs.', 'Hooked Burrs adds one stack to a random player.'],
          summary: true,
        },
        {
          id: 'vine-probe',
          name: 'Vine Probe',
          tell: 'Frontal column attack.',
          categories: ['line'],
          severity: 'moderate',
          action: 'Non-tanks stay out of the front.',
          summary: false,
        },
        {
          id: 'hooked-burrs',
          name: 'Hooked Burrs',
          tell: 'Small hit on a random player.',
          categories: ['debuff'],
          severity: 'low',
          action: 'Adds a Burrs stack. Track it for Burr Burrow.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'mistress-p1',
          name: 'Until half HP',
          order: 'variable',
          sequence: [{ mechanic: 'bad-breath' }, { mechanic: 'vine-probe' }, { mechanic: 'hooked-burrs' }, { mechanic: 'burr-burrow' }],
        },
        {
          id: 'mistress-p2',
          name: 'From half HP',
          trigger: 'At 50% HP',
          order: 'variable',
          sequence: [{ mechanic: 'strange-fruits' }, { note: 'Previous abilities continue.' }],
        },
      ],
    },
  ],
  sources: [
    wiki('The_Aurum_Vale', 'Boss names, all abilities, Gold Lung / Burrs / Morbol Fruit rules, add spawns.'),
    wiki('Duty_Roulette', 'Leveling roulette membership.'),
    xivapi,
  ],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    notes:
      'Single community source plus game-data names. Patch 7.4 changed this dungeon (Duty Support); confirm abilities against current footage before approval.',
  },
};

/** A player with stacks walks to a Morbol Fruit at the edge and eats it. */
const fruitWalk = (captions: [string, string], alt: string): DiagramDef => ({
  arena: { shape: 'circle' },
  steps: [
    { caption: captions[0], duration: 2000 },
    { caption: captions[1], duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -6], facing: 0 },
    { kind: 'add', id: 'fruit', pos: [-40, 12], label: 'Fruit', size: 3.2 },
    ...players(party, {
      t1: [[0, -18]],
      h1: [[0, 18], [0, 18]],
      d1: [[-10, 8], [-34, 12]],
      d2: [[10, 8], [10, 8]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 0] },
    { kind: 'circle', at: 'fruit', r: 6, tone: 'safe' },
    { kind: 'arrow', from: [-12, 8], to: [-32, 12], steps: [0, 0] },
  ],
  alt,
  keyStep: 1,
});

export const aurumVale = withVisuals(base, {
  'hundred-lashings': tankbuster({
    party,
    caption: 'Hundred Lashings lands on the tank.',
    alt: 'Locksmith hits the tank in melee; the rest of the party is unaffected.',
  }),
  glower: lineAt({
    party,
    target: 'd2',
    captions: ['Glower: laser aimed at a random player', 'Sidestep out of the line'],
    alt: 'A rectangular laser fires from Coincounter toward one player, who steps sideways out of it.',
  }),
  '10-tonze-swipe': frontalCone({
    party,
    angle: 90,
    r: 26,
    captions: ['10-tonze Swipe: instant hit in front', 'Non-tanks stay out of the front'],
    alt: 'An instant frontal attack; only the tank stands in front.',
  }),
  'burr-burrow': fruitWalk(
    ['Burr Burrow hurts more per Burrs stack', 'At 2–3 stacks, eat a Morbol Fruit'],
    'A player with several Burrs stacks walks to a Morbol Fruit at the edge to clear them.',
  ),
  'vine-probe': linesPattern({
    party,
    lines: [{ from: [0, 0], dir: 0, width: 11, length: 46 }],
    captions: ['Vine Probe: column in front of her', 'Only the tank stands in it'],
    alt: "Miser's Mistress hits a straight column in front of her; everyone except the tank stays out of it.",
  }),
  'hooked-burrs': {
    arena: { shape: 'circle' },
    steps: [{ caption: 'Hooked Burrs: one random player gains a Burrs stack.' }],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, -6], facing: 0 },
      ...players(party, { t1: [0, -18], h1: [0, 18], d1: [-12, 8], d2: [12, 8] }),
    ],
    effects: [
      { kind: 'marker', marker: 'target', on: 'd2' },
      { kind: 'line', from: 'boss', dir: 'd2', width: 2, length: 16, tone: 'warn' },
    ],
    alt: 'A small hit from the boss on one player adds a Burrs stack; no movement needed, just track your stacks.',
  },
});
