import { addsAppear, circlesUnder, inOrOut, linesPattern, raidwide, tankbuster, spreadOut } from '../../diagram/templates';
import { whorleaterMoveset } from '../movesets/whorleater';
import type { Guide } from '../types';
import { add, boss, trialSequence, wholeParty } from './arr-trial-visuals';
import { withVisuals } from './shared';

const guide: Guide = {
  dutyId: "whorleater",
  difficulty: "hard",
  sources: whorleaterMoveset.sources,
  validation: {
    status: 'approved', aiAssisted: true, patchVerified: null,
    reviewedBy: 'rannieryjesuino',
    researchedOn: whorleaterMoveset.researchedOn,
    notes: "Audited inventory gaps: Hydroshot, Tail Whip, Splash, Bilgestorm, Stun Shot, Darkness. Some secondary actions are only recorded in the logs.",
  },
  encounters: [{
    id: "leviathan", name: "Leviathan",
    coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Check reflection on the head and tail. Kill Gyre Spumes and activate the Elemental Converter before Tidal Wave.",
    mechanics: [
      {
        id: "tidal-wave", name: "Tidal Wave / Elemental Converter", categories: ["enrage","arena","raidwide"], severity: "lethal",
        tell: "Leviathan submerges and the Elemental Converter becomes operable.",
        action: "Use the Elemental Converter at the south end once it is ready. The party needs its barrier for Tidal Wave.",
        summary: true,
        details: ["The converter needs at least 30 charge. Kill the Gyre Spumes to prevent Aether Draw from draining it."],
      },
      {
        id: "spumes", name: "Gyre Spumes / Aether Draw", categories: ["adds"], severity: "high",
        tell: "Four Gyre Spumes appear around the deck.",
        action: "Kill the spumes before they drain the converter. Return to Leviathan when the spumes are gone.",
        summary: true,
        roles: {"dps":"Switch immediately, especially if Leviathan becomes invulnerable."},
      },
      {
        id: "reflect", name: "Veil of the Whorl / Mantle of the Whorl", categories: ["debuff","adds"], severity: "high",
        tell: "Leviathan’s head and tail emerge at opposite ends with different reflection buffs.",
        action: "Casters and healers attack the head. Physical ranged DPS attack the tail. Melee can use either and usually prefer the tail.",
        summary: true,
        roles: {"tank":"Pick up a separate end and keep its attacks clear of the group."},
      },
      {
        id: "slam", name: "Body Slam", categories: ["knockback","arena"], severity: "high",
        tell: "A plume erupts at a corner and Leviathan rears up.",
        action: "Run to the opposite end of the deck before the slam. Expect the platform to tilt.",
        summary: true,
      },
      {
        id: "dive", name: "Spinning Dive", categories: ["line","knockback"], severity: "high",
        tell: "A waterspout at the edge reveals the start of a straight charge.",
        action: "Sidestep away from its lane. Check the edge again for the next dive.",
        summary: true,
      },
      {
        id: "dread-tide", name: "Dread Tide / Scale Darts", categories: ["tankbuster","line"], severity: "moderate",
        tell: "The head and tail pressure their highest-enmity targets.",
        action: "Tanks mitigate their hits. The party stays clear of the head-to-tank line.",
        summary: false,
        roles: {"tank":"Face the head away and mitigate Dread Tide. The other tank handles Scale Darts from the tail."},
      },
      {
        id: "aqua", name: "Aqua Breath", categories: ["aoe"], severity: "moderate",
        tell: "Localized water damage bursts near Leviathan’s head.",
        action: "Give the head space when the attack comes out.",
        summary: false,
      },
      {
        id: "waterspout", name: "Waterspout", categories: ["spread"], severity: "moderate",
        tell: "A player takes a splash hit.",
        action: "Keep some space around healers and other players to limit splash.",
        summary: false,
      },
      {
        id: "adds", name: "Wavetooth and Wavespine Sahagins", categories: ["adds","puddle"], severity: "high",
        tell: "Sahagin join the fight. Wavetooth can create Dreadstorm pools.",
        action: "Kill Wavetooth first and stay clear of Dreadstorm. Pick up and clear the remaining Sahagin.",
        summary: true,
        roles: {"tank":"Collect Sahagin before they reach the party."},
        details: ["Dreadstorm applies Hysteria on contact and can catch a player again as they run."],
      },
      {
        id: "grand-fall", name: "Grand Fall", categories: ["puddle"], severity: "moderate",
        tell: "Leviathan leaps over the deck and leaves a marked ground effect.",
        action: "Leave the marked area and keep clear of the lingering patch.",
        summary: false,
      },
      {
        id: "tidal-roar", name: "Tidal Roar", categories: ["raidwide"], severity: "moderate",
        tell: "Leviathan hits the entire party.",
        action: "Stay in healing range and recover as a group.",
        summary: false,
      },
    ],
    phases: [
      {
        id: "deck", name: "Head, tail and side rooms", order: "variable",
        sequence: [
          { mechanic: "reflect" },
          { mechanic: "slam" },
          { mechanic: "dive" },
          { mechanic: "dread-tide" },
          { mechanic: "aqua" },
          { mechanic: "waterspout" },
          { mechanic: "adds" },
          { mechanic: "grand-fall" },
          { mechanic: "tidal-roar" },
        ],
      },
      {
        id: "wave", name: "Spumes and the converter", order: "variable",
        sequence: [
          { mechanic: "spumes" },
          { mechanic: "tidal-wave" },
        ],
      },
    ],
  }],
};

export const whorleater = withVisuals(guide, {
  "tidal-wave": trialSequence({
    captions: ["The Elemental Converter becomes operable","Activate the converter to survive Tidal Wave"],
    alt: "Use the ready converter at the south end before the raidwide hits.",
    arena: { shape: 'square', edge: 'wall' },
    entities: [add('converter', 'Converter', [0,39])],
    effects: [{ kind: 'tower', at: 'converter', r: 8, tone: 'safe' }, { kind: 'raidwide', resolve: 1, steps: [1,1] },
      { kind: 'arrow', from: [0,24], to: [-6,34], steps: [1,1] }],
    frames: [{}, { d1: [-6,35], d2: [10,34], h1: [18,26], h2: [-18,29], d3: [-22,18], d4: [20,16], t1: [-5,13], t2: [5,23] }],
  }),
  "spumes": addsAppear({adds: [{id: "spume0",pos: [-33,-30],label: "Spume"},{id: "spume1",pos: [33,-30],label: "Spume"},{id: "spume2",pos: [33,30],label: "Spume"},{id: "spume3",pos: [-33,30],label: "Spume"}],moves: {d1: [-26,-21],d2: [26,-21],d3: [26,21],d4: [-26,21]},captions: ["Gyre Spumes appears","Kill the four converter-draining spumes"],alt: "Kill the four converter-draining spumes.",note: "Add placement is illustrative.",arena: {shape: "square",edge: "wall"},bossAt: null}),
  "reflect": trialSequence({
    captions: ["Head and tail surface at opposite ends","Magic attacks the head. Ranged physical attacks the tail."],
    alt: "The head reflects ranged physical damage and the tail reflects magic. Both targets share HP.",
    arena: { shape: 'square', edge: 'wall' },
    entities: [boss([0,-32],180), add('tail','Tail',[0,32])],
    effects: [{ kind: 'arrow', from: [-14,-2], to: [-12,-21], steps: [1,1] }, { kind: 'arrow', from: [14,4], to: [12,21], steps: [1,1] }],
    frames: [{ t1:[0,-20], t2:[0,23] }, { t1:[0,-20], t2:[0,23], h1:[-14,-18], h2:[14,-16], d1:[12,23], d2:[-14,25], d3:[24,10], d4:[-24,8] }],
  }),
  "slam": trialSequence({
    captions: ["A corner plume signals Body Slam","Move away from the plume before the deck tilts"],
    alt: "Move to the far end before the corner slam and prepare to slide.",
    arena: { shape: 'square', edge: 'wall' },
    entities: [boss([-36,-41])],
    effects: [{ kind: 'half', at: [0,-18], dir: 0, resolve: 1 }, { kind: 'arrow', from: [0,-5], to: [0,20], steps: [1,1] }],
    frames: [{}, wholeParty([[-21,22], [21,22], [-27,33], [27,33], [-8,30], [8,30], [-18,40], [18,40]])],
  }),
  "dive": linesPattern({arena: {shape: "square",edge: "wall"},lines: [{from: [-22,-50],dir: 180,width: 24}],safe: {t1: [8,-26],t2: [25,-10],h1: [8,-5],h2: [25,6],d1: [10,12],d2: [26,23],d3: [10,31],d4: [27,37]},bossAt: null,captions: ["A waterspout marks the start of Spinning Dive","Get to the other side of the dive lane"],alt: "The plume marks the origin of a charge. Move perpendicular out of the lane.",note: "Example lane and width."}),
  "dread-tide": tankbuster({caption: "Dread Tide hits the tank",alt: "The head hits the active tank. Keep the other players clear of the tank and handle tail attacks separately.",arena: {shape: "square",edge: "wall"}}),
  "aqua": inOrOut({shape: "circle",r: 20,captions: ["Aqua Breath signals a burst at the head","Clear the space around the head"],alt: "Clear the space around the head.",note: "Radius is illustrative.",arena: {shape: "square",edge: "wall"}}),
  "waterspout": spreadOut({targets: ["h1"],arena: {shape: "square",edge: "wall"},captions: ["Waterspout hits around a player","Keep room around potential targets"],alt: "Keep a gap between players to reduce splash from Waterspout.",note: "One illustrative target."}),
  "adds": addsAppear({adds: [{id: "tooth",pos: [25,-19],label: "Wavetooth"},{id: "spine",pos: [-24,11],label: "Wavespine"}],moves: {d1: [18,-15],d2: [20,-26],t2: [32,-12]},captions: ["Sahagin appears","Kill Wavetooth first and clear the other adds"],alt: "Kill Wavetooth first and clear the other adds.",note: "Add placement is illustrative.",arena: {shape: "square",edge: "wall"}}),
  "grand-fall": circlesUnder({targets: ["d1"],r: 7,arena: {shape: "square",edge: "wall"},captions: ["Grand Fall marks a patch of deck","Leave the patch before it slows you"],alt: "Move out of the Grand Fall ground effect to avoid Heavy.",note: "Example position and radius."}),
  "tidal-roar": raidwide({caption: "Tidal Roar hits the whole party",alt: "Stay in group healing range after the raidwide.",arena: {shape: "square",edge: "wall"}}),
});
