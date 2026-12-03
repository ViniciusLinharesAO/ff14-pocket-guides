import { addsAppear, frontalCone, inOrOut, raidwide, ring, spreadOut } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { battleInTheBigKeepMoveset } from '../movesets/battle-in-the-big-keep';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "battle-in-the-big-keep",
  difficulty: "normal",
  sources: battleInTheBigKeepMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: battleInTheBigKeepMoveset.researchedOn,
    notes: "Audited inventory gaps: Web, Dragon's Lair, Declaration, Buffet, Turbulence, Dragonspirit, Atrophy. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "gilgamesh-enkidu", name: "Gilgamesh & Enkidu",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Focus Enkidu first. Inside the keep, move Gilgamesh away from bound players and destroy the Dragon’s Heads before Dragonstrike.",
    mechanics: [
      {
        id: "enkidu", name: "Enkidu / White Wind", categories: ["adds"], severity: "high",
        tell: "Gilgamesh fights beside Enkidu, who can heal him with White Wind.",
        action: "Tank the two separately and defeat Enkidu before the party moves into the keep.",
        summary: true,
        roles: {"tank":"Pick up one enemy each. Cover the other tank if transformation prevents them acting.","dps":"Focus Enkidu first. Damage dealt to Gilgamesh resets between rooms."},
      },
      {
        id: "missile", name: "Missile", categories: ["spread"], severity: "high",
        tell: "A crosshair marks one player for a splash hit.",
        action: "If marked, move clear of the group. Leave space around anyone marked.",
        summary: true,
      },
      {
        id: "minimum", name: "Tiny Song / Minimum", categories: ["tether","debuff"], severity: "high",
        tell: "Two players shrink and are tethered together.",
        action: "Run toward your tether partner until Minimum clears.",
        summary: true,
      },
      {
        id: "chicken", name: "Cockcrow / Mini Tornado", categories: ["debuff","arena"], severity: "high",
        tell: "Players turn into chickens while wind pools linger on the floor.",
        action: "If you are a chicken, walk through a wind pool to remove it. Everyone else goes around.",
        summary: true,
        details: ["Normal players take damage and are knocked upward. Chickens still get knocked upward when clearing a pool."],
      },
      {
        id: "bitter", name: "Bitter End", categories: ["cone"], severity: "moderate",
        tell: "Gilgamesh cleaves in the direction he faces.",
        action: "Keep clear of the front of Gilgamesh.",
        summary: false,
      },
      {
        id: "soundwave", name: "Eerie Soundwave", categories: ["cone"], severity: "moderate",
        tell: "Enkidu aims a cone at a player.",
        action: "Move to the side of the cone to dodge it.",
        summary: false,
      },
      {
        id: "splash", name: "Aero II / Pradamante", categories: ["spread"], severity: "moderate",
        tell: "Enkidu or Gilgamesh splashes a random target.",
        action: "Keep loose spacing to limit damage to nearby allies.",
        summary: false,
      },
      {
        id: "whirlwind", name: "Whirlwind Slash", categories: ["aoe"], severity: "moderate",
        tell: "Gilgamesh prepares a wide attack centered on himself.",
        action: "Get clear of Gilgamesh before the circle resolves.",
        summary: false,
      },
      {
        id: "chain", name: "Enchain / Iron Chain", categories: ["adds","debuff"], severity: "high",
        tell: "A player is pinned in a targetable Iron Chain and starts bleeding.",
        action: "Move Gilgamesh away from the trapped player, then destroy the Iron Chain.",
        summary: true,
        roles: {"tank":"Drag Gilgamesh away from the chain so it takes more damage.","dps":"Switch to the chain as soon as it appears."},
      },
      {
        id: "icewind", name: "Icewind", categories: ["line","aoe"], severity: "high",
        tell: "Two sets of intersecting lines cover alternating safe squares.",
        action: "Stand in a gap first. Step onto one of the lines after it resolves.",
        summary: true,
      },
      {
        id: "bloom", name: "Bloomshower", categories: ["aoe"], severity: "moderate",
        tell: "Pink curved telegraphs form a flower pattern.",
        action: "Move into an open gap and wait for the pink areas to resolve.",
        summary: false,
      },
      {
        id: "sword", name: "Sword Dance", categories: ["tankbuster","cone"], severity: "high",
        tell: "Gilgamesh winds up several hits to his front.",
        action: "Stay away from the front. The tank can move through Gilgamesh as the swings begin.",
        summary: true,
      },
      {
        id: "jump", name: "Giga Jump / Masamune", categories: ["aoe","line"], severity: "high",
        tell: "Gilgamesh jumps to a player, then rushes back toward his active tank.",
        action: "Give the jump target room, then sidestep the return lane to the tank.",
        summary: true,
      },
      {
        id: "heads", name: "Dragon’s Heads / Dragonstrike", categories: ["adds","enrage","line"], severity: "lethal",
        tell: "Four heads appear around the room and fire Dragonfire lines.",
        action: "Destroy as many heads as possible before Dragonstrike. Sidestep their Dragonfire as you switch.",
        summary: true,
        roles: {"dps":"Burn the heads as soon as they appear.","healer":"Mitigate and heal the raidwide hits if heads survive."},
        details: ["Each surviving head adds damage to the final volley."],
      },
      {
        id: "orbs", name: "Electrogenetic Force / Lightning Orbs", categories: ["arena","aoe"], severity: "high",
        tell: "Lightning orbs appear in the middle or around the outside, then in the opposite region.",
        action: "Start on the clear part of the floor. Swap to the area that just exploded before the next set hits.",
        summary: true,
      },
      {
        id: "moon", name: "Moonlight", categories: ["raidwide"], severity: "moderate",
        tell: "Gilgamesh hits across the room inside the keep.",
        action: "Stay in healing range and mitigate the roomwide hit.",
        summary: false,
      },
    ],
    phases: [
      {
        id: "courtyard", name: "Gilgamesh and Enkidu", order: "variable",
        sequence: [
          { mechanic: "enkidu" },
          { mechanic: "missile" },
          { mechanic: "minimum" },
          { mechanic: "chicken" },
          { mechanic: "bitter" },
          { mechanic: "splash" },
          { mechanic: "whirlwind" },
          { mechanic: "soundwave" },
        ],
      },
      {
        id: "keep", name: "Gilgamesh inside the keep", order: "variable",
        sequence: [
          { mechanic: "chain" },
          { mechanic: "icewind" },
          { mechanic: "bloom" },
          { mechanic: "sword" },
          { mechanic: "jump" },
          { mechanic: "heads" },
          { mechanic: "orbs" },
          { mechanic: "moon" },
          { mechanic: "whirlwind" },
        ],
      },
    ],
  }],
};

export const battleInTheBigKeep = withVisuals(guide, {
  "enkidu": addsAppear({adds: [{id: "enkidu",pos: [25,-14],label: "Enkidu"}],moves: {t1: [-17,-17],t2: [25,-26],d1: [16,-2],d2: [30,0],d3: [23,12]},bossAt: [-20,-5],captions: ["Gilgamesh and Enkidu enter together","Split the tanks and focus Enkidu"],alt: "One tank holds each enemy. Focus Enkidu first because Gilgamesh resets when the keep opens.",note: "Positions are schematic."}),
  "missile": spreadOut({targets: ["d3"],captions: ["Missile targets a player","Take the marked hit away from the group"],alt: "Take the marked hit away from the group.",note: "Example target and radius."}),
  "minimum": trialSequence({
    captions: ["Tiny Song tethers two shrunken players","Meet your tether partner to clear Minimum"],
    alt: "The two tethered players come together until the size and damage penalties clear.",
    effects: [{ kind: 'tether', from: 'd1', to: 'h2', steps: [0,0] }, { kind: 'circle', at: [0,29], r: 9, tone: 'safe', steps: [1,1] }],
    frames: [{ d1:[-25,27], h2:[25,27] }, { d1:[-4,28], h2:[4,28], d2:[-17,31] }],
  }),
  "chicken": trialSequence({
    captions: ["Cockcrow turns a player into a Chicken","The chicken clears a wind pool"],
    alt: "Only the transformed player should touch the tornado. The chicken is launched but avoids its damage.",
    effects: [
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0,0] },
      { kind: 'puddle', at: [-25,20], r: 8, tone: 'warn', steps: [0,1] },
      { kind: 'arrow', from: [-9,22], to: [-25,20], steps: [1,1] },
    ],
    frames: [{ d2:[-10,23] }, { d2:[-25,20], d3:[-20,5] }],
  }),
  "bitter": frontalCone({tankbuster: true,angle: 70,captions: ["Bitter End cleaves in front","Keep the front clear of the party"],alt: "The main tank keeps Gilgamesh facing away from the group.",note: "Cone dimensions are illustrative."}),
  "soundwave": trialSequence({
    captions: ["Enkidu aims Eerie Soundwave down a cone","Clear the cone before it hits"],
    alt: "Sidestep the cone Enkidu aims at a player.",
    entities: [add('enkidu','Enkidu',[-23,-16])],
    effects: [{ kind: 'cone', at: 'enkidu', dir: 90, angle: 65, r: 45, resolve: 1 }],
    frames: [{ t2:[2,-16] }, { t1:[2,7], t2:[4,-34], h1:[25,16], h2:[11,22], d1:[2,27], d2:[-14,28], d3:[-27,20], d4:[-21,4] }],
  }),
  "splash": spreadOut({targets: ["d3"],captions: ["Aero II and Pradamante targets a player","Leave gaps between players"],alt: "Leave gaps between players.",note: "Example target and radius."}),
  "whirlwind": inOrOut({shape: "circle",r: 21,captions: ["Whirlwind Slash hits around Gilgamesh","Move outside the close circle"],alt: "Move out of the point-blank Whirlwind Slash.",note: "Radius is illustrative."}),
  "chain": trialSequence({
    captions: ["Enchain pins a player in an Iron Chain","Pull Gilgamesh away and break the chain"],
    alt: "Moving Gilgamesh away weakens the chain. Free the pinned player by destroying it.",
    entities: [boss([[0,0],[-26,-17]],270), add('chain','Iron Chain',[19,15])],
    effects: [{ kind: 'tether', from: 'boss', to: 'chain', steps: [0,0] }, { kind: 'marker', marker: 'target', on: 'h2' }],
    frames: [{ h2:[19,15] }, { t1:[-36,-17], h2:[19,15], h1:[3,17], d1:[13,24], d2:[22,26], d3:[29,14] }],
  }),
  "icewind": trialSequence({
    captions: ["Icewind telegraphs a crossing set of lines","Wait in an open square for the first hit","Move onto the cleared lane"],
    alt: "Stand in a gap between the first lines. After they resolve, move into that cleared lane.",
    arena: { shape: 'square', edge: 'wall' },
    effects: [
      { kind: 'line', from: [0,-50], dir: 180, length: 100, width: 11, resolve: 1, steps: [0,1] },
      { kind: 'line', from: [-50,0], dir: 90, length: 100, width: 11, resolve: 1, steps: [0,1] },
      ...[-24,24].flatMap((axis): Effect[] => [
        { kind: 'line', from: [axis,-50], dir: 180, length: 100, width: 12, resolve: 2, steps: [1,2] },
        { kind: 'line', from: [-50,axis], dir: 90, length: 100, width: 12, resolve: 2, steps: [1,2] },
      ]),
    ],
    frames: [{}, wholeParty([[-17,-18], [18,-18], [-30,-32], [31,-31], [-18,18], [17,18], [-30,33], [31,33]]),
      wholeParty([[-2,-12], [2,-33], [-35,-2], [33,2], [-12,2], [13,-2], [-1,14], [2,34]])],
  }),
  "bloom": trialSequence({
    captions: ["Bloomshower covers the floor in pink petals","Stay in the nearest open gap"],
    alt: "Dodge the visible petal telegraphs. The drawing shows representative curved strips, so follow the clear gaps in game.",
    arena: { shape: 'square', edge: 'wall' },
    effects: [[-38,-38],[38,-38],[38,38],[-38,38]].map((at): Effect => ({ kind: 'donut', at: at as Vec, inner: 22, outer: 31, tone: 'poison', resolve: 1 })),
    frames: [{}, wholeParty([[0,-38], [0,38], [-38,0], [38,0], [-10,-10], [10,-10], [-10,10], [10,10]])],
  }),
  "sword": trialSequence({
    captions: ["Sword Dance starts a frontal series of hits","Step clear of the boss’s front"],
    alt: "Watch Gilgamesh’s facing. The tank can step through him, and everyone else stays clear of the front.",
    effects: [{ kind: 'cone', at: 'boss', dir: 0, r: 36, angle: 80, resolve: 1 }],
    frames: [{}, { t1: [2,10] }],
  }),
  "jump": trialSequence({
    captions: ["Giga Jump targets a player","Clear the landing area","Sidestep Masamune’s line back to the tank"],
    alt: "Keep away from the jump landing. The second attack travels from the landing point back toward the tank.",
    entities: [boss([[0,0],[0,32],[0,-32]],0)],
    effects: [{ kind: 'circle', at: [0,32], r: 10, resolve: 1, steps: [0,1] },
      { kind: 'line', from: [0,32], dir: 0, width: 12, length: 64, steps: [1,2], resolve: 2 }],
    frames: [{ d3:[0,32], t1:[0,-32] }, { d3:[14,34], t1:[0,-32], d1:[-17,25] },
      wholeParty([[0,-34],[16,-11],[18,3],[-17,2],[-21,23],[17,21],[16,34],[-23,35]])],
  }),
  "heads": addsAppear({adds: [{id: "head0",pos: [-29,-24],label: "Head"},{id: "head1",pos: [29,-24],label: "Head"},{id: "head2",pos: [29,24],label: "Head"},{id: "head3",pos: [-29,24],label: "Head"}],moves: {d1: [-21,-16],d2: [21,-16],d3: [21,16],d4: [-21,16]},captions: ["Four Dragon’s Heads appear","Destroy the heads before Dragonstrike"],alt: "Defeat the heads quickly because each surviving head adds a raidwide hit.",note: "Spawn positions are illustrative."}),
  "orbs": trialSequence({
    captions: ["The first orbs fill one part of the floor","Wait on the clear side of the pattern","Move onto the area that just exploded"],
    alt: "Dodge the first set and move into its cleared floor. The example starts with center orbs, but the outer set can come first.",
    arena: { shape: 'square', edge: 'wall' },
    effects: [{ kind: 'circle', at: [0,0], r: 22, tone: 'poison', resolve: 1, steps: [0,1] },
      { kind: 'donut', at: [0,0], inner: 22, outer: 65, tone: 'poison', resolve: 2, steps: [1,2] }],
    frames: [{}, wholeParty(ring(8,34)), wholeParty(ring(8,15))],
  }),
  "moon": raidwide({caption: "Moonlight hits the party",alt: "Treat Moonlight as a raidwide and recover together."}),
});
