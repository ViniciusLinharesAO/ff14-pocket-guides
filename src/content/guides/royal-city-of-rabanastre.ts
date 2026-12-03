import type { Guide } from '../types';
import { rabanastreVisuals } from './rabanastre-visuals';
import { wiki, withVisuals } from './shared';

const researchedOn = '2026-11-30';

const guide: Guide = {
  dutyId: 'royal-city-of-rabanastre',
  difficulty: 'normal',
  sources: [
    {
      ...wiki('The_Royal_City_of_Rabanastre', 'Boss sequences, alliance checks and player responses.'),
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Pocket Guide — The Royal City of Rabanastre',
      url: 'https://ffxiv.guide/sb/the-royal-city-of-rabanastre',
      supports: 'Mechanic cues, alternate patterns and player responses.',
      accessed: researchedOn,
    },
    {
      title: 'Akurōsia — The Royal City of Rabanastre combat data',
      url: 'https://ffxivguide.akurosia.org/sb/the-royal-city-of-rabanastre.html',
      supports: 'Enemy, action and status names from logged combat data.',
      accessed: researchedOn,
    },
    {
      title: 'Gamer Escape — The Royal City of Rabanastre',
      url: 'https://ffxiv.gamerescape.com/wiki/The_Royal_City_of_Rabanastre',
      supports: 'The ice adds, Rock Cutter and the danger of an uncleared Dark Geas.',
      accessed: researchedOn,
    },
    {
      title: 'Square Enix — The Royal City of Rabanastre',
      url: 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/56209386296/',
      supports: 'Duty name, level, minimum item level and alliance size.',
      accessed: researchedOn,
    },
    {
      title: 'Square Enix — Patch 4.1 notes',
      url: 'https://na.finalfantasyxiv.com/lodestone/topics/detail/0fb8eb032b56225a89c9246591e7886c6c12cec3',
      supports: 'Release patch and Return to Ivalice unlock quests.',
      accessed: researchedOn,
    },
  ],
  validation: {
    status: 'approved',
    reviewedBy: 'rannieryjesuino',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: 'Normal difficulty, four bosses. The moveset audit flags combat-data-only actions whose tells could not be verified. Phase order is approximate where sources disagree or high damage can skip mechanics.',
  },
  encounters: [
    {
      id: 'mateus', name: 'Mateus, the Corrupt', subtitle: 'Crumbling Bridge',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Clear the water obstacles ahead of the skater, keep air pockets intact when submerged, and split the Azure Guards if the fight reaches their check.',
      mechanics: [
        {
          id: 'ice-azers', name: 'Hypothermal Combustion', tell: 'Ice Azers spawn at the pull and can return during the guard check.',
          categories: ['adds', 'aoe'], severity: 'moderate', summary: true,
          action: 'Kill the Ice Azers and step clear of their death bursts.',
          consequence: 'A nearby burst can put you to sleep.',
        },
        {
          id: 'flash-freeze', name: 'Flash-Freeze', tell: 'Mateus casts an ice attack toward the main tank.',
          categories: ['cone', 'cleave'], severity: 'moderate', summary: false,
          action: 'Stay behind or beside Mateus. Tanks, aim his front away from the group.',
        },
        {
          id: 'unbind', name: 'Unbind', tell: 'An ice spiral appears and the skating fiend sets off from the center.',
          categories: ['arena', 'adds', 'debuff'], severity: 'high', summary: true,
          action: 'Kill your Aqua Sphere, touch small Water Orbs, then clear the skater’s track.',
          details: ['One Aqua Sphere per alliance is a common assignment. Unkilled spheres turn into ice blocks that add damage after Rebind.', 'Small Water Orbs give Drenched when touched. If the skater reaches one first, defeat the Ice Slave that appears and avoid Dark Blizzard III.', 'The same spiral can return after Frostwave.'],
          consequence: 'The skater can Deep Freeze drenched players caught on its route.',
          roles: { dps: 'Swap to your alliance’s Aqua Sphere before the skater reaches it.' },
        },
        {
          id: 'water-spouts', name: 'Water Spouts / The White Whisper', tell: 'Waterspouts rise along the skater’s route.',
          categories: ['tower', 'adds', 'tether'], severity: 'high', summary: true,
          action: 'Put three players in a spout. Kill any Blizzard III pillar that forms.',
          details: ['Three players together plug a spout before the skater reaches it. A missed spout becomes a targetable Blizzard III pillar that tethers players.'],
          consequence: 'The White Whisper transforms tethered players into roaming snowmen that emit ice bursts.',
        },
        {
          id: 'blizzard-iv', name: 'Dualcast / Blizzard IV', tell: 'Rebind ends the spiral. Proximity markers appear as Mateus prepares two ice blasts.',
          categories: ['proximity', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Run to an open gap far from the proximity markers and stay clear for both blasts.',
          roles: { healer: 'Heal the alliance after the double blast. Surviving ice from Unbind increases the damage.' },
        },
        {
          id: 'breathless', name: 'Breathless', tell: 'The arena floods and Breathless begins stacking.',
          categories: ['debuff', 'adds', 'arena'], severity: 'lethal', summary: true,
          action: 'Kill Flume Toads and touch the air pockets they leave to reset Breathless.',
          consequence: 'Ten Breathless stacks kill you.',
          roles: { dps: 'Switch to the toads immediately to make air available.' },
        },
        {
          id: 'snowpierce', name: 'Snowpierce', tell: 'An Icicle aims a following line at a player during submersion.',
          categories: ['line', 'arena'], severity: 'high', summary: true,
          action: 'If targeted, aim the line clear of air pockets. Everyone else, sidestep the line.',
          consequence: 'Snowpierce destroys the air pockets it touches.',
        },
        {
          id: 'chill', name: 'Blizzard Sphere / Chill', tell: 'An ice sphere tethers to you and drifts closer after submersion.',
          categories: ['tether', 'cone', 'debuff'], severity: 'lethal', summary: true,
          action: 'Kite your sphere away from the group and aim its narrow attack outward.',
          consequence: 'Contact is dangerous, and the attack can freeze drenched players.',
        },
        {
          id: 'frostwave', name: 'Azure Guards / Frostwave', tell: 'Mateus becomes untargetable and three Azure Guards spawn as the Aether gauge starts filling.',
          categories: ['adds', 'raidwide', 'enrage'], severity: 'lethal', summary: true,
          action: 'Keep the guards apart and kill them before full Aether. Regroup for Frostwave.',
          consequence: 'Close guards protect each other. Full Aether wipes the alliance.',
          roles: { tank: 'Take one guard per alliance and hold it apart from the others.', healer: 'Shield and heal the group for Frostwave.' },
        },
        {
          id: 'late-puddles', name: 'Late ground AoEs', tell: 'After the check, circles can appear under players or on the floor.',
          categories: ['puddle', 'debuff'], severity: 'moderate', summary: false,
          action: 'Move out of each circle and avoid stepping into fresh puddles.',
          consequence: 'Some puddles inflict Dropsy, a damage-over-time effect.',
        },
      ],
      phases: [
        { id: 'spiral', name: 'Ice spiral', order: 'variable', sequence: [{ mechanic: 'ice-azers' }, { mechanic: 'unbind' }, { mechanic: 'water-spouts' }, { mechanic: 'flash-freeze' }, { mechanic: 'blizzard-iv' }] },
        { id: 'submersion', name: 'Submersion', order: 'variable', sequence: [{ mechanic: 'breathless' }, { mechanic: 'snowpierce' }] },
        { id: 'aether-check', name: 'Mateus’s Aether', order: 'variable', sequence: [{ mechanic: 'chill' }, { mechanic: 'frostwave' }, { mechanic: 'ice-azers' }] },
        { id: 'repeat', name: 'Returning ice spiral', order: 'variable', sequence: [{ mechanic: 'unbind' }, { mechanic: 'blizzard-iv' }, { mechanic: 'late-puddles' }] },
      ],
    },
    {
      id: 'hashmal', name: 'Hashmal, Bringer of Order', subtitle: 'Palace Square',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Read the tower cut and the burning arm. When Sand Spheres appear, each alliance takes one in the northwest, northeast or south.',
      mechanics: [
        {
          id: 'quake-iv', name: 'Quake IV', tell: 'Hashmal casts Quake IV, sometimes back to back.',
          categories: ['raidwide'], severity: 'moderate', summary: false,
          action: 'Mitigate the alliance-wide hit and heal between casts.',
        },
        {
          id: 'jagged-edge', name: 'Jagged Edge', tell: 'Red markers pick players for repeated ground circles.',
          categories: ['puddle', 'aoe'], severity: 'high', summary: true,
          action: 'Keep moving through the successive circles and bait them away from the group.',
        },
        {
          id: 'control-tower', name: 'Control Tower / Sanction', tell: 'One or more tall pillars rise, and Sanction cuts them at an angle.',
          categories: ['line', 'arena'], severity: 'lethal', summary: true,
          action: 'Read the tilt of each cut and move sideways out of the fall lanes.',
          details: ['The pillar falls toward its lower cut edge. Sanction deals light damage across the room as it cuts the towers.'],
          consequence: 'Towerfall can kill players standing beneath a falling pillar.',
        },
        {
          id: 'extreme-edge', name: 'Extreme Edge', tell: 'Hashmal jumps to the east or west edge and one arm catches fire.',
          categories: ['cleave', 'line'], severity: 'lethal', summary: true,
          action: 'Sprint into the half on the unlit arm’s side before Hashmal charges.',
          consequence: 'The burning side deals heavy damage and can inflict Flesh Wound.',
        },
        {
          id: 'rock-cutter', name: 'Rock Cutter', tell: 'Hashmal prepares a frontal strike aimed at the main tank.',
          categories: ['tankbuster', 'cone'], severity: 'high', summary: true,
          action: 'Stand behind Hashmal. Main tank, face him away and mitigate the hit.',
          roles: { healer: 'Prepare a targeted heal for the main tank.' },
        },
        {
          id: 'earth-hammer', name: 'Earth Hammer', tell: 'Overhead hammers cast large shadows on the floor before the proximity markers appear.',
          categories: ['proximity'], severity: 'high', summary: true,
          action: 'Move away from the shadows early to reduce the impact damage.',
        },
        {
          id: 'command-tower', name: 'Command Tower / Landwaster', tell: 'Hashmal raises a central targetable tower, then his Mana gauge begins rising.',
          categories: ['adds', 'cone', 'knockback', 'enrage'], severity: 'lethal', summary: true,
          action: 'Clear the center, rotate through the cone gaps, and destroy the tower before full Mana.',
          details: ['The tower’s rise knocks players back. During Earth Shaker, wait in the gaps of the first cones and move into the just-cleared lanes before the second cones hit.', 'Dodge separate ground circles and swap to Sand Spheres as they appear.'],
          consequence: 'Landwaster scales with Mana. A full gauge wipes the alliance.',
          roles: { healer: 'Mitigate the tower’s initial hit and shield for Landwaster.' },
        },
        {
          id: 'sand-spheres', name: 'Sand Spheres / To Dust', tell: 'Three targetable spheres appear in the northwest, northeast and south.',
          categories: ['adds', 'enrage'], severity: 'lethal', summary: true,
          action: 'Kill your alliance’s Sand Sphere before To Dust finishes.',
          consequence: 'A completed To Dust deals heavy alliance-wide damage. Multiple blasts can wipe the raid.',
        },
        {
          id: 'falling-boulder', name: 'Falling Boulder', tell: 'A stack marker appears on a member of each alliance.',
          categories: ['stack'], severity: 'high', summary: true,
          action: 'Stack with your own alliance and keep the three stack markers apart.',
        },
        {
          id: 'golems', name: 'Pennantstone Golems / Demolish', tell: 'Summon brings out a pair of Pennantstone Golems.',
          categories: ['adds', 'raidwide', 'enrage'], severity: 'lethal', summary: true,
          action: 'Pick up both golems and kill them before their Demolish casts escalate.',
          roles: { tank: 'Pick up a golem if you are not tanking Hashmal.', healer: 'Heal through successive Demolish hits while the adds are active.' },
        },
        {
          id: 'submission-tower', name: 'Submission Tower', tell: 'Three edge towers lean inward and divide the arena into sectors.',
          categories: ['arena', 'line'], severity: 'lethal', summary: true,
          action: 'Get into your alliance’s sector before the towers fall, then stay off the burning lanes.',
          details: ['Sand Spheres and alliance stack markers return after the lanes split the arena.'],
        },
        {
          id: 'falling-rock', name: 'Falling Rock', tell: 'Individual circle markers appear, including around a late Extreme Edge.',
          categories: ['spread'], severity: 'high', summary: false,
          action: 'Get into the safe half for Extreme Edge, then spread away from nearby players.',
        },
      ],
      phases: [
        { id: 'towers', name: 'Control Towers', order: 'variable', sequence: [{ mechanic: 'quake-iv' }, { mechanic: 'jagged-edge' }, { mechanic: 'control-tower' }, { mechanic: 'extreme-edge' }, { mechanic: 'earth-hammer' }, { mechanic: 'rock-cutter' }] },
        { id: 'command', name: 'Command Tower and Mana', order: 'variable', sequence: [{ mechanic: 'command-tower', note: 'The center tower rises first.' }, { mechanic: 'sand-spheres' }, { mechanic: 'falling-boulder' }, { mechanic: 'command-tower', note: 'Break the tower to end the check and prepare for Landwaster.' }] },
        { id: 'later', name: 'Golems and Submission Tower', order: 'variable', sequence: [{ mechanic: 'control-tower' }, { mechanic: 'golems' }, { mechanic: 'submission-tower' }, { mechanic: 'sand-spheres' }, { mechanic: 'falling-boulder' }, { mechanic: 'extreme-edge' }, { mechanic: 'falling-rock' }] },
      ],
    },
    {
      id: 'rofocale', name: 'Rofocale', subtitle: 'Lesalia Garden Ruins',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Read the charge lanes, clear one Archaeodemon per alliance, and interact with every Dark Circle when the arena goes dark.',
      mechanics: [
        {
          id: 'crush-helm', name: 'Crush Helm', tell: 'A rapid string of hits targets the main tank before a stronger final hit.',
          categories: ['tankbuster'], severity: 'high', summary: true,
          action: 'Mitigate the full hit sequence and keep the main tank topped up for the finisher.',
          details: ['The earlier hits apply physical vulnerability before the heavy finish.'],
        },
        {
          id: 'chariot', name: 'Chariot', tell: 'Rofocale aims a narrow charge line at a player.',
          categories: ['line'], severity: 'high', summary: true,
          action: 'If targeted, move toward Rofocale to shorten the charge. Step out of the line when it locks.',
          details: ['Stay near enough to get behind him quickly for Cry of Victory.'],
        },
        {
          id: 'cry-of-victory', name: 'Cry of Victory', tell: 'Rofocale turns for a wide frontal sweep after Chariot or a later Trample.',
          categories: ['cleave', 'cone'], severity: 'high', summary: true,
          action: 'Move behind Rofocale before the frontal sweep.',
        },
        {
          id: 'crush-weapon', name: 'Crush Weapon', tell: 'Rofocale drops successive circles where selected players stand.',
          categories: ['puddle'], severity: 'moderate', summary: false,
          action: 'Leave each circle as it appears and steer later circles away from allies.',
        },
        {
          id: 'trample', name: 'Trample', tell: 'A blue figure-eight route appears on the arena.',
          categories: ['arena', 'knockback'], severity: 'high', summary: true,
          action: 'Stand inside one of the loops or outside the whole figure-eight.',
          consequence: 'Standing on the route deals damage and knocks you back.',
          details: ['After the Archaeodemons, look for Cry of Victory immediately after Trample.'],
        },
        {
          id: 'maverick-five', name: 'Maverick (five copies)', tell: 'Rofocale vanishes and five copies line up at the rim.',
          categories: ['line'], severity: 'high', summary: true,
          action: 'Find a gap just outside an end copy and let the charge lanes pass.',
        },
        {
          id: 'archaeodemons', name: 'Archaeodemons', tell: 'Three Archaeodemons spawn in separate sectors as Aetherial Acceleration rises.',
          categories: ['adds', 'cone', 'arena'], severity: 'lethal', summary: true,
          action: 'Enter your alliance’s enclosure before it seals and kill its Archaeodemon.',
          details: ['Leave the add’s Karma cone and Unholy Darkness circle. Stay clear of Rofocale’s circling path, which damages and knocks back players.'],
          roles: { tank: 'Pick up your alliance’s Archaeodemon and aim Karma away from the group.' },
        },
        {
          id: 'heavenly-subjugation', name: 'Heavenly Subjugation', tell: 'Rofocale rides upward after the demon check and readies his last pass.',
          categories: ['line', 'enrage'], severity: 'lethal', summary: true,
          action: 'Move to the side of the final charge path. Full Aetherial Acceleration wipes the alliance.',
        },
        {
          id: 'embrace', name: 'Embrace', tell: 'Blue circles briefly pulse on the floor after the add check.',
          categories: ['puddle', 'cleanse'], severity: 'high', summary: false,
          action: 'Remember where the blue circles flashed and give them a wide berth.',
          consequence: 'Stepping into a trap triggers a larger circle that can bind nearby players.',
          roles: { healer: 'Use Esuna on Bind if the player needs to move for the next attack.' },
        },
        {
          id: 'pomp', name: 'Pomp and Circumstance', tell: 'Rofocale stops and marks a proximity blast at his current position.',
          categories: ['proximity'], severity: 'high', summary: false,
          action: 'Run away from Rofocale before the proximity hit.',
        },
        {
          id: 'maverick-two', name: 'Maverick (two copies)', tell: 'Two copies line up on opposite sides of the center.',
          categories: ['line'], severity: 'high', summary: false,
          action: 'Move off the center lane to either side.',
        },
        {
          id: 'dark-geas', name: 'Dark Geas', tell: 'The room goes dark, the alliance gains Bleeding, and Dark Circle objects appear.',
          categories: ['arena', 'debuff'], severity: 'lethal', summary: true,
          action: 'Fan out and interact with every Dark Circle, then dodge the revealed Maverick charges.',
          consequence: 'If circles remain, the charge can resolve before the alliance can dodge.',
          roles: { healer: 'Keep your party alive through Bleeding while helping clear nearby circles.' },
        },
      ],
      phases: [
        { id: 'opening', name: 'Early charges', order: 'variable', sequence: [{ mechanic: 'crush-helm' }, { mechanic: 'chariot' }, { mechanic: 'cry-of-victory' }, { mechanic: 'crush-weapon' }, { mechanic: 'trample' }, { mechanic: 'maverick-five' }] },
        { id: 'check', name: 'Aetherial Acceleration', order: 'fixed', sequence: [{ mechanic: 'archaeodemons' }, { mechanic: 'heavenly-subjugation' }] },
        { id: 'darkness', name: 'Traps and darkness', order: 'variable', sequence: [{ mechanic: 'trample' }, { mechanic: 'cry-of-victory' }, { mechanic: 'embrace' }, { mechanic: 'pomp' }, { mechanic: 'maverick-two' }, { mechanic: 'dark-geas' }, { mechanic: 'maverick-five' }] },
      ],
    },
    {
      id: 'argath', name: 'Argath Thadalfus', subtitle: 'Lesalia Temple Ruins',
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: 'Obey the white mask and reverse the dark mask’s command. After Empty Soul, keep clear of the glowing edge and time movement with the spinning arrow.',
      mechanics: [
        {
          id: 'crippling-blow', name: 'Crippling Blow', tell: 'Argath casts a heavy strike on the main tank.',
          categories: ['tankbuster'], severity: 'high', summary: false,
          action: 'Mitigate the single-target hit and heal the tank afterward.',
        },
        {
          id: 'crush-weapon', name: 'Crush Weapon', tell: 'Argath marks circles at players’ feet.',
          categories: ['puddle'], severity: 'moderate', summary: false,
          action: 'Step out of each circle and keep the next drop clear of allies.',
        },
        {
          id: 'soulfix', name: 'Soulfix', tell: 'Argath prepares a point-blank AoE, including after a late Coldblood.',
          categories: ['aoe'], severity: 'high', summary: false,
          action: 'Move outside the circle around Argath until the attack resolves.',
        },
        {
          id: 'command-turn', name: 'Divine Commandment: Turn', tell: 'A white or dark mask appears, followed by Turn or a gaze icon.',
          categories: ['gaze', 'debuff'], severity: 'high', summary: true,
          action: 'Face away from Argath with the white mask. Face him with the dark mask.',
          consequence: 'Failed commands add Unnerved. At three stacks, Craven transforms you and forces you to move.',
          details: ['The white face is the Mask of Truth. The dark face is the Mask of Lies. Read the mask before reacting to the gaze.'],
        },
        {
          id: 'command-flee', name: 'Divine Commandment: Flee', tell: 'A white or dark mask appears, followed by Flee or a movement marker.',
          categories: ['debuff'], severity: 'high', summary: true,
          action: 'Keep moving with the white mask. Stop moving, attacking and casting with the dark mask.',
          details: ['For the dark mask, stop auto-attacking as well and wait for the command to resolve.'],
        },
        {
          id: 'trepidation', name: 'Trepidation', tell: 'Meteor soak circles appear around the arena.',
          categories: ['tower'], severity: 'high', summary: true,
          action: 'Put one player in every unoccupied meteor circle.',
          consequence: 'An empty meteor circle deals damage to the whole alliance.',
        },
        {
          id: 'unrelenting', name: 'Unrelenting', tell: 'Five narrow cones fan out from Argath.',
          categories: ['cone', 'debuff'], severity: 'high', summary: false,
          action: 'Step into a gap or get out of the fan.',
          consequence: 'A hit can turn you into a chicken and force you to run.',
        },
        {
          id: 'judgment-blade', name: 'Judgment Blade', tell: 'Square ground hazards and sword markers appear.',
          categories: ['line', 'arena'], severity: 'high', summary: true,
          action: 'Sword marks go to the center. After they drop, dodge into clear space between the crosses and floor squares.',
          details: ['Dropping marked crosses together at center is a common strategy. Keep away from the square hazards, which can inflict Bleeding and appear in more locations later.'],
        },
        {
          id: 'coldblood-proximity', name: 'Coldblood (corner impact)', tell: 'Argath leaves the field and a corner proximity marker appears.',
          categories: ['proximity'], severity: 'high', summary: true,
          action: 'Run away from the marked corner, taking a route clear of lingering squares.',
        },
        {
          id: 'royal-blood', name: 'Royal Blood / Shades', tell: 'Shades appear tethered to players.',
          categories: ['adds', 'tether'], severity: 'high', summary: true,
          action: 'Group near the middle and cleave down the Shades before Unholy Sacrifice.',
          consequence: 'Unholy Sacrifice damages the alliance and adds Unnerved.',
        },
        {
          id: 'empty-soul', name: 'Empty Soul / Dark Ultima', tell: 'Shards of Emptiness appear and the Emptiness gauge rises.',
          categories: ['adds', 'enrage', 'raidwide'], severity: 'lethal', summary: true,
          action: 'Switch to the shards and destroy all of them before full Emptiness.',
          consequence: 'At full Emptiness, Dark Ultima wipes the alliance.',
          roles: { healer: 'Shield for Dark Ultima after the shard check.' },
        },
        {
          id: 'coldblood-misdirection', name: 'Gnawing Dread / Coldblood', tell: 'A spinning arrow appears over you. A late Coldblood leaves one small safe circle.',
          categories: ['arena', 'debuff', 'aoe'], severity: 'lethal', summary: true,
          action: 'Stand still until the arrow points into the safe circle, then move. Stay off the glowing rim.',
          details: ['Temporary Misdirection locks your direction as soon as you start moving. Release movement to let the arrow spin again. After the shard check, the glowing edge inflicts Transfiguration and can kill you.'],
        },
        {
          id: 'fire-iv', name: 'Fire IV', tell: 'Argath casts Fire IV in the later portion of the fight.',
          categories: ['raidwide'], severity: 'moderate', summary: false,
          action: 'Mitigate and heal the unavoidable alliance-wide damage.',
        },
      ],
      phases: [
        { id: 'masks', name: 'Masks and meteors', order: 'variable', sequence: [{ mechanic: 'crippling-blow' }, { mechanic: 'crush-weapon' }, { mechanic: 'soulfix' }, { mechanic: 'command-turn' }, { mechanic: 'command-flee' }, { mechanic: 'trepidation' }, { mechanic: 'unrelenting' }, { mechanic: 'judgment-blade' }, { mechanic: 'coldblood-proximity' }] },
        { id: 'emptiness', name: 'Emptiness', order: 'fixed', sequence: [{ mechanic: 'royal-blood' }, { mechanic: 'empty-soul' }] },
        { id: 'late', name: 'Misdirection', order: 'variable', sequence: [{ mechanic: 'coldblood-misdirection' }, { mechanic: 'soulfix' }, { mechanic: 'fire-iv' }, { mechanic: 'judgment-blade', note: 'Earlier attacks return, and more floor squares can appear.' }] },
      ],
    },
  ],
};

export const royalCityOfRabanastre = withVisuals(guide, rabanastreVisuals);
