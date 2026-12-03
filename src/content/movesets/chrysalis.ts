import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/The_Chrysalis";
const field = "https://www.thonky.com/final-fantasy-xiv/duties/the-chrysalis";
const logs = "https://ffxivguide.akurosia.org/arr/the-chrysalis.html";

export const chrysalisMoveset: Moveset = {
  dutyId: 'chrysalis',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: "Console Games Wiki — The Chrysalis", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Thonky — The Chrysalis", url: field, supports: "Orbs, repeated Spark, Blight and the meteor sequence.", accessed: researchedOn },
    { title: "Akurōsia — The Chrysalis", url: logs, supports: "Combat log action names and enemy roster.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_final_arr subagent', method: 'subagent',
    encounters: ['nabriales'], added: 12,
    notes: "Checked in-game reports and logs. Dark Fire and Aetherial Tide responses remain unverified.",
  },
  encounters: [{
    encounterId: 'nabriales',
    entries: [
      { kind: "cast", name: "Spark", effect: "Single-target damage on the active tank.", sources: [cw, field, logs], covers: 'spark' },
      { kind: "cast", name: "Double", effect: "Causes the next Spark to hit twice.", sources: [cw, field], covers: 'spark' },
      { kind: "cast", name: "Triple", effect: "Causes the next Spark to hit three times.", sources: [cw, field], covers: 'spark' },
      { kind: "transition", name: "Orb intermissions", effect: "Nabriales becomes untargetable and red and black orbs move toward him twice.", sources: [cw, field], covers: 'orbs' },
      { kind: "debuff", name: "Orb vulnerabilities", effect: "Taking the same orb color repeatedly increases damage taken.", sources: [cw, field], covers: 'orbs' },
      { kind: "add", name: "Shadow Sprite", effect: "An orb can produce a Sprite that attacks with a long cone.", sources: [cw, field, logs], covers: 'sprite' },
      { kind: "cast", name: "Dark IV", effect: "Damage rises with every orb Nabriales absorbs.", sources: [cw, field, logs], covers: 'dark-iv' },
      { kind: "cast", name: "End of Days", effect: "An edge teleport precedes a long line that inflicts Suppuration.", sources: [cw, field, logs], covers: 'line' },
      { kind: "debuff", name: "Suppuration", effect: "Reduces maximum HP and increases incoming damage.", sources: [field, logs], covers: 'line' },
      { kind: "cast", name: "Quake III", effect: "An unavoidable party-wide attack.", sources: [cw, field, logs], covers: 'quake' },
      { kind: "cast", name: "Blight", effect: "The red floor applies damage over time and increases damage taken.", sources: [cw, field, logs], covers: 'extend' },
      { kind: "cast", name: "Extend", effect: "The central portal draws players in and lengthens active statuses.", sources: [cw, field, logs], covers: 'extend' },
      { kind: "arena", name: "Comet landing circles", effect: "At least one player per circle prevents the party splash.", sources: [cw, field], covers: 'tear' },
      { kind: "add", name: "Aetherial Tear", effect: "Destroy the tear that forms at the first comet impact to return.", sources: [cw, field, logs], covers: 'tear' },
      { kind: "enrage", name: "Central meteor", effect: "The party wipes if the large meteor lands first.", sources: [cw, field], lethal: true, covers: 'tear' },
      { kind: "transition", name: "Return from the tear", effect: "Nabriales resumes earlier attacks when the tear is destroyed.", sources: [cw, field], covers: 'tear' },
      { kind: "cast", name: "Dark Fire", effect: "Logged targeted damage with unverified avoidance details.", sources: [logs] },
      { kind: "cast", name: "Aetherial Tide", effect: "Logged during the Extension sequence. Its exact effect is unverified.", sources: [logs] },
      { kind: "cast", name: "Aetherial Pull", effect: "The Extension actor pulls players toward the portal.", sources: [logs, field], covers: 'extend' },
      { kind: "add", name: "Extension", effect: "Portal actor involved in the pull and transition.", sources: [logs], covers: 'extend' },
      { kind: "add", name: "Dark Aether Isten", effect: "An incoming orb associated with a physical-vulnerability burst.", sources: [logs], covers: 'orbs' },
      { kind: "add", name: "Dark Aether Salas", effect: "An incoming orb associated with a magic-vulnerability burst.", sources: [logs], covers: 'orbs' },
      { kind: "add", name: "Dark Aether Sina", effect: "A distinct incoming orb actor with its own burst.", sources: [logs], covers: 'orbs' },
      { kind: "cast", name: "Isten Burst", effect: "Applies the physical-vulnerability effect.", sources: [logs], covers: 'orbs' },
      { kind: "cast", name: "Salas Burst", effect: "Applies the magic-vulnerability effect.", sources: [logs], covers: 'orbs' },
      { kind: "cast", name: "Sina Burst", effect: "Special orb damage whose relationship to Shadow Sprite is unconfirmed.", sources: [logs] },
      { kind: "cast", name: "Dark II", effect: "Shadow Sprite's cone.", sources: [logs, field], covers: 'sprite' },
      { kind: "cast", name: "Comet", effect: "Meteor impact on a landing circle.", sources: [logs, cw], covers: 'tear' },
    ],
  }],
};
