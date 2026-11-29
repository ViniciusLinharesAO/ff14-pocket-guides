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

Use consistent visual vocabulary for stack, spread, AoE, safe zones, gaze, tankbuster, knockback, towers, tethers, adds and related mechanics. Match recognizable in-game markers where verified. Do not rely solely on color: use shapes, labels and icons. Provide readable contrast and touch-friendly controls. Keyboard operation, reduced-motion handling and accessible text alternatives are recommended implementation practices.

## Mechanic card

Suggested information hierarchy (not a final wireframe):

1. Official cast/mechanic name and recognizable marker or tell.
2. Essential action in a short imperative sentence; risk/consequence if useful.
3. Diagram that shows relevant positions, danger, movement and safe zones.
4. Critical role/assignment cues visible at a glance, with more detail available.
5. Expandable execution details, recovery, strategy variations and references when useful.

The first frame and accompanying text must communicate the response even when animation is paused.

## Diagrams and playback

- Default for dynamic mechanics: interactive animation automatically looping.
- Clicking/interacting to inspect, pause or navigate a particular step pauses playback. Provide play/resume, pause, restart and step navigation. User can return to autoplay.
- Static diagrams for genuinely simple/static actions (e.g. look away). Sequential static diagrams only where they communicate better than an animation or a single diagram.
- Support reusable arena shapes, player/role tokens, boss positions, markers, effects, safe areas and movement. Keep complex choreography understandable by phase/step; don't force the user to wait for the loop.
- Recommended: pause off-screen animations, respect reduced-motion preferences and support a persisted manual-playback preference. Avoid distracting motion and unnecessary rendering load.
- Use actual verified mechanics, not illustrative but incorrect movements. Prototype diagrams are not authoritative guide content.

## Validation

Manually exercise representative encounters on desktop, narrow viewport and mobile; verify fast identification, legibility, touch/keyboard controls, expansions, role emphasis, coverage labels and playback. Validate both Summary and Detailed on advanced content without losing compactness.
