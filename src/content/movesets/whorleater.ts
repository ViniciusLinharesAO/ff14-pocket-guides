import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const cw = "https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Hard)";
const field = "https://www.thonky.com/final-fantasy-xiv/duties/the-whorleater-hard";
const official = "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a9147177b7a/";
const run = "https://cavendishquests.wordpress.com/instances/trials/a-realm-reborn-trials/";
const logs = "https://ffxivguide.akurosia.org/arr/the-whorleater-hard.html";
const patchNotes = 'https://na.finalfantasyxiv.com/lodestone/topics/detail/e597114c5473edae40f259a45abe138f4d2a46e6';

export const whorleaterMoveset: Moveset = {
  dutyId: 'whorleater',
  difficulty: 'hard',
  researchedOn,
  sources: [
    { title: 'Lodestone — Patch 4.56', url: patchNotes, supports: 'Official confirmation of invulnerability while Gyre Spumes remain when phase changes are pushed.', accessed: researchedOn },
    { title: "Akurōsia — The Whorleater (Hard)", url: logs, supports: "Logged English action names and enemy roster.", accessed: researchedOn },
    { title: "Console Games Wiki — The Whorleater (Hard)", url: cw, supports: "Encounter abilities, floor hazards, and phase order.", accessed: researchedOn },
    { title: "Thonky — The Whorleater (Hard)", url: field, supports: "Deck positioning, reflection, add priorities and converter timing.", accessed: researchedOn },
    { title: "Eorzea Database — The Whorleater (Hard)", url: official, supports: "Official duty requirements.", accessed: researchedOn },
    { title: "Cavendish Quests — ARR trials", url: run, supports: "Firsthand deck tells and response to the dive.", accessed: researchedOn },
  ],
  audit: {
    on: researchedOn, by: 'Codex audit_early_arr subagent', method: 'subagent',
    encounters: ['leviathan'], added: 7,
    notes: "Hydroshot and Dropsy on Wavespine remain unconfirmed in this difficulty.",
  },
  encounters: [{
    encounterId: 'leviathan',
    entries: [
      { kind: "cast", name: "Body Slam", effect: "A corner plume signals a slam toward one end and a deck tilt.", sources: [cw, field, run], covers: 'slam' },
      { kind: "transition", name: "Head and tail exposure", effect: "Head and tail share HP and appear at opposite ends.", sources: [cw, field], covers: 'reflect' },
      { kind: "debuff", name: "Veil of the Whorl", effect: "The head reflects physical ranged attacks.", sources: [cw, field], covers: 'reflect' },
      { kind: "debuff", name: "Mantle of the Whorl", effect: "The tail reflects magic attacks.", sources: [cw, field], covers: 'reflect' },
      { kind: "cast", name: "Scale Darts", effect: "The tail damages its highest-enmity target.", sources: [cw], covers: 'dread-tide' },
      { kind: "cast", name: "Dread Tide", effect: "The head hits its highest-enmity target.", sources: [cw], covers: 'dread-tide' },
      { kind: "cast", name: "Aqua Breath", effect: "The head deals localized water damage around itself.", sources: [cw], covers: 'aqua' },
      { kind: "cast", name: "Waterspout", effect: "A targeted water splash can damage nearby players.", sources: [cw, field], covers: 'waterspout' },
      { kind: "cast", name: "Tidal Roar", effect: "Unavoidable group damage.", sources: [cw], covers: 'tidal-roar' },
      { kind: "add", name: "Wavespine Sahagin", effect: "Sahagin spawn in pairs during the fight.", sources: [cw, field], covers: 'adds' },
      { kind: "cast", name: "Hydroshot", effect: "Wavespine can leave a Dropsy pool.", sources: [cw] },
      { kind: "add", name: "Gyre Spume", effect: "Four orbs drain Elemental Conversion and must be destroyed.", sources: [cw, field], covers: 'spumes' },
      { kind: "arena", name: "Elemental Converter", effect: "The device at the end of the ship provides the barrier required for Tidal Wave.", sources: [cw, field], covers: 'tidal-wave' },
      { kind: "cast", name: "Tidal Wave", effect: "The party wipes if the converter barrier is inactive.", sources: [cw, field], lethal: true, covers: 'tidal-wave' },
      { kind: "cast", name: "Spinning Dive", effect: "The water plume gives the origin of a charge across the deck.", sources: [cw, run], covers: 'dive' },
      { kind: "cast", name: "Grand Fall", effect: "A targeted ground effect can inflict Heavy.", sources: [cw], covers: 'grand-fall' },
      { kind: "add", name: "Wavetooth Sahagin", effect: "A priority add that uses Ruin and can create a fear pool.", sources: [cw, field], covers: 'adds' },
      { kind: "cast", name: "Ruin", effect: "A basic spell from Wavetooth.", sources: [cw], omit: "Ordinary add damage with no distinct positioning response. Wavetooth is already a priority target." },
      { kind: "cast", name: "Dreadstorm", effect: "Wavetooth places a pool that repeatedly applies Hysteria on contact.", sources: [cw, field], covers: 'adds' },
      { kind: "cast", name: "Tail Whip", effect: "The tail uses this area attack.", sources: [logs] },
      { kind: "cast", name: "Splash", effect: "Gyre Spume has a logged area attack.", sources: [logs] },
      { kind: "cast", name: "Aether Draw", effect: "Gyre Spumes drain the converter's power.", sources: [logs, cw], covers: 'spumes' },
      { kind: "cast", name: "Bilgestorm", effect: "Area hit used by Wavespine.", sources: [logs] },
      { kind: "cast", name: "Stun Shot", effect: "Wavespine hit that can apply Paralysis.", sources: [logs] },
      { kind: "cast", name: "Darkness", effect: "Area damage from Wavetooth.", sources: [logs] },
      { kind: "debuff", name: "Invincibility", effect: "If pushed during the spume phase, Leviathan or the tail temporarily stops taking damage.", sources: [patchNotes], covers: 'spumes' },
    ],
  }],
};
