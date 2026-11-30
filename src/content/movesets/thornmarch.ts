import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Thornmarch_(Hard)';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/arr/thornmarch-hard.html';
const TH = 'https://www.thonky.com/final-fantasy-xiv/duties/thornmarch-hard';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=29188,29192,29193,29194,29195,29196,29199,29201,29202,29204,29206,29207,29208,29209,29210,29212,29213,29214,29215,29216,29217,29619&fields=Name,Cast100ms,EffectRange,CastType,XAxisModifier,Omen';
const researchedOn = '2026-11-30';

export const thornmarchMoveset: Moveset = {
  dutyId: 'thornmarch',
  difficulty: 'hard',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Thornmarch (Hard)',
      url: CW,
      supports: 'Post-Patch 6.2 reworked Phase 1 Mogglesguard waves and Phase 2 Good King’s Decree sequence.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Thornmarch (Hard) combat data',
      url: AK,
      supports: 'Action IDs, enemy list, and status descriptions (Rhythmetic Fever, Toxicosis, Vulnerability Up).',
      accessed: researchedOn,
    },
    {
      title: 'Thonky — Thornmarch (Hard) Trial Guide',
      url: TH,
      supports: 'Corroboration of Phase 1 waves, dual Mog Stone IV stack markers, Pom Stone III, and Moogle-Go-Round.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action and Status sheets',
      url: XIV,
      supports: 'Verified English spellings, cast times, effect ranges, Omen shapes, and dispel flags for Patch 6.2+ actions.',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 to automated fetches; Console Games Wiki, Akurōsia, Thonky, and XIVAPI v2 Action/Status sheets corroborated the Patch 6.2 rework.',
  audit: {
    on: '2026-11-30',
    by: 'Antigravity subagent (session c049dc24-58a7-47f5-8a0b-c21f256ed63d)',
    method: 'subagent',
    encounters: ['good-king-moggle-mog-xii'],
    added: 1,
    notes:
      'Added Vulnerability Up (debuff); all 22 existing entries confirmed (Mog Stone IV places dual stack markers on two players; no omit entries).',
  },
  encounters: [
    {
      encounterId: 'good-king-moggle-mog-xii',
      entries: [
        {
          name: 'Mogglesguard waves (Phase 1)',
          kind: 'add',
          effect:
            'Four sequential waves before the King appears: Whiskerwall Kupdi Koop (PLD); Woolywart Kupqu Kogi (ARC) + Ruffletuft Kupta Kapa (WAR); Puksi Piko the Shaggysong (BRD) + Furryfoot Kupli Kipp (WHM); Pukla Puki the Pomburner (BLM) + Pukna Pako the Tailturner (ROG).',
          sources: [CW, AK, TH],
          covers: 'mogglesguard-phase1',
        },
        {
          name: 'Spinning Mogshield',
          kind: 'cast',
          effect: '3s cast 6y point-blank circle AoE around Whiskerwall Kupdi Koop in Phase 1.',
          sources: [CW, AK, TH, XIV],
          covers: 'spinning-mogshield',
        },
        {
          name: 'Mograin of Death',
          kind: 'cast',
          effect: '6y spread circle AoEs targeting players, cast by Woolywart Kupqu Kogi in Phase 1 and First Decree.',
          sources: [CW, AK, TH, XIV],
          covers: 'mograin-of-death',
        },
        {
          name: '1000-kuponze Swipe',
          kind: 'cast',
          effect: '5s cast 20y 90-degree frontal cone AoE by Ruffletuft Kupta Kapa inflicting Vulnerability Up.',
          sources: [CW, AK, TH, XIV],
          covers: '1000-kuponze-swipe',
        },
        {
          name: 'Moggleday Night Fever',
          kind: 'cast',
          effect: '5s cast 30y 120-degree cone AoE aimed at a random player by Puksi Piko in Phase 1 and Second Decree.',
          sources: [CW, AK, TH, XIV],
          covers: 'moggleday-night-fever',
        },
        {
          name: 'Rhythmetic Fever',
          kind: 'debuff',
          effect: '12s un-Esuna-able debuff from Moggleday Night Fever forcing the victim to dance and take DoT damage.',
          sources: [CW, AK, TH, XIV],
          covers: 'moggleday-night-fever',
        },
        {
          name: 'Pom Cure',
          kind: 'cast',
          effect: '3s single-target heal cast by Furryfoot Kupli Kipp on an allied moogle in Phase 1.',
          sources: [AK, XIV],
          covers: 'mogglesguard-phase1',
        },
        {
          name: 'Pom Holy',
          kind: 'cast',
          effect: '5s cast arena-wide raidwide magic AoE cast by Furryfoot Kupli Kipp in Phase 1 and Good King Moggle Mog XII in Phase 2.',
          sources: [CW, AK, TH, XIV],
          covers: 'memento-moogle',
        },
        {
          name: 'Pom Meteor',
          kind: 'cast',
          effect: '3s cast by Pukla Puki the Pomburner in Phase 1 and Third Decree spawning four falling moogle-head meteor towers.',
          sources: [CW, AK, TH, XIV],
          covers: 'pom-meteor',
        },
        {
          name: 'Explosion & Big Explosion',
          kind: 'arena',
          effect: 'Standing in a Pom Meteor circle triggers a small 5y Explosion; any unsoaked meteor triggers arena-wide 40y Big Explosion raidwide damage.',
          sources: [AK, XIV, CW, TH],
          covers: 'pom-meteor',
          lethal: true,
        },
        {
          name: 'Moogle Thrust',
          kind: 'cast',
          effect: '5s single-target tankbuster cast by Pukna Pako the Tailturner in Phase 1.',
          sources: [CW, AK, TH, XIV],
          covers: 'tankbusters',
        },
        {
          name: 'Memento Moogle',
          kind: 'transition',
          effect: 'Phase 1-to-2 transition: Mogglesguard turn untargetable and summon Good King Moggle Mog XII, who casts 6s heavy arena-wide raidwide damage.',
          sources: [CW, AK, TH, XIV],
          covers: 'memento-moogle',
        },
        {
          name: "Good King's Decree",
          kind: 'transition',
          effect: '4s cast cycling First, Second, and Third Decrees in Phase 2, calling untargetable Mogglesguard to execute combined mechanics.',
          sources: [CW, AK, TH, XIV],
          covers: 'memento-moogle',
        },
        {
          name: 'Pom Bog',
          kind: 'cast',
          effect: '5s 8y circle AoE in the center of the arena by Pukna Pako during First Decree, leaving a lingering poison puddle.',
          sources: [CW, AK, TH, XIV],
          covers: 'pom-bog',
        },
        {
          name: 'Toxicosis',
          kind: 'debuff',
          effect: 'Un-Esuna-able poison DoT inflicted while standing inside the Pom Bog puddle.',
          sources: [AK, XIV],
          covers: 'pom-bog',
        },
        {
          name: 'Mog Stone IV',
          kind: 'cast',
          effect: 'Two simultaneous 6y party stack markers placed on two random players by Good King Moggle Mog XII during First Decree (before Mograin of Death) and Third Decree (before Mog Creation).',
          sources: [CW, AK, TH, XIV],
          covers: 'mog-stone-iv',
        },
        {
          name: 'Moogle-Go-Round',
          kind: 'cast',
          effect: 'Three overlapping 9s 20y circle AoEs cast sequentially by Good King Moggle Mog XII, Kupdi Koop, and Kupta Kapa during Second Decree, inflicting Vulnerability Up.',
          sources: [CW, AK, TH, XIV],
          covers: 'moogle-go-round',
        },
        {
          name: 'Twin Pom Meteor',
          kind: 'cast',
          effect: '5s 6y shared tankbuster stack marker cast by Good King Moggle Mog XII during Second Decree; both tanks must stack together.',
          sources: [CW, AK, TH, XIV],
          covers: 'twin-pom-meteor',
          lethal: true,
        },
        {
          name: 'Mog Comet',
          kind: 'cast',
          effect: 'Chasing 6y circle AoEs targeting random players during Third Decree alongside Pom Meteor, inflicting Vulnerability Up.',
          sources: [CW, AK, TH, XIV],
          covers: 'mog-comet',
        },
        {
          name: 'Pom Stone III',
          kind: 'cast',
          effect: 'Concentric AoEs by Furryfoot Kupli Kipp in Third Decree: 10y center circle and 20–30y outer ring resolve first, followed by the 10–20y middle ring.',
          sources: [CW, AK, TH, XIV],
          covers: 'pom-stone-iii',
        },
        {
          name: 'Mog Creation',
          kind: 'cast',
          effect: '3s cast 50y by 10y straight-line AoE cast by Good King Moggle Mog XII immediately after Mog Stone IV in Third Decree.',
          sources: [CW, AK, TH, XIV],
          covers: 'mog-creation',
        },
        {
          name: '1000-kuponze Charge',
          kind: 'cast',
          effect: '5s single-target tankbuster cast by Good King Moggle Mog XII at the end of the Third Decree cycle.',
          sources: [CW, AK, TH, XIV],
          covers: 'tankbusters',
        },
        {
          name: 'Vulnerability Up',
          kind: 'debuff',
          effect: '60s un-Esuna-able stacking debuff (max 8 stacks) applied by avoidable mechanics such as 1000-kuponze Swipe, Moogle-Go-Round, and Mog Comet.',
          sources: [AK, XIV],
          covers: '1000-kuponze-swipe',
        },
      ],
    },
  ],
};
