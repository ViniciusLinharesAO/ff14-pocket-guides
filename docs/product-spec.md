# Product specification

Status: discovery decisions approved on 2026-11-29; refined after reviewing three independent MVP v1 implementations. The main branch remains the specification baseline. Concrete technical contracts and visual designs remain to be validated.

## Problem and audience

Existing guides can be too verbose, incomplete or awkward to consult in a narrow window during a fight. The product serves beginners, casual players and advanced players, both preparing for an encounter and consulting it during play. Its default experience is a beginner-friendly overview, not a wall of text or an exhaustive timeline.

The primary promise is rapid recognition and correct action: avoid deaths, massive damage and wipes. It should also support learning an encounter in full when detailed coverage exists, including Extreme, Savage and Ultimate. UI/UX quality takes precedence over maximizing information density.

## Functional requirements

### Discovery and catalog

- Home: search, continue where you left off, browse by content type and Duty Roulette, favorites and recent guides.
- Match the game's actual roulette groupings (including high-level dungeons, normal raids, alliance raids and trials as applicable). Verify exact names and eligibility against current game data; do not invent a roulette for Extreme, Savage or Ultimate.
- General catalog independent of roulette eligibility: all dungeons, trials, raids and advanced duties in scope, searchable even without published guides. Support multiple roulette memberships without duplicate guides.
- Search by official duty, boss or mechanic name; support type, expansion, level and difficulty filters.
- Show all content by default. Allow optional filtering to personally unlocked duties. Players can mark individual duties as unlocked or not, independently of expansion filters; allow convenient bulk marking with individual overrides.
- Show guide availability separately from personal unlock status. Never imply an unavailable guide means a duty has no mechanics.
- Favorite duties; recent history and last consulted boss per duty; quick resume.

### Encounter experience

- One boss at a time by default; optional continuous full-duty overview. Quick previous/next and direct boss selection, accessible while scrolling.
- Select encounter difficulty where variants exist. Normal, Extreme, Savage and Ultimate are not presentation levels; mechanics can differ substantially. Ultimate may be independent with its own bosses and phases.
- Independently select Summary (default) or Detailed. Summary prioritizes lethal mechanics and essential responses; Detailed follows encounter phases and chronological order where reliable. Do not invent a fixed sequence for variable mechanics.
- Identify a mechanic via official cast name, visual tell/marker and phase/order when available. Support recognition by category as well as search.
- Each critical action stays visible without expanding or waiting for an animation. Use concise instructions and diagrams. Expand details for execution, recovery, context and role-specific responsibilities.
- Every documented mechanic must include a functional visual explanation, even when simple: a static diagram or an interactive animation as appropriate. Text-only mechanic cards and decorative images alone do not satisfy this requirement.
- Role selection prioritizes Tank/Healer/DPS instructions without hiding other roles. Clearly indicate critical role-specific actions in the overview and provide short contextual tips for relevant roles. Highlight the selected role's player tokens within diagrams, retaining other players for context.
- Use themed artwork and recognizable content-type icons/badges in exploration views; prioritize useful space and functional diagrams in combat views. See the UX guidelines for the shared visual standard.
- Advanced content may require substantially more detail, including mechanics, assignments and complete walkthroughs. Maintain the same clean, expandable UI.
- Default strategy per encounter; alternatives selectable when documented. Keep related positioning and assignments consistent across mechanics; no mixing incompatible strategies. Exhaustive strategy coverage is not required.

### Preferences and language

- Persist browser-local role, depth, theme, density, animation playback preference, language, favorites, history, last boss and unlock selections. No login or cross-device sync initially.
- Dark default; Light and System options. Comfortable default; Compact option. English only for the MVP; prepare UI and guide content for localization, with PT-BR first planned.
- Keep official in-game identifiers recognizable; preserve English names in the initial version.

### Coverage and publishing

- Catalog entries may exist with no guide. Publish incremental coverage by boss and by depth (Summary first, Detailed later).
- Clearly distinguish unavailable, partial and complete coverage; avoid suggesting a partially documented encounter has a complete walkthrough.
- Guide generation occurs only when explicitly requested by the maintainer, with AI assistance and human approval. No automated gap-filling or visitor-triggered content generation.

## Constraints and non-goals

No backend, database, login, autonomous generation, cross-device sync or heavy test suite for MVP. No requirement to implement every duty or every advanced strategy before launch. User-controlled local progress is not live game integration.

See [UX guidelines](ux-guidelines.md), [architecture](architecture.md), [content guidelines](content-guidelines.md) and [roadmap](roadmap.md).
