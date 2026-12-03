import { addsAppear, inOrOut, ring, spreadOut } from '../../diagram/templates';
import { battleOnTheBigBridgeMoveset } from '../movesets/battle-on-the-big-bridge';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "battle-on-the-big-bridge",
  difficulty: "normal",
  sources: battleOnTheBigBridgeMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: battleOnTheBigBridgeMoveset.researchedOn,
    notes: "Audited inventory gaps: Wind Slash, Shriek, Beak Snap, Wing Cutter, Peck. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "gilgamesh", name: "Gilgamesh",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Kite Enkidu while Toaded and heal Confused players to full. Watch for a marked jump and wind hazards in the final arena.",
    mechanics: [
      {
        id: "toad", name: "Frog Song / Toad", categories: ["debuff","adds"], severity: "high",
        tell: "A player turns into a toad and Enkidu chases them.",
        action: "Keep running away from Enkidu until Toad expires. Steer around tornadoes.",
        summary: true,
        roles: {"healer":"Maintain healing over time ahead of repeat transformations."},
      },
      {
        id: "confusion", name: "Rocket Punch / Confused", categories: ["debuff","cleanse"], severity: "high",
        tell: "Rocket Punch makes a player attack nearby allies.",
        action: "Heal the affected player to full HP to break Confused.",
        summary: true,
        roles: {"healer":"Top off each Confused player promptly."},
      },
      {
        id: "minimum", name: "Tiny Song / Minimum", categories: ["debuff","cone"], severity: "high",
        tell: "A player shrinks and slows. Gilgamesh may chase them with Bitter End.",
        action: "Keep moving sideways out of Bitter End and give the shrunken player room.",
        summary: true,
      },
      {
        id: "cleave", name: "Bitter End", categories: ["cone"], severity: "moderate",
        tell: "Gilgamesh prepares a forward strike.",
        action: "Step to either side of the frontal cone.",
        summary: false,
      },
      {
        id: "grovel", name: "Grovel", categories: ["aoe"], severity: "moderate",
        tell: "Gilgamesh lingers in place during a long cast.",
        action: "Back away from the point-blank blast.",
        summary: false,
      },
      {
        id: "pradamante", name: "Pradamante", categories: ["spread"], severity: "moderate",
        tell: "A random player takes an instant splash hit.",
        action: "Keep room between players when you can.",
        summary: false,
      },
      {
        id: "bomb", name: "Bomb / Burst", categories: ["adds","aoe"], severity: "moderate",
        tell: "Gilgamesh drops a Bomb as he retreats.",
        action: "Give the Bomb room and move on once it has exploded.",
        summary: false,
      },
      {
        id: "crossing", name: "Crossing Bateleurs and Hippocerfs", categories: ["adds"], severity: "moderate",
        tell: "Enemies arrive in waves between the arenas.",
        action: "Gather the wave and defeat it before continuing.",
        summary: false,
      },
      {
        id: "jump", name: "Giga Jump", categories: ["spread"], severity: "high",
        tell: "Gilgamesh marks a player before leaping to them.",
        action: "If marked, move away from the party. Stay clear of the landing.",
        summary: true,
      },
      {
        id: "whirlwinds", name: "Whirlwinds", categories: ["arena","knockback"], severity: "high",
        tell: "Persistent whirlwinds appear around the second arena.",
        action: "Go around the wind patches, especially while kiting Enkidu as a Toad.",
        summary: true,
      },
      {
        id: "whirlwind-slash", name: "Whirlwind Slash", categories: ["aoe"], severity: "moderate",
        tell: "Gilgamesh winds up a nearby circular strike.",
        action: "Move out of the circle around him.",
        summary: false,
      },
    ],
    phases: [
      {
        id: "opening", name: "First duel", order: "variable",
        sequence: [
          { mechanic: "cleave" },
          { mechanic: "toad" },
          { mechanic: "minimum" },
          { mechanic: "confusion" },
          { mechanic: "grovel" },
          { mechanic: "pradamante" },
        ],
      },
      {
        id: "bridge", name: "Crossing the bridge", order: "fixed",
        sequence: [
          { mechanic: "bomb" },
          { mechanic: "crossing" },
        ],
      },
      {
        id: "final", name: "Second duel", order: "variable",
        sequence: [
          { mechanic: "toad" },
          { mechanic: "confusion" },
          { mechanic: "jump" },
          { mechanic: "whirlwinds" },
          { mechanic: "whirlwind-slash" },
        ],
      },
    ],
  }],
};

export const battleOnTheBigBridge = withVisuals(guide, {
  "toad": trialSequence({
    captions: ["Frog Song turns a player into a Toad","Kite Enkidu around clear floor"],
    alt: "The Toaded player keeps moving and takes Enkidu away from the group.",
    entities: [boss(), add('enkidu','Enkidu',[[-15,15],[-23,-12]])],
    effects: [{ kind: 'marker', marker: 'target', on: 'd1', steps: [0,0] }, { kind: 'arrow', from: [-23,12], to: [-24,-25], steps: [1,1] }],
    frames: [{ d1: [-23,20] }, { d1: [-24,-27] }],
  }),
  "confusion": trialSequence({
    captions: ["Rocket Punch confuses a player","Heal the affected player to full HP"],
    alt: "Healing the marked player to full removes Confused.",
    effects: [{ kind: 'marker', marker: 'target', on: 'd2', steps: [0,0] }, { kind: 'tether', from: 'h1', to: 'd2', tone: 'safe', steps: [1,1] }],
  }),
  "minimum": trialSequence({
    captions: ["Tiny Song shrinks a player","Sidestep while Gilgamesh winds up Bitter End"],
    alt: "The shrunken player moves out of the cone as Gilgamesh pursues.",
    entities: [boss([0,0],270)],
    effects: [{ kind: 'cone', at: 'boss', dir: 270, angle: 65, r: 38, resolve: 1 }],
    frames: [{ d1: [-26,0] }, { d1: [-28,21], d4: [-23,19] }],
  }),
  "cleave": trialSequence({
    captions: ["Bitter End aims forward","Move out to either side"],
    alt: "Move out of the frontal cone before it lands.",
    effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 80, r: 40, resolve: 1 }],
    frames: [{}, { t1: [14,-12] }],
  }),
  "grovel": inOrOut({shape: "circle",r: 18,captions: ["Grovel signals a point-blank blast","Step away from Gilgamesh"],alt: "Step away from Gilgamesh.",note: "Radius is illustrative."}),
  "pradamante": spreadOut({targets: ["d2"],captions: ["Pradamante splashes around one player","Leave space around potential targets"],alt: "Loose spacing limits how many players take the splash.",note: "Example target and radius."}),
  "bomb": trialSequence({
    captions: ["Gilgamesh drops a Bomb as he retreats","Back away before Burst"],
    alt: "Stay away from the dropped Bomb until its explosion has ended.",
    entities: [add('bomb','Bomb',[0,0])],
    effects: [{ kind: 'circle', at: 'bomb', r: 16, resolve: 1 }],
    frames: [{}, wholeParty(ring(8,30))],
  }),
  "crossing": addsAppear({adds: [{id: "bateleur",pos: [-14,-22],label: "Bateleur"},{id: "hippocerf",pos: [14,-22],label: "Hippocerf"}],moves: {t1: [0,-17],t2: [15,-13],d1: [-8,-9],d2: [8,-5]},captions: ["Crossing wave appears","Gather and defeat the bridge enemies"],alt: "Gather and defeat the bridge enemies.",note: "Add placement is illustrative.",arena: {shape: "square",edge: "wall"},bossAt: null}),
  "jump": spreadOut({targets: ["d3"],captions: ["Giga Jump marks one player","Take the jump away from the party"],alt: "The marked player takes the splash away from others.",note: "Example target and radius."}),
  "whirlwinds": trialSequence({
    captions: ["Whirlwinds linger on the ground","Use the clear lane between them"],
    alt: "Going around the visible whirlwinds keeps the way clear of their bursts.",
    effects: [{ kind: 'puddle', at: [-22,0], r: 9 }, { kind: 'puddle', at: [20,12], r: 9 }],
    frames: [{ d1:[-27,22] }, { d1:[-7,25], h1:[25,27], t2:[12,2] }],
  }),
  "whirlwind-slash": inOrOut({shape: "circle",r: 19,captions: ["Whirlwind Slash signals a nearby hit","Clear the circle around Gilgamesh"],alt: "Clear the circle around Gilgamesh.",note: "Radius is illustrative."}),
});
