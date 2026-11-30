import {
  FULL_PARTY,
  addsAppear,
  chased,
  cluster,
  frontalCone,
  players,
  ring,
  soakTowers,
  stackOn,
  tankbuster,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect, Vec } from '../../diagram/types';
import type { Guide } from '../types';
import { ACCESSED, wiki, withTips, withVisuals, xivapi } from './shared';

/**
 * The World of Darkness is a 24-player alliance raid. Diagrams show one
 * 8-player party as a stand-in for the alliance; positions illustrate the
 * response rather than every player in the raid.
 */

const SRC = wiki(
  'The_World_of_Darkness',
  'Boss order, abilities, responses, add phases, Cerberus DPS Rush and ABC strategies.',
);

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';

// ─────────────────────────── Angra Mainyu ───────────────────────────

const doubleVision: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Double Vision: red (Ireful) and white (Sullen) halves', duration: 2200 },
    { caption: 'Next cast: cross to the opposite colour', duration: 2400 },
    { caption: 'Alternating colours resets your stack count to 1', duration: 2000 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, {
      t1: [[-14, -20], [14, -20], [14, -20]],
      t2: [[-26, -12], [26, -12], [26, -12]],
      h1: [[-16, 16], [16, 16], [16, 16]],
      h2: [[-28, 8], [28, 8], [28, 8]],
      d1: [[-14, -6], [14, -6], [14, -6]],
      d2: [[-14, 6], [14, 6], [14, 6]],
      d3: [[-26, -2], [26, -2], [26, -2]],
      d4: [[-24, 22], [24, 22], [24, 22]],
    }),
  ],
  effects: [
    { kind: 'half', at: [0, 0], dir: 270, tone: 'fire', resolve: 0 },
    { kind: 'half', at: [0, 0], dir: 90, tone: 'ice', resolve: 2 },
    { kind: 'arrow', from: [-16, -6], to: [12, -6], steps: [1, 1] },
    { kind: 'arrow', from: [-16, 12], to: [12, 12], steps: [1, 1] },
  ],
  alt: 'Angra Mainyu splits the floor into red and white halves. Players who took the red half on the first Double Vision cross to the white half for the next cast so their stacks reset instead of reaching lethal 3 stacks.',
  keyStep: 1,
  note: ALLIANCE,
};

const GAZE_SPOTS = ring(8, 18, 0);
const PADS: Vec[] = [polar(0, 34), polar(90, 34), polar(180, 34), polar(270, 34)];

const mortalGaze: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Mortal Gaze: eye telegraph on Angra Mainyu', duration: 1900 },
    { caption: 'Turn away from the boss before the cast finishes', duration: 2400 },
    { caption: 'Hit by Doom? Step onto the glowing circular pad to cleanse it', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [
          m.id,
          m.id === 'd2' ? [GAZE_SPOTS[i]!, GAZE_SPOTS[i]!, PADS[2]!] : [GAZE_SPOTS[i]!, GAZE_SPOTS[i]!, GAZE_SPOTS[i]!],
        ]),
      ),
    ),
  ],
  effects: [
    ...PADS.map((p): Effect => ({ kind: 'puddle', at: p, r: 5.5, tone: 'neutral' })),
    { kind: 'marker', marker: 'gaze', on: 'boss', steps: [0, 1], resolve: 1 },
    ...GAZE_SPOTS.map((p, i): Effect => ({
      kind: 'arrow',
      from: p,
      to: polar(i * 45, 29),
      steps: [1, 1],
    })),
    { kind: 'circle', at: PADS[2]!, r: 7, tone: 'safe', steps: [2, 2] },
    { kind: 'marker', marker: 'doom', on: 'd2', steps: [2, 2] },
    { kind: 'arrow', from: GAZE_SPOTS[5]!, to: [2, 28], steps: [2, 2] },
  ],
  alt: 'Mortal Gaze shows a gaze eye on Angra Mainyu. Turn away before it finishes to avoid Doom. Anyone hit by Doom steps onto whichever of the four circular floor pads is lit up to cleanse it.',
  keyStep: 1,
  note: ALLIANCE,
};

const HOURGLASSES: Vec[] = [polar(45, 40), polar(135, 40), polar(225, 40), polar(315, 40)];

const roulette: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Kill all four Final Hourglasses while Roulette spins clockwise', duration: 2200 },
    { caption: 'Last Hourglass dies: Roulette locks onto one quadrant — get out', duration: 2400 },
    { caption: 'Lit quadrant kills anyone left inside', duration: 2000 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...HOURGLASSES.map((pos, i) => ({
      kind: 'add' as const,
      id: `hg${i + 1}`,
      pos,
      label: i === 0 ? 'Hourglass' : undefined,
      size: 3.4,
      steps: [0, 0] as [number, number],
    })),
    ...players(FULL_PARTY, {
      t1: [[-18, -22], [-18, -22], [-18, -22]],
      t2: [[18, -14], [18, -14], [18, -14]],
      h1: [[-26, 22], [-26, 22], [-26, 22]],
      h2: [[18, 26], [-14, 28], [-14, 28]],
      d1: [[-28, -14], [-28, -14], [-28, -14]],
      d2: [[26, 18], [26, -14], [26, -14]],
      d3: [[-14, 28], [-14, 16], [-14, 16]],
      d4: [[8, -28], [8, -28], [8, -28]],
    }),
  ],
  effects: [
    { kind: 'cone', at: [0, 0], dir: [45, 135, 135], angle: 90, r: 50, tone: 'danger', resolve: 2 },
    { kind: 'arrow', from: [24, 16], to: [26, -8], steps: [1, 1] },
    { kind: 'arrow', from: [16, 26], to: [-8, 28], steps: [1, 1] },
  ],
  alt: 'Four Final Hourglasses spawn at the corners while a quadrant cone rotates clockwise. Kill all four Hourglasses; Roulette stops on one quadrant and players inside step out before it resolves.',
  keyStep: 1,
  note: `${ALLIANCE} Stopping quadrant varies.`,
};

const level100Flare: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Level 100 Flare: red circle and tethers on a group (even count hurts)', duration: 2200 },
    { caption: 'Run out of the red circle before it resolves', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[-14, -16], [-14, -16]],
      h1: [[-24, 16], [-24, 16]],
      h2: [[18, 22], [14, 36]],
      d1: [[6, 10], [-8, 12]],
      d2: [[14, 14], [34, 18]],
      d3: [[-20, -2], [-20, -2]],
      d4: [[22, 10], [32, -4]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [14, 14], r: 14, tone: 'fire', resolve: 1 },
    { kind: 'marker', marker: 'flare', on: 'd2', steps: [0, 0] },
    { kind: 'tether', from: 'd2', to: 'd1', tone: 'fire', steps: [0, 0] },
    { kind: 'tether', from: 'd2', to: 'h2', tone: 'fire', steps: [0, 0] },
    { kind: 'tether', from: 'd2', to: 'd4', tone: 'fire', steps: [0, 0] },
  ],
  alt: 'Level 100 Flare places a red circle and tethers on a player and nearby allies. Run out of the circle so an even number of players are not caught inside.',
  keyStep: 1,
  note: ALLIANCE,
};

const level150Death: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Level 150 Death: purple circle and tethers (multiple of 3 kills)', duration: 2200 },
    { caption: 'Run out of the circle before it resolves', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[14, -16], [14, -16]],
      h1: [[-18, 22], [-14, 36]],
      h2: [[24, 16], [24, 16]],
      d1: [[-6, 10], [10, 12]],
      d2: [[20, -2], [20, -2]],
      d3: [[-14, 14], [-34, 18]],
      d4: [[14, 24], [14, 24]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-14, 14], r: 14, tone: 'danger', resolve: 1 },
    { kind: 'marker', marker: 'doom', on: 'd3', steps: [0, 0] },
    { kind: 'tether', from: 'd3', to: 'h1', tone: 'danger', steps: [0, 0] },
    { kind: 'tether', from: 'd3', to: 'd1', tone: 'danger', steps: [0, 0] },
  ],
  alt: 'Level 150 Death places a purple circle and tethers on a player and nearby allies. Run out of the circle so a multiple of 3 players are not caught inside.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Five-headed Dragon ───────────────────────────

const discordance: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Discordance: five extra elemental heads appear', duration: 2100 },
    { caption: 'Burn all five heads with AoE before the raid wipes', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 180 },
    { kind: 'add', id: 'head1', pos: [-30, -8], size: 3.4 },
    { kind: 'add', id: 'head2', pos: [-15, -2], size: 3.4 },
    { kind: 'add', id: 'head3', pos: [0, 0], label: '5 Heads', size: 3.6 },
    { kind: 'add', id: 'head4', pos: [15, -2], size: 3.4 },
    { kind: 'add', id: 'head5', pos: [30, -8], size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -38], [0, -38]],
      t2: [[-24, 16], [-22, 6]],
      h1: [[-12, 32], [-12, 24]],
      h2: [[12, 32], [12, 24]],
      d1: [[-10, 18], [-10, 10]],
      d2: [[10, 18], [10, 10]],
      d3: [[-28, 26], [-26, 14]],
      d4: [[28, 26], [26, 14]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'head1', r: 5.5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'head2', r: 5.5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'head3', r: 5.5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'head4', r: 5.5, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'head5', r: 5.5, tone: 'warn', steps: [0, 0] },
  ],
  alt: 'Five-headed Dragon channels Discordance and spawns five extra heads. The alliance burns all five down with AoE damage before they wipe the raid.',
  keyStep: 1,
  note: ALLIANCE,
};

const heatWave: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Heat Wave at low HP: fiery status hits the whole raid', duration: 2000 },
    { caption: 'Stop moving, attacking and casting for 5 seconds', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [0, -24],
      t2: [-12, -16],
      h1: [-14, 14],
      h2: [14, 14],
      d1: [-6, 8],
      d2: [6, 8],
      d3: [-22, 4],
      d4: [22, 4],
    }),
  ],
  effects: [
    { kind: 'raidwide', tone: 'fire', steps: [0, 0], resolve: 0 },
    { kind: 'donut', at: [0, 0], inner: 44, outer: 50, tone: 'warn', steps: [1, 1] },
  ],
  alt: 'Heat Wave hits the entire arena at low HP. Every player stops moving, attacking and casting for 5 seconds until the status expires.',
  keyStep: 1,
  note: ALLIANCE,
};

const prominence = addsAppear({
  adds: [
    { id: 'orb1', pos: [-34, -16], label: 'Orb' },
    { id: 'orb2', pos: [34, -16], label: 'Orb' },
    { id: 'orb3', pos: [0, 38], label: 'Orb' },
  ],
  bossAt: [0, 0],
  moves: {
    d1: [-24, -12],
    d2: [24, -12],
    d3: [-10, 32],
    d4: [10, 32],
  },
  extra: [
    { kind: 'circle', at: 'orb1', r: 7.5, tone: 'fire', steps: [0, 1] },
    { kind: 'circle', at: 'orb2', r: 7.5, tone: 'fire', steps: [0, 1] },
    { kind: 'circle', at: 'orb3', r: 7.5, tone: 'fire', steps: [0, 1] },
  ],
  captions: ['Red circles spawn Prominence orbs', 'Kill every orb before it explodes with Radiance'],
  alt: 'Prominence spawns orbs around the arena. DPS destroy them immediately before they cast Radiance and inflict Vulnerability Up.',
  note: `${ALLIANCE} Orb count illustrative.`,
});

const poisonSlimes: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Poison puddle spawns Poison Slimes', duration: 2000 },
    { caption: 'Stand in the puddle to plug spawns and kill the slimes fast', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -16], facing: 0 },
    { kind: 'add', id: 'slime1', pos: [4, 16], label: 'Slime', size: 3.2 },
    { kind: 'add', id: 'slime2', pos: [26, 22], label: 'Slime', size: 3.2 },
    ...players(FULL_PARTY, {
      t1: [[0, -30], [0, -30]],
      t2: [[10, -4], [18, 12]],
      h1: [[-18, 12], [-18, 12]],
      h2: [[-8, 22], [-8, 22]],
      d1: [[-8, 6], [0, 12]],
      d2: [[10, 6], [22, 18]],
      d3: [[-22, -4], [-4, 18]],
      d4: [[24, -4], [30, 16]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [18, 12], r: 7.5, tone: 'poison' },
    { kind: 'circle', at: [18, 12], r: 8.5, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [11, -1], to: [17, 9], steps: [1, 1] },
  ],
  alt: 'A poison puddle spawns Poison Slimes. At least one player stands in the puddle to prevent more slimes from spawning while DPS burn the slimes before they merge or turn into a Toxic Slime.',
  keyStep: 1,
  note: ALLIANCE,
};

const iceFloor: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'White icy swirls appear on the floor', duration: 1900 },
    { caption: 'Run out immediately — getting hit freezes you and expands the ice', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -12], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [0, -26]],
      t2: [[12, -20], [12, -20]],
      h1: [[-14, 14], [-34, 24]],
      h2: [[16, 12], [34, 24]],
      d1: [[-4, 4], [-4, 2]],
      d2: [[6, 4], [6, 2]],
      d3: [[-18, 8], [-32, -4]],
      d4: [[20, 6], [34, -4]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [-14, 12], r: 10, tone: 'ice', resolve: 1 },
    { kind: 'circle', at: [16, 10], r: 10, tone: 'ice', resolve: 1 },
  ],
  alt: 'White icy swirls appear on the ground. Players step out before they resolve to avoid Deep Freeze and expanding the ice AoE.',
  keyStep: 1,
  note: `${ALLIANCE} Swirl count illustrative.`,
};

const dragonfireFly: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Dragonfire Fly tethers a player and stacks Suppuration', duration: 2200 },
    { caption: 'Run through another player to pass the tether', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 0 },
    { kind: 'add', id: 'fly', pos: [-28, 8], label: 'Fly', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -28], [0, -28]],
      t2: [[12, 8], [12, 8]],
      h1: [[-12, 24], [-12, 24]],
      h2: [[16, 24], [16, 24]],
      d1: [[-14, 10], [22, 12]],
      d2: [[4, 18], [4, 18]],
      d3: [[-20, -6], [-20, -6]],
      d4: [[22, -6], [22, -6]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'fly', to: 'd1', tone: 'fire', steps: [0, 0] },
    { kind: 'tether', from: 'fly', to: 't2', tone: 'warn', steps: [1, 1] },
    { kind: 'arrow', from: [-10, 10], to: [10, 8], steps: [1, 1] },
  ],
  alt: 'An untargetable Dragonfire Fly tethers a player and stacks Suppuration. The tethered player runs through another ally to pass the tether before their max HP drops too low.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Cerberus ───────────────────────────

const cerberusBelly: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Unchained: Gastric Juice and a purple puddle appear', duration: 2200 },
    { caption: 'Get Minimum from Gastric Juice, then step in the purple puddle', duration: 2600 },
    { caption: 'Inside the belly: destroy the Stomach Walls while 5+ stay outside', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -24], facing: 0 },
    { kind: 'add', id: 'juice', pos: [-28, 4], label: 'Gastric Juice', size: 3.8, steps: [0, 1] },
    { kind: 'add', id: 'wall', pos: [0, 16], label: 'Stomach Wall', size: 4.2, steps: [2, 2] },
    ...players(FULL_PARTY, {
      t1: [[0, -38], [0, -38], [0, -38]],
      t2: [[26, -12], [26, -12], [26, -12]],
      h2: [[26, 12], [26, 12], [26, 12]],
      h1: [[0, 34], [-4, 22], [-10, 24]],
      d1: [[-10, -4], [-6, 12], [-10, 10]],
      d2: [[10, -4], [6, 12], [10, 10]],
      d3: [[-16, 26], [5, 22], [10, 24]],
      d4: [[14, 28], [0, 9], [0, 4]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [0, 16], r: 9.5, tone: 'poison', steps: [0, 1] },
    { kind: 'circle', at: [0, 16], r: 11, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [-22, 7], to: [-9, 14], steps: [1, 1] },
    { kind: 'circle', at: [0, 16], r: 15, tone: 'safe', steps: [2, 2] },
  ],
  alt: 'When Cerberus breaks his chains, the belly group stands near Gastric Juice to gain Minimum, steps into the purple puddle to be Devoured, and destroys the Stomach Walls inside while tanks and at least five players remain outside.',
  keyStep: 1,
  note: `${ALLIANCE} DPS Rush shown; in ABC, Alliance B enters the belly.`,
};

const reChain: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Stomach Walls die: Cerberus slumps; two chains appear at the edge', duration: 2200 },
    { caption: 'Carry both chains to the Open Fetters on his sides', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    { kind: 'add', id: 'c1', pos: [-28, 34], label: 'Chain', size: 3.2 },
    { kind: 'add', id: 'c2', pos: [28, 34], label: 'Chain', size: 3.2 },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [0, -26]],
      t2: [[-24, 18], [-12, -10]],
      h1: [[-10, 22], [-10, 22]],
      h2: [[24, 18], [12, -10]],
      d1: [[-6, 6], [-6, 6]],
      d2: [[6, 6], [6, 6]],
      d3: [[-18, 2], [-18, 2]],
      d4: [[18, 2], [18, 2]],
    }),
  ],
  effects: [
    { kind: 'tether', from: 'c1', to: 't2', tone: 'safe', steps: [0, 1] },
    { kind: 'tether', from: 'c2', to: 'h2', tone: 'safe', steps: [0, 1] },
    { kind: 'arrow', from: [-23, 14], to: [-14, -4], steps: [1, 1] },
    { kind: 'arrow', from: [23, 14], to: [14, -4], steps: [1, 1] },
  ],
  alt: 'When Cerberus collapses after the belly phase, two outside players grab the chains at the arena edge and attach them to the Open Fetters on both sides of Cerberus.',
  keyStep: 1,
  note: ALLIANCE,
};

const ULU_START = ring(8, 28, 15);
const ULU_END = cluster(8, [0, 10], 6);

const ululation: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Ululation: isolated players will be Feared for 15 seconds', duration: 2100 },
    { caption: 'Group up near your allies before the roar finishes', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [ULU_START[i]!, ULU_END[i]!]])),
    ),
  ],
  effects: [
    { kind: 'circle', at: [0, 10], r: 12, tone: 'safe', steps: [1, 1] },
    { kind: 'raidwide', tone: 'warn', steps: [1, 1], resolve: 1 },
  ],
  alt: 'Ululation inflicts a 15-second fear on anyone standing alone. Players gather close together before the cast resolves.',
  keyStep: 1,
  note: ALLIANCE,
};

const tailSwipe: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Tail Swipe: rear cone behind Cerberus', duration: 1900 },
    { caption: 'Stand to his flanks, out of the rear cone', duration: 2300 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -8], facing: 0 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[8, 12], [18, -14]],
      h1: [[-10, 20], [-28, 10]],
      h2: [[10, 20], [28, 10]],
      d1: [[-6, 10], [-22, -6]],
      d2: [[6, 10], [22, -6]],
      d3: [[-8, 16], [-26, 2]],
      d4: [[8, 16], [26, 2]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 90, r: 36, resolve: 1 }],
  alt: 'Cerberus swipes a cone behind him. Everyone except the tank stands on his left or right flank rather than directly behind his tail.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Cloud of Darkness ───────────────────────────

const zeroForm: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'She vanishes and reappears at the edge (no floor telegraph)', duration: 2000 },
    { caption: 'Zero-form Particle Beam fires through the centre — move to the sides', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -40], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -14], [-26, -14]],
      t2: [[6, -10], [26, -10]],
      h1: [[-6, 14], [-28, 14]],
      h2: [[6, 14], [28, 14]],
      d1: [[-4, -2], [-26, -2]],
      d2: [[4, -2], [26, -2]],
      d3: [[-8, 6], [-34, 4]],
      d4: [[8, 6], [34, 4]],
    }),
  ],
  effects: [{ kind: 'line', from: 'boss', dir: 180, width: 22, length: 90, resolve: 1 }],
  alt: 'Cloud of Darkness teleports to the arena edge and fires Zero-form Particle Beam straight through the middle with no floor telegraph. Everyone moves off the centre line to her sides.',
  keyStep: 1,
  note: ALLIANCE,
};

const darkClouds: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Dark Clouds and Dark Storms drift inward toward Cloud of Darkness', duration: 2200 },
    { caption: 'Stand in their path to apply Heavy and kill them before they reach her', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'storm', pos: [[0, -40], [0, -30]], label: 'Dark Storm', size: 4.4 },
    { kind: 'add', id: 'cloud1', pos: [[-36, 20], [-28, 16]], label: 'Dark Cloud', size: 3.4 },
    { kind: 'add', id: 'cloud2', pos: [[36, 20], [28, 16]], label: 'Dark Cloud', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, 12], [0, 12]],
      t2: [[-9, -14], [-6, -15]],
      h1: [[0, 24], [0, 24]],
      h2: [[14, 16], [12, 16]],
      d1: [[9, -14], [6, -15]],
      d2: [[-12, 6], [-15, 7]],
      d3: [[-14, 16], [-12, 16]],
      d4: [[12, 6], [15, 7]],
    }),
  ],
  effects: [
    { kind: 'arrow', from: [0, -35], to: [0, -14], steps: [0, 0] },
    { kind: 'arrow', from: [-32, 18], to: [-14, 8], steps: [0, 0] },
    { kind: 'arrow', from: [32, 18], to: [14, 8], steps: [0, 0] },
    { kind: 'circle', at: 'storm', r: 7, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'cloud1', r: 5.5, tone: 'warn', steps: [0, 1] },
    { kind: 'circle', at: 'cloud2', r: 5.5, tone: 'warn', steps: [0, 1] },
  ],
  alt: 'Dark Clouds and larger Dark Storms move from the edge toward Cloud of Darkness. Players stand between the clouds and the boss to inflict Heavy and destroy them before she absorbs them for Damage Up stacks.',
  keyStep: 1,
  note: `${ALLIANCE} Cloud count illustrative.`,
};

const HYPER_POS: Vec[] = [polar(0, 30), polar(120, 30), polar(240, 30)];
const HYPER_START = ring(8, 8.5, 0);

const hyperchargedClouds: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Three Hypercharged Clouds spawn inside box barriers', duration: 2100 },
    { caption: 'Step inside a barrier before it seals and kill each cloud', duration: 2500 },
  ],
  entities: [
    { kind: 'add', id: 'hc1', pos: HYPER_POS[0]!, label: 'Hypercharged', size: 3.6 },
    { kind: 'add', id: 'hc2', pos: HYPER_POS[1]!, label: 'Hypercharged', size: 3.6 },
    { kind: 'add', id: 'hc3', pos: HYPER_POS[2]!, label: 'Hypercharged', size: 3.6 },
    ...players(FULL_PARTY, {
      t1: [HYPER_START[0]!, [-6, -28]],
      h1: [HYPER_START[1]!, [6, -28]],
      d1: [HYPER_START[2]!, [0, -22]],
      t2: [HYPER_START[3]!, [20, 17]],
      d2: [HYPER_START[4]!, [31, 19]],
      d3: [HYPER_START[5]!, [26, 8]],
      h2: [HYPER_START[6]!, [-20, 17]],
      d4: [HYPER_START[7]!, [-31, 19]],
    }),
  ],
  effects: [
    ...HYPER_POS.map((p): Effect => ({ kind: 'tower', at: p, r: 11.5, tone: 'safe' })),
  ],
  alt: 'Three Hypercharged Clouds spawn in a triangle, each inside a barrier that blocks outside damage once sealed. Players step inside the barriers and kill all three clouds before Particle Beam finishes.',
  keyStep: 1,
  note: `${ALLIANCE} Alliances A, B and C usually take one cloud each.`,
};

const shadowlurkers: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Slow DPS: Shadowlurker worms emerge at the edge', duration: 2000 },
    { caption: 'Stay away from melee range; ranged DPS tap them to dismiss them', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -10], facing: 0 },
    { kind: 'add', id: 'w1', pos: [-34, 8], label: 'Shadowlurker', size: 3.4 },
    { kind: 'add', id: 'w2', pos: [34, 8], label: 'Shadowlurker', size: 3.4 },
    ...players(FULL_PARTY, {
      t1: [[0, -24], [0, -24]],
      t2: [[10, -18], [10, -18]],
      h1: [[-10, 16], [-8, 16]],
      h2: [[10, 16], [8, 16]],
      d1: [[-10, -2], [-8, -2]],
      d2: [[10, -2], [8, -2]],
      d3: [[-14, 8], [-14, 8]],
      d4: [[14, 8], [14, 8]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'w1', r: 10, tone: 'poison', resolve: 1 },
    { kind: 'circle', at: 'w2', r: 10, tone: 'poison', resolve: 1 },
    { kind: 'arrow', from: [-17, 8], to: [-28, 8], steps: [1, 1] },
    { kind: 'arrow', from: [17, 8], to: [28, 8], steps: [1, 1] },
  ],
  alt: 'Shadowlurker worms spawn around the edge if DPS is low. Players stay clear of their close-range debuffs while ranged DPS hit each worm once or twice to make it disappear.',
  keyStep: 1,
  note: ALLIANCE,
};

// ─────────────────────────── Guide ───────────────────────────

const base: Guide = {
  dutyId: 'world-of-darkness',
  difficulty: 'normal',
  strategies: [
    {
      id: 'dps-rush',
      name: 'DPS Rush',
      description: 'Common modern approach on Cerberus: all DPS and one healer enter the belly to burn the Stomach Walls quickly.',
      convention: true,
    },
    {
      id: 'abc',
      name: 'ABC (Adds / Belly / Chains)',
      description: 'Traditional alliance split on Cerberus: A handles Wolfsbane adds, B enters the belly, C tanks Cerberus and re-chains him.',
      convention: true,
    },
  ],
  encounters: [
    {
      id: 'angra-mainyu',
      name: 'Angra Mainyu',
      subtitle: 'Boss 1',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Alternate red and white halves on Double Vision, look away from Mortal Gaze (or cleanse Doom on the lit pad), and leave the quadrant where Roulette stops.',
      mechanics: [
        {
          id: 'double-vision',
          name: 'Double Vision',
          tell: 'The floor splits into a red half and a white half.',
          categories: ['arena', 'debuff'],
          severity: 'lethal',
          action: 'Alternate which colour you stand on each cast — never take the same colour twice in a row.',
          consequence: '2 stacks of Brand of the Sullen (white) or Brand of the Ireful (red) hit hard; 3 stacks kill you.',
          details: ['Taking the opposite colour resets your debuff back to 1 stack.'],
          diagram: doubleVision,
          summary: true,
        },
        {
          id: 'mortal-gaze',
          name: 'Mortal Gaze',
          tell: 'Cast bar and gaze eye on Angra Mainyu.',
          categories: ['gaze', 'debuff'],
          severity: 'lethal',
          action: 'Turn away from the boss before the cast finishes. If you get Doom, step onto the lit circular floor pad.',
          consequence: 'Doom kills you in 10 seconds unless cleansed.',
          details: ['Four circular pads sit around the room; only the glowing one removes Doom at a given moment.'],
          diagram: mortalGaze,
          summary: true,
        },
        {
          id: 'roulette',
          name: 'Roulette',
          tell: 'Four Final Hourglasses spawn at the edge while a pointer spins clockwise across the four quadrants.',
          categories: ['adds', 'cone'],
          severity: 'lethal',
          action: 'Kill all four Final Hourglasses, then step out of the lit quadrant where the pointer stops.',
          consequence: 'Instant death inside the chosen quadrant.',
          details: ['Killing all four Hourglasses gives you time to leave the lit section before it resolves.'],
          diagram: roulette,
          summary: true,
        },
        {
          id: 'level-150-death',
          name: 'Level 150 Death',
          tell: 'Purple orb and purple circle on a player, tethering nearby allies.',
          categories: ['spread', 'aoe'],
          severity: 'lethal',
          action: 'Run out of the purple circle (never leave a multiple of 3 players inside).',
          consequence: 'Instant death to everyone inside if the player count is a multiple of 3.',
          diagram: level150Death,
          summary: true,
        },
        {
          id: 'level-100-flare',
          name: 'Level 100 Flare',
          tell: 'Red orb and red circle on a player, tethering nearby allies.',
          categories: ['spread', 'aoe'],
          severity: 'high',
          action: 'Run out of the red circle (avoid leaving an even number of players inside).',
          consequence: 'Heavy damage to everyone inside if an even number of players remain in the circle.',
          diagram: level100Flare,
          summary: true,
        },
        {
          id: 'angra-adds',
          name: 'Adds',
          tell: 'Adds spawn during the fight.',
          categories: ['adds'],
          severity: 'high',
          action: 'Pick up and burn down the adds promptly.',
          consequence: 'Surviving adds deal heavy raid-wide damage.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'am-1',
          name: 'Main rotation',
          order: 'variable',
          sequence: [
            { mechanic: 'double-vision' },
            { mechanic: 'mortal-gaze' },
            { mechanic: 'level-100-flare' },
            { mechanic: 'level-150-death' },
            { mechanic: 'roulette' },
            { mechanic: 'angra-adds' },
          ],
        },
      ],
    },
    {
      id: 'five-headed-dragon',
      name: 'Five-headed Dragon',
      subtitle: 'Boss 2',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'AoE down all five heads on Discordance, kill Prominence orbs and Poison Slimes quickly, and stop every action during Heat Wave.',
      mechanics: [
        {
          id: 'discordance',
          name: 'Discordance',
          tell: 'Five extra elemental heads appear while the boss channels.',
          categories: ['adds', 'enrage'],
          severity: 'lethal',
          action: 'Burn all five heads down with AoE damage immediately.',
          consequence: 'Raid wipe if the heads survive.',
          details: ['Can repeat if alliance DPS is slow.'],
          diagram: discordance,
          summary: true,
        },
        {
          id: 'stack-marker',
          name: 'Stack marker',
          tell: 'Stack marker over a random player.',
          categories: ['stack'],
          severity: 'lethal',
          action: 'Have 3–5 or more players stack on the marked target to split the damage.',
          consequence: 'Deals 9,999 damage if taken alone.',
          summary: true,
        },
        {
          id: 'heat-wave',
          name: 'Heat Wave',
          tell: 'Cast bar at low boss HP.',
          categories: ['debuff', 'raidwide'],
          severity: 'high',
          action: 'Stop moving, attacking and casting for 5 seconds until the status expires.',
          consequence: 'Every action or movement deals 500 damage to you.',
          diagram: heatWave,
          summary: true,
        },
        {
          id: 'prominence',
          name: 'Prominence',
          tell: 'Red circles appear on the floor, spawning red or white orbs.',
          categories: ['adds', 'aoe'],
          severity: 'high',
          action: 'Kill every Prominence orb immediately before it casts Radiance.',
          consequence: 'Exploding orbs deal raid damage and apply Vulnerability Up.',
          diagram: prominence,
          summary: true,
        },
        {
          id: 'poison-slimes',
          name: 'Poison puddles & Slimes',
          tell: 'Orange circle AoE leaves a poison puddle that spawns Poison Slimes.',
          categories: ['adds', 'puddle'],
          severity: 'high',
          action: 'Kill Poison Slimes immediately and keep at least one player in the puddle to stop more spawns.',
          consequence:
            'Merging slimes cast The Last Song (raid-wide Silence) or become a Toxic Slime that explodes with Fermata (high damage + Vulnerability Up).',
          details: ['Defeated Poison Slimes drop a nearby poison resistance buff.'],
          diagram: poisonSlimes,
          summary: true,
        },
        {
          id: 'ice-floor',
          name: 'Ice Floor',
          tell: 'White circular swirl on the ground.',
          categories: ['aoe', 'debuff'],
          severity: 'moderate',
          action: 'Run out of the icy swirl immediately.',
          consequence: 'Inflicts Deep Freeze and expands the ice AoE if it hits a player.',
          diagram: iceFloor,
          summary: true,
        },
        {
          id: 'dragonfire-fly',
          name: 'Dragonfire Fly',
          tell: 'Untargetable add tethers a player and stacks Suppuration.',
          categories: ['tether', 'debuff'],
          severity: 'moderate',
          action: 'Run through another player to pass the tether before the stacks kill you.',
          consequence: 'Suppuration reduces max HP and increases damage taken.',
          diagram: dragonfireFly,
          summary: false,
        },
        {
          id: 'white-breath',
          name: 'White Breath',
          tell: 'Frontal breath cone.',
          categories: ['cone'],
          severity: 'moderate',
          action: 'Non-tanks stay out of the front.',
          consequence: 'Reduces healing received.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'fhd-1',
          name: 'Elemental rotation',
          order: 'variable',
          sequence: [
            { mechanic: 'white-breath' },
            { mechanic: 'ice-floor' },
            { mechanic: 'poison-slimes' },
            { mechanic: 'stack-marker' },
            { mechanic: 'prominence' },
            { mechanic: 'dragonfire-fly' },
            { mechanic: 'discordance' },
          ],
        },
        {
          id: 'fhd-2',
          name: 'Low HP',
          trigger: 'Low HP',
          order: 'variable',
          sequence: [{ mechanic: 'heat-wave' }, { mechanic: 'discordance' }],
        },
      ],
    },
    {
      id: 'cerberus',
      name: 'Cerberus',
      subtitle: 'Boss 3',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Stand to his flanks for Tail Swipe, group for Ululation, then shrink at Gastric Juice, enter the purple puddle to destroy the Stomach Walls, and re-chain him when he slumps.',
      mechanics: [
        {
          id: 'belly-phase',
          name: 'Mini & Belly phase',
          tell: 'Cerberus breaks his chains and starts thrashing; Gastric Juice adds and a purple puddle appear.',
          categories: ['adds', 'puddle', 'debuff'],
          severity: 'lethal',
          action:
            'All DPS and one healer: stand by Gastric Juice for Minimum, step into the purple puddle to be Devoured, and destroy the Stomach Walls inside.',
          consequence:
            'Stepping into the puddle without Minimum kills you instantly. Fewer than 5 living players outside ejects the belly group early; failing the belly stacks Haste and Damage Up until the raid wipes.',
          details: [
            'Once the Stomach Walls fall, take the exit back outside — Cerberus slumps to the ground for re-chaining.',
            'Keep at least 5 players alive outside the belly.',
          ],
          roles: {
            tank: 'Stay outside — hold Cerberus and any Wolfsbane adds.',
            healer: 'One healer enters the belly with DPS; remaining healers keep outside tanks alive.',
            dps: 'Get Minimum from Gastric Juice, enter the purple puddle, and burn the Stomach Walls.',
          },
          strategies: {
            abc: {
              action:
                'Alliance B: stand by Gastric Juice for Minimum, step into the purple puddle to be Devoured, and destroy the Stomach Walls inside.',
              roles: {
                tank: 'Alliance A tanks Wolfsbane adds; Alliance C tanks Cerberus.',
                healer: 'Alliance B heals inside the belly; Alliances A and C heal outside.',
                dps: 'Alliance B enters the belly; Alliance A kills Wolfsbane adds; Alliance C stays on Cerberus.',
              },
            },
          },
          diagram: cerberusBelly,
          summary: true,
        },
        {
          id: 're-chain',
          name: 'Re-chaining Cerberus',
          tell: 'When the Stomach Walls fall, Cerberus slumps in pain and two chains appear at the edge.',
          categories: ['tether'],
          severity: 'lethal',
          action: 'Two outside players grab the chains and attach them to the Open Fetters on both sides of Cerberus.',
          consequence: 'Failing to re-chain him lets Haste and Damage Up stack out of control and wipe the raid.',
          details: ['Do not linger while carrying a chain — interact with the Open Fetters promptly.'],
          roles: {
            tank: 'Any free outside player can grab a chain as soon as Cerberus collapses.',
            healer: 'Any free outside player can help carry a chain.',
            dps: 'If outside, grab a chain and attach it to an Open Fetter.',
          },
          strategies: {
            abc: {
              action: 'Alliance C players grab both chains at the edge and attach them to the Open Fetters on Cerberus.',
              roles: {
                tank: 'Alliance C grabs the chains and re-attaches them to the Open Fetters.',
                healer: 'Alliance C assists with chains if needed.',
                dps: 'Alliance C grabs the chains as soon as Cerberus collapses.',
              },
            },
          },
          diagram: reChain,
          summary: true,
        },
        {
          id: 'ululation',
          name: 'Ululation',
          tell: 'Cast bar: Ululation.',
          categories: ['stack', 'debuff'],
          severity: 'high',
          action: 'Stay close to other players before the roar resolves.',
          consequence: 'Anyone standing alone is Feared for 15 seconds.',
          diagram: ululation,
          summary: true,
        },
        {
          id: 'tail-swipe',
          name: 'Tail Swipe',
          tell: 'Rear cone behind Cerberus.',
          categories: ['cone'],
          severity: 'high',
          action: 'Stand on his left or right flank, not directly behind his tail.',
          diagram: tailSwipe,
          summary: true,
        },
        {
          id: 'wolfsbane',
          name: 'Wolfsbane adds',
          tell: 'Wolfsbane adds spawn during the unchained phase.',
          categories: ['adds', 'cone'],
          severity: 'high',
          action: 'Pick up Wolfsbane adds immediately and face them away from the alliance.',
          consequence: 'Untanked Wolfsbanes hit the raid with a large poison cleave.',
          roles: { tank: 'Grab Wolfsbane adds and point them away from the raid.' },
          strategies: {
            abc: {
              roles: {
                tank: 'Alliance A tank picks up Wolfsbane adds and faces them away.',
                dps: 'Alliance A burns down the Wolfsbane adds.',
              },
            },
          },
          summary: false,
        },
      ],
      phases: [
        {
          id: 'cerb-1',
          name: 'Chained opening',
          order: 'variable',
          sequence: [{ mechanic: 'tail-swipe' }, { mechanic: 'ululation' }],
        },
        {
          id: 'cerb-2',
          name: 'Unchained — Belly & Chains',
          trigger: 'Cerberus breaks his chains',
          order: 'fixed',
          sequence: [{ mechanic: 'wolfsbane' }, { mechanic: 'belly-phase' }, { mechanic: 're-chain' }],
        },
      ],
    },
    {
      id: 'cloud-of-darkness',
      name: 'Cloud of Darkness',
      subtitle: 'Final Boss',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Move off the centre line whenever she teleports, soak every comet tower, slow and burn Dark Clouds before they reach her, and step inside a barrier to kill each Hypercharged Cloud.',
      mechanics: [
        {
          id: 'comets',
          name: 'Comet towers',
          tell: 'Yellow circular tower markers appear around the arena.',
          categories: ['tower'],
          severity: 'lethal',
          action: 'Keep at least one player inside every yellow circle until the comet lands.',
          consequence: 'Each missed tower deals raid-wide damage; several empty towers wipe the raid.',
          summary: true,
        },
        {
          id: 'dark-clouds',
          name: 'Dark Clouds & Dark Storms',
          tell: 'Floor lights up; small Dark Clouds and large Dark Storms drift inward toward Cloud of Darkness.',
          categories: ['adds', 'raidwide'],
          severity: 'lethal',
          action: 'Kill every cloud before it reaches her. Stand between a cloud and the boss to inflict Heavy.',
          consequence: 'Small clouds give her 1 Damage Up stack (large Dark Storms give 3), turning the follow-up raid-wide blast into a wipe.',
          details: ['Clouds can be slowed with Heavy, but are immune to Bind.'],
          diagram: darkClouds,
          summary: true,
        },
        {
          id: 'hypercharged-clouds',
          name: 'Hypercharged Clouds',
          tell: 'Three Hypercharged Clouds spawn in a triangle, each surrounded by a box-shaped barrier.',
          categories: ['adds', 'enrage'],
          severity: 'lethal',
          action: 'Step inside one of the barriers before it seals and kill the Hypercharged Cloud before Particle Beam finishes.',
          consequence: 'Clouds cannot be damaged from outside once sealed; finishing Particle Beam deals massive raid damage.',
          details: ['Alliances A, B and C usually take one cloud each (community convention), though any even split works.'],
          diagram: hyperchargedClouds,
          summary: true,
        },
        {
          id: 'zero-form',
          name: 'Zero-form Particle Beam',
          tell: 'Cloud of Darkness vanishes and reappears at the arena edge. No floor telegraph.',
          categories: ['line'],
          severity: 'high',
          action: 'Immediately move off the centre line to her sides.',
          consequence: 'Massive line laser straight through the middle + Vulnerability Up.',
          diagram: zeroForm,
          summary: true,
        },
        {
          id: 'feint-particle-beam',
          name: 'Feint Particle Beam',
          tell: 'Red crosshairs mark a random player.',
          categories: ['aoe', 'spread'],
          severity: 'high',
          action: 'Marked player: run continuously around the outer edge, away from everyone else.',
          consequence: 'Chasing blasts stack Vulnerability Up and quickly kill anyone who stops moving or stands in the trail.',
          summary: true,
        },
        {
          id: 'shadowlurkers',
          name: 'Shadowlurkers',
          tell: 'If raid DPS is slow, worm adds emerge around the edge before the cloud phase.',
          categories: ['adds', 'aoe', 'debuff'],
          severity: 'moderate',
          action: 'Stay out of melee range and let ranged DPS hit each worm once or twice so it vanishes.',
          consequence: 'Nearby players suffer Bad Breath–style debuffs; ignored worms cast Black Thunder (large AoE + Vulnerability Up).',
          diagram: shadowlurkers,
          summary: false,
        },
        {
          id: 'tank-autos',
          name: 'Heavy tank auto-attacks',
          tell: 'Strong auto-attacks on the main tank with a damage-over-time effect.',
          categories: ['tankbuster'],
          severity: 'moderate',
          action: 'Keep mitigation active and heal the main tank steadily.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'cod-1',
          name: 'Opening',
          order: 'variable',
          sequence: [
            { mechanic: 'tank-autos' },
            { mechanic: 'zero-form' },
            { mechanic: 'feint-particle-beam' },
            { mechanic: 'comets' },
            { mechanic: 'shadowlurkers' },
          ],
        },
        {
          id: 'cod-2',
          name: 'Cloud & Hypercharged phases',
          trigger: 'Mid-fight',
          order: 'fixed',
          sequence: [{ mechanic: 'dark-clouds' }, { mechanic: 'hypercharged-clouds' }],
        },
      ],
    },
  ],
  sources: [SRC, xivapi],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: ACCESSED,
    reviewedBy: 'rannieryjesuino',
    notes:
      'Single community source plus XIVAPI game-data names. Alliance-level splits (DPS Rush vs ABC) follow common community conventions documented in the wiki.',
  },
};

const wodVisuals = withVisuals(base, {
  'angra-adds': addsAppear({
    adds: [
      { id: 'add1', pos: [-34, -18], label: 'Add' },
      { id: 'add2', pos: [34, -18], label: 'Add' },
    ],
    bossAt: [0, 0],
    moves: { t2: [-26, -16], d1: [-24, -8], d2: [24, -8], d3: [26, -16] },
    captions: ['Adds spawn around the room', 'Pick them up and kill them before they cast raid-wide damage'],
    alt: 'Adds appear around Angra Mainyu. Off-tanks and DPS pick them up and kill them before they cast powerful raid-wide damage.',
    note: ALLIANCE,
  }),
  'stack-marker': stackOn({
    target: 'd2',
    captions: ['Stack marker on a random player', 'Stack (3–5+ players) to split the hit'],
    alt: 'Five-headed Dragon places a stack marker on one player; several allies stack together to split the 9,999-damage hit.',
    note: ALLIANCE,
  }),
  'white-breath': frontalCone({
    angle: 90,
    r: 34,
    captions: ['White Breath: frontal breath cone', 'Non-tanks stay out of the front'],
    alt: 'Five-headed Dragon breathes a frontal cone that reduces healing received. Only the tank stays in front.',
    note: ALLIANCE,
  }),
  wolfsbane: addsAppear({
    adds: [
      { id: 'wolf1', pos: [-36, -14], label: 'Wolfsbane' },
      { id: 'wolf2', pos: [36, -14], label: 'Wolfsbane' },
    ],
    bossAt: [0, 0],
    moves: { t2: [-28, -20], d1: [-28, -4], d2: [28, -4], d3: [28, -20] },
    captions: ['Wolfsbane adds spawn during the unchained phase', 'Tanks pick them up and face them away; DPS burn them'],
    alt: 'Wolfsbane adds spawn while Cerberus is unchained. Tanks pull them and point their poison cleaves away from the alliance.',
    note: ALLIANCE,
  }),
  comets: soakTowers({
    bossAt: [0, 0],
    towers: [
      { at: polar(0, 32), tone: 'warn' },
      { at: polar(90, 32), tone: 'warn' },
      { at: polar(180, 32), tone: 'warn' },
      { at: polar(270, 32), tone: 'warn' },
    ],
    assign: { t2: 0, h1: 1, d1: 2, d2: 3 },
    captions: ['Yellow comet towers appear around the arena', 'At least one player stands in every tower'],
    alt: 'Comets fall onto yellow circular towers around the arena. At least one player stands in each tower to soak the impact.',
    note: `${ALLIANCE} Tower count illustrative.`,
  }),
  'feint-particle-beam': chased({
    target: 'd2',
    captions: [
      'Red crosshairs lock onto a random player',
      'Blasts chase at running speed — sprint toward the edge',
      'Keep moving around the outside, away from the group',
    ],
    alt: 'Feint Particle Beam marks one player with red crosshairs and chases them with rapid blasts. The target runs continuously around the outer edge away from the raid.',
    note: ALLIANCE,
  }),
  'tank-autos': tankbuster({
    caption: 'Heavy auto-attacks with a DoT on the main tank.',
    alt: 'Cloud of Darkness hits the main tank with heavy auto-attacks that also inflict a damage-over-time effect.',
    note: ALLIANCE,
  }),
});

export const worldOfDarkness = withTips(wodVisuals, {
  roulette: { dps: 'Kill all four Final Hourglasses quickly.' },
  'angra-adds': {
    tank: 'Pick up spawning adds.',
    dps: 'Burn adds before they cast raid-wide damage.',
  },
  discordance: { dps: 'Switch to AoE and burn all five heads immediately.' },
  'heat-wave': { healer: 'Top the party before pausing casts for Heat Wave.' },
  prominence: { dps: 'Focus Prominence orbs before they cast Radiance.' },
  'poison-slimes': { dps: 'Kill Poison Slimes before they merge or turn into a Toxic Slime.' },
  'dark-clouds': {
    dps: 'Burn Dark Storms first, then Dark Clouds before they reach the boss.',
    healer: 'Prepare heals for the raid-wide attack after the cloud phase.',
  },
  'hypercharged-clouds': { dps: 'Step inside a barrier promptly and burn the Hypercharged Cloud.' },
  shadowlurkers: { dps: 'Ranged DPS: hit each Shadowlurker once or twice from afar.' },
  'tank-autos': {
    tank: 'Cycle mitigation on her auto-attacks.',
    healer: 'Watch the main tank — her auto-attacks also apply a DoT.',
  },
});
