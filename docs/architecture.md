# Architecture

Status: planning, no implementation yet. Keep the first version simple.

## Approved direction

Public static web application, React and TypeScript, hosted on GitHub Pages with GitHub Actions deployment. Content and catalog are versioned in this repository. No backend, database, authentication, runtime AI service or Cloudflare dependency. All rendering, search, personal settings and animations run in the browser.

Vite is the proposed build tool. SVG-based reusable diagram components are the preferred starting point, not a requirement to use SVG for every exceptional mechanic. Exact package choices, folder structure, routing, data format and schemas are implementation decisions to validate before locking them in.

## Logical model (not a finalized schema)

Separate domain information from presentation and personal state:

- Catalog: stable duty identity, official name, type, expansion, level, difficulty/variant relationships, verified roulette memberships. Catalog exists independently of guide availability.
- Guide: references duty/variant, ordered encounters, coverage status, sources, validation metadata.
- Encounter: boss identity, phase/order information where known, Summary and Detailed coverage, strategy options.
- Mechanic: stable identity, official cast name, visual cues/markers, categories, concise essential action, consequence/priority, phase/order or variable behavior, role/assignment guidance, detailed explanation, diagram definition and strategy-dependent instructions.
- Strategy: encounter-wide context and alternatives with consistent related positions and assignments; avoid duplicating identical mechanics unnecessarily.
- Diagram: declarative configuration of reusable primitives/templates, compositions, steps and movement/timing. Static and interactive animated formats; exceptional custom implementations allowed.
- Personal state: preferences, unlock flags, favorites, recent guides, last boss. Store locally, independently of versioned guide content.

Use stable identifiers rather than localized labels as keys. Validate references and coverage claims. Allow the model to evolve while the representative MVP guides are developed; do not prematurely freeze an untested schema.

## Content and rendering

Declarative-first. Most new bosses should require content changes rather than new application code. Support three levels: standard mechanic templates; composed primitives with stages/positions/effects; custom implementations for exceptions. When exceptions expose reusable patterns, move those into the shared library. Do not force complex mechanics into inaccurate generic representations.

Keep critical action text available independently of animation. Support autoplay/loop, manual interaction, pause, restart, resume and step navigation. Avoid unnecessary simultaneous animation work; prefer pausing off-screen animations and respecting reduced motion. No need for generated raster images for every mechanic.

Plan localization for interface strings and guide prose independently from canonical IDs. English first, PT-BR next. Avoid embedding translatable text in diagram graphics when practical.

## Persistence and hosting

Use localStorage for preferences, progress, favorites and history, with sensible defaults when data is absent/unavailable. Recommended: version stored state, handle invalid values gracefully and keep a migration path. No personal data needs to be uploaded. Keep search/catalog assets compatible with static hosting. Verify GitHub Pages project-subpath assets, direct navigation and refresh behavior when choosing routing. Configure Pages only when implementation is authorized.

## Quality gates

Basic automated checks only: TypeScript checks, lint, build, Vitest unit tests for important business logic, content schema and reference validation. CI should fail on invalid content/build. Manual verification of navigation, responsive layouts, diagrams and playback on representative encounters. No E2E suite, visual regression service or Lighthouse CI initially.

## Non-goals

Server-side services, accounts, cross-device syncing, autonomous content filling, heavy CMS or complex infrastructure. Do not introduce dependencies or architecture merely because future expansion might need them.
