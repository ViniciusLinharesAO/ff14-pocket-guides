# UX and visual design

## Core principle

A player must be able to glance at an encounter while playing, recognize what is happening, know what action to take and return attention to the game. The same guide should support studying before combat. Never bury the critical action in an accordion, animation or long paragraph.

## Layout and navigation

- Mobile-first responsive layout; equally usable on desktop and narrow side-by-side windows.
- One boss per view by default; full-duty view optional. Keep boss navigation and return-to-search accessible without scrolling to the top.
- Use progressive disclosure: essential action first, then optional why/how, recovery and advanced details. Prioritize risk in Summary; phases and sequence in Detailed. No fabricated timeline for variable attacks.
- Clearly separate difficulty, detail level, role, strategy and visual density; these are independent controls. Only offer applicable difficulty/strategy options. The role preference highlights rather than removes other instructions.
- Home emphasizes search and Duty Roulette browsing, followed by general catalog, progress filters, favorites and recent/resume.
- Unavailable content and personal unlock status are distinct; clearly communicate partial Summary/Detailed coverage and missing bosses.
- Prefer quick interactions and meaningful labels over decorative controls. Preserve reading position when expanding and collapsing details where practical.

## Visual identity

Modern minimalist interface with restrained FFXIV-inspired accents and appropriate boss imagery where rights permit. Legibility wins over ornament. Dark default, Light/System alternatives; Comfortable and Compact density modes. Compact mode reduces spacing and nonessential decoration, not important content. Default depth is Summary in either density.

### Exploration versus combat

- Home, catalog, duty cards and suitable banners should use thematic artwork (original or appropriately licensed, including AI-generated artwork where available), cohesive composition and recognizable category icons with labels, such as a castle for Dungeon and a group for Alliance Raid. Use artwork to support discovery and atmosphere rather than generic dashboard styling. Do not require one particular color palette or layout across implementations.
- Encounter views should prioritize the current boss and mechanics. Keep decorative banners/headers compact enough to preserve useful reading space, especially on narrow screens. Mechanic cards should adapt their height and layout to their actual content rather than leaving large unnecessary blank areas. Reduce avoidable scrolling where practical, without sacrificing readability or diagram clarity. No fixed badge-count or scrolling limit is required.

Use consistent visual vocabulary for stack, spread, AoE, safe zones, gaze, tankbuster, knockback, towers, tethers, adds and related mechanics. Match recognizable in-game markers where verified. Do not rely solely on color: use shapes, labels and icons. Provide readable contrast and touch-friendly controls. Keyboard operation, reduced-motion handling and accessible text alternatives are recommended implementation practices.

### Player token standard (required)

| Role | Shape | Color | Identifier |
| --- | --- | --- | --- |
| Tank | Shield | Blue | T1, T2, ... |
| Healer | Circle | Green | H1, H2, ... |
| DPS | Diamond | Red | D1, D2, ... |

Use these role shapes, colors and labels consistently across diagrams and related UI where relevant; exact shades may vary for contrast and theme. With All selected, all tokens are equally emphasized. Selecting a role highlights its tokens and attenuates the others without removing them or making their positions unreadable. Represent the relevant group size, assignments and positioning faithfully; avoid implying an eight-player layout applies to every duty. Simplified representative groups are acceptable when clearly illustrative and sufficient to explain the mechanic. Do not rely solely on color.

## Mechanic card

Suggested information hierarchy (not a final wireframe):

1. Official cast/mechanic name and recognizable marker or tell.
2. Essential action in a short imperative sentence; risk/consequence if useful.
3. A functional diagram or animation for **every documented mechanic**, showing the relevant tell, positions, danger, movement, safe zones or action. A simple static illustration is enough when the action is simple. No text-only mechanic cards, and decorative artwork is not a substitute.
4. Critical role/assignment cues visible at a glance, with short, clearly labeled, contextual role tips and more detail available. Highlight the selected role's tips, but retain other roles' instructions. Include tips only for relevant, verified responsibilities; do not add generic filler for every role.
5. Expandable execution details, recovery, strategy variations and references when useful.

The first frame and accompanying text must communicate the response even when animation is paused.

## Diagrams and playback

- Default for dynamic mechanics: interactive animation automatically looping.
- Clicking/interacting to inspect, pause or navigate a particular step pauses playback. Provide play/resume, pause, restart and step navigation. User can return to autoplay.
- Static diagrams for genuinely simple/static actions (e.g. look away). Sequential static diagrams only where they communicate better than an animation or a single diagram.
- Support reusable arena shapes, player/role tokens, boss positions, markers, effects, safe areas and movement. Keep complex choreography understandable by phase/step; don't force the user to wait for the loop.
- Recommended: pause off-screen animations, respect reduced-motion preferences and support a persisted manual-playback preference. Avoid distracting motion and unnecessary rendering load.
- Use actual verified mechanics, not illustrative but incorrect movements. Prototype diagrams are not authoritative guide content.
- Keep functional diagrams simple and schematic: use a shared kit of arena shapes, boss/player tokens, markers, directional arrows, AoE zones and effects. Mechanically relevant geometry and movement must be correct; photorealistic arenas, custom boss artwork and game-accurate artistic depictions are not required. Use only the visual complexity that clarifies the action.

## Validation

Manually exercise representative encounters on desktop, narrow viewport and mobile; verify fast identification, legibility, touch/keyboard controls, expansions, role emphasis, coverage labels and playback. Validate both Summary and Detailed on advanced content without losing compactness. Inspect every documented mechanic for a meaningful visual, verify role-token consistency and selection highlighting, and inspect contextual tips and adaptive card heights. Check themed exploration views and compact combat views in an actual browser.
