import type { Guide } from '../types';
import { orbonneVisuals } from './orbonne-visuals';
import { withVisuals } from './shared';

const researchedOn = '2026-12-03';

const guide: Guide = {
  dutyId: 'orbonne-monastery',
  difficulty: 'normal',
  sources: [
    { title: "FFXIV Online Community Wiki — The Orbonne Monastery", url: "https://ffxiv.consolegameswiki.com/wiki/Orbonne_Monastery", supports: "Encounter phases, checks, debuffs and player responses.", accessed: researchedOn },
    { title: "Gamer Escape — The Orbonne Monastery", url: "https://ffxiv.gamerescape.com/wiki/The_Orbonne_Monastery", supports: "Ability tables for the four bosses and advice on variations.", accessed: researchedOn },
    { title: "Akurōsia — The Orbonne Monastery combat data", url: "https://ffxivguide.akurosia.org/sb/the-orbonne-monastery.html", supports: "Enemy, cast and status names from combat records.", accessed: researchedOn },
    { title: "攻略:ark — The Orbonne Monastery", url: "https://ff14a.net/raids-orbonne", supports: "Arena visuals and cues for tethers, mines and duty actions.", accessed: researchedOn },
    { title: "Square Enix — Patch 5.21 notes", url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/9ee566b4cad525c8330bfb3c09591b3f63f433fd", supports: "Later changes to the damage or debuffs from Shadowblade, Duskblade and Burst.", accessed: researchedOn },
    { title: "Square Enix — The Orbonne Monastery", url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/95dbcc947db/", supports: "Official duty name, level and item-level requirement.", accessed: researchedOn },
  ],
  validation: {
    status: 'pending-review',
    aiAssisted: true,
    patchVerified: null,
    researchedOn,
    notes: "Four bosses. Phase orders are approximate where mechanics repeat or can be skipped. Some logged Ultima and Dominion actions remain unverified. The Thunder God’s failure effects reflect published patch 5.21 changes.",
  },
  encounters: [
    {
      id: 'mustadio',
      name: "Mustadio",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Read the colors of the Maintenance tethers. During Analysis, turn the gap in your ring toward the sniper.",
      mechanics: [
        {
          id: 'energy-burst',
          name: "Energy Burst",
          tell: "Mustadio casts Energy Burst.",
          categories: ["raidwide"], severity: 'moderate', summary: false,
          action: "Mitigate and heal the alliance-wide damage.",
        },
        {
          id: 'arm-shot',
          name: "Arm Shot",
          tell: "Mustadio targets the main tank with Arm Shot.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Mitigate the shot on the main tank.",
        },
        {
          id: 'leg-shot',
          name: "Leg Shot",
          tell: "Mines land where selected players were standing.",
          categories: ["puddle", "debuff"], severity: 'high', summary: true,
          action: "Leave the mines alone and dodge later casts without stepping on them.",
          details: [
            "Touching a mine damages nearby players and can inflict Paralysis.",
          ],
        },
        {
          id: 'handgonne',
          name: "Left / Right Handgonne",
          tell: "Mustadio names the left or right gun as he prepares to fire.",
          categories: ["cleave"], severity: 'high', summary: true,
          action: "Go to the opposite side of the named arm and stay clear of the front. Check the next cast.",
          details: [
            "The opening Handgonne is followed by the opposite side. The sweep overlaps some space in front of him.",
          ],
        },
        {
          id: 'maintenance',
          name: "Maintenance",
          tell: "Mustadio powers robots at the rim or turrets inside the arena.",
          categories: ["line", "arena"], severity: 'high', summary: true,
          action: "Leave the rows aimed at by orange-tethered robots and the quadrants of blue-tethered turrets.",
          details: [
            "Unused quadrants are not automatically safe when both tether colors appear. Check the row and quadrant together.",
          ],
        },
        {
          id: 'missile',
          name: "Ballistic Missile",
          tell: "Missile markers appear on selected players.",
          categories: ["spread"], severity: 'moderate', summary: false,
          action: "Move marked impacts away from the group and from each other.",
        },
        {
          id: 'searchlight',
          name: "Searchlight",
          tell: "Ground circles follow selected players before locking in place.",
          categories: ["puddle"], severity: 'high', summary: true,
          action: "Keep moving until your circle stops following you, then step clear.",
        },
        {
          id: 'analysis',
          name: "Analysis / Last Testament",
          tell: "Analysis marks your open side. Mustadio leaves the arena to line up the shot.",
          categories: ["arena", "debuff"], severity: 'lethal', summary: true,
          action: "Turn your character so the open side of the ring faces Mustadio on his perch.",
          details: [
            "Back Unseen means turn your back toward him. Left Unseen and Right Unseen mean show him the named side.",
            "The first shot has a cutscene. Later shots give less time to find the perch. Correct alignment still takes damage and can stun you.",
          ],
        },
      ],
      phases: [
        {
          id: 'opening', name: "Guns and robots", order: 'variable',
          sequence: [{ mechanic: 'energy-burst' }, { mechanic: 'arm-shot' }, { mechanic: 'handgonne' }, { mechanic: 'maintenance' }, { mechanic: 'searchlight' }],
        },
        {
          id: 'sniper', name: "Sniper phase and repeats", order: 'variable',
          sequence: [{ mechanic: 'analysis' }, { mechanic: 'leg-shot' }, { mechanic: 'missile' }, { mechanic: 'handgonne' }, { mechanic: 'maintenance' }],
        },
      ],
    },
    {
      id: 'agrias',
      name: "Agrias",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Pick up the gold shield action to block attacks from the front. Use the silver sword action to free allies and cut through protected enemies.",
      mechanics: [
        {
          id: 'divine-light',
          name: "Divine Light",
          tell: "Agrias starts casting Divine Light.",
          categories: ["raidwide"], severity: 'moderate', summary: false,
          action: "Mitigate and heal the alliance-wide damage.",
        },
        {
          id: 'thunder-slash',
          name: "Thunder Slash",
          tell: "A red arrow marks the main tank before a frontal cone.",
          categories: ["cone", "tankbuster"], severity: 'lethal', summary: true,
          action: "Give the marked tank room. Tank, face the cone away from other players and mitigate.",
        },
        {
          id: 'judgment',
          name: "Judgment Blade",
          tell: "Gold shield sigils appear before the knockback.",
          categories: ["arena", "knockback"], severity: 'high', summary: true,
          action: "Touch a gold Shieldbearer sigil, face Agrias, and activate Heavenly Shield. Stand still through the hit.",
          details: [
            "Pick up the duty action by stepping into a sigil, then face the attack before activating it. Moving or using another action drops the shield.",
          ],
        },
        {
          id: 'cleansing-flame',
          name: "Cleansing Flame",
          tell: "Large pink circles appear on selected players.",
          categories: ["spread"], severity: 'moderate', summary: false,
          action: "Spread the pink circles away from one another.",
        },
        {
          id: 'cleansing-strike',
          name: "Cleansing Strike",
          tell: "One alliance is pulled into a separate chamber and receives Doom.",
          categories: ["adds", "debuff", "enrage"], severity: 'lethal', summary: true,
          action: "In the side chamber, stop the Tainted Souls and cut shielded Taintless Souls with Heavenly Sword before Doom expires.",
          details: [
            "Kill Tainted Souls before they reach the center. A silver Swordbearer sigil grants Heavenly Sword. Face shielded Taintless Souls and use it on them before their Dark Flare.",
            "Defeating all waves removes Doom and returns the group.",
          ],
        },
        {
          id: 'consecration',
          name: "Consecration / Northswain’s Strike",
          tell: "While one alliance is away, another is trapped and knights aim through their prisons.",
          categories: ["adds", "line"], severity: 'lethal', summary: true,
          action: "Pick up Heavenly Sword to break allies out of Halidom, then leave the knight lines.",
          details: [
            "The remaining free alliance must face the prisons and use its sword action before the lines resolve.",
          ],
        },
        {
          id: 'hallowed-bolt',
          name: "Hallowed Bolt",
          tell: "A red arrow marks where a circle and a donut will overlap in succession.",
          categories: ["aoe", "donut"], severity: 'high', summary: true,
          action: "Move away from the marked player’s danger zones. If close, cross into the safe area as the first shape clears.",
          details: [
            "If the donut lands first, use its center, then leave before the circle. If the circle lands first, step in after it clears and before the donut.",
          ],
        },
        {
          id: 'divine-ruination',
          name: "Divine Ruination",
          tell: "Agrias tethers to players and gold sigils appear.",
          categories: ["line", "tether"], severity: 'high', summary: true,
          action: "Aim tethers away from allies. Face Agrias and use Heavenly Shield to block your hit.",
          details: [
            "Untethered players can move out of the lines. If you need to block, stand still and keep your shield facing the source.",
          ],
        },
        {
          id: 'heavenly-judgment',
          name: "Holy Blade / Heavenly Judgment",
          tell: "Two Sword Knights and a Shield Knight appear as Holy Blade rises.",
          categories: ["adds", "enrage", "raidwide"], severity: 'lethal', summary: true,
          action: "Kill the three knights before the gauge fills. Use Heavenly Sword to remove shields and guard Mortal Blow with Heavenly Shield.",
          details: [
            "Kill the Emblazoned Shields with Heavenly Sword to make the Shield Knight vulnerable. For Mortal Blow, get well outside the circle or face the casting knight and guard.",
          ],
          roles: {
            healer: "Mitigate and heal Heavenly Judgment after the add check.",
          },
        },
      ],
      phases: [
        {
          id: 'opening', name: "Shield sigils and casts", order: 'variable',
          sequence: [{ mechanic: 'divine-light' }, { mechanic: 'thunder-slash' }, { mechanic: 'judgment' }, { mechanic: 'cleansing-flame' }, { mechanic: 'hallowed-bolt' }],
        },
        {
          id: 'split', name: "Split alliances", order: 'fixed',
          sequence: [{ mechanic: 'cleansing-strike' }, { mechanic: 'consecration' }],
        },
        {
          id: 'knights', name: "Holy Blade check and repeats", order: 'variable',
          sequence: [{ mechanic: 'heavenly-judgment' }, { mechanic: 'divine-ruination' }, { mechanic: 'judgment' }, { mechanic: 'hallowed-bolt' }],
        },
      ],
    },
    {
      id: 'thunder-god',
      name: "The Thunder God",
      coverage: { summary: 'complete', detailed: 'partial' },
      overview: "Learn the three sword poses. Share each platform’s tower work, separate Shadowblade drops, and heal Doom to full HP.",
      mechanics: [
        {
          id: 'party-tanks',
          name: "Alliance auto-attacks",
          tell: "The Thunder God auto-attacks each alliance’s leading threat target.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Keep one tank on threat in each alliance and heal all three tanks during sustained attacks.",
          roles: {
            tank: "Maintain threat for your own alliance.",
            healer: "Watch your tank even when another alliance starts the fight.",
          },
        },
        {
          id: 'sword-in',
          name: "T.G. Holy Sword (planted)",
          tell: "The Thunder God plants his swords in the floor.",
          categories: ["donut", "arena"], severity: 'high', summary: true,
          action: "Move into the inner arc of your platform, close to the center.",
        },
        {
          id: 'sword-out',
          name: "T.G. Holy Sword (horizontal)",
          tell: "The Thunder God holds his swords out horizontally.",
          categories: ["aoe", "arena"], severity: 'high', summary: true,
          action: "Move to the outer edge of your platform.",
        },
        {
          id: 'sword-platform',
          name: "T.G. Holy Sword (raised)",
          tell: "Raised swords hover over the platforms about to be hit.",
          categories: ["arena", "aoe"], severity: 'high', summary: true,
          action: "Get off the platforms he points at and stay clear of their connecting paths.",
          details: [
            "A later series can rotate across neighboring platforms. Watch the pointed swords instead of returning to the last safe spot blindly.",
          ],
        },
        {
          id: 'cleansing-strike',
          name: "Cleansing Strike",
          tell: "Cleansing Strike reduces the alliance to 1 HP and applies Doom.",
          categories: ["raidwide", "debuff", "cleanse"], severity: 'lethal', summary: true,
          action: "Heal every player to full HP before Doom expires.",
          roles: {
            healer: "Use party heals immediately and finish anyone who remains below full.",
          },
        },
        {
          id: 'duskblade',
          name: "Duskblade",
          tell: "A purple tower appears on the inner edge of each of the six platforms.",
          categories: ["tower"], severity: 'high', summary: true,
          action: "Put three players in each tower. Cover both platforms assigned to your alliance.",
          details: [
            "The tower sprouts spikes when enough people are inside. The spikes are the success cue.",
          ],
        },
        {
          id: 'shadowblade',
          name: "Shadowblade",
          tell: "A marked player leaves an expanding dark sphere. Later casts can mark two players per alliance.",
          categories: ["spread", "puddle"], severity: 'lethal', summary: true,
          action: "Drop marked circles far apart on the backs of separate platforms, then step out of the growing spheres.",
          details: [
            "Assign the back of your main and neighboring platforms to different marks. Overlapping spheres apply stacking Bleeding across the alliance.",
          ],
        },
        {
          id: 'crush-helm',
          name: "Crush Helm",
          tell: "Each alliance’s tank takes several quick hits before one heavy strike.",
          categories: ["tankbuster", "cleanse"], severity: 'high', summary: true,
          action: "Cleanse the tank’s Physical Vulnerability Up stacks and mitigate the finisher.",
          roles: {
            healer: "Use Esuna on the removable stacks, then be ready to heal the tank.",
          },
        },
        {
          id: 'crush-armor',
          name: "Crush Armor",
          tell: "A tether repeatedly strikes its current holder and applies Physical Vulnerability Up.",
          categories: ["tether", "debuff"], severity: 'lethal', summary: true,
          action: "Pass the tether to a fresh non-tank after each hit. Repeat until all four hits are over.",
          details: [
            "If a tank starts with the tether, take it off them quickly so autos do not compound their vulnerability. Wait for each hit before handing it off.",
          ],
        },
        {
          id: 'crush-weapon',
          name: "Crush Weapon",
          tell: "A black crosshair marks a player for four successive hits.",
          categories: ["puddle"], severity: 'high', summary: true,
          action: "Take the chasing circles down a clear, relatively straight path away from your group.",
          details: [
            "Circling the edge of a single platform gives little room to escape the earlier drops.",
          ],
        },
        {
          id: 'colosseum',
          name: "Colosseum / Balance Asunder",
          tell: "The raid is knocked into a separate arena where three knights appear.",
          categories: ["adds", "enrage", "raidwide"], severity: 'lethal', summary: true,
          action: "Defeat your Ephemeral Knight before full Swordplay, then regroup and mitigate Balance Asunder.",
          details: [
            "One party takes each knight. The boss’s room-wide damage scales with Swordplay.",
          ],
          roles: {
            tank: "Take the knight assigned to your group.",
          },
        },
        {
          id: 'knight-bolt',
          name: "Hallowed Bolt (circle and donut)",
          tell: "An Ephemeral Knight marks a player with a red arrow during Colosseum.",
          categories: ["aoe", "donut"], severity: 'high', summary: true,
          action: "Bait the marked attacks away from the other parties and move between the circle and donut safe spots.",
          details: [
            "Read the first shape and move across its boundary as it clears. A hit inflicts Electrocution.",
          ],
        },
        {
          id: 'knight-stack',
          name: "Hallowed Bolt (stack)",
          tell: "After the in/out attacks, each alliance gets its own stack.",
          categories: ["stack"], severity: 'high', summary: true,
          action: "Stack with your own party and keep the other stacks separated.",
        },
        {
          id: 'knight-line',
          name: "Divine Ruination",
          tell: "A purple tether from your knight marks the line target.",
          categories: ["line", "tether"], severity: 'high', summary: true,
          action: "If tethered, aim the knight’s line outward along your sector, clear of other parties.",
        },
        {
          id: 'crush-accessory',
          name: "Crush Accessory / Icewolves",
          tell: "Most of the floor turns icy. Three Icewolves begin casting on the remaining safe islands.",
          categories: ["arena", "adds"], severity: 'lethal', summary: true,
          action: "Move to the outer backs of the platforms before the ice hits and kill the Icewolves before Burst.",
          details: [
            "The ice inflicts Frostbite. Killing all the wolves removes it. Burst still deals heavy alliance damage if a wolf finishes casting.",
          ],
        },
      ],
      phases: [
        {
          id: 'swords', name: "Platforms and sword poses", order: 'variable',
          sequence: [{ mechanic: 'party-tanks' }, { mechanic: 'sword-in' }, { mechanic: 'sword-out' }, { mechanic: 'sword-platform' }, { mechanic: 'shadowblade' }, { mechanic: 'duskblade' }, { mechanic: 'crush-helm' }, { mechanic: 'cleansing-strike' }],
        },
        {
          id: 'arena', name: "Colosseum", order: 'variable',
          sequence: [{ mechanic: 'colosseum' }, { mechanic: 'knight-bolt' }, { mechanic: 'knight-stack' }, { mechanic: 'knight-line' }],
        },
        {
          id: 'return', name: "Returning platforms", order: 'variable',
          sequence: [{ mechanic: 'crush-armor' }, { mechanic: 'crush-weapon' }, { mechanic: 'crush-accessory' }, { mechanic: 'shadowblade' }, { mechanic: 'duskblade' }, { mechanic: 'sword-platform' }],
        },
      ],
    },
    {
      id: 'ultima',
      name: "Ultima, the High Seraph",
      coverage: { summary: 'partial', detailed: 'partial' },
      overview: "Read the Lucavi summons, get inside the barrier for Ultimate Illusion, and follow the maze back to Ultima during Cataclysm.",
      mechanics: [
        {
          id: 'holy',
          name: "Holy IV",
          tell: "Ultima puts circles on the ground and may mark players with follow-up blasts.",
          categories: ["spread", "puddle"], severity: 'high', summary: true,
          action: "Dodge the ground circles and take any player-centered circle away from others.",
        },
        {
          id: 'auralight',
          name: "Auralight",
          tell: "Ultima marks a large circle and three lines that become ice walls.",
          categories: ["arena", "line", "aoe"], severity: 'high', summary: true,
          action: "Move out of the close blast and the ice lines. Choose a sector with room to spread before the walls set.",
          details: [
            "Expect Holy IV in the space between the walls. If you can choose, use a larger sector.",
          ],
        },
        {
          id: 'flare',
          name: "Flare IV",
          tell: "Large flare markers appear over selected players.",
          categories: ["proximity", "spread"], severity: 'high', summary: true,
          action: "Take flare marks far from each other and away from the group.",
        },
        {
          id: 'grand-cross',
          name: "Grand Cross",
          tell: "Three square impacts mark where shards will land.",
          categories: ["arena", "line"], severity: 'lethal', summary: true,
          action: "Dodge the falling shards and move into the open row-and-column gap before their crosses fire.",
          details: [
            "Before the checkpoint the open square is in the row closest to Ultima. Later casts can shift the first two shards with March before the third lands. Find the new gap.",
          ],
        },
        {
          id: 'aquarius',
          name: "Demi-Aquarius / Dark Ewer",
          tell: "Demi-Famfrit appears and sends ewers across the arena.",
          categories: ["line", "arena"], severity: 'high', summary: true,
          action: "Step out of the moving ewers’ lanes and leave room for Auralight.",
        },
        {
          id: 'aries',
          name: "Demi-Aries / Time Eruption",
          tell: "Demi-Belias covers a grid of floor tiles with clocks that spin at different speeds.",
          categories: ["arena", "aoe"], severity: 'high', summary: true,
          action: "Wait on a slow clock, then move to a fast tile after it explodes.",
          details: [
            "Ultima may add Holy IV on top. Read the current clocks instead of memorizing a fixed arrangement.",
          ],
        },
        {
          id: 'leo',
          name: "Demi-Leo / Control Tower",
          tell: "Demi-Hashmal summons towers and slices them at an angle.",
          categories: ["line", "arena"], severity: 'lethal', summary: true,
          action: "Read the slope of each cut and move sideways out of the falling tower lanes.",
          details: [
            "The towers fall toward their low edges. Stay out of any Holy IV circles while shifting.",
          ],
        },
        {
          id: 'demi-triangles',
          name: "Dark Cannonade",
          tell: "Demi-Famfrit marks players as other Lucavi prepare their attacks.",
          categories: ["stack"], severity: 'high', summary: true,
          action: "If marked by a red triangle, pair with another marked player.",
          details: [
            "After pairing, read the clock speeds and move away from the hammer’s proximity marker.",
          ],
        },
        {
          id: 'demi-hammer',
          name: "Earth Hammer",
          tell: "Demi-Hashmal places a weight during a combined summon sequence.",
          categories: ["proximity"], severity: 'high', summary: true,
          action: "Move away from the hammer shadow and its impact marker.",
        },
        {
          id: 'extreme-edge',
          name: "Extreme Edge / Eruption",
          tell: "One of Demi-Hashmal’s arms lights up at the east or west edge.",
          categories: ["cleave", "puddle"], severity: 'lethal', summary: true,
          action: "Move to the unlit side of Hashmal and keep moving out of baited Eruption circles.",
          details: [
            "Demi-Famfrit’s ewers can cross the same floor. Bait Eruption away from the safe group and follow the unlit arm’s side.",
          ],
        },
        {
          id: 'ultimate-illusion',
          name: "Ultimate Illusion / Ruination",
          tell: "The three demis begin their final casts and allied NPCs interrupt them. A barrier appears during Ultimate Illusion.",
          categories: ["arena", "adds", "raidwide", "enrage"], severity: 'lethal', summary: true,
          action: "Get inside the northern barrier before the floor collapses. Kill Ruination before the barrier gauge runs out.",
          details: [
            "The floor outside the barrier is destroyed. Heal the continuous damage while everyone burns Ruination. Ramza blocks the final hit and the next arena is a checkpoint.",
          ],
          roles: {
            healer: "Prepare sustained party healing during the Ruination check.",
          },
        },
        {
          id: 'redemption',
          name: "Redemption",
          tell: "Ultima uses Redemption after becoming mobile.",
          categories: ["tankbuster"], severity: 'moderate', summary: false,
          action: "Mitigate the heavy single-target hit.",
        },
        {
          id: 'march-lines',
          name: "Demi-Virgo / Eastward or Westward March",
          tell: "Dominions mark parallel lines from the edge before Ultima orders them to shift.",
          categories: ["line", "arena"], severity: 'high', summary: true,
          action: "Read the March direction and avoid the lanes where the Dominions will end up.",
          details: [
            "The same March can move early shards during Grand Cross. Recheck where their lines will be after the shift.",
          ],
        },
        {
          id: 'virgo-clash',
          name: "Demi-Virgo (Clashing)",
          tell: "Moving floor circles leave an arrow trail ahead of the falling Dominions.",
          categories: ["tower", "adds"], severity: 'lethal', summary: true,
          action: "Follow the small arrows until the final circle appears. Put one player in each unclaimed circle.",
          details: [
            "Intercepting the add causes a small personal hit and grants Fearless. An unclaimed circle can damage and debuff the entire alliance.",
          ],
        },
        {
          id: 'life-drain',
          name: "Demi-Virgo / Life Drain",
          tell: "An untargetable Dominion tethers to a player and deals repeated damage.",
          categories: ["tether", "debuff"], severity: 'moderate', summary: false,
          action: "Keep the tethered player healed. An ally can intercept the tether.",
        },
        {
          id: 'embrace',
          name: "Embrace",
          tell: "Blue traps become hard to see after appearing.",
          categories: ["puddle", "debuff"], severity: 'high', summary: true,
          action: "Remember where the faint blue circles flashed and give them a wide berth.",
          details: [
            "Walking into a trap triggers a wider area that can Bind nearby players.",
          ],
        },
        {
          id: 'cataclysm',
          name: "Cataclysm / Acceleration Bomb",
          tell: "Shockwave throws the alliance to the back of the arena and an ice maze appears.",
          categories: ["arena", "debuff", "knockback"], severity: 'lethal', summary: true,
          action: "Follow the ice corridors to the lit area under Ultima. Stop completely if your bomb timer is about to expire.",
          details: [
            "Out of the Action disables abilities until you reach the lit patch. Dodge ground circles and move promptly before the rear-to-front hazard catches you.",
            "Once you regain actions, take any Holy IV or Flare IV marker back away from the group. A second maze is possible if the fight lasts long enough.",
          ],
        },
      ],
      phases: [
        {
          id: 'summons', name: "First arena and Lucavi", order: 'variable',
          sequence: [{ mechanic: 'holy' }, { mechanic: 'auralight' }, { mechanic: 'flare' }, { mechanic: 'grand-cross' }, { mechanic: 'aquarius' }, { mechanic: 'aries' }, { mechanic: 'leo' }, { mechanic: 'demi-triangles' }, { mechanic: 'demi-hammer' }, { mechanic: 'extreme-edge' }],
        },
        {
          id: 'barrier', name: "Barrier and checkpoint", order: 'fixed',
          sequence: [{ mechanic: 'ultimate-illusion' }],
        },
        {
          id: 'final', name: "Mobile phase and maze", order: 'variable',
          sequence: [{ mechanic: 'redemption' }, { mechanic: 'march-lines' }, { mechanic: 'grand-cross' }, { mechanic: 'virgo-clash' }, { mechanic: 'life-drain' }, { mechanic: 'embrace' }, { mechanic: 'cataclysm' }, { mechanic: 'holy' }, { mechanic: 'flare' }],
        },
      ],
    },
  ],
};

export const orbonneMonastery = withVisuals(guide, orbonneVisuals);
