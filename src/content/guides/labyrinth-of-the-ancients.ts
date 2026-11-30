import { addsAppear, circlesUnder, cluster, FULL_PARTY, inOrOut, lineAt, players, raidwide, staging, tankbuster } from '../../diagram/templates';
import type { DiagramDef, Vec } from '../../diagram/types';
import { abyssalBands, hundredCuts, megiddoCircles, poisonFloor } from './labyrinth-floor-visuals';
import type { Guide } from '../types';
import { ALLIANCE_NOTE, dodgeCone, frontalHit, hideBehindCover, ILLUSTRATIVE, targetedHit } from './crystal-tower-visuals';
import { withVisuals } from './shared';

const researchedOn = '2026-11-30';
const stagingSpots = staging(FULL_PARTY);
const pad: Vec = [0, 15];
const padGroup = ['t2', 'h1', 'h2', 'd4'];
const padSpots = cluster(4, pad, 7);

const atomosLanes: DiagramDef = {
  arena: { shape: 'square', noCompass: true },
  steps: [
    { caption: 'Atomos: one party enters each lane' },
    { caption: 'Four hold this pad while four attack Atomos', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, -31], facing: 180 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => {
      const assignment = padGroup.indexOf(id);
      const start: Vec = [-24 + (i % 4) * 16, 42 + (i >= 4 ? -10 : 0)];
      const attack: Vec = [-18 + i * 5, -16 + (i % 2) * 10];
      return [id, [start, assignment >= 0 ? padSpots[assignment]! : attack]];
    }))),
  ],
  effects: [
    { kind: 'tower', at: [0, 15], r: 14, tone: 'warn', steps: [0, 0] },
    { kind: 'puddle', at: [0, 15], r: 14, tone: 'safe', steps: [1, 1] },
    { kind: 'arrow', from: [19, 13], to: [19, -18], steps: [1, 1] },
  ],
  alt: 'Each party takes one of the three lanes. Four players stand on the pad to make another lane’s Atomos vulnerable while the other four attack their own Atomos.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} One lane shown. Lane and pad sizes are schematic.`,
};

// The three pads are west, south and east. Sizes are enlarged for readability.
const flarePads: Vec[] = [[-34, 0], [0, 34], [34, 0]];
const flareSafeSpots = cluster(8, flarePads[1]!, 11);
const ancientFlare: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Ancient Flare: Phlegethon casts from the centre' },
    { caption: 'Return to your pad and stay beyond the barrier', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
      id, [stagingSpots[id]!, flareSafeSpots[i]!],
    ]))),
  ],
  effects: [
    { kind: 'circle', at: [0, 0], r: 21, tone: 'fire', resolve: 1 },
    ...flarePads.map((at) => ({ kind: 'tower' as const, at, r: 13, tone: 'safe' as const, resolve: 1 })),
    { kind: 'arrow', from: [14, 10], to: [13, 31], steps: [1, 1] },
  ],
  alt: 'When Phlegethon moves to the centre and casts Ancient Flare, all three parties return to their assigned outer platforms. Stay on your pad past the barrier until the cast resolves.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} The middle party is illustrated. Platform and barrier sizes are schematic.`,
};

// Tower charge is illustrated on one tower. The radius is schematic.
const energyTower: Vec = [-29, 21];
const energyTowers = addsAppear({
  adds: [{ id: 'tower', label: 'Energy Tower', pos: energyTower }],
  moves: { h2: [-22, 24] },
  extra: [
    { kind: 'tower', at: energyTower, r: 8, resolve: 1 },
    { kind: 'arrow', from: [-11, 22], to: [-23, 22], steps: [1, 1] },
  ],
  captions: ['An energy tower lights up as it charges', 'Interact with the glowing tower to drain it'],
  alt: 'An Allagan Energy Tower gains charge while the fight continues. Interact with a charging tower before it releases Shock.',
  note: `${ALLIANCE_NOTE} One tower shown schematically.`,
});

// One of the edge tornadoes is shown so the lingering safe spacing is clear.
const tornado: Vec = [27, 19];
const charybdis: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Charybdis marks a circle near the arena edge' },
    { caption: 'Avoid the lingering tornado after it lands', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    ...players(FULL_PARTY, { ...stagingSpots, t2: [[25, 19], [14, 8]], h1: [[21, 24], [8, 27]] }),
  ],
  effects: [
    { kind: 'circle', at: tornado, r: 9, resolve: 1 },
    { kind: 'puddle', at: tornado, r: 9, steps: [1, 1] },
  ],
  alt: 'Charybdis places a circle that leaves a damaging tornado. Get away from the circle and keep a gap around the tornado.',
  keyStep: 1,
  note: `${ALLIANCE_NOTE} One representative tornado shown.`,
};

const cometHit: Vec = [25, 24];
const cometRay: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Magitek Ray: an Iron Giant aims at a comet' },
    { caption: 'Back away from the splash near that comet', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'giant', label: 'Iron Giant', pos: [25, -20] },
    ...players(FULL_PARTY, { ...stagingSpots, d2: [[22, 17], [9, 17]], t2: [34, -8] }),
  ],
  effects: [
    { kind: 'puddle', at: cometHit, r: 5, tone: 'neutral' },
    { kind: 'circle', at: cometHit, r: 10, resolve: 1 },
    { kind: 'arrow', from: [25, -14], to: [25, 15] },
  ],
  alt: 'An Iron Giant fires at a comet and hits the surrounding area. Move away from that comet until the impact ends.',
  keyStep: 1,
  note: ILLUSTRATIVE,
};

// The puddle and route are representative of one Vassago sector.
const flameBurst: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Flame Burst marks a large patch of floor' },
    { caption: 'Leave the lava and keep the Vassagos apart', duration: 2400 },
  ],
  entities: [
    { kind: 'add', id: 'vassago', label: 'Vassago', pos: [[-19, 2], [-20, -16]] },
    ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }, i) => [
      id, [stagingSpots[id]!, cluster(8, [0, -19], 13)[i]!],
    ]))),
  ],
  effects: [
    { kind: 'circle', at: [-13, 12], r: 18, tone: 'fire', resolve: 1 },
    { kind: 'puddle', at: [-13, 12], r: 18, tone: 'fire', steps: [1, 1] },
  ],
  alt: 'A Vassago casts Flame Burst and leaves a lava pool. Move out while keeping your Vassago away from the other groups.',
  keyStep: 1,
  note: ILLUSTRATIVE,
};

// The two illustrated skeletons stand in for several waves.
const platinalCycle: DiagramDef = {
  arena: { shape: 'circle' },
  steps: [
    { caption: 'Platinals spawn while Bone Dragon is alive' },
    { caption: 'Kill the live skeletons on separate paths' },
    { caption: 'Once they revive, stop them reaching the body', duration: 2400 },
  ],
  entities: [
    { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
    { kind: 'add', id: 'left', label: 'Platinal', pos: [[-12, 1], [-35, -7], [-23, -5]] },
    { kind: 'add', id: 'right', label: 'Platinal', pos: [[12, 7], [35, 10], [23, 7]] },
    ...players(FULL_PARTY, {
      ...stagingSpots,
      t2: [[-18, 12], [-43, -8], [-30, -14]],
      d1: [[-15, 16], [-32, 1], [-23, 6]],
      d2: [[11, 16], [38, 19], [28, 17]],
      d3: [[19, 14], [28, 5], [20, 0]],
    }),
  ],
  effects: [
    { kind: 'circle', at: 'left', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'circle', at: 'right', r: 6, tone: 'warn', steps: [0, 0] },
    { kind: 'arrow', from: [-32, -7], to: [-11, -2], steps: [2, 2] },
    { kind: 'arrow', from: [32, 10], to: [10, 3], steps: [2, 2] },
  ],
  alt: 'Kill living Platinals separately before Bone Dragon falls. When the skeletons rise, stop them before they reach the body and damage the whole raid.',
  keyStep: 2,
  note: `${ALLIANCE_NOTE} Skeleton count and routes illustrative.`,
};

const base: Guide = {
  dutyId: 'labyrinth-of-the-ancients',
  difficulty: 'normal',
  encounters: [
    {
      id: 'bone-dragon',
      name: 'Bone Dragon',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Stay on raised ground and take down the skeletons when they revive and run for the dragon.',
      mechanics: [
        {
          id: 'platinals', name: 'Platinals', tell: 'Skeletons appear while Bone Dragon is alive. When it falls, the slain skeletons rise and rush the body.',
          categories: ['adds', 'raidwide'], severity: 'high', summary: true,
          action: 'Kill the first wave of live Platinals apart from each other, then stop them when they revive and rush Bone Dragon.',
          consequence: 'Each Platinal that reaches the dragon damages the whole raid. Several reaching it together can wipe the alliance.',
          roles: { tank: 'Separate the skeletons before they die so the revived Platinals remain slowed.', healer: 'Prepare raid healing if several skeletons get through.', dps: 'Switch to the skeletons as soon as they revive.' },
          details: ['Bone Dragon revives twice. After the second revival, finish the boss.', 'Tank placement varies by data centre. Follow your group’s pull. Hell Slash is the living Platinal’s direct hit. If the revived skeletons reach the body, the whole raid takes damage.'],
        },
        {
          id: "poison-floor", name: "Poison floor",
          tell: "The low floor between raised tiles fills with poison.",
          categories: ["arena","puddle"], severity: "high", summary: true,
          action: "Step onto a raised green tile whenever the floor floods.",
        },
        {
          id: "dark-wave", name: "Dark Wave",
          tell: "Bone Dragon pulses damage close to its body.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Stay out of the boss’s immediate area when you can attack from range.",
        },
        {
          id: "dark-thorn", name: "Dark Thorn",
          tell: "A player takes a small, unmarked splash hit.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Leave space between players while holding the raised tiles.",
        },
        {
          id: "apocalypse", name: "Apocalypse",
          tell: "A circular ground telegraph appears under a player.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Move out of the circle and back onto dry ground.",
        },
        {
          id: "miasma-breath", name: "Miasma Breath",
          tell: "Bone Dragon breathes in front and inflicts Disease.",
          categories: ["cleave","debuff"], severity: "moderate", summary: true,
          action: "Stand beside or behind the dragon. Face it away from allies if you are tanking.",
        },
        {
          id: "evil-eye", name: "Evil Eye",
          tell: "On the final life, Bone Dragon telegraphs a wide frontal cone.",
          categories: ["cone","debuff"], severity: "high", summary: true,
          action: "Interrupt the cast if you can, or move to the side to avoid Hysteria.",
        },
        {
          id: "chaos-breath", name: "Chaos Breath",
          tell: "On the final life, a dark marker appears over the active tank before the hit.",
          categories: ["tankbuster","cleave"], severity: "lethal", summary: true,
          action: "Keep the active tank topped up and stay out of the dragon’s front.",
          roles: {"healer":"Bring the marked tank to full health before the breath."},
        },
        {
          id: "rotting-eyes", name: "Rotting Eyes",
          tell: "Rotting Eyes replace the skeletons when Bone Dragon rises for the second time.",
          categories: ["adds","debuff"], severity: "moderate", summary: true,
          action: "Free tanks pick up the eyes and face them away. Focus damage on Bone Dragon to finish the encounter.",
          details: ["The eyes can use Stone and Level 5 Petrify. Keep their frontal area away from the group."],
        },
      ],
      phases: [
        { id: 'revivals', name: 'First two lives', order: 'variable', sequence: [{ mechanic: 'poison-floor' }, { mechanic: 'miasma-breath' }, { mechanic: 'dark-wave' }, { mechanic: 'dark-thorn' }, { mechanic: 'apocalypse' }, { mechanic: 'platinals', note: 'The rush happens when each of the first two lives ends.' }] },
        { id: 'rotting-eyes', name: 'Final life', order: 'variable', sequence: [{ mechanic: 'rotting-eyes' }, { mechanic: 'evil-eye' }, { mechanic: 'chaos-breath' }] },
      ],
    },
    {
      id: 'atomos',
      name: 'Atomos',
      subtitle: 'Walk of Lament',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Check your party letter before entering. A usually takes the left lane, B the middle and C the right.',
      mechanics: [
        {
          id: 'platforms', name: 'Atomos platforms', tell: 'Three lanes each have an Atomos and a round platform near the entrance.',
          categories: ['arena', 'adds'], severity: 'lethal', summary: true,
          action: 'Keep four players on each lane’s pad. The other four attack their lane’s Atomos when its barrier drops.',
          consequence: 'The lit pad unlocks another lane’s Atomos. If a lane seals with too few players, Iron Giants can spawn and wipe the alliance.',
          roles: { tank: 'Pick up the adds and bring them within range of players on your pad.' },
          details: ['Wait for all three parties at the purple line. Late entrants can be forced into the left lane once the rooms seal.', 'A common split leaves healers and ranged players on the pad so melee can reach Atomos. Hold the pad until it goes dark, even if your own Atomos is already down.'],
        },
        {
          id: "lane-adds", name: "Valefor & Greater Demon",
          tell: "Adds approach each lane’s pad while Atomos is alive.",
          categories: ["adds","cleave"], severity: "high", summary: true,
          action: "Pick them up near the pad. Stand at a Valefor’s side to avoid both its front and rear attacks.",
          details: ["The Look and Rotten Breath attack the front. Tail Drive attacks the rear and can cause Concussion. If a Greater Demon appears, pick it up and continue holding the pad."],
        },
        {
          id: "dira", name: "Dira casts",
          tell: "A Dira approaches the pad and may cast Void Fire II or Dark Mist.",
          categories: ["adds","aoe","cone"], severity: "moderate", summary: true,
          action: "Interrupt Void Fire II or Dark Mist if possible. Dodge the circles and stay clear of its front.",
          details: ["Sweet Steel hits in front. Void Fire II marks the floor. Dark Mist can inflict Terror; prioritize stopping it if the Dira is near the pad."],
        },
      ],
      phases: [{
        id: 'three-lanes', name: 'Three lanes', order: 'variable',
        sequence: [{ mechanic: 'platforms', note: 'Hold the pad while it is active.' }, { mechanic: 'lane-adds' }, { mechanic: 'dira' }],
      }],
    },
    {
      id: 'thanatos',
      name: 'Thanatos',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Astral Realignment lets your party hit the boss. While waiting for the buff, protect the Magic Pots.',
      mechanics: [
        {
          id: 'astral-realignment', name: 'Astral Realignment', tell: 'A Magic Pot sends green beams to one party. Party A receives the first buff.',
          categories: ['debuff', 'adds'], severity: 'high', summary: true,
          action: 'Hit Thanatos while you have Astral Realignment. Otherwise, kill the adds attacking Magic Pots.',
          consequence: 'You cannot hurt Thanatos without the buff. If all Magic Pots die, the alliance loses its way to damage him.',
          roles: { tank: 'While unbuffed, intercept adds near the pots.', healer: 'Heal threatened Magic Pots on slower pulls.' },
          details: ['Wait for Party A to reach the room before pulling. On longer pulls, Astral Realignment rotates A → B → C. The newly buffed tank can take over Thanatos while the previously buffed party switches to adds.'],
        },
        {
          id: "pot-adds", name: "Sandman & Nemesis",
          tell: "Sandmen tether to a Magic Pot and walk toward it. Nemesis adds can cleave near pots.",
          categories: ["adds","tether"], severity: "high", summary: true,
          action: "Kill Sandmen before they reach the pots. Pick up Nemeses and face them away from the pots and players.",
          details: ["Nemesis uses Sweet Steel in front, Void Fire II on the ground and Dark Mist up close. Stop Dark Mist if possible to avoid Terror. Sandmen can gain Damage Up from Bravery and strike their target with Terror Touch."],
        },
        {
          id: "pot-pull", name: "Chained Magic Pot",
          tell: "Thanatos chains and drags a Magic Pot toward him.",
          categories: ["adds","tether"], severity: "lethal", summary: true,
          action: "Heal the chained pot to full and kill the adds attacking it.",
          roles: {"healer":"Target the friendly pot and restore it to full health before it is lost."},
        },
        {
          id: "black-cloud", name: "Black Cloud",
          tell: "The hit splashes around a targeted player.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Leave room between players to limit splash damage.",
        },
        {
          id: "cloudscourge", name: "Cloudscourge",
          tell: "Thanatos casts a targeted circle AoE.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Step clear of the marked area.",
        },
        {
          id: "blighted-gloom", name: "Blighted Gloom",
          tell: "Thanatos strikes the area immediately around him.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Stay outside his immediate area when attacking from range.",
        },
        {
          id: "crepuscule-blade", name: "Crepuscule Blade",
          tell: "Thanatos starts a frontal cast that can knock players back.",
          categories: ["cone","knockback"], severity: "high", summary: true,
          action: "Interrupt it if possible. Keep Thanatos facing away from allies and move out of the front.",
        },
      ],
      phases: [{
        id: 'pot-rotation', name: 'Magic Pot rotation', order: 'variable',
        sequence: [{ mechanic: 'astral-realignment', note: 'Party A starts on Thanatos. Swap jobs when the buff moves to another party.' }, { mechanic: 'pot-adds' }, { mechanic: 'pot-pull' }, { mechanic: 'crepuscule-blade' }, { mechanic: 'black-cloud' }, { mechanic: 'cloudscourge' }, { mechanic: 'blighted-gloom' }],
      }],
    },
    {
      id: 'allagan-bomb',
      name: 'Allagan Bomb',
      subtitle: 'Walk of Fire',
      coverage: { summary: 'complete', detailed: 'complete' },
      overview: 'Split across the three Vassagos. Kill the central Allagan Bomb after all three Vassagos fall.',
      mechanics: [
        {
          id: 'vassago', name: 'Vassagos, Allagan Napalm & Allagan Balloons', tell: 'Three sword-wielding Vassagos surround an Allagan Bomb. Smaller bombs spawn during the fight.',
          categories: ['adds', 'cleave'], severity: 'lethal', summary: true,
          action: 'Kill Allagan Napalm before it reaches the centre, then kill Balloons before they burst. Finish all three Vassagos before attacking the central Bomb.',
          consequence: 'If enough small bombs explode, the central Bomb grows and can wipe the alliance with Fulmination.',
          roles: { tank: 'Pick up one Vassago per party and face its cleave away from the group.', dps: 'Switch to the small bombs as soon as they spawn.' },
          details: ['The usual split is A left, B north and C right. Napalms race to the centre. Balloons can be picked up and will burst if left alive too long.'],
        },
        {
          id: "vassago-separation", name: "Vassago positioning",
          tell: "The three Vassagos tether to the Allagan Bomb. Links strengthen if Vassagos get too close.",
          categories: ["adds","tether","arena"], severity: "lethal", summary: true,
          action: "Keep each Vassago in its own sector, away from the others and the central bomb.",
          details: ["If one Vassago goes invulnerable because of the HP gap, let the other parties catch up. If lava forces movement, rotate together rather than moving into another party’s Vassago."],
        },
        {
          id: "flame-burst", name: "Flame Burst",
          tell: "A Vassago marks a large area that turns into lava.",
          categories: ["aoe","puddle"], severity: "high", summary: true,
          action: "Leave the marked area and keep the Vassagos separated while moving around the lava.",
        },
        {
          id: "desolation", name: "Desolation",
          tell: "A Vassago aims a long line that can cross other sectors.",
          categories: ["line"], severity: "high", summary: true,
          action: "Sidestep the line and watch the Vassagos in neighbouring sectors.",
        },
        {
          id: "corrupted-tail", name: "Corrupted Tail",
          tell: "A Vassago poisons its target.",
          categories: ["debuff"], severity: "moderate", summary: true,
          action: "Keep the affected tank in healing range and account for the ticking Poison.",
        },
        {
          id: "grim-cleaver", name: "Grim Cleaver",
          tell: "A quick hit splashes around a Vassago’s target.",
          categories: ["aoe"], severity: "low", summary: true,
          action: "Leave space between players where possible.",
        },
        {
          id: "grim-fate", name: "Grim Fate",
          tell: "A Vassago swings in front without a floor telegraph.",
          categories: ["cleave"], severity: "moderate", summary: true,
          action: "Stay out of the Vassago’s front unless you are tanking it.",
        },
        {
          id: "grim-halo", name: "Grim Halo",
          tell: "A Vassago deals damage in a short circle around itself.",
          categories: ["aoe"], severity: "moderate", summary: true,
          action: "Stay out of its immediate area when you can attack from range.",
        },
      ],
      phases: [{
        id: 'bomb-interception', name: 'Three Vassagos', order: 'variable',
        sequence: [{ mechanic: 'vassago-separation' }, { mechanic: 'flame-burst' }, { mechanic: 'desolation' }, { mechanic: 'grim-fate' }, { mechanic: 'grim-halo' }, { mechanic: 'grim-cleaver' }, { mechanic: 'corrupted-tail' }, { mechanic: 'vassago' }, { note: 'Once all three Vassagos fall, finish the Allagan Bomb.' }],
      }],
    },
    {
      id: 'king-behemoth',
      name: 'King Behemoth',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Drop comets outside the boss ring, keep them intact and hide behind one for Ecliptic Meteor.',
      mechanics: [
        {
          id: 'ecliptic-meteor', name: 'Ecliptic Meteor', tell: 'King Behemoth rears up and starts a long cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Put an intact comet between you and King Behemoth, and hold that position through impact.',
          consequence: 'Ecliptic Meteor kills exposed players.',
          details: ['Use a comet outside the boss’s targeting ring. Stay on the side of the comet farthest from King Behemoth.'],
        },
        {
          id: 'comet', name: 'Comet', tell: 'A green marker appears over a player.',
          categories: ['arena'], severity: 'high', summary: true,
          action: 'If marked, move just outside King Behemoth’s targeting ring and drop your comet there.',
          consequence: 'A comet under the boss cannot shield players from Ecliptic Meteor.',
        },
        {
          id: 'iron-giant', name: 'Iron Giant', tell: 'An Iron Giant appears near the edge of the arena.',
          categories: ['adds', 'cleave'], severity: 'high', summary: true,
          action: 'Kill the Iron Giant before its cleaves destroy your comets.',
          roles: { tank: 'A tank free of the boss should pick up the giant and face it away from players and comets.', dps: 'Switch to the Iron Giant while the tank turns it away.' },
        },
        {
          id: "energy-towers", name: "Allagan Energy Towers & Shock",
          tell: "Tower rings light up over time while lightning ticks on the alliance.",
          categories: ["arena","raidwide","debuff"], severity: "moderate", summary: true,
          action: "On slower pulls, interact with a glowing tower before it fully charges.",
          details: ["The towers are interactable objects. A fully charged tower uses Shock, in addition to the periodic Electrocution damage. This is often skipped when the boss dies quickly."],
        },
        {
          id: "puroboros", name: "Puroboros",
          tell: "A bomb add heads to an energy tower.",
          categories: ["adds","aoe"], severity: "moderate", summary: true,
          action: "Kill Puroboros before it reaches the tower and uses Self-Destruct.",
        },
        {
          id: "trounce", name: "Trounce",
          tell: "A long frontal cone telegraph extends from King Behemoth.",
          categories: ["cone"], severity: "high", summary: true,
          action: "Step to either side of the cone. Tank Behemoth facing away from the alliance.",
        },
        {
          id: "wild-horn", name: "Wild Horn & Thunderbolt",
          tell: "King Behemoth lashes out near the active tank.",
          categories: ["cleave"], severity: "moderate", summary: true,
          action: "Keep the front clear and give the active tank room.",
        },
        {
          id: "charybdis", name: "Charybdis",
          tell: "Circles appear near the arena edge and leave tornadoes.",
          categories: ["aoe","puddle"], severity: "high", summary: true,
          action: "Dodge the circles, then keep away from the lingering tornadoes.",
        },
        {
          id: "magitek-ray", name: "Magitek Ray",
          tell: "An Iron Giant targets a comet with a blast that splashes nearby.",
          categories: ["aoe","adds"], severity: "high", summary: true,
          action: "Stay clear of the targeted comet while the Giant is alive. Use an intact comet for Meteor.",
        },
      ],
      phases: [{
        id: 'comet-cycle', name: 'Comet cycle', order: 'variable',
        sequence: [{ mechanic: 'trounce' }, { mechanic: 'wild-horn' }, { mechanic: 'charybdis' }, { mechanic: 'energy-towers' }, { mechanic: 'puroboros' }, { mechanic: 'iron-giant' }, { mechanic: 'comet' }, { mechanic: 'magitek-ray' }, { mechanic: 'ecliptic-meteor', note: 'Use the comets already on the floor.' }],
      }],
    },
    {
      id: 'phlegethon',
      name: 'Phlegethon',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Find your party’s outer pad before the pull. Return there whenever Phlegethon runs to the centre for Ancient Flare.',
      mechanics: [
        {
          id: 'ancient-flare', name: 'Ancient Flare', tell: 'The outer pads are uncovered and Phlegethon moves to the centre to cast.',
          categories: ['arena', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Run to your party’s outer pad as the cast starts. Put at least four players on each pad and stay behind the barrier until the blast resolves.',
          consequence: 'Insufficient players on any pad prevents the barrier from forming. The blast kills players still inside.',
          details: ['The usual split is A left, B middle and C right. Follow any waymarks.', 'The rim is dangerous before the pads open. Ancient Flare can happen again late, so return to your pad on every cast. Slow can extend the cast and give the group more time to reach the pads.'],
        },
        {
          id: 'iron-claws', name: 'Iron Claws', tell: 'An Iron Claws add appears and grabs a nearby player.',
          categories: ['adds'], severity: 'high', summary: true,
          action: 'Kill Iron Claws immediately to release the grabbed player, especially before Ancient Flare.',
          consequence: 'Death Grip applies Seized and damage over time. The trapped player cannot run to safety until the add dies.',
        },
        {
          id: "great-divide", name: "Great Divide",
          tell: "Phlegethon strikes the area in front of him.",
          categories: ["cleave"], severity: "moderate", summary: true,
          action: "Keep Phlegethon facing away from the party. Stand at his sides or rear.",
        },
        {
          id: "vacuum-slash", name: "Vacuum Slash",
          tell: "Green fan-shaped lightning telegraphs open from the boss.",
          categories: ["cone"], severity: "high", summary: true,
          action: "Move into a gap outside the green fan.",
        },
        {
          id: "abyssal-slash", name: "Abyssal Slash",
          tell: "Dark curved bands appear on the floor around Phlegethon.",
          categories: ["aoe"], severity: "high", summary: true,
          action: "Step into the gaps between the marked bands.",
        },
        {
          id: "megiddo-flame", name: "Megiddo Flame",
          tell: "Several fire circles mark a line across the floor.",
          categories: ["aoe"], severity: "high", summary: true,
          action: "Step clear of the full line of fire circles.",
        },
        {
          id: "hundred-cuts", name: "Hundred Cuts",
          tell: "Thin red lines cross to form a weave.",
          categories: ["line"], severity: "high", summary: true,
          action: "Move into an unmarked opening and wait for the lines to resolve.",
        },
        {
          id: "moonfall-slash", name: "Moonfall Slash",
          tell: "Phlegethon sweeps a frontal cone.",
          categories: ["cone"], severity: "high", summary: true,
          action: "Move to the side of its marked area before the strike.",
        },
        {
          id: "phlegethon-quake", name: "Quake",
          tell: "Phlegethon drives his weapon into the floor and damage goes out across the arena.",
          categories: ["raidwide"], severity: "moderate", summary: true,
          action: "Stay in healing range and heal through the hit.",
        },
        {
          id: "platform-giants", name: "Platform Iron Giants",
          tell: "An Iron Giant appears at each party’s pad after the barrier forms.",
          categories: ["adds","arena"], severity: "high", summary: true,
          action: "Defeat the Iron Giant on your pad while the centre is still unsafe, then return to Phlegethon.",
          roles: {"tank":"Pick up the add on your party’s pad during the barrier phase."},
        },
      ],
      phases: [{
        id: 'flare-cycle', name: 'Ancient Flare cycle', order: 'variable',
        sequence: [{ mechanic: 'great-divide' }, { mechanic: 'vacuum-slash' }, { mechanic: 'abyssal-slash' }, { mechanic: 'megiddo-flame' }, { mechanic: 'hundred-cuts' }, { mechanic: 'moonfall-slash' }, { mechanic: 'phlegethon-quake' }, { mechanic: 'iron-claws' }, { mechanic: 'ancient-flare' }, { mechanic: 'platform-giants' }],
      }],
    },
  ],
  sources: [
    { title: 'Akurōsia — Labyrinth of the Ancients combat data', url: 'https://ffxivguide.akurosia.org/arr/the-labyrinth-of-the-ancients.html', supports: 'English actions, add names and debuffs.', accessed: researchedOn },
    { title: 'Neige Chillrain — Minimum-item-level Labyrinth notes', url: 'https://jp.finalfantasyxiv.com/lodestone/character/22089697/blog/3938416/', supports: 'Firsthand rare casts and mechanics in slower pulls.', accessed: researchedOn },
    { title: 'Mochiworx — Labyrinth of the Ancients', url: 'https://dindeen.wordpress.com/2014/02/06/ffxiv-ct/', supports: 'Launch-era notes for the older Vassago, King Behemoth and Phlegethon phases.', accessed: researchedOn },
    { title: 'The Lodestone — The Labyrinth of the Ancients', url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d9f4e986d0e/', supports: 'Official duty name, level, entry item level and party size.', accessed: researchedOn },
    { title: 'Salendrak — Labyrinth of the Ancients full run', url: 'https://www.youtube.com/watch?v=PMZf9pfXImU', supports: 'Matchmade fight examples and commentary for the lane split, comet cover and Ancient Flare.', accessed: researchedOn },
    { title: 'Console Games Wiki — The Labyrinth of the Ancients', url: 'https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients', supports: 'Encounter order, mechanic cues, add priorities and alliance assignments.', accessed: researchedOn },
    { title: 'Gamer Escape — Labyrinth of the Ancients', url: 'https://ffxiv.gamerescape.com/wiki/Labyrinth_of_the_Ancients', supports: 'Cross-check for Atomos pad occupancy, meteor cover and Phlegethon’s platforms.', accessed: researchedOn },
  ],
  validation: {
    status: 'approved',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    reviewedBy: 'rannieryjesuino',
    notes: 'Audited coverage is complete for Bone Dragon and Allagan Bomb. Atomos, Thanatos, King Behemoth and Phlegethon retain named verification gaps in the moveset inventory. Patch-specific gameplay validation is pending.',
  },
};

export const labyrinthOfTheAncients = withVisuals(base, {
  platinals: platinalCycle,
  platforms: atomosLanes,
  'astral-realignment': {
    arena: { shape: 'circle' },
    steps: [
      { caption: 'Astral Realignment: a Magic Pot links to your party' },
      { caption: 'Attack Thanatos while your party has the buff', duration: 2400 },
    ],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      { kind: 'add', id: 'pot', label: 'Magic Pot', pos: [-33, -12] },
      ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map(({ id }) => {
        const start = stagingSpots[id]!;
        const end: Vec = [start[0] * 0.8, start[1] * 0.8];
        return [id, [start, end]];
      }))),
    ],
    effects: FULL_PARTY.map(({ id }) => ({ kind: 'tether', from: 'pot', to: id, tone: 'safe', steps: [0, 0] })),
    alt: 'A Magic Pot grants Astral Realignment to a party. The buffed party can damage Thanatos. The other parties can defend the pots.',
    keyStep: 1,
    note: `${ALLIANCE_NOTE} The party with Astral Realignment is shown.`,
  },
  vassago: addsAppear({
    // One of the three party sectors is represented around the central Bomb.
    bossAt: [0, -23],
    adds: [
      { id: 'vassago', label: 'Vassago', pos: [-20, 16] },
      { id: 'napalm', label: 'Napalm', pos: [[31, 17], [22, 6]] },
      { id: 'balloon', label: 'Balloon', pos: [[18, 33], [29, 27]] },
    ],
    moves: { t1: [-30, 17], d1: [19, 16], d2: [30, 6], d3: [16, 3], d4: [27, -3] },
    captions: ['Napalm heads to the centre while Balloons roam', 'Kill Napalm first, then Balloons, then Vassago'],
    alt: 'Each party keeps a Vassago away from the others. DPS stop Napalm before it reaches the centre and kill the Balloon before it bursts.',
    note: `${ALLIANCE_NOTE} One Vassago sector shown. Add routes illustrative.`,
  }),
  'ecliptic-meteor': hideBehindCover(
    ['Ecliptic Meteor: King Behemoth rears up', 'Put an intact comet between you and the boss'],
    'comet',
    'King Behemoth casts Ecliptic Meteor. Hide directly behind an intact comet outside his targeting ring so the comet blocks the hit.',
  ),
  comet: {
    arena: { shape: 'circle' },
    steps: [{ caption: 'Comet: green marker on a player' }, { caption: 'Drop the comet outside the boss’s targeting ring' }],
    entities: [
      { kind: 'boss', id: 'boss', pos: [0, 0], facing: 0 },
      ...players(FULL_PARTY, { ...stagingSpots, d2: [[0, 11], [0, 30]] }),
    ],
    effects: [
      { kind: 'puddle', at: [0, 0], r: 11, tone: 'neutral' },
      { kind: 'marker', marker: 'target', on: 'd2', steps: [0, 0] },
      { kind: 'arrow', from: [0, 14], to: [0, 25], steps: [1, 1] },
      { kind: 'puddle', at: [0, 30], r: 6, tone: 'neutral', steps: [1, 1], resolve: 1 },
    ],
    alt: 'A green marker targets a player for Comet. That player leaves the boss’s targeting ring before the comet lands so others can use it as cover.',
    keyStep: 1,
    note: ALLIANCE_NOTE,
  },
  'iron-giant': addsAppear({
    adds: [{ id: 'giant', label: 'Iron Giant', pos: [[32, -17], [35, -9]] }],
    moves: { t2: [43, -8], d1: [30, -20], d2: [25, -12], d3: [27, 1] },
    extra: [{ kind: 'puddle', at: [0, 33], r: 6, tone: 'neutral' }],
    captions: ['Iron Giant: an add approaches the comets', 'Turn the giant away from comets and kill it'],
    alt: 'A free tank intercepts the Iron Giant and faces it outwards. DPS kill it before its cleaves can destroy a comet.',
    note: ALLIANCE_NOTE,
  }),
  'ancient-flare': ancientFlare,
  'iron-claws': addsAppear({
    adds: [{ id: 'claws', label: 'Iron Claws', pos: [27, 13] }],
    moves: { d2: [18, 13], d3: [22, 23], d4: [32, 22] },
    tethers: [['claws', 'h1']],
    captions: ['Iron Claws grab and stun a nearby player', 'Kill the claws to free the player'],
    alt: 'An Iron Claws add grabs a nearby player. Switch to the claw and kill it so the grabbed player can move again.',
    note: ALLIANCE_NOTE,
  }),
  "poison-floor": poisonFloor,
  "dark-wave": inOrOut({ shape: 'circle', r: 17, captions: ['Dark Wave: damage around the caster', 'Keep clear of the area around the caster'], alt: 'Dark Wave deals close-range damage around Bone Dragon. Ranged players can stay beyond the affected area.', note: ILLUSTRATIVE }),
  "dark-thorn": targetedHit('Dark Thorn: splash on one player', 'Dark Thorn hits a player and nearby allies. Spread out while remaining on dry ground.'),
  "apocalypse": circlesUnder({ targets: ['d3'], r: 6, captions: ['Apocalypse: a circle marks the floor', 'Step out before the circle resolves'], alt: 'Apocalypse marks a target area with a circular AoE. Step out of it.', note: ILLUSTRATIVE }),
  "miasma-breath": frontalHit('Miasma Breath: close frontal hit', 'Bone Dragon breathes forward. Avoid the front to prevent Disease, which reduces movement and healing received.'),
  "evil-eye": dodgeCone(['Evil Eye: Bone Dragon marks a wide front cone', 'Sidestep, or stop the cast with an interrupt'], 'Evil Eye covers the front of Bone Dragon and inflicts Hysteria. Interrupt the cast or move outside the cone.', 60, 120),
  "chaos-breath": { ...frontalHit('Chaos Breath: heavy frontal hit on the tank', 'The marked tank takes a heavy frontal hit. Healers keep the tank healthy, and everyone else stays out of the front.'), effects: [{ kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 20 }, { kind: 'marker', marker: 'tankbuster', on: 't1' }] },
  "rotting-eyes": addsAppear({ adds: [{ id: 'eye', label: 'Rotting Eye', pos: [-33, -9] }], moves: { t2: [-42, -10] }, captions: ['Rotting Eyes appear on the final life', 'Off-tank the eyes while the raid finishes Bone Dragon'], alt: 'On the final life, a free tank takes the Rotting Eyes away from the group while the raid finishes the dragon.', note: ILLUSTRATIVE }),
  "lane-adds": addsAppear({
    arena: { shape: 'square', noCompass: true }, bossAt: [0, -32],
    adds: [{ id: 'valefor', label: 'Valefor', pos: [[12, -20], [19, 0]] }],
    moves: { t1: [27, 0], h1: [-7, 25], h2: [8, 23], d1: [-8, 11], d2: [6, 11], d3: [11, -16], d4: [-8, -16] },
    extra: [
      { kind: 'puddle', at: [0, 17], r: 13, tone: 'safe' },
      { kind: 'cone', at: 'valefor', dir: 90, angle: 60, r: 17, steps: [1, 1] },
      { kind: 'cone', at: 'valefor', dir: 270, angle: 50, r: 14, steps: [1, 1] },
    ],
    captions: ['Valefor advances on the lane’s platform', 'Hold the pad and stay to the Valefor’s side'],
    alt: 'The tank intercepts approaching adds without emptying the pad. Players stay off the Valefor’s frontal and rear attack lines.',
    note: `${ALLIANCE_NOTE} One lane and illustrative attack areas.`,
  }),
  "dira": addsAppear({
    arena: { shape: 'square', noCompass: true }, bossAt: [0, -33],
    adds: [{ id: 'dira', label: 'Dira', pos: [0, -7] }],
    moves: { t1: [0, -17], t2: [9, 13], h1: [1, 18], h2: [-9, 13], d1: [2, 8], d2: [-18, -8], d3: [-14, -22], d4: [18, -16] },
    extra: [{ kind: 'circle', at: [0, -7], r: 9, resolve: 1 }],
    captions: ['Dark Mist: Dira casts near the platform', 'Interrupt the cast or clear its area'],
    alt: 'Dira uses a front cleave and circle AoEs. Interrupt an interruptible cast or move out of the area while keeping the pad active.',
    note: `${ALLIANCE_NOTE} The Dark Mist circle is illustrative.`,
  }),
  "pot-adds": addsAppear({
    adds: [{ id: 'pot', label: 'Magic Pot', pos: [-34, 16] }, { id: 'sandman', label: 'Sandman', pos: [[-12, -18], [-21, 3]] }, { id: 'nemesis', label: 'Nemesis', pos: [30, -11] }],
    tethers: [['sandman', 'pot']],
    moves: { t2: [38, -11], d1: [-17, 12], d2: [-24, -7], d3: [-29, 1] },
    captions: ['Sandman tethers to a Magic Pot', 'Kill Sandmen and turn Nemeses away'],
    alt: 'Intercept Sandmen on the way to the pots. A tank picks up Nemeses and faces them away from the party and pots.',
    note: ILLUSTRATIVE,
  }),
  "pot-pull": addsAppear({
    adds: [{ id: 'pot', label: 'Magic Pot', pos: [[-36, 13], [-23, 9]] }],
    tethers: [['boss', 'pot']],
    moves: { h1: [-17, 4], h2: [-16, 22] },
    extra: [{ kind: 'tether', from: 'h1', to: 'pot', tone: 'safe', steps: [1, 1] }],
    captions: ['Thanatos pulls a Magic Pot toward him', 'Heal the pot to full to break the chain'],
    alt: 'When Thanatos chains a Magic Pot, restore it to full health to break the chain. Protect it from attackers while healing.',
    note: ILLUSTRATIVE,
  }),
  "black-cloud": targetedHit('Black Cloud: splash on one player', 'Black Cloud strikes a target’s area. Space players so fewer are caught in the hit.'),
  "cloudscourge": circlesUnder({ targets: ['d3'], r: 6, captions: ['Cloudscourge: a circle marks a target area', 'Step clear of the marked circle'], alt: 'Thanatos marks a target area with Cloudscourge. Move outside the circle before it resolves.', note: ILLUSTRATIVE }),
  "blighted-gloom": inOrOut({ shape: 'circle', r: 17, captions: ['Blighted Gloom: damage around the caster', 'Keep clear of the area around the caster'], alt: 'Blighted Gloom damages players in the immediate area around Thanatos. Ranged players can stay outside it.', note: ILLUSTRATIVE }),
  "crepuscule-blade": dodgeCone(['Crepuscule Blade: Thanatos casts to the front', 'Interrupt or move out of the cone'], 'Crepuscule Blade strikes the front of Thanatos. Stop the cast or move clear of the frontal cone.', 27, 120),
  "vassago-separation": addsAppear({
    adds: [{ id: 'v1', label: 'Vassago', pos: [[-15, 11], [-35, 15]] }, { id: 'v2', pos: [[0, -19], [0, -36]] }, { id: 'v3', pos: [[15, 11], [35, 15]] }],
    moves: { t1: [-39, 8], d1: [-28, 19], d2: [-24, 9] },
    tethers: [['v1', 'boss'], ['v2', 'boss'], ['v3', 'boss']],
    captions: ['Vassagos feed the central Bomb when too close', 'Hold one Vassago in each separated sector'],
    alt: 'Each party keeps a Vassago in a separate sector away from the central Bomb. Do not group the Vassagos together.',
    note: ILLUSTRATIVE,
  }),
  "flame-burst": flameBurst,
  "desolation": lineAt({ target: 't1', width: 12, captions: ['Desolation: a long line from a Vassago', 'Move sideways out of the line'], alt: 'Desolation can cross a second sector. Step to either side of the line.', note: ILLUSTRATIVE }),
  "corrupted-tail": tankbuster({ caption: 'Corrupted Tail applies Poison to its target', alt: 'Corrupted Tail poisons the Vassago’s target. Healers account for the damage-over-time effect.', note: ALLIANCE_NOTE }),
  "grim-cleaver": targetedHit('Grim Cleaver: splash on one player', 'Grim Cleaver hits a small area around one target. Keep some space so allies are not clipped.'),
  "grim-fate": frontalHit('Grim Fate: close frontal hit', 'Grim Fate hits in front of a Vassago. Tanks face it away and everyone else stays out of the front.'),
  "grim-halo": inOrOut({ shape: 'circle', r: 17, captions: ['Grim Halo: damage around the caster', 'Keep clear of the area around the caster'], alt: 'Grim Halo hits players close to the Vassago. Ranged players can stay beyond its radius.', note: ILLUSTRATIVE }),
  "energy-towers": energyTowers,
  "puroboros": addsAppear({
    adds: [{ id: 'puroboros', label: 'Puroboros', pos: [[-19, 4], [-29, 15]] }],
    moves: { d1: [-20, 18], d2: [-24, 7] },
    extra: [{ kind: 'tower', at: [-34, 21], r: 5, tone: 'warn' }],
    captions: ['Puroboros moves toward an energy tower', 'Destroy it before it reaches the tower'],
    alt: 'Puroboros rush an energy tower and can damage it with Self-Destruct. Switch to the bomb before it gets there.',
    note: ILLUSTRATIVE,
  }),
  "trounce": dodgeCone(['Trounce: King Behemoth marks a long cone', 'Move sideways out of the cone'], 'Trounce reaches far in front of King Behemoth. Step to either side before the hit.', 60, 90),
  "wild-horn": frontalHit('Wild Horn & Thunderbolt: close frontal hit', 'Wild Horn and Thunderbolt damage in front of Behemoth. Keep his front clear and give the tank room.'),
  "charybdis": charybdis,
  "magitek-ray": cometRay,
  "great-divide": frontalHit('Great Divide: close frontal hit', 'Great Divide hits the front of Phlegethon. The tank faces him away from other players.'),
  "vacuum-slash": dodgeCone(['Vacuum Slash: green cone telegraph', 'Move clear of the lightning cone'], 'Vacuum Slash marks a green fan. Step outside the marked cone before it hits.', 60, 90),
  "abyssal-slash": abyssalBands,
  "megiddo-flame": megiddoCircles,
  "hundred-cuts": hundredCuts,
  "moonfall-slash": dodgeCone(['Moonfall Slash: frontal cone', 'Move out to either side'], 'Phlegethon sweeps in front. Step to either side of the marked area.', 48, 120),
  "phlegethon-quake": raidwide({ caption: 'Quake: Phlegethon strikes the floor', alt: 'Quake deals damage across the arena. Stay in healing range and recover after the hit.', note: ALLIANCE_NOTE }),
  "platform-giants": addsAppear({
    adds: [{ id: 'giant', label: 'Iron Giant', pos: [0, 33] }],
    moves: { t1: [0, 43], t2: [-11, 34], h1: [20, 28], h2: [-22, 24], d1: [-7, 24], d2: [7, 24], d3: [-12, 27], d4: [12, 29] },
    extra: [{ kind: 'puddle', at: [0, 0], r: 20, tone: 'fire' }],
    captions: ['An Iron Giant appears on each outer platform', 'Defeat it before returning to the centre'],
    alt: 'Each party defeats its platform Iron Giant after Ancient Flare. Stay out of the centre while it is still dangerous.',
    note: `${ALLIANCE_NOTE} One pad and illustrative danger area shown.`,
  }),
});
