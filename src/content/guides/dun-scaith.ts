import {
  FULL_PARTY,
  addsAppear,
  chased,
  cluster,
  frontalCone,
  inOrOut,
  lineAt,
  linesPattern,
  lookAway,
  lookAwayFrom,
  players,
  proximityAway,
  raidwide,
  ring,
  sideCleave,
  soakTowers,
  spreadOut,
  stackOn,
  tankbuster,
} from '../../diagram/templates';
import { polar } from '../../diagram/geometry';
import type { DiagramDef, Effect } from '../../diagram/types';
import type { Guide } from '../types';
import { ACCESSED, wiki, withTips, withVisuals, xivapi } from './shared';

/**
 * Dun Scaith is a 24-player alliance raid. Diagrams show one 8-player party
 * as a stand-in for the alliance; positions are illustrative of the response,
 * not of every player.
 */

const SRC = wiki('Dun_Scaith', 'Boss order, abilities, responses, add phases, role duties.');

// ─────────────────────────── Deathgaze Hollow ───────────────────────────

const ship: DiagramDef['arena'] = { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'] };

const aeroIII: DiagramDef = {
  arena: ship,
  steps: [
    { caption: 'Void Aero III: wind gathers in the centre', duration: 2000 },
    { caption: 'Press against the north or south wall', duration: 2400 },
    { caption: 'Knockback from the centre: the wall stops you', duration: 2200 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -28] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => {
          const x = -21 + (i % 4) * 14;
          const north = i < 4;
          return [m.id, [[x, north ? -8 : 8], [x * 0.5, north ? -45 : 45], [x * 0.5, north ? -46 : 46]]];
        }),
      ),
    ),
  ],
  effects: [{ kind: 'knockback', at: [0, 0], r: 30, resolve: 2, tone: 'warn' }],
  alt: 'The ship has open sides to the east and west and purple walls north and south. Players stand against the north or south wall so the centre knockback pushes them into the wall instead of off the ship.',
  keyStep: 1,
};

const voidDeath = inOrOut({
  shape: 'circle',
  r: 22,
  captions: ['Void Death: big circle in the centre that pulls you in', 'Keep moving away until it ends'],
  alt: 'A large circle in the centre repeatedly pulls players inward. Keep walking outward; Surecast or Arm\'s Length negate the pull.',
});
voidDeath.arena = ship;

const blizzardIV: DiagramDef = {
  arena: ship,
  steps: [
    { caption: 'Void Blizzard IV: proximity marker', duration: 2000 },
    { caption: 'Stand opposite the marker; ice blocks drop there', duration: 2400 },
    { caption: 'Void Aero IV blows you across into an ice block', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -36] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => {
          const y = -21 + i * 6;
          return [m.id, [[-18 + (i % 4) * 12, i < 4 ? -4 : 8], [-34 + (i % 2) * 5, y], [26 + (i % 2) * 3, y * 0.5]]];
        }),
      ),
    ),
  ],
  effects: [
    { kind: 'circle', at: [34, 0], r: 14, steps: [0, 1], resolve: 1, tone: 'ice' },
    { kind: 'puddle', at: [34, 0], r: 10, steps: [2, 2], tone: 'ice' },
    { kind: 'arrow', from: [-30, 0], to: [20, 0], steps: [2, 2] },
  ],
  alt: 'A proximity marker drops ice blocks on one side of the ship. Players stand directly opposite it; Void Aero IV then blows them across the ship into the ice blocks, which stop them from falling off.',
  keyStep: 1,
};

const doomsay: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [{ caption: 'Doom on one or two players: Esuna them before the timer ends.' }],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -20] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, ring(8, 18, 0, [0, 8])[i]!]))),
  ],
  effects: [
    { kind: 'marker', marker: 'doom', on: 'd2' },
    { kind: 'marker', marker: 'doom', on: 't2' },
  ],
  alt: 'Doom icons over two players; a healer cleanses them with Esuna.',
};

// ─────────────────────────── Scathach ───────────────────────────

const shadespin: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Wings extend over two opposite quadrants', duration: 2000 },
    { caption: 'Move to a quadrant the wings are not over', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => {
          const start = polar(i * 45 + 22, 14);
          const end = polar((i % 2 === 0 ? 315 : 135) + (i % 4 < 2 ? -12 : 12), 16 + (i % 3) * 4);
          return [m.id, [start, end]];
        }),
      ),
    ),
  ],
  effects: [
    { kind: 'cone', at: 'boss', dir: 45, angle: 90, r: 60, resolve: 1 },
    { kind: 'cone', at: 'boss', dir: 225, angle: 90, r: 60, resolve: 1 },
  ],
  alt: 'Shadespin hits the two opposite quadrants under Scathach\'s wings in an hourglass shape. Stand in either of the other two quadrants.',
  keyStep: 1,
};

const connla: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Pitfall: proximity AoE, then Connla spawns', duration: 2000 },
    { caption: 'Off-tank drags Connla far from Scathach', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -14], facing: 180 },
    { kind: 'add', id: 'connla', pos: [[18, 10], [26, 26]], label: 'Connla', size: 4 },
    ...players(FULL_PARTY, {
      t1: [[0, -26], [0, -26]],
      t2: [[8, 4], [30, 30]],
      h1: [[-14, 8], [-14, 8]],
      h2: [[-6, 14], [6, 12]],
      d1: [[-10, -6], [-10, -6]],
      d2: [[10, -6], [10, -6]],
      d3: [[-20, 0], [18, 24]],
      d4: [[-2, 4], [22, 30]],
    }),
  ],
  effects: [
    { kind: 'circle', at: [18, 10], r: 12, steps: [0, 0], resolve: 0 },
    { kind: 'tether', from: 'connla', to: 'boss', steps: [0, 0], tone: 'danger' },
  ],
  alt: 'After Pitfall, the add Connla spawns. An off-tank drags it far from Scathach so it cannot tether and empower her, and DPS kill it.',
  keyStep: 1,
};

// ─────────────────────────── Diabolos ───────────────────────────

const hollowNight: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Hollow Night: stack + gaze on one player', duration: 2000 },
    { caption: 'Marked player steps back; others stack between them and the boss, facing away', duration: 2800 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -18], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -30], [0, -30]],
      d1: [[0, 2], [0, 22]],
      t2: [[-12, 0], [-3, 13]],
      h1: [[12, 0], [3, 13]],
      h2: [[-14, 10], [-5, 17]],
      d2: [[14, 10], [5, 17]],
      d3: [[-6, 14], [-2, 9]],
      d4: [[6, 14], [2, 9]],
    }),
  ],
  effects: [
    { kind: 'marker', marker: 'stack', on: 'd1', resolve: 1, r: 9 },
    { kind: 'marker', marker: 'gaze', on: 'd1' },
  ],
  alt: 'Hollow Night marks one player with a stack that is also a gaze. The marked player moves slightly away from the boss; everyone else stacks between that player and the boss while facing away from the marked player.',
  keyStep: 1,
};

const earthShakerBase = spreadOut({
  targets: ['h1', 'd2', 'd4'],
  r: 4,
  captions: ['Three players marked for cones', 'Marked players spread so the cones hit only them'],
  alt: 'Earth Shaker marks three players and fires cones from Diabolos toward each of them; the marked players spread away from everyone else.',
});
const earthShaker: DiagramDef = {
  ...earthShakerBase,
  effects: [
    ...['h1', 'd2', 'd4'].map((on): Effect => ({ kind: 'marker', marker: 'target', on, steps: [0, 1] })),
    ...['h1', 'd2', 'd4'].map((on): Effect => ({ kind: 'cone', at: 'boss', dir: on, angle: 26, r: 60, steps: [1, 1], resolve: 1 })),
  ],
};

const hollowTerror: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Terror: donut around the boss', duration: 1800 },
    { caption: 'Hug the boss (or go very far)', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 20), polar(i * 45, 8)]]))),
  ],
  effects: [{ kind: 'donut', at: 'boss', inner: 10, outer: 38, resolve: 1 }],
  alt: 'Ultimate Terror and Hollow Terror are donut AoEs around Diabolos. Stand right next to him, or very far away.',
  keyStep: 1,
};

const particleBeam: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Particle Beam: towers appear', duration: 2000 },
    { caption: 'Soak them. Middle tower: tanks only', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -34] },
    ...players(FULL_PARTY, {
      t1: [[-6, -16], [0, 0]],
      t2: [[6, -16], [0, 0]],
      h1: [[-10, 20], [-24, 14]],
      h2: [[10, 20], [24, 14]],
      d1: [[-16, 6], [-24, -14]],
      d2: [[16, 6], [24, -14]],
      d3: [[-4, 26], [-8, 28]],
      d4: [[4, 26], [8, 28]],
    }),
  ],
  effects: [
    { kind: 'tower', at: [0, 0], r: 7, resolve: 1, tone: 'fire' },
    ...ring(6, 26, 0).map((p): Effect => ({ kind: 'tower', at: p, r: 6, resolve: 1 })),
  ],
  alt: 'Particle Beam drops towers around the arena. Players soak the outer towers; only tanks stand in the middle tower.',
  keyStep: 1,
  // Number and layout of towers are illustrative; the source does not give a count.
};

const base: Guide = {
  dutyId: 'dun-scaith',
  difficulty: 'normal',
  encounters: [
    {
      id: 'deathgaze-hollow',
      name: 'Deathgaze Hollow',
      subtitle: 'Boss 1 · airship deck',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'The deck has no rails east and west — most deaths are falls. Get against a wall for Aero III and into an ice block for Aero IV.',
      mechanics: [
        {
          id: 'void-aero-iii',
          name: 'Void Aero III',
          tell: 'Green wind in the centre of the deck.',
          categories: ['knockback', 'arena'],
          severity: 'lethal',
          action: 'Stand flat against the north or south purple wall.',
          consequence: 'Not against a wall = knocked off the ship.',
          diagram: aeroIII,
          summary: true,
        },
        {
          id: 'void-blizzard-iv',
          name: 'Void Blizzard IV → Void Aero IV',
          tell: 'Proximity marker; ice blocks fall where it lands.',
          categories: ['proximity', 'knockback'],
          severity: 'lethal',
          action: 'Stand directly opposite the marker so Aero IV blows you into an ice block.',
          consequence: 'Miss the ice block = fall off the ship.',
          details: ['Surecast or Arm\'s Length (about 5–6 s) also prevents the fall.', 'Phase 2 uses a single marker.'],
          diagram: blizzardIV,
          summary: true,
        },
        {
          id: 'void-death',
          name: 'Void Death',
          tell: 'Large circle in the centre; you are pulled inward several times.',
          categories: ['aoe'],
          severity: 'lethal',
          action: 'Keep walking away from the centre until it ends.',
          details: ["Surecast or Arm's Length negate the pull — best used after the first pull."],
          diagram: voidDeath,
          summary: true,
        },
        {
          id: 'doomsay',
          name: 'Doomsay',
          tell: 'Doom on one or two random players.',
          categories: ['debuff', 'cleanse'],
          severity: 'lethal',
          action: 'Healers: Esuna the Doomed players immediately.',
          roles: { healer: 'Cleanse Doom with Esuna before the timer runs out.' },
          diagram: doomsay,
          summary: true,
        },
        {
          id: 'void-death-iv',
          name: 'Void Death IV',
          tell: 'Phase 2: grey squares on the floor pulse.',
          categories: ['aoe', 'arena'],
          severity: 'lethal',
          action: 'Get off the grey squares before the cast ends.',
          summary: true,
        },
        {
          id: 'bolt-of-darkness',
          name: 'Bolt of Darkness',
          tell: 'Phase 2: after Aero III the boss flies beside one purple wall.',
          categories: ['line'],
          severity: 'high',
          action: 'Go to the wall the boss is NOT next to.',
          consequence: 'Column across the ship; Bleeding.',
          summary: true,
        },
        {
          id: 'void-blizzard-ii',
          name: 'Void Blizzard II',
          tell: 'Big fan-shaped AoE.',
          categories: ['cone'],
          severity: 'moderate',
          action: 'Move to the sides or the gaps between the fans.',
          consequence: 'Followed by Void Blizzard III and Frostbite if you are hit.',
          summary: true,
        },
        {
          id: 'void-aero-ii',
          name: 'Void Aero II',
          tell: 'Green spread markers on three players.',
          categories: ['spread'],
          severity: 'moderate',
          action: 'Marked players drop the tornado away from everyone.',
          details: ['Touching a tornado (Biting Wind) gives Windburn; Esuna removes it.'],
          summary: false,
        },
        {
          id: 'void-sprites',
          name: 'Void Sprites',
          tell: 'Phase 2: two adds spawn.',
          categories: ['adds', 'cone'],
          severity: 'moderate',
          action: 'Kill them; avoid their cone (Dark II).',
          roles: { dps: 'Switch to the sprites.' },
          summary: false,
        },
      ],
      phases: [
        {
          id: 'dg-1',
          name: 'Phase 1',
          order: 'variable',
          sequence: [
            { mechanic: 'void-death' },
            { mechanic: 'void-aero-ii' },
            { mechanic: 'void-blizzard-ii' },
            { mechanic: 'doomsay' },
            { mechanic: 'void-aero-iii' },
            { mechanic: 'void-blizzard-iv' },
          ],
        },
        {
          id: 'dg-2',
          name: 'Phase 2',
          order: 'variable',
          sequence: [
            { note: 'Phase 1 repeats with changes: Doomsay more often, one Blizzard IV marker.' },
            { mechanic: 'bolt-of-darkness' },
            { mechanic: 'void-sprites' },
            { mechanic: 'void-death-iv' },
          ],
        },
      ],
    },
    {
      id: 'ferdiad-hollow',
      name: 'Ferdiad Hollow',
      subtitle: 'Boss 2',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Fix puddle colours for your weakness, read Atomos tethers for Wormhole, and never stand in the half Jester\'s Reward covers.',
      mechanics: [
        {
          id: 'jesters-reward',
          name: "Jester's Reward",
          tell: 'AoE covering half the room.',
          categories: ['cleave'],
          severity: 'lethal',
          action: 'Get to the uncovered half.',
          consequence: 'Instant death.',
          summary: true,
        },
        {
          id: 'blackfire',
          name: 'Blackfire',
          tell: 'Several circles that grow.',
          categories: ['aoe'],
          severity: 'lethal',
          action: 'Find a large gap between the circles and wait there.',
          summary: true,
        },
        {
          id: 'debilitator',
          name: 'Debilitator → Flameflow',
          tell: 'Everyone gets Fire or Water Resistance Down II; red and blue puddles spawn.',
          categories: ['debuff', 'puddle'],
          severity: 'high',
          action: 'Step on puddles to flip them: Fire-weak make them blue, Water-weak make them red.',
          consequence: 'Flameflow raid damage scales with the number of wrong-colour puddles.',
          summary: true,
        },
        {
          id: 'wormhole',
          name: 'Wormhole',
          tell: 'Atomos tethered to a yellow ring or a blue ball.',
          categories: ['tether', 'donut', 'aoe'],
          severity: 'high',
          action: 'Yellow ring: stand under the other yellow Atomos. Blue ball: stay away from the other blue Atomos.',
          consequence: 'Room-wide donut or large circle, plus Vulnerability Up.',
          details: [
            'Two blue tethers: stand in the perpendicular spot between them, avoiding the overlapping centre (death).',
            'Mixed tethers: stand under the other yellow-tethered Atomos.',
          ],
          summary: true,
        },
        {
          id: 'jongleurs-x',
          name: "Jongleur's X",
          categories: ['tankbuster'],
          severity: 'high',
          action: 'Tank: mitigate.',
          roles: { tank: 'Defensive cooldown.' },
          diagram: tankbuster({ caption: "Jongleur's X on the main tank.", alt: 'Tankbuster on the main tank.' }),
          summary: true,
        },
        {
          id: 'jesters-reap',
          name: "Jester's Reap",
          tell: 'Frontal cone.',
          categories: ['cone'],
          severity: 'moderate',
          action: 'Non-tanks stay out of the front.',
          summary: true,
        },
        {
          id: 'abyssal-scythe',
          name: 'Abyssal Scythe',
          tell: 'Red target markers on three players.',
          categories: ['spread', 'debuff'],
          severity: 'moderate',
          action: 'Marked players move away from everyone until the scythes land.',
          details: ['Scythes stay on the ground and hurt nearby players (Flesh Wound — Esuna).'],
          summary: true,
          uncertain: 'Name taken from the wiki; not found in game data under this spelling.',
        },
        {
          id: 'blackblot',
          name: 'Blackblot',
          tell: 'Stack marker.',
          categories: ['stack'],
          severity: 'moderate',
          action: 'Stack on the marked player.',
          summary: true,
          uncertain: 'Name taken from the wiki; not found in game data under this spelling.',
        },
        {
          id: 'petrifying-eye',
          name: 'Petrifying Eye',
          tell: 'Some adds cast a gaze during the Atomos phase.',
          categories: ['gaze'],
          severity: 'high',
          action: 'Look away from the casting add.',
          consequence: 'Petrification.',
          summary: true,
        },
        {
          id: 'atomos-phase',
          name: 'Wailing Atomos phase',
          tell: 'Around 60%: boss untargetable in the middle, Atomos around him.',
          categories: ['adds', 'line'],
          severity: 'high',
          action: 'Kill all adds; stay out of the front of the Atomos.',
          details: [
            "Atomos fire Ferdiad's Fool (Vulnerability Up).",
            'Lucky Pierrot: adds dash to edge Atomos and hit anyone in the way. Icefall drops a circle under a player.',
            "Jester's Jig: unavoidable room-wide damage once all adds die. Surviving adds get transported in again.",
          ],
          roles: { dps: 'Kill every add before they cycle back in.' },
          summary: false,
        },
      ],
      phases: [
        {
          id: 'fh-1',
          name: 'Before 60%',
          order: 'variable',
          sequence: [
            { mechanic: 'jongleurs-x' },
            { mechanic: 'jesters-reap' },
            { mechanic: 'abyssal-scythe' },
            { mechanic: 'debilitator' },
            { mechanic: 'wormhole' },
            { mechanic: 'blackfire' },
            { mechanic: 'blackblot' },
          ],
        },
        {
          id: 'fh-2',
          name: 'Atomos phase',
          trigger: 'Around 60% HP',
          order: 'variable',
          sequence: [{ mechanic: 'atomos-phase' }, { mechanic: 'petrifying-eye' }, { mechanic: 'jesters-reward' }],
        },
      ],
    },
    {
      id: 'proto-ultima',
      name: 'Proto Ultima',
      subtitle: 'Boss 3',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Never stand in front of the boss (untelegraphed laser). Destroy the Aether Collectors and kill it before Supernova.',
      mechanics: [
        {
          id: 'diffractive-laser',
          name: 'Diffractive Laser',
          tell: 'No cast bar. Frontal cone tankbuster.',
          categories: ['tankbuster', 'cone'],
          severity: 'lethal',
          action: 'Non-tanks never stand in front of Proto Ultima.',
          roles: { tank: 'Keep it facing away from the alliance.' },
          summary: true,
        },
        {
          id: 'supernova',
          name: 'Supernova',
          tell: 'Slow cast while three Aether Collectors are up.',
          categories: ['enrage', 'adds'],
          severity: 'lethal',
          action: 'Destroy all three Aether Collectors, then kill the boss before the cast finishes.',
          consequence: 'Wipe.',
          roles: { dps: 'Collectors first — the boss is invulnerable until they are gone.' },
          summary: true,
        },
        {
          id: 'magitek-ray',
          name: 'Magitek Ray',
          tell: 'No cast bar. Three line lasers: one random direction, then 45° left and right of it.',
          categories: ['line'],
          severity: 'high',
          action: 'Move out of the first line and away from the two that follow at 45°.',
          summary: true,
        },
        {
          id: 'citadel-buster',
          name: 'Citadel Buster',
          tell: 'Telegraphed line through the middle.',
          categories: ['line'],
          severity: 'high',
          action: 'Step out of the line.',
          summary: true,
        },
        {
          id: 'flare-star',
          name: 'Flare Star',
          tell: 'Proximity markers; later two more spawn opposite each other.',
          categories: ['proximity'],
          severity: 'high',
          action: 'Move as far from the markers as possible.',
          details: ['Eikonizer: stack in the middle first, then go to the walls.', 'Outside the arena becomes Aetherial Pool (knockback).'],
          summary: true,
        },
        {
          id: 'light-pillar',
          name: 'Light Pillar',
          tell: 'Circles that follow random players.',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Keep moving out of the circle.',
          summary: true,
        },
        {
          id: 'aetherochemical-flare',
          name: 'Aetherochemical Flare',
          categories: ['raidwide'],
          severity: 'moderate',
          action: 'Heal through.',
          diagram: raidwide({ caption: 'Raid-wide damage.' }),
          summary: true,
        },
        {
          id: 'dreadnaughts',
          name: 'Allagan Dreadnaught',
          tell: 'Two adds spawn.',
          categories: ['adds', 'cone', 'aoe'],
          severity: 'moderate',
          action: 'Tanks pick them up; dodge Rotoswipe (cone) and Wrecking Ball (circle).',
          roles: { tank: 'Grab a Dreadnaught each.' },
          summary: false,
        },
        {
          id: 'proto-bits',
          name: 'Proto Bits',
          tell: 'Several immobile adds.',
          categories: ['adds', 'donut', 'cone'],
          severity: 'moderate',
          action: 'Kill them quickly; dodge Integrated Aetheromodulator (narrow donut) and the big Diffractive Laser cone.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'pu-1',
          name: 'Opening',
          order: 'variable',
          sequence: [
            { mechanic: 'aetherochemical-flare' },
            { mechanic: 'magitek-ray' },
            { mechanic: 'diffractive-laser' },
            { mechanic: 'light-pillar' },
          ],
        },
        {
          id: 'pu-2',
          name: 'First intermission',
          trigger: 'HP threshold',
          order: 'variable',
          sequence: [
            { mechanic: 'flare-star' },
            { mechanic: 'citadel-buster' },
            { mechanic: 'dreadnaughts' },
            { mechanic: 'proto-bits' },
          ],
        },
        {
          id: 'pu-3',
          name: 'Aether Collectors',
          trigger: 'Second HP threshold',
          order: 'fixed',
          sequence: [{ mechanic: 'supernova' }],
        },
      ],
    },
    {
      id: 'scathach',
      name: 'Scathach',
      subtitle: 'Boss 4',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: 'Drag Connla away, kill Shadow Limbs, freeze when shadows gather, and clear every add during the 50% cocoon.',
      mechanics: [
        {
          id: 'connla',
          name: 'Pitfall → Connla',
          tell: 'Proximity AoE; the add Connla spawns from it.',
          categories: ['proximity', 'adds', 'tether'],
          severity: 'lethal',
          action: 'Off-tank grabs Connla and drags it far from Scathach; kill it.',
          consequence: 'Near Scathach it tethers and boosts her damage; left alive it wipes the raid.',
          roles: { tank: 'Off-tank: pick up Connla immediately and pull it away.', dps: 'Burn Connla.' },
          diagram: connla,
          summary: true,
        },
        {
          id: 'shadow-limbs',
          name: 'Shadow Limbs',
          tell: 'Giant hands tether to a player and follow them.',
          categories: ['adds', 'tether'],
          severity: 'lethal',
          action: 'Tethered player faces the limb to stop it; everyone kills the limbs.',
          consequence: 'A limb that reaches its player kills them. Limbs can switch tethers.',
          summary: true,
        },
        {
          id: 'cocoon',
          name: 'Cocoon (50%)',
          tell: 'Scathach wraps in a cocoon and adds spawn; towers appear.',
          categories: ['adds', 'tower', 'enrage'],
          severity: 'lethal',
          action: 'Kill every add before she emerges; one player per tower.',
          consequence: 'Any add left alive wipes the raid.',
          details: ['Adds: Shadowcourt Jesters, Chimera Poppets, Shadowcourt Hound (interruptible).'],
          summary: true,
        },
        {
          id: 'shadow-links',
          name: 'Shadows gather on the floor',
          tell: 'Message "Shadows gather on the floor" and the room darkens.',
          categories: ['arena', 'debuff'],
          severity: 'high',
          action: 'Stop moving completely.',
          consequence: 'Shadow hands grab you: Slow and Bleeding.',
          summary: true,
        },
        {
          id: 'shadespin',
          name: 'Shadespin',
          tell: 'Her wings extend over two opposite quadrants.',
          categories: ['cone'],
          severity: 'high',
          action: 'Stand in a quadrant her wings are not over.',
          details: ['Occasionally she dashes during wings-out and follows with a bigger melee AoE — leave melee after the dash.'],
          diagram: shadespin,
          summary: true,
        },
        {
          id: 'thirty-thorns',
          name: 'Thirty Thorns',
          tell: 'Untelegraphed three-part tankbuster.',
          categories: ['tankbuster', 'aoe'],
          severity: 'high',
          action: 'Tank mitigates; melee leave melee range for the short AoE right after.',
          roles: { tank: 'Mitigate all three hits.' },
          summary: true,
        },
        {
          id: 'thirty-arrows',
          name: 'Thirty Arrows',
          tell: 'Blue pool, then an asterisk or line pattern from it.',
          categories: ['line'],
          severity: 'moderate',
          action: 'Stand between the lines.',
          summary: true,
        },
        {
          id: 'shadethrust-s',
          name: 'Shadethrust',
          tell: 'Line toward a party member.',
          categories: ['line'],
          severity: 'moderate',
          action: 'Sidestep.',
          summary: false,
        },
        {
          id: 'nox-orbs',
          name: 'Nox',
          tell: 'Red and black circle markers on some players.',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Marked players keep moving to bait the orbs away from the group.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'sc-1',
          name: 'Until 50%',
          order: 'variable',
          sequence: [
            { mechanic: 'thirty-thorns' },
            { mechanic: 'shadespin' },
            { mechanic: 'shadow-links' },
            { mechanic: 'shadethrust-s' },
            { mechanic: 'connla' },
            { mechanic: 'nox-orbs' },
            { mechanic: 'shadow-limbs' },
            { mechanic: 'thirty-arrows' },
          ],
        },
        { id: 'sc-2', name: 'Cocoon', trigger: 'At 50% HP', order: 'fixed', sequence: [{ mechanic: 'cocoon' }] },
      ],
    },
    {
      id: 'diabolos',
      name: 'Diabolos',
      subtitle: 'Boss 5 · Diabolos → Lifegate → Diabolos Hollow',
      coverage: { summary: 'complete', detailed: 'partial' },
      overview:
        'Look away from Nightmare, hug him for Terror, and send a team through Diabolic Gate. Hollow Camisado crits while his shield is up.',
      mechanics: [
        {
          id: 'hollow-nightmare',
          name: 'Nightmare / Hollow Nightmare',
          tell: 'Gaze cast from Diabolos.',
          categories: ['gaze'],
          severity: 'lethal',
          action: 'Turn your back to Diabolos.',
          consequence: 'Nightmare: Sleep. Hollow Nightmare: Doom.',
          diagram: lookAway({ caption: 'Face away from Diabolos.', alt: 'Everyone turns away from Diabolos so the gaze does not land.' }),
          summary: true,
        },
        {
          id: 'diabolic-gate',
          name: 'Diabolic Gate',
          tell: 'A gate opens; a group goes inside.',
          categories: ['adds', 'arena'],
          severity: 'lethal',
          action: 'Gate team: go in and kill the add (Shadow Dahak). Stay on the platform inside.',
          consequence: 'Failing wipes the alliance. Outside the platform inside the gate is instant death.',
          summary: true,
        },
        {
          id: 'hollow-camisado',
          name: 'Hollow Camisado',
          tell: 'Heavy tankbuster; guaranteed critical while his absorb shield is up.',
          categories: ['tankbuster'],
          severity: 'lethal',
          action: 'Tank: big cooldown every time until the shield breaks.',
          roles: { tank: 'Use your strongest mitigation.', healer: 'Keep the tank topped at all times.' },
          diagram: tankbuster({ caption: 'Hollow Camisado on the main tank.', alt: 'Heavy tankbuster on the main tank.' }),
          summary: true,
        },
        {
          id: 'terror',
          name: 'Ultimate Terror / Hollow Terror',
          tell: 'Donut around Diabolos.',
          categories: ['donut'],
          severity: 'high',
          action: 'Hug the boss (or go very far away).',
          diagram: hollowTerror,
          summary: true,
        },
        {
          id: 'hollow-night',
          name: 'Hollow Night',
          tell: 'Stack marker that is also a gaze, on one player.',
          categories: ['stack', 'gaze'],
          severity: 'high',
          action: 'Stack between the marked player and the boss while facing away from the marked player.',
          roles: { dps: 'If marked: step slightly away from the boss so others can stand in front of you.' },
          diagram: hollowNight,
          summary: true,
        },
        {
          id: 'particle-beam',
          name: 'Particle Beam',
          tell: 'Towers appear.',
          categories: ['tower'],
          severity: 'high',
          action: 'Soak the towers. The middle tower is for tanks only.',
          roles: { tank: 'Take the middle tower.' },
          diagram: particleBeam,
          summary: true,
          uncertain: 'Tower count and layout in the diagram are illustrative.',
        },
        {
          id: 'nox-diabolos',
          name: 'Nox',
          tell: 'Big AoEs chase two players.',
          categories: ['aoe'],
          severity: 'high',
          action: 'If chased: run away from the alliance and keep running until it ends.',
          summary: true,
        },
        {
          id: 'earth-shaker',
          name: 'Earth Shaker',
          tell: 'Three players marked; cones from the boss toward them.',
          categories: ['cone', 'spread'],
          severity: 'moderate',
          action: 'Marked players spread away from everyone.',
          diagram: earthShaker,
          summary: true,
        },
        {
          id: 'blindside',
          name: 'Blindside',
          tell: 'Stack marker on the tank.',
          categories: ['stack'],
          severity: 'moderate',
          action: 'Stack on the tank.',
          summary: true,
        },
        {
          id: 'critical-gravity',
          name: 'Critical Gravity',
          tell: 'Red orbs at the arena edge.',
          categories: ['aoe'],
          severity: 'moderate',
          action: 'Soak the orbs at the edge so they do not splash the group.',
          summary: true,
        },
        {
          id: 'omen',
          name: 'Ruinous Omen / Hollow Omen',
          categories: ['raidwide'],
          severity: 'moderate',
          action: 'Heal through.',
          summary: false,
        },
        {
          id: 'night-terror',
          name: 'Night Terror',
          tell: 'Phase 1 stack marker on a random player.',
          categories: ['stack'],
          severity: 'moderate',
          action: 'Stack to share damage.',
          summary: false,
        },
        {
          id: 'shadethrust-d',
          name: 'Shadethrust',
          tell: 'Line in front of Diabolos.',
          categories: ['line'],
          severity: 'moderate',
          action: 'Move to his sides or back.',
          summary: false,
        },
        {
          id: 'lifegate',
          name: 'Lifegate',
          tell: 'Intermission between Diabolos and Diabolos Hollow.',
          categories: ['adds'],
          severity: 'high',
          action: 'Kill the Lifegate five times; kill Deathgates when they appear.',
          details: ['Each kill refills it with more max HP.', 'Deathgates left alive spawn Blood Hounds.'],
          roles: { dps: 'Switch to Deathgates whenever they spawn.' },
          summary: false,
        },
        {
          id: 'double-edge',
          name: 'Double Edge',
          tell: 'Diabolos gains Keen Edge.',
          categories: ['debuff'],
          severity: 'low',
          action: 'He hits harder but takes damage over time — heal through.',
          summary: false,
        },
      ],
      phases: [
        {
          id: 'db-1',
          name: 'Diabolos',
          order: 'variable',
          sequence: [
            { mechanic: 'hollow-nightmare', note: 'Nightmare (Sleep).' },
            { mechanic: 'terror', note: 'Ultimate Terror.' },
            { mechanic: 'omen', note: 'Ruinous Omen.' },
            { mechanic: 'night-terror' },
            { mechanic: 'shadethrust-d' },
            { note: 'Melee and tanks can stun most of his casts.' },
          ],
        },
        { id: 'db-2', name: 'Lifegate', order: 'fixed', sequence: [{ mechanic: 'lifegate' }] },
        {
          id: 'db-3',
          name: 'Diabolos Hollow',
          order: 'variable',
          sequence: [
            { note: 'Checkpoint. He starts with an absorb shield that makes every attack crit.' },
            { mechanic: 'hollow-camisado' },
            { mechanic: 'hollow-nightmare', note: 'Hollow Nightmare (Doom).' },
            { mechanic: 'terror', note: 'Hollow Terror.' },
            { mechanic: 'blindside' },
            { mechanic: 'earth-shaker' },
            { mechanic: 'nox-diabolos' },
            { mechanic: 'hollow-night' },
            { mechanic: 'particle-beam' },
            { mechanic: 'diabolic-gate' },
            { mechanic: 'critical-gravity' },
            { mechanic: 'double-edge' },
          ],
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
      'Single community source; boss order includes Proto Ultima (added after launch). Alliance assignments (which alliance takes towers/gate) are not documented in the source.',
  },
};

// ─────────────────────────── V2: a visual for every mechanic ───────────────────────────

const ALLIANCE = 'One 8-player party of the 24-player alliance shown.';
const ILLUSTRATIVE = 'Shape sizes and positions are illustrative.';

const blackfire: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Blackfire: several circles appear', duration: 1800 },
    { caption: 'They grow — move into the widest gap', duration: 2600 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(i * 45, 16), polar(205 + (i % 4) * 6, 30 + (i % 2) * 6)]])),
    ),
  ],
  effects: [
    ...[0, 72, 144, 288].map((a): Effect => ({ kind: 'circle', at: polar(a, 26), r: 7, steps: [0, 0] })),
    ...[0, 72, 144, 288].map((a): Effect => ({ kind: 'circle', at: polar(a, 26), r: 18, steps: [1, 1], resolve: 1 })),
  ],
  alt: 'Blackfire places several circles that grow. Players move into the largest gap between them before they reach full size.',
  note: `${ALLIANCE} ${ILLUSTRATIVE}`,
  keyStep: 1,
};

const debilitator: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Fire-weak player; red and blue puddles spawn', duration: 2000 },
    { caption: 'Step on red puddles to turn them blue', duration: 2400 },
    { caption: 'Flameflow: fewer wrong puddles, less damage', duration: 2000 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -30] },
    ...players(FULL_PARTY, {
      ...Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(150 + i * 8, 16)]])),
      d1: [[6, 0], [-20, 10], [-20, 10]],
      d2: [[10, 6], [20, 12], [20, 12]],
    }),
  ],
  effects: [
    { kind: 'puddle', at: [-20, 10], r: 6, tone: 'fire', steps: [0, 0] },
    { kind: 'puddle', at: [-20, 10], r: 6, tone: 'ice', steps: [1, 2] },
    { kind: 'puddle', at: [20, 12], r: 6, tone: 'fire', steps: [0, 0] },
    { kind: 'puddle', at: [20, 12], r: 6, tone: 'ice', steps: [1, 2] },
    { kind: 'puddle', at: [0, 30], r: 6, tone: 'ice' },
    { kind: 'marker', marker: 'target', on: 'd1', steps: [0, 0] },
    { kind: 'raidwide', tone: 'fire', steps: [2, 2], resolve: 2 },
  ],
  alt: 'Players with Fire Resistance Down II step on red puddles to turn them blue (Water Resistance Down II players do the opposite). Flameflow then deals damage based on how many puddles are the wrong colour.',
  note: `${ALLIANCE} Puddle count illustrative.`,
  keyStep: 1,
};

const voidDeathIV: DiagramDef = {
  arena: { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'], grid: true },
  steps: [
    { caption: 'Grey squares pulse on the deck', duration: 2000 },
    { caption: 'Get off them before the cast ends', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -38] },
    ...players(FULL_PARTY, {
      t1: [[-30, -2], [-30, -32]],
      t2: [[0, 2], [30, -2]],
      h1: [[30, 30], [30, -30]],
      h2: [[-2, 30], [-28, 2]],
      d1: [[-30, 30], [-34, -34]],
      d2: [[4, -2], [26, 4]],
      d3: [[34, 34], [34, -24]],
      d4: [[2, 34], [-24, 6]],
    }),
  ],
  effects: [
    { kind: 'cell', cell: [1, 1], tone: 'poison', resolve: 1 },
    { kind: 'cell', cell: [0, 2], tone: 'poison', resolve: 1 },
    { kind: 'cell', cell: [2, 2], tone: 'poison', resolve: 1 },
    { kind: 'cell', cell: [1, 2], tone: 'poison', resolve: 1 },
  ],
  alt: 'Void Death IV makes some floor squares pulse; standing on one when the cast finishes is fatal, so players move to unmarked squares.',
  note: `${ALLIANCE} Square size and pattern illustrative.`,
  keyStep: 1,
};

const boltOfDarkness: DiagramDef = {
  arena: { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'] },
  steps: [
    { caption: 'Deathgaze flies beside the north wall', duration: 2000 },
    { caption: 'Go to the other wall', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [[0, -20], [0, -44]] },
    ...players(
      FULL_PARTY,
      Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [[-21 + (i % 4) * 14, i < 4 ? -30 : -10], [-21 + (i % 4) * 14, i < 4 ? 40 : 30]]])),
    ),
  ],
  effects: [{ kind: 'line', from: [-60, -30], dir: 90, width: 40, length: 120, steps: [1, 1], resolve: 1 }],
  alt: 'After Void Aero III, Deathgaze flies beside one purple wall and Bolt of Darkness covers that side of the deck. Players go to the opposite wall.',
  note: `${ALLIANCE} Width of the column is illustrative.`,
  keyStep: 1,
};

const blizzardII: DiagramDef = {
  arena: { shape: 'square', hazardSides: ['e', 'w'], wallSides: ['n', 's'] },
  steps: [
    { caption: 'Void Blizzard II: fan-shaped AoE', duration: 1900 },
    { caption: 'Move to the sides or the gaps', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -30], facing: 180 },
    ...players(FULL_PARTY, {
      t1: [[0, -16], [-30, -16]],
      t2: [[6, 0], [30, -16]],
      h1: [[-4, 10], [-30, 6]],
      h2: [[4, 14], [30, 6]],
      d1: [[-8, -4], [-36, -4]],
      d2: [[8, -6], [36, -4]],
      d3: [[-2, 22], [-24, 26]],
      d4: [[2, 26], [24, 26]],
    }),
  ],
  effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 70, r: 90, resolve: 1 }],
  alt: 'Void Blizzard II fans out in front of Deathgaze; players move to either side out of the fan.',
  note: `${ALLIANCE} Fan width illustrative.`,
  keyStep: 1,
};

const atomosPhase = addsAppear({
  adds: [
    { id: 'a1', pos: [0, -40], label: 'Atomos' },
    { id: 'a2', pos: [40, 0] },
    { id: 'a3', pos: [0, 40] },
    { id: 'a4', pos: [-40, 0] },
    { id: 'jester', pos: [16, 16], label: 'Add' },
  ],
  moves: { d1: [20, 20], d2: [12, 20], d3: [22, 12], d4: [14, 12], t2: [18, 10] },
  captions: ['Ferdiad untargetable; Atomos ring the arena', 'Kill the adds; stay out of the Atomos fronts'],
  extra: [
    { kind: 'line', from: [0, -40], dir: 180, width: 8, length: 80, tone: 'poison', steps: [1, 1] },
    { kind: 'line', from: [-40, 0], dir: 90, width: 8, length: 80, tone: 'poison', steps: [1, 1] },
  ],
  alt: "During the Atomos phase, Wailing Atomos around the edge shoot lines (Ferdiad's Fool) in front of them. Players kill the adds while staying out of those lines.",
  note: `${ALLIANCE} Add count and line positions illustrative.`,
});

const WORMHOLE_MID = ring(8, 12, 22.5);
const WORMHOLE_DONUT = cluster(8, [32, 0], 6.5);
const WORMHOLE_BLUE_SAFE: Record<string, [number, number]> = {
  t1: [-14, -28],
  t2: [14, -28],
  h1: [-22, -18],
  h2: [22, -18],
  d1: [-8, -20],
  d2: [8, -20],
  d3: [-18, -36],
  d4: [18, -36],
};

const wormhole: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Yellow ring enters a yellow Atomos and exits its yellow pair', duration: 2200 },
    { caption: 'Yellow ring = room-wide donut: stack right under the other yellow Atomos', duration: 2500 },
    { caption: 'Blue ball enters a blue Atomos and exits its blue pair', duration: 2200 },
    { caption: 'Blue ball = huge circle: run far away from the other blue Atomos', duration: 2500 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0] },
    { kind: 'add', id: 'ay1', pos: [-36, 0], label: 'Yellow', size: 3.6 },
    { kind: 'add', id: 'ay2', pos: [32, 0], label: 'Yellow', size: 3.6 },
    { kind: 'add', id: 'ab1', pos: [0, -36], label: 'Blue', size: 3.6 },
    { kind: 'add', id: 'ab2', pos: [0, 34], label: 'Blue', size: 3.6 },
    ...players(
      FULL_PARTY,
      Object.fromEntries(
        FULL_PARTY.map((m, i) => [m.id, [WORMHOLE_MID[i]!, WORMHOLE_DONUT[i]!, WORMHOLE_MID[i]!, WORMHOLE_BLUE_SAFE[m.id]!]]),
      ),
    ),
  ],
  effects: [
    // Yellow ring → donut on its yellow pair
    { kind: 'tether', from: 'boss', to: 'ay1', tone: 'warn', steps: [0, 0] },
    { kind: 'donut', at: 'ay1', inner: 4.5, outer: 7.5, tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-24, -10], to: [22, -10], steps: [0, 0] },
    { kind: 'donut', at: 'ay2', inner: 13.5, outer: 95, tone: 'warn', steps: [1, 1], resolve: 1 },
    { kind: 'circle', at: 'ay2', r: 12.5, tone: 'safe', steps: [1, 1] },
    // Blue ball → huge circle on its blue pair
    { kind: 'tether', from: 'boss', to: 'ab1', tone: 'ice', steps: [2, 2] },
    { kind: 'circle', at: 'ab1', r: 6.5, tone: 'ice', steps: [2, 2] },
    { kind: 'arrow', from: [12, -24], to: [12, 24], steps: [2, 2] },
    { kind: 'circle', at: 'ab2', r: 44, tone: 'ice', steps: [3, 3], resolve: 3 },
  ],
  alt: 'Ferdiad tethers a yellow ring or blue ball into one Atomos so it emerges from the matching-colour Atomos. A yellow ring fires a room-wide donut around the other yellow Atomos (stack underneath it); a blue ball fires a huge circle around the other blue Atomos (run far away from it).',
  keyStep: 1,
  note: `${ALLIANCE} Example Atomos layout; pair positions vary.`,
};

const dunScaithV = withVisuals(base, {
  // Deathgaze Hollow
  'void-death-iv': voidDeathIV,
  'bolt-of-darkness': boltOfDarkness,
  'void-blizzard-ii': blizzardII,
  'void-aero-ii': spreadOut({
    targets: ['d1', 'h2', 't2'],
    arena: ship,
    captions: ['Green markers on three players', 'Drop the tornadoes away from everyone'],
    alt: 'Three players get Void Aero II markers and move away from the party so their tornadoes land apart.',
    note: ALLIANCE,
  }),
  'void-sprites': addsAppear({
    arena: ship,
    adds: [
      { id: 's1', pos: [-26, 10], label: 'Sprite' },
      { id: 's2', pos: [26, 10], label: 'Sprite' },
    ],
    bossAt: [0, -34],
    moves: { d1: [-20, 18], d2: [-30, 20], d3: [20, 18], d4: [30, 20] },
    captions: ['Two Void Sprites spawn', 'DPS kill them from behind'],
    extra: [{ kind: 'cone', at: 's1', dir: 0, angle: 60, r: 18, tone: 'poison', steps: [1, 1] }],
    alt: 'Two Void Sprites appear; DPS attack them from outside their frontal Dark II cone.',
    note: ALLIANCE,
  }),
  // Ferdiad Hollow
  'jesters-reward': sideCleave({
    dangerDir: 90,
    captions: ["Jester's Reward: half the room is covered", 'Get to the other half'],
    alt: "Jester's Reward covers half of the room with a lethal AoE; everyone moves to the uncovered half.",
  }),
  blackfire,
  debilitator,
  wormhole,
  'jesters-reap': frontalCone({
    angle: 90,
    r: 36,
    captions: ["Jester's Reap: frontal cone", 'Only the tank in front'],
    alt: "Jester's Reap hits a cone in front of Ferdiad; everyone except the tank stays out.",
  }),
  'abyssal-scythe': spreadOut({
    targets: ['h1', 'd2', 'd4'],
    captions: ['Red markers on three players', 'Marked players move away from others'],
    alt: 'Three players are marked; they move away from the group so the scythes land apart.',
    note: ALLIANCE,
  }),
  blackblot: stackOn({
    target: 'h2',
    captions: ['Stack marker on one player', 'Everyone stacks on them'],
    alt: 'One player gets a stack marker; the party gathers on them to share the damage.',
    note: ALLIANCE,
  }),
  'petrifying-eye': lookAwayFrom({
    from: [28, -22],
    addGaze: true,
    label: 'Add',
    caption: 'Petrifying Eye: turn away from the casting add.',
    alt: 'An add casts a gaze; every player turns their back to that add.',
    note: ALLIANCE,
  }),
  'atomos-phase': atomosPhase,
  // Proto Ultima
  'diffractive-laser': frontalCone({
    angle: 100,
    r: 46,
    tankbuster: true,
    captions: ['No cast bar: cone in front of Proto Ultima', 'Non-tanks never stand in front'],
    alt: 'Diffractive Laser hits a cone in front of Proto Ultima without warning. Only the tank stands in front.',
  }),
  supernova: addsAppear({
    adds: [
      { id: 'c1', pos: polar(0, 34), label: 'Collector' },
      { id: 'c2', pos: polar(120, 34) },
      { id: 'c3', pos: polar(240, 34) },
    ],
    moves: { d1: polar(0, 27), d2: polar(120, 27), d3: polar(240, 27), d4: polar(10, 27), t2: polar(130, 27) },
    captions: ['Supernova cast starts; three Aether Collectors spawn', 'Destroy all three, then kill the boss'],
    extra: [{ kind: 'raidwide', tone: 'fire', steps: [0, 0] }],
    alt: 'Proto Ultima begins Supernova and three Aether Collectors appear. The alliance destroys the collectors to make the boss vulnerable and kill it before the cast completes.',
    note: ALLIANCE,
  }),
  'magitek-ray': linesPattern({
    lines: [
      { from: [0, 0], dir: 160, step: 1 },
      { from: [0, 0], dir: 115, step: 2 },
      { from: [0, 0], dir: 205, step: 2 },
    ],
    captions: ['No cast bar: first laser in a random direction', 'Step out of it', 'Two more fire 45° to each side'],
    safe: {
      t2: polar(320, 20),
      h1: polar(160, 24),
      h2: polar(160, 32),
      d1: polar(250, 24),
      d2: polar(280, 22),
      d3: polar(60, 22),
      d4: polar(20, 24),
    },
    alt: 'Magitek Ray fires one laser in a random direction, then two more at 45 degrees either side of it. Players move clear of all three lines.',
    note: ALLIANCE,
  }),
  'citadel-buster': linesPattern({
    lines: [{ from: [0, -60], dir: 180, width: 18, length: 120 }],
    captions: ['Line telegraph through the middle', 'Step out to either side'],
    safe: { t1: [-16, -14], h1: [-18, 10], h2: [18, 10], d1: [-20, 22], d2: [20, 22], d3: [-14, 28], d4: [14, 28] },
    bossAt: [16, -30],
    alt: 'Citadel Buster telegraphs a wide line through the middle of the arena; players step to either side.',
    note: ALLIANCE,
  }),
  'flare-star': proximityAway({
    at: [-20, -18],
    captions: ['Flare Star proximity marker', 'Move as far away as possible'],
    alt: 'A Flare Star marker deals less damage the farther you are; everyone moves to the far side.',
    note: ALLIANCE,
  }),
  'light-pillar': chased({
    target: 'd3',
    captions: ['Light Pillar follows a player', 'Keep moving', 'It never catches a moving player'],
    alt: 'Light Pillar circles follow random players; the targeted player keeps moving away from the group.',
    note: ALLIANCE,
  }),
  dreadnaughts: addsAppear({
    adds: [
      { id: 'n1', pos: [-26, -10], label: 'Dreadnaught' },
      { id: 'n2', pos: [26, -10], label: 'Dreadnaught' },
    ],
    moves: { t1: [-22, -16], t2: [22, -16] },
    captions: ['Two Allagan Dreadnaughts spawn', 'Each tank picks one up'],
    extra: [
      { kind: 'cone', at: 'n1', dir: 330, angle: 70, r: 16, steps: [1, 1] },
      { kind: 'circle', at: 'n2', r: 10, steps: [1, 1] },
    ],
    alt: 'Two Dreadnaughts appear and each tank holds one; players dodge their cone (Rotoswipe) and circle (Wrecking Ball).',
    note: ALLIANCE,
  }),
  'proto-bits': addsAppear({
    adds: ring(4, 28, 45).map((p, i) => ({ id: `b${i}`, pos: p, label: i === 0 ? 'Proto Bit' : undefined })),
    moves: { d1: polar(45, 21), d2: polar(135, 21), d3: polar(225, 21), d4: polar(315, 21) },
    captions: ['Immobile Proto Bits spawn', 'Kill them quickly'],
    extra: [{ kind: 'donut', at: 'boss', inner: 12, outer: 17, steps: [1, 1] }],
    alt: 'Several immobile Proto Bits appear around the arena; DPS kill them while avoiding the narrow donut and the large laser.',
    note: ALLIANCE,
  }),
  // Scathach
  'shadow-limbs': addsAppear({
    adds: [{ id: 'limb', pos: [[30, -20], [22, -8]], label: 'Limb' }],
    tethers: [['limb', 'h2']],
    moves: { d1: [24, -4], d2: [28, -12], d3: [18, -4] },
    captions: ['A Shadow Limb tethers to a player and follows', 'Face the limb; everyone kills it'],
    alt: 'A giant Shadow Limb tethers to one player and walks toward them. That player faces it to stop it while others destroy it.',
    note: ALLIANCE,
  }),
  cocoon: soakTowers({
    bossAt: [0, 0],
    towers: ring(4, 30, 45).map((at) => ({ at })),
    assign: { h1: 0, h2: 1, d3: 2, d4: 3 },
    captions: ['50%: Scathach cocoons; adds and towers appear', 'One player per tower; kill every add'],
    alt: 'At half health Scathach enters a cocoon. One player stands in each tower while the rest kill all the adds before she emerges.',
    note: `${ALLIANCE} Tower count illustrative.`,
  }),
  'shadow-links': {
    arena: { shape: 'circle' },
    steps: [
      { caption: 'Shadows gather on the floor', duration: 2000 },
      { caption: 'Stand still — moving players get grabbed', duration: 2400 },
    ],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, -6], facing: 180 },
      ...players(FULL_PARTY, {
        ...Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [polar(110 + i * 20, 20)]])),
        d4: [[24, 10], [30, 18]],
      }),
    ],
    effects: [
      { kind: 'raidwide', tone: 'poison' },
      { kind: 'circle', at: [30, 18], r: 5, tone: 'poison', steps: [1, 1], resolve: 1 },
    ],
    alt: 'When shadows gather on the floor, everyone stops moving. A player who keeps moving is grabbed by shadow hands (Slow and Bleeding).',
    note: ALLIANCE,
    keyStep: 1,
  },
  'thirty-thorns': {
    arena: { shape: 'circle' },
    steps: [
      { caption: 'Thirty Thorns: three hits on the tank', duration: 2200 },
      { caption: 'Then a short melee-range burst: step out', duration: 2400 },
    ],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      ...players(FULL_PARTY, {
        t1: [[0, -10], [0, -18]],
        t2: [[8, 6], [16, 12]],
        h1: [polar(150, 26)],
        h2: [polar(210, 26)],
        d1: [[-7, 6], [-15, 12]],
        d2: [[7, 8], [14, 16]],
        d3: [polar(170, 28)],
        d4: [polar(190, 30)],
      }),
    ],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', steps: [0, 0], resolve: 0 },
      { kind: 'circle', at: 'boss', r: 12, steps: [1, 1], resolve: 1 },
    ],
    alt: 'Thirty Thorns hits the tank three times, then a short melee-range AoE goes off around Scathach; melee step out of range.',
    note: ALLIANCE,
    keyStep: 1,
  },
  'thirty-arrows': linesPattern({
    lines: [0, 45, 90, 135].map((a) => ({ from: polar(a + 180, 60, [10, 6]), dir: a, width: 6, length: 120 })),
    captions: ['Blue pool, then an asterisk of lines', 'Stand between the lines'],
    safe: Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, polar(22.5 + i * 45, 20 + (i % 2) * 6, [10, 6])])),
    bossAt: [-30, -30],
    alt: 'Thirty Arrows marks a blue pool, then fires lines outward from it in an asterisk pattern. Players stand in the wedges between lines.',
    note: `${ALLIANCE} Pattern shows the asterisk variant.`,
  }),
  'shadethrust-s': lineAt({
    target: 'd2',
    captions: ['Shadethrust: line toward a player', 'Sidestep'],
    alt: 'Scathach thrusts a line toward one player, who steps sideways out of it.',
    note: ALLIANCE,
  }),
  'nox-orbs': chased({
    target: 'h1',
    captions: ['Red and black marker on a player', 'Keep moving away from the group', 'The orbs land behind you'],
    alt: 'A marked player keeps moving away from the party so the orbs that follow them land away from everyone.',
    note: ALLIANCE,
  }),
  // Diabolos
  'diabolic-gate': addsAppear({
    adds: [{ id: 'gate', pos: [32, -18], label: 'Gate' }],
    moves: { t2: [30, -14], d1: [34, -12], d2: [28, -20], h2: [36, -18] },
    captions: ['Diabolic Gate opens', 'Gate team goes in and kills Shadow Dahak'],
    alt: 'A gate opens at the arena edge. A team goes through it to kill the add inside; failing wipes the alliance.',
    note: `${ALLIANCE} Which players form the gate team is a group decision.`,
  }),
  'nox-diabolos': chased({
    target: 'd3',
    captions: ['Nox: a big AoE chases a player', 'Run away from the alliance', 'Keep running until it ends'],
    alt: 'Nox AoEs chase two players; each keeps running away from the alliance until the chase ends.',
    note: ALLIANCE,
  }),
  blindside: stackOn({
    target: 't1',
    at: [0, -16],
    captions: ['Blindside: stack marker on the tank', 'Stack on the tank'],
    alt: 'Blindside places a stack marker on the tank; everyone shares it.',
    note: ALLIANCE,
  }),
  'critical-gravity': soakTowers({
    bossAt: [0, 0],
    towers: [{ at: polar(60, 40), tone: 'fire' }, { at: polar(200, 40), tone: 'fire' }, { at: polar(300, 40), tone: 'fire' }],
    assign: { t2: 0, h2: 1, d1: 2 },
    captions: ['Red orbs at the arena edge', 'Soak them at the edge, away from the group'],
    alt: 'Critical Gravity drops red orbs at the edge; players soak them out there so the splash misses the group.',
    note: `${ALLIANCE} Orb count illustrative.`,
  }),
  omen: raidwide({ caption: 'Ruinous / Hollow Omen: raid-wide damage.', alt: 'Unavoidable raid-wide damage.' }),
  'night-terror': stackOn({
    target: 'd2',
    captions: ['Night Terror: stack marker on a random player', 'Stack to share'],
    alt: 'A random player gets a stack marker; everyone shares it.',
    note: ALLIANCE,
  }),
  'shadethrust-d': linesPattern({
    lines: [{ from: [0, 0], dir: 0, width: 14, length: 60 }],
    captions: ['Shadethrust: line in front of Diabolos', 'Move to his sides or back'],
    safe: { t1: [-14, -4] },
    alt: 'Diabolos thrusts a line straight in front; everyone, tank included, moves to his sides or back.',
    note: ALLIANCE,
  }),
  lifegate: addsAppear({
    adds: [
      { id: 'life', pos: [0, -24], label: 'Lifegate' },
      { id: 'death1', pos: [-36, 12], label: 'Deathgate' },
      { id: 'death2', pos: [36, 12] },
    ],
    bossAt: null,
    moves: { d3: [-30, 14], d4: [-32, 8], d1: [-6, -18], d2: [6, -18], t1: [0, -18] },
    captions: ['Lifegate intermission; Deathgates appear', 'Kill Deathgates when they spawn; kill the Lifegate five times'],
    alt: 'Between phases the alliance kills the Lifegate five times, switching to Deathgates as they appear so no Blood Hounds spawn.',
    note: ALLIANCE,
  }),
  'double-edge': tankbuster({
    caption: 'Keen Edge: his hits get stronger while he takes damage over time.',
    alt: 'Diabolos gains Keen Edge; heal the tank through stronger hits.',
    note: ALLIANCE,
  }),
});

export const dunScaith = withTips(dunScaithV, {
  'shadow-limbs': { dps: 'Kill the limbs before they reach their player.' },
  cocoon: { dps: 'Kill every add before Scathach emerges.' },
});
