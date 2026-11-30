---
name: moveset-coverage
description: Required house process for FF14 Pocket Guides guide completeness. Use whenever you create, extend, review or approve a duty/boss guide in src/content/guides/, change an encounter's coverage label, or are asked whether a guide is complete (PT-BR - cobertura, mecanicas faltando, guia completo). Defines the moveset inventory (src/content/movesets/) that must be researched and independently audited BEFORE writing mechanic cards, how each inventory entry links to a card or an explicit omission, the recorded audit, and the coverage rules the validator enforces.
---

# Moveset coverage

A guide fails players when a boss does something the guide never mentions.
The recurring failure in this repo is **writing cards for the most memorable
mechanic of each boss and calling the boss complete**. This skill prevents it
by separating *what the boss does* (the inventory) from *what we wrote* (the
cards), and letting the tests compare the two.

## The rule

> Every encounter gets a **moveset inventory** before it gets cards. Coverage
> is measured against the inventory, never against the cards you happened to
> write.

Inventories live in `src/content/movesets/<duty-id>.ts` (type `Moveset` in
`src/content/moveset.ts`) and are registered in `src/content/movesets/index.ts`.
`npm test` runs `validateMovesets` (`src/content/moveset.test.ts`). Guides
written before this process are listed in `LEGACY_GUIDES_WITHOUT_MOVESET`;
that list may only shrink. Never add a new guide to it.

## Workflow

### 1. Inventory first (research, no cards yet)

For **every encounter** in scope, list everything the fight does:

| kind | include |
| --- | --- |
| `cast` | every named cast, and unnamed but distinct attacks (frontal cleaves, targeted AoEs, raidwides) with a short descriptive label |
| `add` | every add type, including friendly NPCs/objects the party must protect |
| `arena` | floor hazards, platforms, towers, interactables, line-of-sight objects |
| `debuff` | debuffs, buffs and markers the player must react to (stack, spread, transformations, cleansables) |
| `transition` | phase changes, HP triggers, intermissions, revivals, repeats |
| `enrage` | the enrage, or the wipe condition that acts as one |

Rules:
- Work from **source ability lists and encounter write-ups**, not from memory
  or the moments of a video you remember. Go through each source section by
  section and copy every ability into the inventory *before* deciding what
  matters.
- Use **at least two independent hosts** (wiki ability tables, a second wiki,
  footage). If you cannot (HTTP 403, pages without mechanics), fill `sourceGap`
  with what is unverified. Never silently rely on one page.
- Include rarely seen phases (the ones roulette groups usually skip). They are
  exactly what a player looks up when they do happen.
- Write `effect` from the source, in your own words. Set `lethal: true` when
  failing the entry kills players or wipes the party.
- Each entry cites the source URLs it comes from.

### 2. Independent audit of the inventory (before any card)

Before writing cards, have someone who did **not** write the inventory audit
it. Fixing a list is cheap; rewriting cards and diagrams is not.
- Claude Code: launch the `moveset-auditor` agent (`.claude/agents/moveset-auditor.md`).
- Other agents (Codex, Gemini…): start a fresh session or sub-agent with
  [references/audit-prompt.md](references/audit-prompt.md).
- If neither is possible, stop and ask the maintainer to audit. Do not audit
  your own inventory.

Apply the findings, then record the audit in the inventory:

```ts
audit: { on: '2026-12-01', by: 'Claude Code moveset-auditor', method: 'subagent', encounters: ['boss-a', 'boss-b'], added: 4, notes: '…' },
```

`added` is how many entries the audit added (0 is valid, but be suspicious of
it). The validator rejects any `complete` coverage label without this record,
an audit dated before the research, or one that skips an encounter. If you
later add encounters, the audit must cover them too.

### 3. Decide each entry

Every entry ends in one of three states:
- `covers: '<mechanic-id>'`: a card teaches it, including its tell and the
  response. Several entries may share one card when the card explains each of
  them; a name mentioned in passing does not count.
- `omit: '<reason>'`: deliberately no card (cosmetic, unavoidable minor damage
  with no response). **Lethal and enrage entries cannot be omitted.**
  Reviewers read every omit reason.
- neither: a **gap**. Allowed only while the encounter's coverage is `partial`
  (or `none`).

### 4. Write cards from the inventory

Write cards in risk order. Every card must be linked from at least one
inventory entry: the validator rejects orphan cards, which usually means the
inventory is incomplete. Then follow the `mechanic-diagrams` skill for visuals.

### 5. Set coverage honestly

- `summary: 'complete'` or `detailed: 'complete'` only with **zero gaps** in
  that encounter and an audit record. The validator enforces both.
- One card per boss is almost never complete. If a boss has fewer than four
  inventory entries, re-check the sources before moving on.
- Report remaining gaps to the maintainer by name (`movesetGaps()` lists them).

### 6. Hand off

Run `npm test`. In the hand-off, report the audit (who, when, what it added)
and list every remaining gap by encounter.

## Review checklist

- [ ] Every guide encounter has an inventory; `npm test` passes.
- [ ] Inventory cross-checked against two independent sources, or `sourceGap` says why not.
- [ ] Rare phases, adds and unnamed attacks are present.
- [ ] Every `omit` reason is acceptable; no lethal entry is omitted.
- [ ] Encounters labelled complete have no gaps; partial encounters list their gaps in the review notes.
- [ ] The `audit` record exists, was done by someone other than the inventory author, ran before the cards, and its findings were applied.
