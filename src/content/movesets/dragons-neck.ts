import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/The_Dragon%27s_Neck";
const field = "https://www.ffxivinfo.com/trials/the-dragons-neck";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/the-dragons-neck.html";

export const dragonsNeckMoveset: Moveset = {
  dutyId: 'dragons-neck',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Akurōsia — The Dragon's Neck", url: logs, supports: 'Combat log action names, statuses and enemy roster.', accessed: researchedOn },
    { title: "Console Games Wiki — The Dragon's Neck", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "FFXIV Info — The Dragon’s Neck", url: field, supports: "Wet Plate, Imp Punch, shared health and knockback recovery.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand Imp Punch and center knockback response.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_primal_duo subagent', method: 'subagent',
    encounters: ['ultros-typhon'], added: 3,
    notes: "Sources disagree on the breath count and Megavolt center. Severe Snort can be survived from the middle.",
  },
  encounters: [{
    encounterId: 'ultros-typhon',
    entries: [
      { kind: "arena", name: "Arena edge", effect: "A player who falls is stunned briefly and can return; the party can lose if all are off together.", sources: [field], lethal: true, covers: 'snort' },
      { kind: "debuff", name: "Bosom Buddies", effect: "The bosses can link and share HP if their health gets too far apart.", sources: [field], covers: 'boss-pair' },
      { kind: "cast", name: "Megavolt", effect: "Ultros deals nearby circular damage.", sources: [cw], covers: 'megavolt' },
      { kind: "cast", name: "Aqua Breath", effect: "A cone from Ultros gives Imps Wet Plate but normally hurts players.", sources: [cw, field], covers: 'aqua' },
      { kind: "cast", name: "Grind", effect: "Typhon's unmarked tank hit.", sources: [cw], covers: 'grind' },
      { kind: "cast", name: "Fungah", effect: "Typhon knocks back in front.", sources: [cw], covers: 'fungah' },
      { kind: "cast", name: "Fungah (rear)", effect: "Typhon knocks back behind himself.", sources: [cw], covers: 'fungah' },
      { kind: "cast", name: "Fireball", effect: "A circular attack on a random player.", sources: [cw], covers: 'fireball' },
      { kind: "cast", name: "Imp Song", effect: "Ultros transforms the DPS and grants them Imp Punch.", sources: [cw, field, run], covers: 'imp' },
      { kind: "debuff", name: "Wet Plate", effect: "Each Aqua Breath hit on an Imp adds a stack.", sources: [cw, field, run], covers: 'imp' },
      { kind: "cast", name: "Imp Punch", effect: "The transformed DPS spend Wet Plate stacks to remove Typhon's Invigorate.", sources: [cw, field, run], covers: 'imp' },
      { kind: "debuff", name: "Invigorate", effect: "Typhon gains eight stacks when preparing Severe Snort.", sources: [cw, field], covers: 'imp' },
      { kind: "cast", name: "Severe Snort", effect: "A strong push can knock the party off together. Starting in the middle can save players.", sources: [cw, field], lethal: true, covers: 'imp' },
      { kind: "transition", name: "Second Imp Song", effect: "The Imp mechanic repeats with extra hazards.", sources: [cw, field], covers: 'imp' },
      { kind: "cast", name: "Snortsault (rotating)", effect: "Typhon rotates with active frontal and rear wind cones.", sources: [cw], covers: 'rotating' },
      { kind: "cast", name: "4-tonze Weight", effect: "Targeted weights disable anyone caught by them.", sources: [cw], covers: 'weight' },
      { kind: "cast", name: "Fungah (marked)", effect: "The marked player is knocked up. Nearby players are knocked away.", sources: [cw], covers: 'marked-fungah' },
      { kind: "cast", name: "Snortsault (final)", effect: "A large push from center is followed by repeated Snort pushes.", sources: [cw, field, run], lethal: true, covers: 'snort' },
      { kind: "cast", name: "Snort", effect: "Repeated knockbacks after the final Snortsault.", sources: [cw, field, run], covers: 'snort' },
      { kind: "add", name: "Tentacles", effect: "Ultros summons three tentacles in the last phase.", sources: [cw], covers: 'tentacles' },
      { kind: "cast", name: "Wallop", effect: "The tentacles fire player-directed knockback lines.", sources: [cw], covers: 'tentacles' },
      { kind: "cast", name: "Clearout", effect: "The tentacles sweep toward the middle with knockback cones.", sources: [cw], covers: 'tentacles' },
      { kind: "debuff", name: "Imp", effect: "Transformed DPS can use Imp Punch instead of their regular actions.", sources: [logs, cw], covers: 'imp' },
      { kind: "cast", name: "Tentacle", effect: "Ultros summons the three late-phase tentacles.", sources: [logs, cw], covers: 'tentacles' },
      { kind: "debuff", name: "Down for the Count", effect: "A weight hit briefly prevents the player from acting.", sources: [logs, cw], covers: 'weight' },
    ],
  }],
};
