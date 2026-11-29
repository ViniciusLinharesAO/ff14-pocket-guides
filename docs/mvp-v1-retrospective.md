# MVP v1 retrospective — independent agent implementations

Date: 2026-11-29. Approved refinements for MVP v2. This is historical context; the product, UX, architecture, content and roadmap documents contain the normative requirements.

## Evidence and limitations

The maintainer compared three independent MVP implementations (Claude, Gemini and Codex). Observations below are based on the maintainer's hands-on feedback and six screenshots (two per implementation), not a code audit, controlled benchmark, mechanics verification or exhaustive responsive/browser test. Claude had frontend/web-design skills installed; the other environments were not necessarily equivalent. Some shortcomings may reflect the limited MVP scope rather than a deliberate design choice or model capability. Do not infer a definitive ranking of agents or their future potential.

## What worked

| Implementation | Strengths to carry forward |
| --- | --- |
| Claude | Maintainer's preferred guide experience; most visual explanations, better judgment of static vs animated diagrams, distinct player tokens (blue shield T1/T2, green circle H1/H2, red diamond D1/D2), selected-role token highlighting. |
| Gemini | Concise contextual role tips within mechanic cards (e.g. tank add management or mitigation, healer group healing, DPS target priority). Clear actionable responsibilities when relevant. |
| Codex | Maintainer preferred the overall layout and presentation; thematic imagery/backgrounds, illustrated featured duty cards, recognizable category icons and labels. Guide mechanics were less satisfactory: overly basic visuals and several text-only cards. |

Examples from the screenshots are design observations, not verified game instructions. Do not reuse mechanics or role advice without checking sources.

## Approved v2 refinements

1. Every documented mechanic has a functional visual, even simple ones. Static for simple mechanics; animated interactive diagrams for dynamic ones, following the existing playback rules.
2. Standardize role token shape, color and identifier. Highlight selected role's tokens and tips without removing other roles.
3. Add short relevant and verified role-specific tips, without forcing tips for every role/mechanic.
4. Use thematic imagery (including AI-generated illustrations where appropriate) and category icons/labels for discovery and presentation. Keep functional diagrams schematic and reusable, not bespoke artistic renders of bosses or arenas.
5. Avoid unnecessary blank space with adaptive-height cards and compact combat headers. Reduce avoidable scrolling where practical; no rigid scrolling limit.
6. Do not add a special restriction on badge counts or metadata. Keep existing progressive-disclosure and usability principles.

## Next iteration

The three agents should improve their own independent implementations using the same updated requirements, retaining creative freedom rather than copying another agent's implementation or converging on identical visual design. Browser-driven validation is expected. Preserve the approved representative duty scope, static architecture, basic testing strategy and human content approval. No autonomous guide expansion or production deployment is implied. The focus is refinement of the MVP, not a final-product redesign.
