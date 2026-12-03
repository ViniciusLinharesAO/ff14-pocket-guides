import { circlesUnder, inOrOut, linesPattern, ring, tankbuster, spreadOut } from '../../diagram/templates';
import { dragonsNeckMoveset } from '../movesets/dragons-neck';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "dragons-neck",
  difficulty: "normal",
  sources: dragonsNeckMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: dragonsNeckMoveset.researchedOn,
    notes: "All inventoried mechanics are covered. Phase order is partial, and diagrams are schematic.",
  },
  encounters: [{
    id: "ultros-typhon", name: "Ultros & Typhon",
    coverage: { summary: 'complete', detailed: 'partial' },
    overview: "DPS collect Wet Plate as Imps and punch Typhon during Severe Snort. Stay near the middle for the later chains of knockbacks.",
    mechanics: [
      {
        id: "imp", name: "Imp Song / Severe Snort", categories: ["debuff","knockback","enrage"], severity: "lethal",
        tell: "Ultros transforms DPS into Imps. Typhon later glows and gains eight Invigorate stacks.",
        action: "As an Imp, take Aqua Breath from Ultros twice if possible, then use Imp Punch on Typhon while Severe Snort casts.",
        summary: true,
        roles: {"dps":"Aim for two Wet Plate stacks per Imp so the group can remove all eight."},
        details: ["If the interrupt fails, move to the middle or use knockback immunity if available. You can climb back up after an individual fall."],
      },
      {
        id: "snort", name: "Snortsault / Snort", categories: ["knockback","arena"], severity: "lethal",
        tell: "Late in the fight, Typhon moves to the middle for a large push followed by repeated smaller pushes.",
        action: "Start near the center. Run back inward between pushes until the sequence ends.",
        summary: true,
      },
      {
        id: "rotating", name: "Snortsault (rotating)", categories: ["cone","knockback"], severity: "high",
        tell: "During the second Imp check, Typhon sweeps the arena with opposite wind cones.",
        action: "Move with the gaps between the cones while getting back to Ultros.",
        summary: true,
      },
      {
        id: "boss-pair", name: "Ultros and Typhon / Bosom Buddies", categories: ["adds","tether"], severity: "moderate",
        tell: "Both bosses are active and can link their health.",
        action: "Keep a tank on each boss and watch both health bars.",
        summary: false,
        roles: {"tank":"Pick up the other boss if its tank is knocked off and loses aggro."},
      },
      {
        id: "aqua", name: "Aqua Breath", categories: ["cone"], severity: "moderate",
        tell: "Ultros turns a conal breath toward his front.",
        action: "Outside the Imp check, clear the cone. During the check, Imps deliberately take the breath.",
        summary: false,
      },
      {
        id: "fungah", name: "Fungah (front and rear)", categories: ["cone","knockback"], severity: "high",
        tell: "Typhon can blast wind in front of or behind himself.",
        action: "Use a flank and leave room before the arena edge.",
        summary: true,
      },
      {
        id: "marked-fungah", name: "Fungah (marked)", categories: ["knockback","spread"], severity: "high",
        tell: "A late red marker targets a player for a vertical hit.",
        action: "Move away from the marked player so their hit cannot knock you off.",
        summary: true,
      },
      {
        id: "megavolt", name: "Megavolt", categories: ["aoe"], severity: "moderate",
        tell: "A circular lightning area is telegraphed.",
        action: "Leave the circle when it appears.",
        summary: false,
      },
      {
        id: "fireball", name: "Fireball", categories: ["aoe"], severity: "moderate",
        tell: "Typhon targets a spot with a circle.",
        action: "Move out of the circle before the fire lands.",
        summary: false,
      },
      {
        id: "weight", name: "4-tonze Weight", categories: ["aoe","debuff"], severity: "moderate",
        tell: "A circle warns that a weight is about to land.",
        action: "Step off the mark to avoid getting pinned by Down for the Count.",
        summary: false,
      },
      {
        id: "grind", name: "Grind", categories: ["tankbuster"], severity: "moderate",
        tell: "Typhon hits the active tank without a warning marker.",
        action: "Mitigate Typhon’s heavy hit and keep the tank healed.",
        summary: false,
      },
      {
        id: "tentacles", name: "Tentacles / Wallop / Clearout", categories: ["adds","line","cone","knockback"], severity: "high",
        tell: "Ultros raises three tentacles that can fire lines or sweep inward.",
        action: "Read the tentacle tells and move sideways out of any line or cone. Keep clear of the edge.",
        summary: true,
      },
    ],
    phases: [
      {
        id: "opening", name: "Ultros and Typhon", order: "variable",
        sequence: [
          { mechanic: "boss-pair" },
          { mechanic: "aqua" },
          { mechanic: "fungah" },
          { mechanic: "megavolt" },
          { mechanic: "fireball" },
          { mechanic: "grind" },
        ],
      },
      {
        id: "imps", name: "Two Imp checks", order: "variable",
        sequence: [
          { mechanic: "imp" },
          { mechanic: "rotating" },
          { mechanic: "weight" },
        ],
      },
      {
        id: "knockbacks", name: "Final knockbacks", order: "variable",
        sequence: [
          { mechanic: "snort" },
          { mechanic: "marked-fungah" },
          { mechanic: "tentacles" },
        ],
      },
    ],
  }],
};

export const dragonsNeck = withVisuals(guide, {
  "imp": trialSequence({
    captions: ["Imp Song transforms the DPS","Imps take Aqua Breath for Wet Plate","Use Imp Punch on glowing Typhon"],
    alt: "Only Imps take Ultros’s breath. Move to Typhon and use Imp Punch to spend Wet Plate and remove his eight Invigorate stacks.",
    entities: [boss([-20,-12],180), add('typhon','Typhon',[24,0])],
    effects: [
      { kind: 'cone', at: 'boss', dir: 180, angle: 78, r: 37, tone: 'safe', steps: [1,1] },
      { kind: 'circle', at: 'typhon', r: 10, tone: 'warn', steps: [2,2] },
      { kind: 'arrow', from: [-16,13], to: [18,9], steps: [2,2] },
    ],
    frames: [{ t1:[-20,-26], t2:[31,-11] }, wholeParty([[-20,-26],[30,-12],[14,-18],[2,26],[-23,5],[-11,6],[-24,16],[-13,17]]),
      wholeParty([[-20,-26],[33,-12],[13,-18],[2,25],[19,-7],[18,10],[29,11],[34,3]])],
  }),
  "snort": trialSequence({
    captions: ["Typhon moves to the center for Snortsault","The first push carries the party outward","Run inward between the following Snorts"],
    alt: "Stay close to the center and run inward repeatedly so the next push does not send you off.",
    arena: { shape: 'circle', edge: 'open' },
    effects: [{ kind: 'knockback', at: 'boss', r: 34, tone: 'warn', resolve: 1 }, { kind: 'circle', at: 'boss', r: 19, tone: 'safe', steps: [2,2] }],
    frames: [wholeParty(ring(8,15)), wholeParty(ring(8,36)), wholeParty(ring(8,15))],
  }),
  "rotating": trialSequence({
    captions: ["Typhon opens two opposite wind cones","Follow the gaps as Typhon rotates"],
    alt: "Stay between the wind cones and rotate counterclockwise with the gaps.",
    entities: [boss([0,0],[0,315]), add('ultros','Ultros',[-27,20])],
    effects: [
      { kind: 'cone', at: 'boss', dir: [0,315], angle: 55, r: 51, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: [180,135], angle: 55, r: 51, resolve: 1 },
    ],
    frames: [wholeParty([[13,-16],[22,-8],[26,3],[20,11],[-13,16],[-22,8],[-26,-3],[-20,-11]]),
      wholeParty([[6,-25],[16,-23],[24,-14],[29,-5],[-6,25],[-16,23],[-24,14],[-29,5]])],
  }),
  "boss-pair": trialSequence({
    captions: ["Ultros and Typhon share the arena","A tank holds each boss"],
    alt: "Split the tanks and keep the other players clear of both fronts. Large HP differences can cause a health link.",
    entities: [boss([-22,-9],0), add('typhon','Typhon',[22,-9])],
    effects: [{ kind: 'tether', from: 'boss', to: 'typhon', tone: 'neutral', steps: [1,1] }],
    frames: [{}, wholeParty([[-22,-24],[22,-24],[-9,21],[9,21],[-20,9],[20,9],[-31,4],[31,4]])],
  }),
  "aqua": trialSequence({
    captions: ["Ultros winds up Aqua Breath", "Outside the Imp phase, dodge the cone"],
    alt: "All players dodge the normal frontal breath. Transformed DPS deliberately take it during the Imp check.",
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 65, r: 41, resolve: 1 }],
    frames: [{}, { t1: [-14, -12] }],
  }),
  "fungah": trialSequence({
    captions: ["Typhon blasts wind in front or behind","Keep to a flank"],
    alt: "The front and rear cones are alternatives. Either flank keeps you clear of both.",
    effects: [
      { kind: 'cone', at: 'boss', dir: 0, angle: 60, r: 45, resolve: 1 },
      { kind: 'cone', at: 'boss', dir: 180, angle: 60, r: 45, tone: 'warn', steps: [1,1] },
    ],
    frames: [{}, wholeParty([[-18,-12], [18,-12], [-21,0], [21,0], [-22,12], [22,12], [-30,8], [30,8]])],
  }),
  "marked-fungah": spreadOut({targets: ["d2"],captions: ["A red marker singles out one player","Leave room around the marked player"],alt: "The red target is knocked up in place. Nearby allies are knocked away, so leave a gap.",note: "Marker radius is illustrative."}),
  "megavolt": inOrOut({shape: "circle",r: 20,captions: ["Megavolt hits nearby players","Step outside the lightning circle"],alt: "Step outside the lightning circle.",note: "Radius is illustrative."}),
  "fireball": circlesUnder({targets: ["d1"],r: 7,captions: ["Fireball marks a spot on the floor","Step off the targeted floor circle"],alt: "Step off the targeted floor circle.",note: "Example placement and radius."}),
  "weight": circlesUnder({targets: ["d1"],r: 7,captions: ["4-tonze Weight marks a spot on the floor","Dodge the weight’s landing circle"],alt: "Dodge the weight’s landing circle.",note: "Example placement and radius."}),
  "grind": tankbuster({caption: "Grind hits the tank",alt: "The tank holding Typhon mitigates the single-target attack."}),
  "tentacles": linesPattern({lines: [{from: [-37,-12],dir: 90,width: 8},{from: [37,11],dir: 270,width: 8}],safe: {t1: [-12,-26],t2: [12,-26],h1: [-27,0],h2: [22,1],d1: [-12,26],d2: [12,26],d3: [-28,22],d4: [28,22]},captions: ["Tentacles telegraph Wallop lines","Sidestep the lines and watch for Clearout"],alt: "Move out of Wallop’s lines and Clearout’s center-facing cones. The example shows Wallop.",note: "Line placements and widths are illustrative."}),
});
