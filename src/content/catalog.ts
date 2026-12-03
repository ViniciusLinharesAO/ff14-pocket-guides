import type { Duty, Expansion, Roulette } from './types';

/**
 * Catalog of duties, independent of guide availability.
 *
 * Includes duties with published guides alongside catalog-only entries so
 * players can browse roulettes, track unlocks and see clearly which guides
 * exist yet. Facts are checked against the community wiki pages cited in each
 * guide and XIVAPI game data.
 */

export const expansions: { id: Expansion; name: string; short: string }[] = [
  { id: 'arr', name: 'A Realm Reborn', short: 'ARR' },
  { id: 'hw', name: 'Heavensward', short: 'HW' },
  { id: 'sb', name: 'Stormblood', short: 'SB' },
  { id: 'shb', name: 'Shadowbringers', short: 'ShB' },
  { id: 'ew', name: 'Endwalker', short: 'EW' },
  { id: 'dt', name: 'Dawntrail', short: 'DT' },
];

export const roulettes: Roulette[] = [
  { id: 'leveling', name: 'Leveling', description: 'Dungeons below the level cap.' },
  { id: 'high-level-dungeons', name: 'High-level Dungeons', description: 'Level 50, 60, 70, 80 and 90 dungeons.' },
  { id: 'main-scenario', name: 'Main Scenario', description: 'Castrum Meridianum, The Praetorium, The Porta Decumana.' },
  { id: 'trials', name: 'Trials', description: 'Normal-difficulty trials you have unlocked.' },
  { id: 'alliance-raids', name: 'Alliance Raids', description: '24-player raids.' },
  { id: 'normal-raids', name: 'Normal Raids', description: '8-player normal raid tiers.' },
];

const dungeon = (
  id: string,
  name: string,
  level: number,
  roulettes: Duty['variants'][number]['roulettes'],
  patch = '2.0',
): Duty => ({
  id,
  type: 'dungeon',
  expansion: 'arr',
  variants: [{ difficulty: 'normal', name, level, partySize: 4, patch, roulettes }],
});

export const duties: Duty[] = [
  // ── A Realm Reborn dungeons (Leveling) ──
  dungeon('sastasha', 'Sastasha', 15, ['leveling']),
  dungeon('tam-tara-deepcroft', 'The Tam-Tara Deepcroft', 16, ['leveling']),
  dungeon('copperbell-mines', 'Copperbell Mines', 17, ['leveling']),
  dungeon('halatali', 'Halatali', 20, ['leveling']),
  dungeon('toto-rak', 'The Thousand Maws of Toto-Rak', 24, ['leveling']),
  dungeon('haukke-manor', 'Haukke Manor', 28, ['leveling']),
  dungeon('brayflox', "Brayflox's Longstop", 32, ['leveling']),
  dungeon('qarn', 'The Sunken Temple of Qarn', 35, ['leveling']),
  dungeon('cutters-cry', "Cutter's Cry", 38, ['leveling']),
  dungeon('stone-vigil', 'The Stone Vigil', 41, ['leveling']),
  dungeon('dzemael-darkhold', 'Dzemael Darkhold', 44, ['leveling']),
  {
    id: 'aurum-vale',
    type: 'dungeon',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Aurum Vale', level: 47, partySize: 4, patch: '2.0', roulettes: ['leveling'] },
    ],
  },
  // ── Level 50 dungeons ──
  dungeon('wanderers-palace', "The Wanderer's Palace", 50, ['high-level-dungeons']),
  dungeon('amdapor-keep', 'Amdapor Keep', 50, ['high-level-dungeons']),
  dungeon('castrum-meridianum', 'Castrum Meridianum', 50, ['main-scenario']),
  dungeon('praetorium', 'The Praetorium', 50, ['main-scenario']),

  // ── Trials ──
  ...(
    [
      ['bowl-of-embers', 'The Bowl of Embers', 20, 49],
      ['navel', 'The Navel', 34, 57],
      ['howling-eye', 'The Howling Eye', 44, 52],
    ] as const
  ).map(
    ([id, name, level, hardItemLevel]): Duty => ({
      id,
      type: 'trial',
      expansion: 'arr',
      variants: [
        { difficulty: 'normal', name, level, partySize: 4, patch: '2.0', roulettes: ['leveling'] },
        { difficulty: 'hard', name: `${name} (Hard)`, level: 50, itemLevel: hardItemLevel, partySize: 8, patch: '2.0', roulettes: ['trials'] },
      ],
    }),
  ),
  {
    id: 'porta-decumana',
    type: 'trial',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Porta Decumana', level: 50, partySize: 8, patch: '2.0', roulettes: ['main-scenario'] },
    ],
  },
  {
    id: 'thornmarch',
    type: 'trial',
    expansion: 'arr',
    bosses: ['Good King Moggle Mog XII'],
    variants: [
      { difficulty: 'hard', name: 'Thornmarch (Hard)', level: 50, itemLevel: 54, partySize: 8, patch: '2.1', roulettes: ['trials'] },
    ],
  },
  {
    id: 'chimera',
    type: 'trial',
    expansion: 'arr',
    bosses: ['Dhorme Chimera'],
    variants: [
      { difficulty: 'normal', name: 'A Relic Reborn: The Chimera', level: 50, itemLevel: 52, partySize: 8, patch: '2.16', roulettes: ['trials'] },
    ],
  },
  ...(
    [
      ["hydra", "A Relic Reborn: The Hydra", "Hydra", "normal", 52, "2.16"],
      ["whorleater", "The Whorleater (Hard)", "Leviathan", "hard", 60, "2.2"],
      ["battle-on-the-big-bridge", "Battle on the Big Bridge", "Gilgamesh", "normal", 50, "2.2"],
      ["striking-tree", "The Striking Tree (Hard)", "Ramuh", "hard", 65, "2.3"],
      ["akh-afah-amphitheatre", "The Akh Afah Amphitheatre (Hard)", "Shiva", "hard", 80, "2.4"],
      ["dragons-neck", "The Dragon's Neck", "Ultros & Typhon", "normal", 80, "2.4"],
      ["chrysalis", "The Chrysalis", "Nabriales", "normal", 90, "2.5"],
      ["battle-in-the-big-keep", "Battle in the Big Keep", "Gilgamesh & Enkidu", "normal", 90, "2.5"],
    ] as const
  ).map(([id, name, boss, difficulty, itemLevel, patch]): Duty => ({
    id,
    type: 'trial',
    expansion: 'arr',
    bosses: [boss],
    variants: [{ difficulty, name, level: 50, itemLevel, partySize: 8, patch, roulettes: ['trials'] }],
  })),
  {
    id: 'dancing-plague',
    type: 'trial',
    expansion: 'shb',
    variants: [
      { difficulty: 'normal', name: 'The Dancing Plague', level: 73, partySize: 8, patch: '5.0', roulettes: ['trials'] },
      {
        difficulty: 'extreme',
        name: 'The Dancing Plague (Extreme)',
        shortName: 'Titania EX',
        level: 80,
        itemLevel: 430,
        partySize: 8,
        patch: '5.0',
        roulettes: [],
      },
    ],
  },
  {
    id: 'crown-of-the-immaculate',
    type: 'trial',
    expansion: 'shb',
    variants: [
      { difficulty: 'normal', name: 'The Crown of the Immaculate', level: 79, partySize: 8, patch: '5.0', roulettes: ['trials'] },
    ],
  },
  {
    id: 'dying-gasp',
    type: 'trial',
    expansion: 'shb',
    variants: [{ difficulty: 'normal', name: 'The Dying Gasp', level: 80, partySize: 8, patch: '5.0', roulettes: ['trials'] }],
  },

  // ── Alliance raids ──
  {
    id: 'labyrinth-of-the-ancients',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'The Labyrinth of the Ancients', shortName: 'LotA', level: 50, itemLevel: 50, partySize: 24, patch: '2.1', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'syrcus-tower',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      { difficulty: 'normal', name: 'Syrcus Tower', shortName: 'ST', level: 50, itemLevel: 70, partySize: 24, patch: '2.3', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'world-of-darkness',
    type: 'alliance-raid',
    expansion: 'arr',
    variants: [
      {
        difficulty: 'normal',
        name: 'The World of Darkness',
        shortName: 'WoD',
        level: 50,
        itemLevel: 90,
        partySize: 24,
        patch: '2.5',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'void-ark',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Void Ark',
        shortName: 'VA',
        level: 60,
        itemLevel: 175,
        partySize: 24,
        patch: '3.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'weeping-city',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Weeping City of Mhach',
        shortName: 'WC',
        level: 60,
        itemLevel: 205,
        partySize: 24,
        patch: '3.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },
  {
    id: 'dun-scaith',
    type: 'alliance-raid',
    expansion: 'hw',
    variants: [
      { difficulty: 'normal', name: 'Dun Scaith', level: 60, itemLevel: 235, partySize: 24, patch: '3.5', roulettes: ['alliance-raids'] },
    ],
  },
  {
    id: 'royal-city-of-rabanastre',
    type: 'alliance-raid',
    expansion: 'sb',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Royal City of Rabanastre',
        shortName: 'Rabanastre',
        level: 70,
        itemLevel: 305,
        partySize: 24,
        patch: '4.1',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  {
    id: 'ridorana-lighthouse',
    type: 'alliance-raid',
    expansion: 'sb',
    variants: [
      {
        difficulty: 'normal',
        name: 'The Ridorana Lighthouse',
        shortName: 'Ridorana',
        level: 70,
        itemLevel: 335,
        partySize: 24,
        patch: '4.3',
        roulettes: ['alliance-raids'],
      },
    ],
  },

  // ── Normal raids (Alexander: Gordias) ──
  {
    id: 'alexander-1',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Faust', 'Oppressor', 'Oppressor 0.5'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Fist of the Father',
        shortName: 'A1N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-2',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Hangar 12 Gauntlet', 'Magitek Gobwidow G-IX', 'Jagd Doll'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Cuff of the Father',
        shortName: 'A2N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },
  {
    id: 'alexander-3',
    type: 'normal-raid',
    expansion: 'hw',
    bosses: ['Living Liquid', 'Liquid Limb'],
    variants: [
      {
        difficulty: 'normal',
        name: 'Alexander - The Arm of the Father',
        shortName: 'A3N',
        level: 60,
        itemLevel: 170,
        partySize: 8,
        patch: '3.01',
        roulettes: ['normal-raids'],
      },
    ],
  },

  // ── Normal raids (Pandæmonium: Asphodelos) ──
  ...(
    [
      ['asphodelos-1', 'First', 'P1', 565, 570],
      ['asphodelos-2', 'Second', 'P2', undefined, undefined],
      ['asphodelos-3', 'Third', 'P3', undefined, undefined],
      ['asphodelos-4', 'Fourth', 'P4', undefined, undefined],
    ] as const
  ).map(
    ([id, ordinal, short, ilN, ilS]): Duty => ({
      id,
      type: 'normal-raid',
      expansion: 'ew',
      variants: [
        {
          difficulty: 'normal',
          name: `Asphodelos: The ${ordinal} Circle`,
          shortName: `${short}N`,
          level: 90,
          itemLevel: ilN,
          partySize: 8,
          patch: '6.01',
          roulettes: ['normal-raids'],
        },
        {
          difficulty: 'savage',
          name: `Asphodelos: The ${ordinal} Circle (Savage)`,
          shortName: `${short}S`,
          level: 90,
          itemLevel: ilS,
          partySize: 8,
          patch: '6.05',
          roulettes: [],
        },
      ],
    }),
  ),

  // ── Ultimate ──
  ...(
    [
      ['ucob', 'The Unending Coil of Bahamut (Ultimate)', 'UCoB', 70, 'sb', '4.11', undefined],
      ['uwu', "The Weapon's Refrain (Ultimate)", 'UWU', 70, 'sb', '4.31', 375],
      ['tea', 'The Epic of Alexander (Ultimate)', 'TEA', 80, 'shb', '5.11', undefined],
      ['dsr', "Dragonsong's Reprise (Ultimate)", 'DSR', 90, 'ew', '6.11', undefined],
      ['top', 'The Omega Protocol (Ultimate)', 'TOP', 90, 'ew', '6.31', undefined],
      ['fru', 'Futures Rewritten (Ultimate)', 'FRU', 100, 'dt', '7.11', undefined],
    ] as const
  ).map(
    ([id, name, shortName, level, expansion, patch, itemLevel]): Duty => ({
      id,
      type: 'ultimate',
      expansion,
      variants: [{ difficulty: 'ultimate', name, shortName, level, itemLevel, partySize: 8, patch, roulettes: [] }],
    }),
  ),
];
