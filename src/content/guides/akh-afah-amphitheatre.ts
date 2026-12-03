import { addsAppear, frontalCone, raidwide, ring, spreadOut } from '../../diagram/templates';
import type { Effect, Vec } from '../../diagram/types';
import { akhAfahAmphitheatreMoveset } from '../movesets/akh-afah-amphitheatre';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "akh-afah-amphitheatre",
  difficulty: "hard",
  sources: akhAfahAmphitheatreMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: akhAfahAmphitheatreMoveset.researchedOn,
    notes: "Audited inventory gaps: Queen of Ice, Melt. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "shiva", name: "Shiva",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Face Shiva away in sword form, kill all four Ice Soldiers, and freeze in place when Permafrost coats the floor.",
    mechanics: [
      {
        id: "soldiers", name: "Ice Soldiers", categories: ["adds","enrage"], severity: "lethal",
        tell: "Shiva moves toward the middle and summons four soldiers.",
        action: "Gather the four Ice Soldiers and destroy all of them before Shiva disappears.",
        summary: true,
        roles: {"tank":"Pick up and group the soldiers. Keep Shiva’s frontal attacks clear of the group.","dps":"Stop attacking Shiva and focus all four soldiers."},
      },
      {
        id: "diamond-dust", name: "Diamond Dust", categories: ["raidwide","enrage"], severity: "lethal",
        tell: "Shiva freezes the party with Deep Freeze at the end of the add phase.",
        action: "Kill the soldiers before the freeze and prepare for party-wide damage.",
        summary: true,
        roles: {"healer":"Top up and shield the party before everyone is frozen."},
      },
      {
        id: "icebrand", name: "Icebrand", categories: ["tankbuster","cone"], severity: "lethal",
        tell: "Shiva equips Frost Blade, then cleaves in front without a cast bar.",
        action: "Tank faces Shiva away and mitigates. Everyone else stays clear of the front and outside the hit.",
        summary: true,
        roles: {"tank":"Mitigate when the sword appears and hold the front clear of allies."},
      },
      {
        id: "permafrost", name: "Permafrost / Thin Ice", categories: ["arena","knockback","debuff"], severity: "high",
        tell: "The floor turns slick after a Permafrost cast.",
        action: "Stop moving until Thin Ice expires. Then resume from a clear spot away from the wall.",
        summary: true,
        details: ["Heavenly Strike is a separate knockback. Permafrost also applies Frostbite."],
      },
      {
        id: "ice-boulder", name: "Ice Boulder", categories: ["adds","arena"], severity: "high",
        tell: "Touching the wall after Diamond Dust freezes a player into an Ice Boulder.",
        action: "Keep off the rim. If someone is frozen, destroy their Ice Boulder.",
        summary: true,
      },
      {
        id: "early-icicle", name: "Icicle Impact (five circles)", categories: ["aoe"], severity: "high",
        tell: "Five circles appear at once, including one in the center.",
        action: "Move into a gap between the outer circles and stay outside the middle.",
        summary: true,
      },
      {
        id: "late-icicle", name: "Icicle Impact (sequential)", categories: ["aoe"], severity: "high",
        tell: "After Diamond Dust, circles appear one after another.",
        action: "Wait just outside an early circle, then step into it after it resolves.",
        summary: true,
      },
      {
        id: "hail", name: "Hailstorm", categories: ["spread"], severity: "high",
        tell: "Shiva wields Frost Staff and marks players with ice circles.",
        action: "Take your circle away from other players. Keep clear of marked allies.",
        summary: true,
      },
      {
        id: "bash", name: "Glacier Bash", categories: ["cone"], severity: "moderate",
        tell: "Shiva winds up a sword cone that can stun.",
        action: "Move behind her or far to the side before the cast finishes.",
        summary: false,
      },
      {
        id: "heavenly", name: "Heavenly Strike", categories: ["knockback"], severity: "moderate",
        tell: "Shiva uses a knockback while holding Frost Blade.",
        action: "Fight near enough to Shiva to keep the landing away from the wall. Use knockback immunity if needed.",
        summary: false,
      },
      {
        id: "absolute", name: "Absolute Zero", categories: ["raidwide"], severity: "moderate",
        tell: "Shiva gains Frost Brand with her staff and attacks the whole party.",
        action: "Stay in range for group healing.",
        summary: false,
      },
      {
        id: "dreams", name: "Dreams of Ice", categories: ["debuff","raidwide"], severity: "moderate",
        tell: "Shiva repeatedly gains Damage Up as the fight progresses.",
        action: "Mitigate later raidwides and avoid taking extra damage.",
        summary: false,
      },
    ],
    phases: [
      {
        id: "stances", name: "Weapon stances", order: "variable",
        sequence: [
          { mechanic: "icebrand" },
          { mechanic: "bash" },
          { mechanic: "heavenly" },
          { mechanic: "hail" },
          { mechanic: "absolute" },
          { mechanic: "early-icicle" },
          { mechanic: "dreams" },
        ],
      },
      {
        id: "soldiers", name: "Ice Soldiers and Diamond Dust", order: "fixed",
        sequence: [
          { mechanic: "soldiers" },
          { mechanic: "diamond-dust" },
        ],
      },
      {
        id: "frozen", name: "After Diamond Dust", order: "variable",
        sequence: [
          { mechanic: "permafrost" },
          { mechanic: "ice-boulder" },
          { mechanic: "late-icicle" },
          { mechanic: "icebrand" },
          { mechanic: "dreams" },
        ],
      },
    ],
  }],
};

export const akhAfahAmphitheatre = withVisuals(guide, {
  "soldiers": addsAppear({adds: [{id: "soldier0",pos: [-23,-16],label: "Soldier"},{id: "soldier1",pos: [23,-16],label: "Soldier"},{id: "soldier2",pos: [24,17],label: "Soldier"},{id: "soldier3",pos: [-24,17],label: "Soldier"}],moves: {t2: [0,16],d1: [-15,22],d2: [15,22]},captions: ["Four Ice Soldiers enter the arena","Group and kill every soldier before Diamond Dust"],alt: "The off-tank gathers the adds and the party kills all four before the ultimate.",note: "Spawn positions are illustrative."}),
  "diamond-dust": raidwide({caption: "Diamond Dust hits the party",alt: "The group must kill the Ice Soldiers before the freeze, then heal the raidwide."}),
  "icebrand": frontalCone({tankbuster: true,angle: 78,captions: ["Frost Blade cues the Icebrand cleave","Face away and keep the party out of the cone"],alt: "The tank mitigates the frontal blast alone. The rest stay behind or to a flank.",note: "Cone dimensions are illustrative."}),
  "permafrost": trialSequence({
    captions: ["Permafrost freezes the floor","Hold still until Thin Ice is gone"],
    alt: "Keep the same position on both frames. Movement on Thin Ice can carry you into the arena wall.",
    effects: [{ kind: 'raidwide', tone: 'ice', resolve: 1 }, { kind: 'donut', at: [0,0], inner: 44, outer: 55, tone: 'ice' }],
    frames: [{}, {}],
  }),
  "ice-boulder": trialSequence({
    captions: ["The outer wall traps a player","Break the Ice Boulder from inside the arena"],
    alt: "Stay inside the rim and free a trapped ally by destroying their boulder.",
    entities: [boss(), add('boulder','Ice Boulder',[38,18])],
    effects: [{ kind: 'donut', at: [0,0], inner: 44, outer: 55, tone: 'ice' }, { kind: 'marker', marker: 'target', on: 'd4' }],
    frames: [{ d4:[38,18] }, { d4:[38,18], d1:[27,13], d2:[29,23] }],
  }),
  "early-icicle": trialSequence({
    captions: ["Icicle Impact opens five circle telegraphs","Use the gaps between the outer circles"],
    alt: "Keep out of the middle circle and use any safe gap between the outer circles.",
    effects: [[0,0], [0,-34], [34,0], [0,34], [-34,0]].map((at): Effect => ({ kind: 'circle', at: at as Vec, r: 16, tone: 'ice', resolve: 1 })),
    frames: [{}, wholeParty([[-23,-18], [-19,-28], [20,-25], [28,-18], [20,22], [28,25], [-21,26], [-29,20]])],
  }),
  "late-icicle": trialSequence({
    captions: ["Icicle circles appear one after another","Wait outside the earliest impact","Step onto the floor that just resolved"],
    alt: "Read which circle appeared first. Wait out its hit and move into its cleared floor. The outer order is schematic.",
    effects: [
      { kind: 'circle', at: [0,0], r: 16, tone: 'ice', resolve: 1, steps: [0,1] },
      ...ring(8,34).map((at): Effect => ({ kind: 'circle', at, r: 15, tone: 'ice', resolve: 2 })),
    ],
    frames: [{}, wholeParty(ring(8,24,22.5)), wholeParty(ring(8,13,22.5))],
  }),
  "hail": spreadOut({targets: ["d1","h1"],captions: ["Hailstorm marks players with circles","Separate the marked players"],alt: "Separate the marked players.",note: "Example targets and radius."}),
  "bash": trialSequence({
    captions: ["Glacier Bash telegraphs a sword cone","Clear the front before the stun lands"],
    alt: "All players move out of the frontal cone, including the tank.",
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 80, r: 42, resolve: 1 }],
    frames: [{}, { t1:[14,-12] }],
  }),
  "heavenly": trialSequence({
    captions: ["Heavenly Strike pushes away from Shiva","Leave space between you and the wall"],
    alt: "Stand closer to Shiva so the knockback ends before the rim.",
    effects: [{ kind: 'knockback', at: 'boss', r: 32, tone: 'warn', resolve: 1 }],
    frames: [wholeParty(ring(8,15)), wholeParty(ring(8,28))],
  }),
  "absolute": raidwide({caption: "Absolute Zero hits the party",alt: "Staff form deals unavoidable party damage. Stay in healing range."}),
  "dreams": trialSequence({
    captions: ["Dreams of Ice gives Shiva another Damage Up stack"],
    alt: "As Shiva gains stacking Damage Up, the party should mitigate her later raidwides.",
    effects: [{ kind: 'circle', at: 'boss', r: 10, tone: 'warn' }],
  }),
});
