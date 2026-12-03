import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn:_The_Hydra";
const field = "https://ffxiv.wtf/trials/a-relic-reborn-the-hydra/";
const official = "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/c87fbc421a0/";
const logs = "https://ffxivguide.akurosia.org/arr/a-relic-reborn-the-hydra.html";

export const hydraMoveset: Moveset = {
  dutyId: 'hydra',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Akurōsia — A Relic Reborn: The Hydra", url: logs, supports: "Logged English action names and enemy roster.", accessed: researchedOn },
    { title: "Console Games Wiki — A Relic Reborn: The Hydra", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "FFXIV.wtf — The Hydra", url: field, supports: "Tank positioning, Fear Itself, elemental puddles and the Wyvern.", accessed: researchedOn },
    { title: "Eorzea Database — A Relic Reborn: the Hydra", url: official, supports: "Official duty requirements.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_early_arr subagent', method: 'subagent',
    encounters: ['hydra'], added: 2,
    notes: "The breath sources differ on the exact Radiant Breath footprint.",
  },
  encounters: [{
    encounterId: 'hydra',
    entries: [
      { kind: "cast", name: "Dissever", effect: "Minor instant attack.", sources: [cw], omit: "Minor instant damage with no distinct positioning or timing response." },
      { kind: "cast", name: "Triumvirate", effect: "Frontal damage is split among targets hit.", sources: [cw, field], lethal: true, covers: 'triumvirate' },
      { kind: "cast", name: "Mean Thrash", effect: "Rear cone provoked by standing behind Hydra.", sources: [cw, field], covers: 'mean-thrash' },
      { kind: "cast", name: "White Breath", effect: "Frontal breath applies Infirmity.", sources: [cw, field], covers: 'breaths' },
      { kind: "cast", name: "Radiant Breath", effect: "Frontal breath hits at medium range and applies Infirmity.", sources: [cw], covers: 'breaths' },
      { kind: "debuff", name: "Infirmity", effect: "Reduces healing received and cannot be removed by Esuna.", sources: [cw, field], covers: 'breaths' },
      { kind: "cast", name: "Ball of Ice", effect: "Targeted ice impact applies Heavy and leaves an ice patch.", sources: [cw, field], covers: 'puddles' },
      { kind: "cast", name: "Ball of Fire", effect: "Targeted fire impact applies Burns and leaves a fire patch.", sources: [cw, field], covers: 'puddles' },
      { kind: "arena", name: "Ice and fire patches", effect: "Persistent patches constrain positioning and can obstruct the middle.", sources: [cw, field], covers: 'puddles' },
      { kind: "cast", name: "Fear Itself", effect: "Hydra moves to center and hits everyone outside melee range with Hysteria.", sources: [cw, field], covers: 'fear' },
      { kind: "add", name: "Wyvern", effect: "An add that poisons its target and buffs Hydra if left alive.", sources: [cw, field], covers: 'wyvern' },
      { kind: "cast", name: "Bravery", effect: "The Wyvern buffs Hydra's damage if it survives.", sources: [cw], covers: 'wyvern' },
      { kind: "cast", name: "Blazing Trail", effect: "The Wyvern's breath attack hits an area.", sources: [logs], covers: 'wyvern' },
      { kind: "cast", name: "Spiked Tail", effect: "A targeted Wyvern hit associated with Poison.", sources: [logs] },
    ],
  }],
};
