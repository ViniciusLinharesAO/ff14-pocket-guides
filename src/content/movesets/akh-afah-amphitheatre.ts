import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Hard)";
const field = "https://www.thonky.com/final-fantasy-xiv/duties/akh-afah-amphitheatre-hard";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/the-akh-afah-amphitheatre-hard.html";

export const akhAfahAmphitheatreMoveset: Moveset = {
  dutyId: 'akh-afah-amphitheatre',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: "Akurōsia — The Akh Afah Amphitheatre (Hard)", url: logs, supports: 'Combat log action names, statuses and enemy roster.', accessed: researchedOn },
    { title: "Console Games Wiki — The Akh Afah Amphitheatre (Hard)", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Thonky — Akh Afah Amphitheatre (Hard)", url: field, supports: "Weapons, ice patterns, Ice Soldiers and Thin Ice.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand stance cues, sequential ice and the floor freeze.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_primal_duo subagent', method: 'subagent',
    encounters: ['shiva'], added: 4,
    notes: "Combat logs distinguish the weapon actions and buffs. Queen of Ice is a single-source name.",
  },
  encounters: [{
    encounterId: 'shiva',
    entries: [
      { kind: "transition", name: "Weapon forms", effect: "Shiva alternates unarmed, staff and sword attacks.", sources: [cw, field, run], covers: 'icebrand' },
      { kind: "cast", name: "Unarmed frontal cleave", effect: "Ordinary strikes in unarmed form can splash across the front.", sources: [cw], covers: 'icebrand' },
      { kind: "debuff", name: "Frost Brand", effect: "Staff's Frost Brand increases damage.", sources: [cw, logs], covers: 'absolute' },
      { kind: "cast", name: "Hailstorm", effect: "Player-following ice circles deal damage on overlap.", sources: [cw, field], covers: 'hail' },
      { kind: "cast", name: "Absolute Zero", effect: "Staff-form raidwide damage.", sources: [cw, field], covers: 'absolute' },
      { kind: "cast", name: "Icicle Impact", effect: "An early five-circle pattern leaves gaps between the outside circles.", sources: [cw, field], covers: 'early-icicle' },
      { kind: "cast", name: "Icebrand", effect: "An unmarked sword cleave can kill non-tanks in front.", sources: [cw, field], lethal: true, covers: 'icebrand' },
      { kind: "cast", name: "Heavenly Strike", effect: "A push away from Shiva during sword form.", sources: [cw, field], covers: 'heavenly' },
      { kind: "cast", name: "Glacier Bash", effect: "A sword cone that stuns anyone caught in front.", sources: [cw, field], covers: 'bash' },
      { kind: "add", name: "Ice Soldier", effect: "Four adds must be killed before the ultimate.", sources: [cw, field, run], covers: 'soldiers' },
      { kind: "cast", name: "Queen of Ice", effect: "Shiva gains Damage Up during the add phase.", sources: [field] },
      { kind: "debuff", name: "Deep Freeze", effect: "Party immobilization before Diamond Dust.", sources: [cw], covers: 'diamond-dust' },
      { kind: "cast", name: "Diamond Dust", effect: "A raidwide after the add phase wipes the party if Ice Soldiers survive.", sources: [cw, field], lethal: true, covers: 'diamond-dust' },
      { kind: "arena", name: "Ice wall", effect: "The outer rim traps players inside Ice Boulders after Diamond Dust.", sources: [cw, field], covers: 'ice-boulder' },
      { kind: "add", name: "Ice Boulder", effect: "A targetable prison allies must destroy.", sources: [cw, field], covers: 'ice-boulder' },
      { kind: "cast", name: "Icicle Impact (sequential)", effect: "After Diamond Dust, the circle set resolves in appearance order.", sources: [cw, field, run], covers: 'late-icicle' },
      { kind: "cast", name: "Permafrost", effect: "A frozen floor makes movement carry players toward the wall.", sources: [cw, field, run], covers: 'permafrost' },
      { kind: "debuff", name: "Thin Ice", effect: "Movement on the frozen floor causes a long slide.", sources: [cw, field, run], covers: 'permafrost' },
      { kind: "debuff", name: "Frostbite", effect: "Permafrost also applies damage over time.", sources: [field], covers: 'permafrost' },
      { kind: "cast", name: "Dreams of Ice", effect: "Repeated stacks increase damage over the course of the fight.", sources: [cw, field], covers: 'dreams' },
      { kind: "debuff", name: "Vulnerability Up", effect: "Hits from avoidable effects can make subsequent damage more severe.", sources: [cw, field], covers: 'late-icicle' },
      { kind: "cast", name: "Frost Blade", effect: "Equips the sword and adds defense and recovery.", sources: [logs], covers: 'icebrand' },
      { kind: "cast", name: "Frost Staff", effect: "Equips the staff before staff attacks.", sources: [logs], covers: 'hail' },
      { kind: "cast", name: "Melt", effect: "Logged stance-related action with no distinct response verified.", sources: [logs] },
      { kind: "debuff", name: "Invincibility", effect: "Shiva can stop taking damage while Ice Soldiers remain alive.", sources: [cw, logs], covers: 'soldiers' },
    ],
  }],
};
