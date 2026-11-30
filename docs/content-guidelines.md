# Content production and validation

## Operating model

The maintainer explicitly requests a duty, encounter or content batch. AI assists with research, structuring, diagrams and checks. A human reviews and approves before publication. Do not automatically fill missing guides, run background agents or generate content for visitors. Catalog maintenance and guide production are separate.

## Workflow

1. Scope: identify duty, difficulty, encounters, target depth, strategy and requested coverage. Read current schemas and reusable diagrams once implemented.
2. Research: verify official names, actual attack behavior, cues, role duties, consequences, recovery, phase/order and strategy. Prefer reliable current references; use multiple independent sources when possible, including game footage to resolve visual ambiguity. Record source URLs and what they support. Do not reproduce third-party guide text or assets without authorization.
   Record the result as a moveset inventory (`src/content/movesets/`) for every encounter before writing any card: every cast, add, arena hazard, debuff, transition and enrage, including rarely seen phases, from at least two independent sources, then have it audited by an agent or person who did not write it and record that audit before writing cards. Follow the `moveset-coverage` skill.
3. Structure: map every inventory entry to a card or an explicit, reviewed omission (lethal entries cannot be omitted). Draft essential actions and risk priority first, then detailed chronological/phase information. Note variable order explicitly; distinguish confirmed observations from uncertain ones.
4. Render: configure existing diagram templates/primitives first, compose them as needed, custom implementation only when necessary. Match arena shape, markers, positions, safe zones and motion to the actual mechanic. Provide a meaningful functional visual for every documented mechanic. Use static diagrams for simple actions; animations for dynamic ones, with step controls and always-visible core instruction. Use the shared schematic role tokens and primitives; do not require custom boss/arena artwork. If the visual cannot be completed or verified, mark the mechanic as pending rather than passing it off as finished with a text-only card.
5. Validate: check factual consistency against references, role assignments, variants, strategies and terminology; run available schema/reference/unit/build checks. Manually inspect diagrams, animations, narrow/mobile views and both depths as applicable.
6. Review: present changes, sources, coverage, unresolved uncertainties and verification results to maintainer. Do not claim review happened when it did not. Request approval before publishing; correct or defer unsupported details.
7. Approval and publication: follow the mandatory [guide-approval skill](../.agents/skills/guide-approval/SKILL.md). Track registered drafts as Pending review in the roadmap. On explicit maintainer approval, update the guide's validation metadata and matching roadmap row/totals together on the implementation branch before merge. Publish approved scope only, via separately authorized repository merge/deployment.

## Content contract principles

- Use official English names for matching in-game cast bars, debuffs and duties in the MVP. Include recognizable visual tells where supported. No invented names, timings, positions or mechanics.
- Summary focuses on actionable prevention of lethal damage, deaths and wipes; show essential role-specific instructions even before expanding. Include concise, actionable Tank/Healer/DPS tips when the mechanic has a relevant verified responsibility for that role, not generic filler or invented assignments. Detailed explains execution, phases, assignments, recovery and variations when verified.
- A mechanic that differs by difficulty must have correct variant-specific instructions, not a misleading reused Normal version.
- Provide a primary strategy and optional alternatives when useful, keeping encounter-wide assignments compatible. State when a strategy is a convention rather than a game requirement.
- Coverage is measured against the moveset inventory, not against the cards written. An encounter is complete only when every inventory entry is covered or explicitly omitted; the content tests reject any other claim.
- Clearly mark partial coverage by boss and by depth. A catalog-only entry is not a published guide; incomplete coverage is not a claim of completeness.
- Record source references, validation date and the patch against which content was actually verified. If patch cannot be established, flag unknown rather than inventing it; resolve or disclose limitations in review.
- Respect third-party intellectual property and Square Enix's applicable material usage rules. Use original explanations and diagrams; verify rights and attribution before using game images, logos, icons or other assets. MIT covers project code, not third-party assets.
- Corrections should preserve source traceability and revalidate affected guides. External PRs/issues are welcome but subject to maintainer approval.

## Human review checklist

- Correct duty/difficulty, official identifiers and coverage labels.
- Moveset inventory present for every encounter, cross-checked against independent sources and audited by someone who did not write it; omissions justified; remaining gaps listed.
- Essential actions and consequences verified; uncertain points flagged.
- Roles, phase/order, mechanics and strategy consistent.
- Every documented mechanic includes a meaningful functional visual; static versus animated choice fits the mechanic. Diagrams convey correct positions and steps using the shared schematic kit; animation controls work.
- Role tokens use consistent shapes/colors/identifiers and respond to role selection; contextual role tips are concise, relevant and verified.
- Summary understandable without expanding or waiting; Detailed clear when available.
- Sources, patch/validation metadata and asset provenance present.
- Applicable basic CI checks pass; manual UX checks recorded.

Concrete data schema and file organization will be established during the MVP, not invented by this planning document.
