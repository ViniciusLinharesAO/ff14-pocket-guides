import { addsAppear, ring, sharedBuster } from '../../diagram/templates';
import { hydraMoveset } from '../movesets/hydra';
import type { Guide } from '../types';
import { trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "hydra",
  difficulty: "normal",
  sources: hydraMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: hydraMoveset.researchedOn,
    notes: "Audited inventory gaps: Spiked Tail. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "hydra", name: "Hydra",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Share Triumvirate with both tanks. Keep the middle clear for Fear Itself and switch quickly to the Wyvern.",
    mechanics: [
      {
        id: "triumvirate", name: "Triumvirate", categories: ["tankbuster","cone"], severity: "lethal",
        tell: "Hydra attacks in a cone aimed at its tank.",
        action: "Both tanks stand together in front to split the hit. Everyone else stays to a flank.",
        summary: true,
        roles: {"tank":"Hold the same frontal position and mitigate the shared hit."},
      },
      {
        id: "fear", name: "Fear Itself", categories: ["donut","debuff"], severity: "high",
        tell: "Hydra abandons its position and runs into the middle.",
        action: "Get into Hydra’s hitbox before the fear resolves.",
        summary: true,
        details: ["Keep fire and ice patches away from the middle so the safe area remains usable."],
      },
      {
        id: "breaths", name: "White Breath / Radiant Breath", categories: ["cone","debuff"], severity: "moderate",
        tell: "White Breath threatens the front. Radiant Breath especially threatens players at mid-range.",
        action: "Fight from a flank and avoid standing at mid-range during Radiant Breath.",
        summary: false,
        roles: {"tank":"Point Hydra away from the group.","healer":"Infirmity reduces healing received. It cannot be cleansed."},
        details: ["The diagram shows White Breath. Sources disagree on the full Radiant Breath footprint, so read distance and keep out of Hydra’s front."],
      },
      {
        id: "mean-thrash", name: "Mean Thrash", categories: ["cone"], severity: "moderate",
        tell: "Hydra reacts when a player stands directly behind it.",
        action: "Use a flank to stay clear of the rear cone.",
        summary: false,
      },
      {
        id: "puddles", name: "Ball of Ice / Ball of Fire", categories: ["puddle","aoe"], severity: "high",
        tell: "Hydra targets players with an elemental ball and leaves a patch where it lands.",
        action: "Move clear of both patches and keep them away from the center.",
        summary: true,
        details: ["Ice can apply Heavy. Fire can leave Burns."],
      },
      {
        id: "wyvern", name: "Wyvern / Bravery", categories: ["adds","cone"], severity: "high",
        tell: "A Wyvern joins the arena and can power up Hydra.",
        action: "Switch to the Wyvern. Dodge its breath when it attacks.",
        summary: true,
        roles: {"dps":"Kill the Wyvern before Bravery buffs Hydra."},
        details: ["Blazing Trail deals area damage. Watch for it while killing the add."],
      },
    ],
    phases: [
      {
        id: "hydra", name: "Hydra’s attacks", order: "variable",
        sequence: [
          { mechanic: "triumvirate" },
          { mechanic: "breaths" },
          { mechanic: "mean-thrash" },
          { mechanic: "puddles" },
        ],
      },
      {
        id: "wyvern", name: "Wyvern and center cast", order: "variable",
        sequence: [
          { mechanic: "wyvern" },
          { mechanic: "fear" },
        ],
      },
    ],
  }],
};

export const hydra = withVisuals(guide, {
  "triumvirate": sharedBuster({captions: ["Triumvirate aims at the tank","Two tanks share the frontal hit"],alt: "Both tanks share the frontal hit. Everyone else stays at the sides.",note: "Cone dimensions are illustrative."}),
  "fear": trialSequence({
    captions: ["Hydra runs to the middle for Fear Itself", "Move into Hydra’s hitbox"],
    alt: "Run directly to Hydra when it starts Fear Itself. The area around its hitbox is safe from Hysteria.",
    effects: [{ kind: 'donut', at: 'boss', inner: 17, outer: 53, resolve: 1 }],
    frames: [wholeParty(ring(8, 34)), wholeParty(ring(8, 13))],
  }),
  "breaths": trialSequence({
    captions: ["White Breath hits in front", "Move to a flank outside the breath"],
    alt: "Keep to Hydra’s flanks and dodge the frontal White Breath. Avoid its front at medium distance during Radiant Breath.",
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 65, r: 42, resolve: 1 }],
    frames: [{}, { t1: [-14, -12] }],
  }),
  "mean-thrash": trialSequence({
    captions: ["Mean Thrash covers the rear","Move to a flank"],
    alt: "Keep either side of Hydra clear of the rear cone.",
    effects: [{ kind: 'cone', at: 'boss', dir: 180, angle: 70, r: 40, resolve: 1 }],
    frames: [{}, { t1: [0,-15], t2: [16,-4], h1: [25,4], h2: [27,16], d1: [-21,-1], d2: [-23,11], d3: [-29,21], d4: [13,7] }],
  }),
  "puddles": trialSequence({
    captions: ["Elemental balls target the party","Leave the fire and ice patches"],
    alt: "Avoid both pools. Place them away from the center for Fear Itself.",
    effects: [
      { kind: 'circle', at: [-28,12], r: 8, tone: 'ice', resolve: 1 },
      { kind: 'circle', at: [28,16], r: 8, tone: 'fire', resolve: 1 },
    ],
    frames: [{ d2: [-28,12], h2: [28,16] }, { d2: [-22,25], h2: [18,28], h1: [18,7] }],
  }),
  "wyvern": addsAppear({adds: [{id: "wyvern",pos: [25,14],label: "Wyvern"}],moves: {d1: [20,23],d2: [30,24],t2: [28,5]},captions: ["Wyvern appears","Turn and defeat the Wyvern"],alt: "Turn and defeat the Wyvern.",note: "Add placement is illustrative."}),
});
