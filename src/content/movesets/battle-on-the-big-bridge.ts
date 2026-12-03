import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/Battle_on_the_Big_Bridge";
const field = "https://ffxiv.gamerescape.com/wiki/Battle_on_the_Big_Bridge";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/battle-on-the-big-bridge.html";

export const battleOnTheBigBridgeMoveset: Moveset = {
  dutyId: 'battle-on-the-big-bridge',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Akurōsia — Battle on the Big Bridge", url: logs, supports: "Logged English action names and enemy roster.", accessed: researchedOn },
    { title: "Console Games Wiki — Battle on the Big Bridge", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Gamer Escape — Battle on the Big Bridge", url: field, supports: "Combat actions, three phases and bridge enemy names.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand response to Toad and the Enkidu pursuit.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_early_arr subagent', method: 'subagent',
    encounters: ['gilgamesh'], added: 7,
    notes: "Read both arena phases and the bridge adds. Log-only attacks lack sufficient geometry for cards.",
  },
  encounters: [{
    encounterId: 'gilgamesh',
    entries: [
      { kind: "cast", name: "Bitter End", effect: "A frontal cone that can be dodged.", sources: [cw, field], covers: 'cleave' },
      { kind: "cast", name: "Pradamante", effect: "Instant splash centered on a player.", sources: [cw, field], covers: 'pradamante' },
      { kind: "cast", name: "Frog Song", effect: "Transforms targets that must evade Enkidu.", sources: [cw, field, run, logs], covers: 'toad' },
      { kind: "add", name: "Enkidu", effect: "The rooster chases and harms Toaded players.", sources: [cw, field, run], covers: 'toad' },
      { kind: "cast", name: "Tiny Song", effect: "Shrinks and slows targets that Gilgamesh can chase with Bitter End.", sources: [cw, field, logs], covers: 'minimum' },
      { kind: "cast", name: "Rocket Punch", effect: "A hit inflicts Confusion, which can be cleared by healing the target to full.", sources: [cw, field], covers: 'confusion' },
      { kind: "cast", name: "Grovel", effect: "A small circle centered on Gilgamesh after the cast.", sources: [cw, field], covers: 'grovel' },
      { kind: "cast", name: "Bomb", effect: "A point-blank blast precedes Gilgamesh's retreat.", sources: [cw, field], covers: 'bomb' },
      { kind: "transition", name: "Crossing", effect: "The party fights bridge enemies before re-engaging Gilgamesh.", sources: [cw, field], covers: 'crossing' },
      { kind: "add", name: "Crossing Bateleur", effect: "An enemy in the bridge waves.", sources: [field], covers: 'crossing' },
      { kind: "add", name: "Crossing Hippocerf", effect: "An enemy in the bridge waves.", sources: [field], covers: 'crossing' },
      { kind: "cast", name: "Whirlwind Slash", effect: "A close circle around Gilgamesh in the final arena.", sources: [cw, field], covers: 'whirlwind-slash' },
      { kind: "cast", name: "Giga Jump", effect: "Gilgamesh lands on a marked player and damages nearby allies.", sources: [cw, field], covers: 'jump' },
      { kind: "arena", name: "Whirlwinds", effect: "Lingering twisters explode on contact and disrupt movement.", sources: [cw, field], covers: 'whirlwinds' },
      { kind: "add", name: "Bomb (add)", effect: "Gilgamesh leaves a Bomb as he retreats.", sources: [logs], covers: 'bomb' },
      { kind: "cast", name: "Burst", effect: "The Bomb's explosion.", sources: [logs], covers: 'bomb' },
      { kind: "cast", name: "Wind Slash", effect: "Logged area damage in the second arena.", sources: [logs] },
      { kind: "cast", name: "Shriek", effect: "Crossing Hippocerf attack.", sources: [logs] },
      { kind: "cast", name: "Beak Snap", effect: "Crossing Hippocerf attack.", sources: [logs] },
      { kind: "cast", name: "Wing Cutter", effect: "Crossing Bateleur attack.", sources: [logs] },
      { kind: "cast", name: "Peck", effect: "Crossing Bateleur attack.", sources: [logs] },
    ],
  }],
};
