import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/Battle_in_the_Big_Keep";
const field = "https://ffxiv.gamerescape.com/wiki/Battle_in_the_Big_Keep";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/battle-in-the-big-keep.html";

export const battleInTheBigKeepMoveset: Moveset = {
  dutyId: 'battle-in-the-big-keep',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Akurōsia — Battle in the Big Keep", url: logs, supports: 'Combat log action names, statuses and enemy roster.', accessed: researchedOn },
    { title: "Console Games Wiki — Battle in the Big Keep", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Gamer Escape — Battle in the Big Keep", url: field, supports: "Both phases, Enkidu casts, Iron Chain, dragons and alternating patterns.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand responses to Chicken, Minimum, Missile, chains and dragons.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_final_arr subagent', method: 'subagent',
    encounters: ['gilgamesh-enkidu'], added: 12,
    notes: "Compared both phases against logs and firsthand notes. Raise-floor safety for Moonlight, the first knockback's action name and some secondary effects remain unconfirmed.",
  },
  encounters: [{
    encounterId: 'gilgamesh-enkidu',
    entries: [
      { kind: "add", name: "Enkidu", effect: "A separately tanked enemy to defeat first.", sources: [cw, field], covers: 'enkidu' },
      { kind: "cast", name: "Aero II", effect: "Enkidu's target-centered splash.", sources: [cw, field], covers: 'splash' },
      { kind: "cast", name: "Web", effect: "Enkidu inflicts Heavy and Slow.", sources: [cw, field] },
      { kind: "cast", name: "Eerie Soundwave", effect: "A cone from Enkidu aimed at a player.", sources: [cw, field], covers: 'soundwave' },
      { kind: "cast", name: "White Wind", effect: "Enkidu heals Gilgamesh.", sources: [cw, field], covers: 'enkidu' },
      { kind: "cast", name: "Bitter End", effect: "Gilgamesh cleaves in front.", sources: [cw, field], covers: 'bitter' },
      { kind: "cast", name: "Missile", effect: "Enkidu marks a player with a crosshair for a splash hit.", sources: [logs, run], covers: 'missile' },
      { kind: "cast", name: "Minimum", effect: "Two shrunken players must come together to remove their tether.", sources: [cw, field, run], covers: 'minimum' },
      { kind: "cast", name: "Chicken", effect: "Transformed players cannot use regular actions but can clear wind pools.", sources: [cw, field, run], covers: 'chicken' },
      { kind: "arena", name: "Mini Tornado", effect: "A lingering wind pool damages and launches players unless they are chickens.", sources: [cw, field, run], covers: 'chicken' },
      { kind: "cast", name: "Whirlwind Slash", effect: "A point-blank circle around Gilgamesh.", sources: [cw, field], covers: 'whirlwind' },
      { kind: "cast", name: "Pradamante", effect: "A random target receives a splash hit.", sources: [cw, field], covers: 'splash' },
      { kind: "transition", name: "Enter the keep", effect: "Enkidu's defeat ends phase one and resets Gilgamesh's health.", sources: [cw, field], covers: 'enkidu' },
      { kind: "cast", name: "Moonlight", effect: "Roomwide damage during the second fight.", sources: [cw, field], covers: 'moon' },
      { kind: "cast", name: "Icewind", effect: "Two crisscrossing sets of lines cover different parts of the floor.", sources: [cw, field], covers: 'icewind' },
      { kind: "cast", name: "Bloomshower", effect: "Curved pink petal telegraphs cover much of the arena.", sources: [cw, field], covers: 'bloom' },
      { kind: "add", name: "Iron Chain", effect: "Pins a player and applies Bleed until a targetable chain is broken.", sources: [cw, field, run], covers: 'chain' },
      { kind: "cast", name: "Sword Dance", effect: "A front-facing series of hits on the tank.", sources: [cw, field], covers: 'sword' },
      { kind: "cast", name: "Giga Jump", effect: "Gilgamesh jumps to a random player and hits nearby players.", sources: [cw, field], covers: 'jump' },
      { kind: "cast", name: "Masamune", effect: "Gilgamesh charges from the jump landing back toward the active tank.", sources: [cw, field], covers: 'jump' },
      { kind: "add", name: "Dragon's Head", effect: "Four heads circle the edge and must be killed to reduce Dragonstrike.", sources: [cw, field, run], covers: 'heads' },
      { kind: "cast", name: "Dragonfire", effect: "A line from one of the floating dragon heads.", sources: [cw, field], covers: 'heads' },
      { kind: "cast", name: "Dragonstrike", effect: "Remaining heads perform overlapping raidwide hits.", sources: [cw, field], lethal: true, covers: 'heads' },
      { kind: "arena", name: "Lightning Orbs", effect: "Center and outer rings alternate after the dragon heads appear.", sources: [cw, field], covers: 'orbs' },
      { kind: "cast", name: "Dragon's Lair", effect: "Logged Gilgamesh cast with an unconfirmed connection to Dragon's Heads.", sources: [logs] },
      { kind: "cast", name: "Declaration", effect: "Logged Gilgamesh area hit with an unconfirmed tell.", sources: [logs] },
      { kind: "cast", name: "Electrogenetic Force", effect: "Creates the orb pattern that alternates between middle and rim.", sources: [logs, cw], covers: 'orbs' },
      { kind: "cast", name: "Invisible Touch", effect: "The lightning orbs' impacts.", sources: [logs], covers: 'orbs' },
      { kind: "cast", name: "Enchain", effect: "Gilgamesh binds a player until allies break the targetable Iron Chain.", sources: [logs, cw], covers: 'chain' },
      { kind: "cast", name: "Cockcrow", effect: "Applies Chicken.", sources: [logs, cw], covers: 'chicken' },
      { kind: "cast", name: "Tiny Song", effect: "Applies the tethered Minimum status.", sources: [logs, cw], covers: 'minimum' },
      { kind: "cast", name: "Woken Wind", effect: "The summon and actor name associated with the wind pools.", sources: [logs], covers: 'chicken' },
      { kind: "cast", name: "Buffet", effect: "Logged tornado damage with unconfirmed trigger.", sources: [logs] },
      { kind: "cast", name: "Turbulence", effect: "Logged tornado damage with unconfirmed trigger.", sources: [logs] },
      { kind: "cast", name: "Dragonspirit", effect: "Logged Dragon's Head action with no confirmed distinct response.", sources: [logs] },
      { kind: "debuff", name: "Atrophy", effect: "A logged status on Enkidu's targets. Its trigger is unclear.", sources: [logs] },
    ],
  }],
};
