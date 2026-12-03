import type { Moveset } from '../moveset';

const CW = 'https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Father';
const AK = 'https://akurosia.github.io/DevFFXIVPocketGuide/hw/alexander-the-arm-of-the-father.html';
const CB = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/03-hw/raid/a3n.txt';
const XIV =
  'https://v2.xivapi.com/api/sheet/Action?rows=3881,4846,4847,4848,4849,4850,4851,4852,4853,4854,4855,4856,4858,4861,4862,4863,4867,4868,4869,4870,4871,4872,4873,4874,4875,4876,4877,4878&fields=Name,Cast100ms,EffectRange,CastType,Unknown15';
const researchedOn = '2026-12-02';

export const alexander3Moveset: Moveset = {
  dutyId: 'alexander-3',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Console Games Wiki — Alexander - The Arm of the Father',
      url: CW,
      supports: 'Four-phase rotation (Human, Hand, Tornado, Final), electric edge hazard, Protean Wave, Sluice, Wash Away, Liquid Limb, Lubricants, Drainage, Ferrofluid, and Cascade.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — Alexander - The Arm of the Father combat data',
      url: AK,
      supports: 'Normal-mode action IDs, add roster (Liquid Limb, Gear Lubricant, Piston Lubricant, Hydrate Core), and status IDs (Atrophy, Blunt Resistance Down, Positive/Negative Charge).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — A3 Normal timeline (a3n.txt)',
      url: CB,
      supports: 'Exact Normal-mode phase transitions (Valve for Final phase, Hydromorph for form shifts), Splash x3/x4 counts, and Savage exclusion verification.',
      accessed: researchedOn,
    },
    {
      title: 'XIVAPI v2 — Action sheet (Gordias A3 Normal)',
      url: XIV,
      supports: 'Verified English spellings, cast times, effect ranges, and cast types including Hydromorph (3881) and Mucilage (4878).',
      accessed: researchedOn,
    },
  ],
  sourceGap:
    'Gamer Escape returned HTTP 403 Forbidden to automated fetches; Console Games Wiki, Akurōsia GitHub mirror, Cactbot a3n.txt, and XIVAPI v2 corroborated the Normal-mode Living Liquid encounter and confirmed Savage-only exclusions.',
  audit: {
    on: '2026-12-02',
    by: 'antigravity/subagent (session 343ac9c9-ca7a-44a6-aefe-1681467a2862)',
    method: 'subagent',
    encounters: ['living-liquid'],
    added: 4,
    notes:
      'Fixed AK_REAL reference bug; reassigned Current Leakage (4876/4877) to Lubricant rim explosions and Severe Contamination (4869) to Living Liquid Tornado phase; added Mucilage (4878 on Piston Lubricant), Contamination (4867), Hydromorph (Hydrate Core form shift), and Liquid Limb dedicated add entry; corrected Valve as the Final-phase push transition and Splash as x3 in Phase 1 / x4 in Final phase; added Dropsy debuff name to Cascade puddles. Confirmed Digititis, Hand of Parting/Prayer, Equal Concentration, Hand of Pain, Liquid Gaol/Throttle, Fluid Claw, and Embolus are Savage-only.',
  },
  encounters: [
    {
      encounterId: 'living-liquid',
      entries: [
        {
          name: 'Electrified arena perimeter',
          kind: 'arena',
          effect: 'Outer edge of the circular arena inflicts Stun (3s), Electrocution DoT, and Paralysis (15s) on contact or knockback; tank centered and avoid being pushed into the rim.',
          sources: [CW, AK],
          covers: 'electrified-edge',
          lethal: true,
        },
        {
          name: 'Phase loop (Human -> Hand -> Tornado x2 -> Final)',
          kind: 'transition',
          effect: 'Living Liquid cycles Human (Anthropomorph), Hand (Chiromorph), and Tornado (Anemomorph) forms twice before forcing Final Human phase around ~35% HP.',
          sources: [CW, AK, CB],
          covers: 'electrified-edge',
        },
        {
          name: 'Hydromorph (Hydrate Core)',
          kind: 'transition',
          effect: 'Uncasted transition ability (3881) executed by untargetable Hydrate Core whenever Living Liquid shifts between Human, Hand, and Tornado forms.',
          sources: [AK, CB, XIV],
          omit: 'Internal form-shift trigger handled under the phase loop overview.',
        },
        {
          name: 'Valve',
          kind: 'transition',
          effect: 'Uncasted transition action (4854) firing specifically at the Final Phase (~35% HP) push right before the first Cascade.',
          sources: [AK, CB, XIV],
          omit: 'Internal Final-phase push trigger covered by Cascade and Final Phase transition notes.',
        },
        {
          name: 'Fluid Swing',
          kind: 'cast',
          effect: 'Instant 8y frontal cone cleave on the main tank in Human phases; gains Blunt Resistance Down in Final phase (swap every 4–5 stacks).',
          sources: [CW, AK, XIV],
          covers: 'fluid-swing',
        },
        {
          name: 'Protean Wave',
          kind: 'cast',
          effect: '3.0s cast firing multiple 36y/39y directional cone AoEs with knockback; sidestep into the safe gaps between cones.',
          sources: [CW, AK, XIV],
          covers: 'protean-wave',
        },
        {
          name: 'Sluice',
          kind: 'cast',
          effect: '3.0s cast placing spread markers on 4 players while spawning 5y ground circles under random players; marked players spread out and everyone dodges floor circles.',
          sources: [CW, AK, XIV],
          covers: 'sluice',
        },
        {
          name: 'Splash',
          kind: 'cast',
          effect: 'Consecutive unavoidable 80y raidwide AoEs in Human forms (3x in Phase 1, 4x in Final Phase); heal through.',
          sources: [CW, AK, CB, XIV],
          covers: 'splash',
        },
        {
          name: 'Fluid Strike',
          kind: 'cast',
          effect: 'Heavy 10y frontal cone cleave in Hand form (shared by both tanks before the split, then cast simultaneously by Living Liquid and Liquid Limb after splitting) inflicting Blunt Resistance Down.',
          sources: [CW, AK, XIV],
          covers: 'fluid-strike',
          lethal: true,
        },
        {
          name: 'Liquid Limb',
          kind: 'add',
          effect: 'Split-phase clone of Living Liquid’s Hand form spawned mid-Hand phase; off-tank provokes and pulls it away from Living Liquid, facing both hands away from each other and the raid.',
          sources: [CW, AK, CB],
          covers: 'fluid-strike',
        },
        {
          name: 'Wash Away',
          kind: 'cast',
          effect: "3.0s cast raidwide knockback pushing each player outward across most of the arena; stack near center or use Arm's Length / Surecast to avoid the electric edge.",
          sources: [CW, AK, XIV],
          covers: 'wash-away',
          lethal: true,
        },
        {
          name: 'Center tornado pool (Dropsy)',
          kind: 'arena',
          effect: 'During Tornado phase, Living Liquid becomes invulnerable in the center surrounded by a damaging Dropsy water pool.',
          sources: [CW, AK],
          covers: 'tornado-contamination',
        },
        {
          name: 'Contamination & Severe Contamination',
          kind: 'cast',
          effect: 'Periodic Tornado-phase single-target (Contamination, 4867) and raidwide (Severe Contamination, 4869) magic pulses cast by Living Liquid.',
          sources: [AK, CB, XIV],
          covers: 'tornado-contamination',
        },
        {
          name: 'Gear Lubricant & Piston Lubricant (Oil Blast / Current Leakage)',
          kind: 'add',
          effect: 'Adds spawn near center and crawl toward the outer edge; killing them triggers minor Oil Blast, while letting them reach the rim triggers heavy raidwide Current Leakage (4876/4877).',
          sources: [CW, AK, XIV],
          covers: 'lubricant-adds',
          lethal: true,
        },
        {
          name: 'Mucilage',
          kind: 'cast',
          effect: '4.0s stunnable cast (4878) by Piston Lubricant halfway to the arena edge that makes it rush toward the perimeter; stun and burn immediately.',
          sources: [CW, XIV],
          covers: 'lubricant-adds',
        },
        {
          name: 'Drainage',
          kind: 'cast',
          effect: 'Orange tether from the tornado to a random player; a tank intercepts the tether and takes it away from allies before the heavy 6y AoE explodes.',
          sources: [CW, AK, XIV],
          covers: 'drainage',
          lethal: true,
        },
        {
          name: 'Ferrofluid (Positive & Negative Charge)',
          kind: 'debuff',
          effect: '6.0s cast (Magnetism / Repel / Ultramagnetism) tethering two players with + or - marks; stack near center if signs match (push apart), spread far apart if opposite (pull together — colliding inflicts 40s Atrophy).',
          sources: [CW, AK, XIV],
          covers: 'ferrofluid',
        },
        {
          name: 'Cascade (puddles)',
          kind: 'cast',
          effect: '4.0s raidwide AoE in Final phase that spawns 3 large static water puddles inflicting Dropsy; heal through and avoid standing or getting pushed into the pools.',
          sources: [CW, AK, XIV],
          covers: 'cascade-puddles',
        },
        {
          name: 'Cascade (hard enrage)',
          kind: 'enrage',
          effect: '10.0s Cascade cast if Living Liquid is not defeated in time, wiping the party.',
          sources: [CW, XIV],
          covers: 'cascade-enrage',
          lethal: true,
        },
      ],
    },
  ],
};
