import { linesPattern, raidwide, ring, tankbuster } from '../../diagram/templates';
import { chrysalisMoveset } from '../movesets/chrysalis';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "chrysalis",
  difficulty: "normal",
  sources: chrysalisMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: chrysalisMoveset.researchedOn,
    notes: "Audited inventory gaps: Dark Fire, Aetherial Tide, Sina Burst. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "nabriales", name: "Nabriales",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Alternate orb colors, then save damage and melee Limit Break for the Aetherial Tear while tanks catch the falling comets.",
    mechanics: [
      {
        id: "orbs", name: "Dark Aether orbs", categories: ["adds","debuff"], severity: "high",
        tell: "Two colors of orbs approach untargetable Nabriales from the rim.",
        action: "Intercept the orbs before they reach him. Alternate red and black so you avoid stacking the same vulnerability.",
        summary: true,
        details: ["Both intermissions use the same response. Spread across the rim so several players can soak and avoid repeated hits of one type."],
      },
      {
        id: "sprite", name: "Shadow Sprite / Dark II", categories: ["adds","cone"], severity: "moderate",
        tell: "A Shadow Sprite appears during the orbs and can cast a wide cone.",
        action: "Dodge the cone and kill the Sprite while keeping up with the incoming orbs.",
        summary: false,
      },
      {
        id: "dark-iv", name: "Dark IV", categories: ["raidwide"], severity: "high",
        tell: "Nabriales ends an orb intermission with Dark IV.",
        action: "Mitigate and heal the party. Every orb that reached Nabriales increases the hit.",
        summary: true,
        roles: {"healer":"Prepare stronger shields or mitigation if many orbs reached the boss."},
      },
      {
        id: "spark", name: "Spark / Double / Triple", categories: ["tankbuster"], severity: "high",
        tell: "Nabriales can buff his next Spark with Double or Triple.",
        action: "Mitigate the string of hits and heal the active tank through the final Spark.",
        summary: true,
        roles: {"tank":"Plan mitigation when Double or Triple appears.","healer":"Watch the tank after the first Spark. More hits can follow immediately."},
      },
      {
        id: "line", name: "End of Days", categories: ["line","debuff"], severity: "moderate",
        tell: "Nabriales teleports to the edge and aims a long line across the room.",
        action: "Move across the edge of the telegraph to avoid Suppuration.",
        summary: false,
      },
      {
        id: "quake", name: "Quake III", categories: ["raidwide"], severity: "moderate",
        tell: "Nabriales casts Quake III in the later part of the fight.",
        action: "Stay in healing range for the raidwide.",
        summary: false,
      },
      {
        id: "extend", name: "Blight / Extend", categories: ["debuff","arena"], severity: "high",
        tell: "The floor reddens before the portal pulls the party into the rift.",
        action: "Run outward to delay entry until Blight expires. Use your buffs just before being pulled in.",
        summary: true,
        details: ["Extend also prolongs beneficial effects, including Sprint and defensive buffs."],
      },
      {
        id: "tear", name: "Comets / Aetherial Tear", categories: ["tower","adds","enrage"], severity: "lethal",
        tell: "Small comet circles appear while a giant meteor descends toward the center.",
        action: "Put one player in each small comet circle, prioritizing tanks. Burn the Aetherial Tear at the first impact before the giant meteor lands.",
        summary: true,
        roles: {"tank":"Take comet circles first. One player in a circle is enough.","dps":"Use melee Limit Break on the Tear if it is available.","healer":"Keep the comet soakers alive while the group burns the Tear."},
      },
    ],
    phases: [
      {
        id: "first", name: "Spark and the first orb wave", order: "variable",
        sequence: [
          { mechanic: "spark" },
          { mechanic: "orbs" },
          { mechanic: "sprite" },
          { mechanic: "dark-iv" },
        ],
      },
      {
        id: "second", name: "Repeated attacks and orbs", order: "variable",
        sequence: [
          { mechanic: "line" },
          { mechanic: "spark" },
          { mechanic: "orbs" },
          { mechanic: "dark-iv" },
          { mechanic: "quake" },
        ],
      },
      {
        id: "tear", name: "Inside the rift", order: "fixed",
        sequence: [
          { mechanic: "extend" },
          { mechanic: "tear" },
        ],
      },
    ],
  }],
};

export const chrysalis = withVisuals(guide, {
  "orbs": trialSequence({
    captions: ["Red and black orbs float toward Nabriales","Take one color, then take the other color"],
    alt: "Intercept red and black orbs alternately. Red increases magic vulnerability and black increases physical vulnerability.",
    entities: [
      boss(), add('red','Red',[-29,7]), add('black','Black',[-24,-16]), add('red2','Red',[28,-7]), add('black2','Black',[28,17]),
    ],
    effects: [
      { kind: 'circle', at: 'red', r: 7, tone: 'fire' }, { kind: 'circle', at: 'black', r: 7, tone: 'neutral' },
      { kind: 'circle', at: 'red2', r: 7, tone: 'fire' }, { kind: 'circle', at: 'black2', r: 7, tone: 'neutral' },
      { kind: 'arrow', from: [-28,6], to: [-24,-14], steps: [1,1] }, { kind: 'arrow', from: [28,17], to: [28,-4], steps: [1,1] },
    ],
    frames: [{ d1:[-29,7], d2:[28,17] }, { d1:[-24,-16], d2:[28,-7] }],
  }),
  "sprite": trialSequence({
    captions: ["A Shadow Sprite casts Dark II","Dodge its cone and continue intercepting orbs"],
    alt: "Leave the Shadow Sprite’s frontal cone. Resume picking up alternating orb colors after dodging.",
    entities: [boss(), add('sprite','Sprite',[-24,-8])],
    effects: [{ kind: 'cone', at: 'sprite', dir: 90, angle: 65, r: 62, resolve: 1 }],
    frames: [{}, wholeParty([[-25,-23], [-8,-29], [-35,-24], [4,-31], [-10,16], [6,21], [19,23], [30,28]])],
  }),
  "dark-iv": raidwide({caption: "Dark IV hits the party",alt: "Group for heals and mitigation. The hits are stronger when orbs reach Nabriales."}),
  "spark": tankbuster({caption: "Double and Triple repeat Spark on the tank",alt: "Tank mitigation and healing should last until the last Spark in the sequence."}),
  "line": linesPattern({lines: [{from: [0,-42],dir: 180,width: 15}],safe: {t1: [-17,-31],t2: [17,-24],h1: [-23,-12],h2: [23,-4],d1: [-18,12],d2: [19,17],d3: [-18,28],d4: [20,35]},bossAt: [0,-42],captions: ["Nabriales teleports and aims End of Days","Sidestep the long line"],alt: "Sidestep out of the straight line to avoid Suppuration and reduced maximum HP.",note: "Example direction and width."}),
  "quake": raidwide({caption: "Quake III hits the party",alt: "The raidwide hits everyone. Recover together."}),
  "extend": trialSequence({
    captions: ["Blight appears before the pull","Run to the edge until Blight wears off"],
    alt: "Delay the portal pull until Blight expires so the longer status duration does not carry it into the meteor room.",
    effects: [
      { kind: 'raidwide', tone: 'poison', steps: [0,0] },
      { kind: 'circle', at: [0,0], r: 12, tone: 'warn' },
      { kind: 'arrow', from: [4,22], to: [4,39], steps: [1,1] },
    ],
    frames: [{}, wholeParty(ring(8,39))],
  }),
  "tear": trialSequence({
    captions: ["Comet landing circles appear","Tanks catch the comets","Destroy the Tear before the central meteor"],
    alt: "Stand one player in each small circle. The rest attack the Tear at the first landing site, and a melee DPS can use Limit Break.",
    entities: [add('tear','Aetherial Tear',[-24,13],[2,2])],
    effects: [
      { kind: 'tower', at: [-24,13], r: 8, tone: 'warn', resolve: 1, steps: [0,1] },
      { kind: 'tower', at: [23,17], r: 8, tone: 'warn', resolve: 2, steps: [1,2] },
      { kind: 'circle', at: [0,0], r: 11, tone: 'danger' },
    ],
    frames: [{}, { t1:[-24,13], t2:[20,29], d2:[-13,26] },
      wholeParty([[-32,3],[23,17],[-9,22],[-16,30],[-23,24],[-33,22],[-16,3],[-34,10]])],
  }),
});
