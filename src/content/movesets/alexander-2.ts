import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Father';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-cuff-of-the-father.html';
const G8 = 'https://game8.jp/ff14/307951';
const FF = 'https://ff14wiki.info/?%E6%A9%9F%E5%B7%A5%E5%9F%8E%E3%82%A2%E3%83%AC%E3%82%AD%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%EF%BC%9A%E8%B5%B7%E5%8B%95%E7%B7%A8';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=4046,4047,4049,4055,4058,4060,4902,4903,4905,4907,4908,4909,4910,4911,4912,4913,4914,4915,4916,4917,5071&fields=Name,Cast100ms,EffectRange,CastType,Unknown15';
const researchedOn = '2026-12-02';

export const alexander2Moveset: Moveset = {
  dutyId: 'alexander-2',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Cuff of the Father',
      url: CW,
      supports: 'Wave-based gauntlet structure, Magitek Gobwalker vehicle role, Bomb handling, and priority kill order.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Cuff of the Father combat data',
      url: AK,
      supports: 'Complete add roster, enemy casts (Breakblock, Kaltstrahl, Blitzstrahl, Bangyzoom, Gobbieboom, Explosion), and status IDs.',
      accessed: researchedOn,
    },
    {
      title: 'Game8 JP — 機工城アレキサンダー：起動編2',
      url: G8,
      supports: 'Normal-mode 9-wave breakdown and King Gobtank Carpet Bomb wave timing.',
      accessed: researchedOn,
    },
    {
      title: 'FF14 Online Wiki JP — 機工城アレキサンダー：起動編',
      url: FF,
      supports: '9-wave sequence, Gobwalker vehicle actions (Heavydoom, Cracklyplume, Meltyspume, Stickyloom, Recharge), and Temporary Insanity aggro reset.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Gordias A2 Normal)',
      url: XIV,
      supports: 'Exact English spellings, cast times, ranges, and Normal-mode Magitek Gobwalker vehicle hotbar actions (4913–4917).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape and Fandom returned HTTP 403 Forbidden to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, Game8 JP, FF14 Online Wiki JP, and XIVAPI v2 corroborated the 9-wave Normal-mode gauntlet.',
  audit: {
    on: '2026-12-02',
    by: 'antigravity/subagent (session 906e24e5-2f68-448c-ac60-ee6184d93d8f)',
    method: 'subagent',
    encounters: ['cuff-gauntlet'],
    added: 6,
    notes:
      'Corrected Normal wave count from 8 to 9 waves per Game8 JP and FF14 Online Wiki JP; removed pre-arena Serviceway trash (Gordian Footman, Bomb Toss 195) and Savage-only XIVAPI rows (Boomcannon 4056, Self-detonate 4066, Savage mount IDs 4062-4067); added King Gobtank G-IV (Carpet Bomb), vehicle Heavydoom, Temporary Insanity aggro reset, Bangyzoom Charge + Gobbieboom on Gordian Soldiers, Severe Damage (<15% Boomtype Gobwalker Recharge state), and Quickthinx wave dialogue; marked Bomb & Explosion lethal: true for synced iLvl 170 Fire Resistance Down stacks. Normal has no Giant Bomb hard enrage.',
  },
  encounters: [
    {
      encounterId: 'cuff-gauntlet',
      entries: [
        {
          name: 'Multi-wave arena defense (9 waves)',
          kind: 'transition',
          effect: 'Continuous 9-wave goblin and machina gauntlet in Hangar 12 with no single main boss; clear every wave to complete the duty.',
          sources: [CW, G8, FF],
          covers: 'wave-progression',
        },
        {
          name: 'Quickthinx Allthoughts (wave announcements)',
          kind: 'transition',
          effect: 'Off-arena announcer dialogue (9303, 9304, 9305) signaling Gobwalker deployment, Wave 4 bomb drops, and the final heavy wave.',
          sources: [CW, AK],
          omit: 'Flavor announcer dialogue covered by the 9-wave gauntlet progression card.',
        },
        {
          name: 'Magitek Gobwalker G-VII (pilotable vehicle)',
          kind: 'arena',
          effect: 'Two single-use blue magitek vehicles at the arena perimeter (disappear on dismount; no Self-detonate in Normal); 1–2 players mount to apply Vulnerability Up (Meltyspume), pull Bombs (Stickyloom), stun goblins (Cracklyplume), slow machina (Heavydoom), and Recharge EP.',
          sources: [CW, FF, XIV],
          covers: 'gobwalker-vehicle',
        },
        {
          name: 'Heavydoom (Gobwalker vehicle action)',
          kind: 'cast',
          effect: 'Pilotable Gobwalker action (4913, 1000 EP, 25y range) that inflicts Heavy on mechanical targets (no effect on oversized targets).',
          sources: [FF, XIV],
          covers: 'gobwalker-vehicle',
        },
        {
          name: 'Temporary Insanity (Cracklyplume stun & enmity reset)',
          kind: 'debuff',
          effect: '30s stun applied by Cracklyplume (4914) to biological goblins (Soldier, Sniper, Hardhelm, Hardmind) that resets all enmity when it wears off, requiring tanks to re-establish aggro.',
          sources: [FF, XIV],
          covers: 'gobwalker-vehicle',
        },
        {
          name: 'King Gobtank G-IV (Carpet Bomb)',
          kind: 'add',
          effect: 'Outer-perimeter tank firing Carpet Bomb (4058) from Wave 4 through Wave 8 to drop timed Bombs into Hangar 12 (stops in Wave 9).',
          sources: [AK, G8, XIV],
          covers: 'bomb-explosion',
        },
        {
          name: 'Bomb & Explosion',
          kind: 'add',
          effect: 'Timed Bombs drop from Wave 4 to Wave 8 and detonate in a 24y AoE (Explosion, 4060) stacking Fire Resistance Down (fatal at multiple stacks at synced iLvl 170); Gobwalker pilots pull them to an empty corner with Stickyloom.',
          sources: [CW, AK, G8, XIV],
          covers: 'bomb-explosion',
          lethal: true,
        },
        {
          name: 'Boomtype Magitek Gobwalker G-VII',
          kind: 'add',
          effect: 'Priority red machina adds (Waves 4, 7, 8) casting Snapcannon, Meltyspume (stacking Vulnerability Up on players), and Heavydoom (Heavy); burn down quickly.',
          sources: [CW, AK, G8, XIV],
          covers: 'boomtype-gobwalker',
        },
        {
          name: 'Severe Damage (Boomtype Gobwalker recharge state)',
          kind: 'debuff',
          effect: 'Self-inflicted below 15% HP on enemy Boomtype Gobwalkers, stunning them with a ticking DoT while enabling friendly Gobwalkers to channel Recharge (4917) for EP.',
          sources: [AK, FF, XIV],
          covers: 'boomtype-gobwalker',
        },
        {
          name: 'Gordian Hardhelm & Gordian Hardmind',
          kind: 'add',
          effect: 'Support goblins casting Bodyhurt Breakblock (Physical Vulnerability Down on nearby enemies), Brainhurt Breakblock (Magic Vulnerability Down on nearby enemies), and Brainshaker (Healing Potency Down); prioritize or stun.',
          sources: [CW, AK, G8, XIV],
          covers: 'hardhelm-hardmind',
        },
        {
          name: 'Jagd Doll (Kaltstrahl, Blitzstrahl & Pressure Increase)',
          kind: 'add',
          effect: 'Heavy clockwork knights (Waves 3, 6, 8, 9) using 6y frontal cone Kaltstrahl, 4y circle Blitzstrahl, and stacking Damage Up (Pressure Increase); tanks pick up and face away while DPS burn them.',
          sources: [CW, AK, G8, XIV],
          covers: 'jagd-doll',
          lethal: true,
        },
        {
          name: 'Magitek Gobwidow G-IX (Snapcannon & Bangyzoom)',
          kind: 'add',
          effect: 'Large spider machina (Waves 5, 8, 9) using Snapcannon and 20y Bangyzoom AoEs; tank apart when possible and burn down with Meltyspume stacks.',
          sources: [CW, AK, G8, XIV],
          covers: 'gobwidow-charged-soldiers',
        },
        {
          name: 'Charge & Gobbieboom (Gordian Soldier death explosion)',
          kind: 'debuff',
          effect: 'Magitek Gobwidow G-IX’s Bangyzoom applies Charge to nearby Gordian Soldiers, causing them to explode in a 30y AoE (Gobbieboom, 4905) on death unless killed while stunned by Cracklyplume.',
          sources: [AK, XIV],
          covers: 'gobwidow-charged-soldiers',
        },
        {
          name: 'Gordian Soldier & Gordian Sniper',
          kind: 'add',
          effect: 'Standard goblin waves using Goblin Rush and Sniper Shot; tanks group them on one side for AoE burn.',
          sources: [CW, AK, G8, XIV],
          covers: 'wave-progression',
        },
      ],
    },
  ],
};
