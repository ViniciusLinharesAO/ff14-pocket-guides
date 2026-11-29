# Roadmap and MVP acceptance

## Phase 0 — Discovery (completed)

24 product discovery questions settled product direction, UX, catalog/navigation, guide workflow, infrastructure, scope and licensing. The discovery documentation is the output. Three independent MVP v1 implementations have since been reviewed; see [retrospective](mvp-v1-retrospective.md). The main branch remains the shared specification baseline.

## Phase 1 — Representative MVP

Build and iterate on a small but varied set before scaling. Approved validation duties:

| Duty | Validation purpose |
| --- | --- |
| The Aurum Vale | Dungeon and simple mechanics |
| Dun Scaith | Alliance raid, multiple bosses and group responsibilities |
| Asphodelos: The First Circle | Normal raid and its Savage variant |
| The Dancing Plague | Trial and its Extreme variant |
| The Weapon's Refrain (Ultimate) | Complex multi-phase mechanics and strategies |

Validate representative normal and advanced versions; ensure the model and UI can represent the intended complete guide experience, while allowing clearly marked partial guide publication. Verify game facts during content research. The list is for validation, not a claim that the maintainer has unlocked every duty.

Suggested execution order (not separately approved): establish minimal static app and data contracts; prototype representative Summary/diagram; validate navigation, responsive behavior and local preferences; exercise advanced content/variants and refine model; manually review and approve content; configure deployment and confirm acceptance.

### MVP v2 refinement

Iterate independently on the existing experimental implementations using the approved shared requirements from the v1 retrospective. Prioritize visual coverage of every documented mechanic, consistent role tokens and highlighting, contextual role tips, thematic discovery screens, and efficient combat card/header layouts. Preserve each implementation's creative freedom. No expansion of the approved duty scope, stack change or production deployment is implied by this refinement. Treat limitations of the first MVP as observations, not definitive judgments of model capability.

### Acceptance criteria

- Find a duty quickly via search or roulette navigation; show general catalog, relevant filters, unlock status and availability accurately.
- Navigate bosses rapidly; one boss by default, full-duty overview available.
- Essential responses understandable at a glance without expansion or waiting for motion.
- Summary prioritizes risk; Detailed supports learning the encounter with verified phases/sequence and expandable details. Variant and strategy choices apply correctly.
- Role emphasis preserves access to all roles' critical information, highlights selected role tokens in diagrams without removing others, and surfaces concise contextual tips where applicable.
- Every documented mechanic has a meaningful functional visual. Use consistent schematic role tokens (blue shields T, green circles H, red diamonds D) and simple reusable primitives; no bespoke boss artwork is required for diagrams.
- Themed artwork and content-type icons support discovery; combat headers and adaptive-height cards prioritize useful space. Avoid unnecessary scrolling without imposing arbitrary limits or sacrificing legibility.
- Comfortable/Compact and dark/light/system work on desktop, phone and narrow side window.
- Dynamic diagrams loop by default, pause on inspection and can resume/restart/step; static diagrams remain appropriate for simple mechanics.
- Local preferences, favorites, history, last boss and individual/bulk unlock choices persist correctly.
- Most new encounters can be authored declaratively without bespoke programming; a representative complex encounter is expressible with compositions/custom escape hatch.
- Smooth practical use during manual checks; no invented performance target.
- Sources and coverage/validation metadata present, human review completed for published guides.
- Basic unit/validation, type, lint and build checks pass. GitHub Actions deploys to public GitHub Pages.
- English UI/content; localization-ready design.

## Phase 2 — Immediate post-validation evolution

Prioritize duties close to the maintainer's actual unlocked content and current game progression. The maintainer will specify which ones; do not infer the list or autonomously generate missing guides. After the foundational UX and data models have been validated and refined, favor more normal-difficulty guides over deep coverage of a small set. Support publication by boss and depth.

## Phase 3 — Breadth

Expand normal-difficulty dungeons, trials, normal raids and alliance raids, particularly Duty Roulette coverage. Maintain catalog separately from guide availability. Add PT-BR soon after MVP as the first additional language; exact sequencing is to be decided.

## Phase 4 — Depth

Expand Detailed guides and Extreme, Savage and Ultimate coverage, including additional verified strategies. Continue improving the shared diagram library without compromising default Summary UX.

## Deferred/non-goals

No server/backend/database/login, synchronization, autonomous guide generation, heavy automated test suite or active community-engagement platform for MVP. External contributions are welcome with maintainer review. Roadmap changes require maintainer direction; no implied automatic content generation.
