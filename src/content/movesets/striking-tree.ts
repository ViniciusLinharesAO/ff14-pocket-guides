import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/The_Striking_Tree_(Hard)";
const field = "https://www.thonky.com/final-fantasy-xiv/duties/the-striking-tree-hard";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/the-striking-tree-hard.html";
const patchNotes = "https://na.finalfantasyxiv.com/lodestone/topics/detail/e597114c5473edae40f259a45abe138f4d2a46e6";

export const strikingTreeMoveset: Moveset = {
  dutyId: 'striking-tree',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: "Lodestone — Patch 4.56", url: patchNotes, supports: "Official Judgment Bolt spelling and damage adjustment.", accessed: researchedOn },
    { title: "Akurōsia — The Striking Tree (Hard)", url: logs, supports: "Logged English action names and enemy roster.", accessed: researchedOn },
    { title: "Console Games Wiki — The Striking Tree (Hard)", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Thonky — The Striking Tree (Hard)", url: field, supports: "Hard-mode lightning, Terror rescue, orb management and Arbiters.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand rescue, add priority and tether response.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_primal_duo subagent', method: 'subagent',
    encounters: ['ramuh'], added: 3,
    notes: "Cross-checked Hard-mode sources and exact spellings. Judgment Bolt damage was reduced in patch 4.56.",
  },
  encounters: [{
    encounterId: 'ramuh',
    entries: [
      { kind: "cast", name: "Shock Strike", effect: "An unmarked hit on the main tank also damages nearby party members.", sources: [cw], covers: 'shock' },
      { kind: "cast", name: "Thunderspark", effect: "Ramuh hits in a circle around himself.", sources: [cw, field], covers: 'thunderspark' },
      { kind: "cast", name: "Thunderstorm", effect: "Player and ground circles can overlap, leave orbs or rescue Terrified targets.", sources: [cw, field, run], covers: 'thunderstorm' },
      { kind: "add", name: "Lightning Orbs", effect: "Remaining orbs increase damage pressure. Touching an orb adds Electroconductivity.", sources: [cw, field], covers: 'thunderstorm' },
      { kind: "debuff", name: "Electroconductivity", effect: "Three orb stacks become Surge Protection.", sources: [cw, field], covers: 'thunderstorm' },
      { kind: "debuff", name: "Surge Protection", effect: "Reduces damage and can break a Rolling Thunder tether.", sources: [cw, field], covers: 'tether' },
      { kind: "debuff", name: "Static Condensation", effect: "Extra orbs with Surge Protection reduce healing received.", sources: [cw], covers: 'tether' },
      { kind: "cast", name: "Chaotic Strike", effect: "Terror prevents targets from acting until lightning frees them.", sources: [cw, field, run], covers: 'terror' },
      { kind: "add", name: "Grey Arbiter", effect: "Three Arbiters appear and attack along marked lines.", sources: [cw, field], covers: 'arbiter' },
      { kind: "cast", name: "Thunderbolt", effect: "A visible lightning lane precedes a line attack.", sources: [cw, field, logs], covers: 'arbiter' },
      { kind: "cast", name: "Judgment Bolt", effect: "Ramuh's raidwide grows stronger when Arbiters remain.", sources: [cw, field, logs, patchNotes], lethal: true, covers: 'judgment' },
      { kind: "cast", name: "Rolling Thunder", effect: "Two players are tethered until one obtains Surge Protection.", sources: [cw, field, run], covers: 'tether' },
      { kind: "debuff", name: "Causality", effect: "Tethered players take damage for acting or casting.", sources: [cw, field, run], covers: 'tether' },
      { kind: "cast", name: "Increased Sentence", effect: "A Grey Arbiter action associated with the Judgment Bolt check. Its timing formula is unclear.", sources: [logs], covers: 'arbiter' },
      { kind: "debuff", name: "Invincibility", effect: "Alive Arbiters can keep Ramuh invulnerable if pushed during the check.", sources: [cw], covers: 'arbiter' },
      { kind: "transition", name: "Post-Judgment Bolt Arbiters", effect: "Later Arbiter spawns can continue to fire their lines.", sources: [field], covers: 'arbiter' },
    ],
  }],
};
