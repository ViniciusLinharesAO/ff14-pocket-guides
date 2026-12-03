import { addsAppear, inOrOut, raidwide, tankbuster, spreadOut } from '../../diagram/templates';
import { strikingTreeMoveset } from '../movesets/striking-tree';
import type { Guide } from '../types';
import { add, boss, trialSequence } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "striking-tree",
  difficulty: "hard",
  sources: strikingTreeMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: strikingTreeMoveset.researchedOn,
    notes: "All inventoried mechanics are covered. Phase order is partial, and diagrams are schematic.",
  },
  encounters: [{
    id: "ramuh", name: "Ramuh",
    coverage: { summary: 'complete', detailed: 'partial' },
    overview: "Use a Thunderstorm circle to rescue Terror victims, save three orbs for a tethered player, and kill Grey Arbiters before Judgment Bolt.",
    mechanics: [
      {
        id: "arbiter", name: "Grey Arbiters / Thunderbolt", categories: ["adds","line"], severity: "high",
        tell: "Three Grey Arbiters appear around the rim and telegraph lightning lanes.",
        action: "Switch to the Arbiters immediately and sidestep their lightning lines.",
        summary: true,
        roles: {"dps":"Stay on the adds until clear. Ramuh can become invulnerable while they remain."},
        details: ["Increased Sentence puts pressure on the Judgment Bolt check. Arbiters can also appear afterward."],
      },
      {
        id: "judgment", name: "Judgment Bolt", categories: ["raidwide","enrage"], severity: "lethal",
        tell: "Ramuh prepares his ultimate after the Arbiters appear.",
        action: "Finish the Grey Arbiters before Judgment Bolt. Group up to mitigate and heal the resulting hit.",
        summary: true,
        roles: {"healer":"Shield or top the party before the hit."},
        details: ["Living Arbiters increase the damage and can cause a wipe."],
      },
      {
        id: "terror", name: "Chaotic Strike / Terror", categories: ["debuff","aoe"], severity: "high",
        tell: "A player is unable to act after Chaotic Strike.",
        action: "Bring one Thunderstorm circle onto each Terrified player who needs freeing. Keep other circles apart.",
        summary: true,
        details: ["A ground Thunderstorm can also clear Terror. Avoid directing several circles at the same victim."],
      },
      {
        id: "tether", name: "Rolling Thunder", categories: ["tether","debuff"], severity: "high",
        tell: "A lightning tether links two players and applies Causality.",
        action: "Pause attacks and casts. One tethered player collects three orbs to gain Surge Protection and break the tether.",
        summary: true,
        details: ["Leave at least three available for the tether. Extra orbs after Surge Protection can apply Static Condensation and reduce healing."],
      },
      {
        id: "thunderstorm", name: "Thunderstorm / Lightning Orbs", categories: ["spread","aoe"], severity: "high",
        tell: "Lightning circles appear on players and on the ground.",
        action: "Separate player circles and step out of marked floor circles. Ground strikes leave orbs.",
        summary: true,
        details: ["Three orb pickups convert Electroconductivity to Surge Protection. Use the circles deliberately when freeing a Terrified ally."],
      },
      {
        id: "shock", name: "Shock Strike", categories: ["tankbuster"], severity: "moderate",
        tell: "Ramuh strikes the main tank without a cast bar.",
        action: "Keep away from the main tank to avoid splash damage.",
        summary: false,
        roles: {"tank":"Hold the boss away from the party and watch your HP after the hit."},
      },
      {
        id: "thunderspark", name: "Thunderspark", categories: ["aoe"], severity: "moderate",
        tell: "Ramuh prepares a circular hit around himself.",
        action: "Step to max melee range or farther.",
        summary: false,
      },
    ],
    phases: [
      {
        id: "ramuh", name: "Lightning and orb management", order: "variable",
        sequence: [
          { mechanic: "shock" },
          { mechanic: "thunderspark" },
          { mechanic: "thunderstorm" },
          { mechanic: "terror" },
        ],
      },
      {
        id: "arbiter", name: "The Arbiter check", order: "variable",
        sequence: [
          { mechanic: "arbiter" },
          { mechanic: "judgment" },
        ],
      },
      {
        id: "tether", name: "Rolling Thunder", order: "variable",
        sequence: [
          { mechanic: "tether" },
          { mechanic: "terror" },
          { mechanic: "arbiter" },
        ],
      },
    ],
  }],
};

export const strikingTree = withVisuals(guide, {
  "arbiter": addsAppear({adds: [{id: "arbiter-a",pos: [-30,-19],label: "Arbiter"},{id: "arbiter-b",pos: [30,-19],label: "Arbiter"},{id: "arbiter-c",pos: [0,35],label: "Arbiter"}],moves: {d1: [-22,-11],d2: [21,-11],d3: [-9,28],d4: [9,29]},captions: ["Three Grey Arbiters appear","Switch to the adds and sidestep their beams"],alt: "Grey Arbiters must go down. Dodge their line attacks while killing them.",note: "Add placement is illustrative."}),
  "judgment": raidwide({caption: "Judgment Bolt hits the party",alt: "Kill the Grey Arbiters before the cast. Everyone takes damage even after they die."}),
  "terror": trialSequence({
    captions: ["Chaotic Strike leaves a player Terrified","Clip the victim with one Thunderstorm circle"],
    alt: "One marked player uses a lightning circle to free a Terrified ally while the rest avoid the overlap.",
    effects: [
      { kind: 'marker', marker: 'target', on: 'h2', steps: [0,0] },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 9, resolve: 1 },
      { kind: 'circle', at: [9,24], r: 11, tone: 'safe', steps: [1,1] },
    ],
    frames: [{ h2: [8,21], d2: [-12,22] }, { h2: [8,21], d2: [9,27], d1: [-8,32], h1: [26,12] }],
  }),
  "tether": trialSequence({
    captions: ["Rolling Thunder links two players","One tethered player collects three lightning orbs"],
    alt: "Stop triggering Causality. A tethered player gathers the three orbs to remove Causality from both players.",
    entities: [boss(), add('orb1','Orb',[-29,-6]), add('orb2','Orb',[-28,9]), add('orb3','Orb',[-29,24])],
    effects: [{ kind: 'tether', from: 'h2', to: 'd2', steps: [0,0] },
      { kind: 'arrow', from: [-28,-12], to: [-28,20], steps: [1,1] }],
    frames: [{ h2: [13,22], d2: [-21,-10] }, { h2: [13,22], d2: [-29,26] }],
  }),
  "thunderstorm": spreadOut({targets: ["d1","h1"],captions: ["Thunderstorm marks players with circles","Spread and dodge the ground circles"],alt: "Spread and dodge the ground circles.",note: "Example targets and radius."}),
  "shock": tankbuster({caption: "Shock Strike hits the tank",alt: "Mitigate the tank hit and keep allies away from the target."}),
  "thunderspark": inOrOut({shape: "circle",r: 20,captions: ["Thunderspark hits nearby players","Leave the circle around Ramuh"],alt: "Leave the circle around Ramuh.",note: "Radius is illustrative."}),
});
