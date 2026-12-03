# Agent instructions

## Read before working

This repository is FF14 Pocket Guides, an unofficial FFXIV visual companion. The maintainer approved the discovery documentation on 2026-11-29. Start with:

- [README](README.md)
- [Product specification](docs/product-spec.md)
- [UX guidelines](docs/ux-guidelines.md)
- [Architecture](docs/architecture.md)
- [Content guidelines](docs/content-guidelines.md)
- [Roadmap](docs/roadmap.md)
- [MVP v1 retrospective](docs/mvp-v1-retrospective.md) (historical context for the approved v2 refinements)

These documents are the current source of truth. Distinguish approved requirements from proposed implementation details. If instructions conflict or the requested change materially alters scope, explain and ask the maintainer. Update relevant documentation when a new decision is approved.

## Work authorization

Planning documentation is approved; application implementation is a separate step requiring maintainer authorization. Do not start scaffolding, writing application code or generating guides solely because a discussion mentions them. Do not fill catalog gaps autonomously. Once authorized, work only within requested scope and report uncertainties, decisions and actual verification results.

## Development rules

- Optimize for glanceable UX while playing: action-first, visual, clean, responsive and expandable. Summary and one-boss view by default; dark theme default.
- Keep difficulty, depth, role emphasis, density and strategy independent. Do not hide critical actions behind details or animation.
- Use React/TypeScript static frontend direction, GitHub Pages/Actions, versioned content, browser-local persistence. No backend/auth/database/Cloudflare. Vite proposed; don't assume dependencies exist before inspecting repository.
- Prefer declarative data and reusable diagram primitives, with custom exceptions when truly necessary. Every documented mechanic requires a functional visual: dynamic diagrams auto-loop with pause/resume/restart/step controls; simple mechanics use static diagrams. Text-only mechanic cards and decorative substitutes are not acceptable.
- Follow the shared role-token standard (blue shields T1/T2, green circles H1/H2, red diamonds D1/D2, etc.), highlight the selected role in diagrams while retaining others, and include relevant concise contextual role tips. Keep schematic diagrams simple and mechanically accurate; do not require artistic boss/arena depictions.
- Use thematic artwork and type icons/labels in exploration; prioritize compact useful headers and adaptive card heights in combat. Preserve creative freedom. Validate actual rendered UI in a browser, including role highlighting, diagram coverage, mobile and narrow layouts.
- English MVP; prepare PT-BR and localization. Canonical IDs independent of translations.
- Basic tests only: unit/content validation, types, lint, build and manual UI checks. Do not introduce E2E, visual regression or Lighthouse CI without approval.
- Avoid changing unrelated files or adding speculative abstractions/dependencies.

## Guide authoring rules

When asked to add a guide, follow [content guidelines](docs/content-guidelines.md). Inspect existing model/templates first. Research and cite verifiable sources; never invent mechanics, names, markers, timings, roles or patch versions. Flag uncertainty. Verify the difficulty/strategy and consistency of diagrams, not just prose.

**Mandatory:** before creating, editing or reviewing any guide content (`src/content/guides/`) or diagram code (`src/diagram/`), read and follow the `mechanic-diagrams` skill in [.agents/skills/mechanic-diagrams/SKILL.md](.agents/skills/mechanic-diagrams/SKILL.md), even when the task does not mention diagrams. It defines how every mechanic is drawn and animated, including drawing the full party (4 or 8 tokens) in every diagram.

**Mandatory:** before creating, extending, reviewing or changing the coverage label of any guide, read and follow the `moveset-coverage` skill in [.agents/skills/moveset-coverage/SKILL.md](.agents/skills/moveset-coverage/SKILL.md). Research a full moveset inventory for every encounter in `src/content/movesets/` *before* writing cards; link each entry to a card or an explicit omission; have it audited by an agent or session that did not write it and record the `audit` before writing any card; never label an encounter complete with inventory gaps or without the audit record (`npm test` enforces both). One card per boss is a red flag, not a finished boss.

**Mandatory:** read and follow the [guide-approval skill](.agents/skills/guide-approval/SKILL.md) when implementing, materially changing, reviewing or approving guide content, updating roadmap progress, or preparing a guide PR for merge. Keep guide review metadata and the versioned roadmap synchronized on the implementation branch before merging; explicit content approval is not merge authorization. Whenever the maintainer approves a guide, **always** update `docs/roadmap.md` to mark its row **Done** and recompute totals — never leave an approved guide as **Pending review** solely because its Summary or Detailed coverage is partial (partial coverage is tracked independently in the guide's `coverage` metadata).

Publish incrementally by boss and depth with explicit coverage status. Human approval is required for guides before publication. Do not silently publish an unreviewed AI draft. Treat maintainer-approved contribution workflows as authoritative; external contributions may be submitted through issues/PRs but require maintainer approval.

## Reporting

State what changed, which files, actual checks performed, unresolved problems and assumptions. Do not claim implementation, testing, review or deployment that has not occurred. Respect third-party rights; MIT does not authorize use of Square Enix materials.

## Current status

Main holds the shared documentation and, since the `implementation/claude` merge, the canonical application, content schema (`src/content/types.ts`), diagram library and draft guides for the representative duties; see [implementation notes](docs/implementation.md). Pushes to main deploy to GitHub Pages (https://rannieryjesuino.github.io/ff14-pocket-guides/). Other experimental branches may still contain alternative implementations. The representative duty set and near-term progression-based content priority remain in the roadmap.

All guides are AI-assisted drafts pending maintainer review and are labelled as such in the app.
