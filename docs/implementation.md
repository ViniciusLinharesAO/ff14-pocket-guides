# MVP implementation notes

Status: first implementation of the Phase 1 representative MVP, on branch `implementation/claude`. All guide content is an AI-assisted draft **pending maintainer review**. Nothing here changes the approved product decisions; it records how they were implemented and which assumptions were made.

## Running locally

```sh
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck + lint + tests + production build
npm run preview    # serve the production build
```

Node 20+ (developed on Node 24). The production build in `dist/` uses relative asset paths and hash routing, so it works from any GitHub Pages project subpath or a static file server, including on refresh and direct links.

## Stack

- React 19 + TypeScript, built with Vite. No router, state or UI library: a ~60-line hash router and a `useSyncExternalStore` store cover the needs.
- Vitest for unit tests and content validation, ESLint (typescript-eslint + react-hooks).
- Inline SVG for all diagrams and icons. No images or third-party assets.
- `.github/workflows/ci.yml` runs checks on every push/PR. `.github/workflows/deploy.yml` deploys to GitHub Pages **only from `main`**; Pages must be switched to "GitHub Actions" in repository settings by the maintainer.

## Source layout

```
src/
  content/          catalog, guides, types, search/filter/coverage, validation
    guides/         one file per duty (variants share a file)
  diagram/          diagram types, geometry, SVG renderer, templates, custom overlays
  guide/            mechanic card and encounter views
  pages/            Home, Catalog (also roulette lists), DutyPage, Settings
  state/            versioned localStorage store, autoplay preference hook
  i18n/             interface strings (English dictionary + t())
  ui/               shared controls, icons, search
```

## Content model

`src/content/types.ts` is the contract. The catalog (`Duty` → `DutyVariant`) is independent of guides; a `Guide` targets one variant (`dutyId` + `difficulty`). Unlock state is keyed per variant (`dutyId:difficulty`), since Normal and Savage/Extreme are separate in-game unlocks.

- **Encounter**: boss or phase, with independent Summary/Detailed coverage (`none | partial | complete`), mechanics and optional ordered `phases`.
- **Mechanic**: official name, tell, categories, severity, one-line `action`, optional `consequence`, `roles` cues, expandable `details`/`recovery`, `diagram`, `summary` flag, per-strategy overrides and an explicit `uncertain` note.
- **Phase**: `order: fixed | variable`, sequence of mechanic references and notes. Variable order is labelled in the UI instead of inventing a timeline.
- **Strategy**: encounter-wide named options; mechanics override only the parts that differ. Strategies are marked as community conventions.
- **Validation metadata**: sources (URL + what they support), research date, verified patch (`null` = unknown), review status, notes.

Summary shows `summary: true` mechanics sorted by severity (lethal first). Detailed walks the phases; repeated mechanics collapse into a one-line reference to the first card, and mechanics not placed in any phase are listed after the timeline.

### Validation (`npm run validate` / part of `npm test`)

`src/content/validate.ts` fails CI on: duplicate or malformed ids, unknown roulettes/duties/difficulties, phase references to missing mechanics, coverage claims that contradict content (e.g. Summary coverage without summary mechanics), lethal mechanics hidden from Summary (except enrage casts), strategy overrides for unknown strategies, approved guides without a reviewer, missing sources, and diagram integrity (step ranges, anchors to unknown entities, `keyStep`, unknown custom overlays, wedges/cells without the matching arena).

## Diagram system

Three levels, as the architecture asked:

1. **Templates** (`diagram/templates.ts`): `raidwide`, `tankbuster`, `frontalCone`, `inOrOut`, `lookAway`, `stackOn`, `spreadOut`, `sideCleave`, plus party/position helpers.
2. **Composition** (`DiagramDef` written in the guide): arena (circle/square, deadly edges or sides, walls, 3×3 grid, coloured wedges, shrink), entities (boss with facing, role tokens, adds) and effects (circle, donut, cone, line, half-room, grid cell, wedge, tower, puddle, tether, knockback, movement arrow, raidwide, markers: stack/line-stack/spread/proximity/tankbuster/gaze/doom/target). Values may change per step; anchors can follow an entity.
3. **Custom overlays** (`diagram/custom.tsx`): registered React components for what primitives can't express accurately. The P1S Intemperate Torment crystal stacks are the example.

Playback: dynamic diagrams loop automatically while on screen (IntersectionObserver pauses off-screen ones). Clicking the arena, a step dot or prev/next pauses; play resumes; restart replays from step 1. Arrow keys and Space work when the arena is focused. With "Manual steps" or `prefers-reduced-motion`, diagrams open paused on their `keyStep` — the frame that shows the correct response — so a paused diagram still communicates the answer. Role tokens use distinct shapes (shield, circle, diamond) as well as colour; the selected role is outlined and others are dimmed but visible.

## Interface decisions

- **One boss by default**, sticky boss chips with prev/next (also `[` / `]`) and a pager at the bottom. Full-duty view lists all encounters and the chip strip tracks the section in view. Deep links (`#/duty/:id/:difficulty/:encounter`) work in both views.
- **Independent controls**: difficulty (only when variants exist; variants without guides are marked), Summary/Detailed, role focus, one-boss/full view, strategy (only when the guide has strategies). Only the boss nav is sticky, so controls never crowd a narrow window.
- **Mechanic card**: name + severity + category icons, tell, bold imperative action, fail consequence, role cues (selected role first and highlighted), diagram beside the text on wide cards and below (capped) on narrow ones; details are expandable. In Compact mode on phones the diagram sits beside the text at a smaller size and captions are hidden.
- **Coverage honesty**: catalog rows say "No guide yet"; guide badges show Complete/Partial; counts show complete encounters and flag partial ones; uncovered encounters show a "Not covered yet" panel; Detailed falls back to Summary with a notice when no walkthrough exists. Every guide shows a one-line "Draft · pending maintainer review" disclosure and a Sources & validation section.
- **Search**: duties (official and community short names, e.g. P1S, UWU), bosses and mechanics, keyboard navigable, `/` opens it anywhere.
- **Persistence**: a single versioned key (`ff14-pocket-guides/v1`), sanitised on load (invalid values fall back to defaults), synced across tabs. Stores preferences, favorites, recent history (10), last boss per duty, strategy choice and unlocks (per-expansion bulk + individual overrides; re-applying a bulk choice clears that expansion's overrides). Theme is applied before first paint.
- **Localisation readiness**: all interface strings go through `t()`; content prose lives on objects with stable ids so a locale overlay can be keyed by id. Diagrams avoid embedded prose (only short token labels like T1/H1).

## Guide coverage and review status

| Duty | Variant | Summary | Detailed | Notes |
| --- | --- | --- | --- | --- |
| The Aurum Vale | Normal | 3/3 complete | 3/3 complete (variable order) | |
| Dun Scaith | Normal | 5/5 complete | 1 complete, 4 partial | Alliance assignments not documented in source |
| Asphodelos: The First Circle | Normal | complete | partial | Gaoler's Flail safe-side wording conflicts in source |
| Asphodelos: The First Circle | Savage | complete | complete | Hook coverage and Grace follow-up need verification |
| The Dancing Plague | Normal | complete | partial | Normal Phantom Rune tell and "Water Rune" label unverified |
| The Dancing Plague | Extreme | complete | complete | Synced / Unsynced strategies |
| The Weapon's Refrain | Ultimate | Garuda complete, Ifrit partial; Titan, Lahabrea, Ultima Weapon not covered | Garuda partial | Deliberately partial |

**All of the above are drafts awaiting human review.** Research used the Console Games Wiki pages cited in each guide and XIVAPI game data to confirm exact English cast/status names. GameRescape refused automated access, so most guides rest on a single community source. `patchVerified` is `null` everywhere because no in-game verification was possible. Each uncertain point is attached to the mechanic (`uncertain`) and visible behind its "Details" toggle (marked with a dot).

Diagrams illustrate the response; where a source gives no geometry (tower counts, line spacing, cube corner crystals), the diagram is labelled illustrative or omits the unknown part.

## Catalog scope

The catalog holds the five MVP duties (and their variants) plus a small set of related catalog-only entries (ARR Leveling dungeons, level-50 dungeons, Main Scenario duties, ARR/ShB trials, Heavensward alliance raids, the other Asphodelos circles, other Ultimates) so search, roulette browsing, filters and "no guide" states can be exercised. It is not the full game catalog. Roulette memberships for Leveling, Main Scenario, Alliance Raids and Normal Raids came from summarised wiki extracts and should be checked during review. Expert and Level Cap roulettes are not listed because their current contents are outside the MVP catalog.

## Deviations and assumptions

- No deviation from approved scope. Assumptions made where documents left choices open: hash routing (refresh-safe on Pages), per-variant unlock keys, a single English dictionary with `t()`, Detailed sequences shown in two columns on wide screens, and Compact phones placing small diagrams beside text.
- The deploy workflow exists but only runs on `main`; Pages has not been configured and this branch has not been published.
- No E2E/visual regression suites were added; browser checks were manual (see the implementation report).

## Adding a guide

1. Make sure the duty exists in `src/content/catalog.ts`.
2. Create `src/content/guides/<duty>.ts` exporting a `Guide`; register it in `src/content/index.ts`.
3. Prefer templates, then composed `DiagramDef`s; add a custom overlay only when necessary.
4. Fill `sources`, `validation` (`status: 'pending-review'`) and mark uncertain points.
5. Run `npm run check`, then review the guide in the browser at desktop, narrow and phone widths in both depths.

## Screenshots

Captured during browser validation: [desktop home](screenshots/desktop-home.jpg), [desktop P1S](screenshots/desktop-p1s.jpg), [480px side window](screenshots/narrow-480-dun-scaith.jpg), [390px phone, Light + Compact](screenshots/mobile-390-titania-ex-light-compact.jpg).
