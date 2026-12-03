---
name: guide-approval
description: Mandatory workflow for implementing, reviewing, approving and preparing FF14 Pocket Guides content for merge. Use when adding or changing a guide, updating roadmap progress, receiving explicit maintainer approval (aprovar, aprovado, pode aprovar, approve), or preparing a content PR for merge. Keeps guide validation metadata and the versioned roadmap synchronized on the implementation branch before merge.
---

# Guide approval and roadmap synchronization

The canonical workflow applies to all agents. Human approval is required for guide content. Read `AGENTS.md`, `docs/content-guidelines.md`, `docs/roadmap.md`, the current content schema and guide registry before changing status. Follow the mandatory `mechanic-diagrams` skill for guide work.

## 1. Implementation and review

- Identify the exact duty, difficulty, encounters and scope being implemented. Match the guide to its registered variant in `src/content/index.ts` and the catalog.
- Keep new or materially changed, unapproved content at `validation.status: 'pending-review'`. Do not carry forward an approval to materially changed content; clear stale reviewer attribution when resetting its status.
- As soon as a guide is implemented and registered, change its matching roadmap row to **Pending review** if it belongs to the tracked scope. Update the totals in the same branch/PR. Catalog-only entries remain **Not implemented**.
- Present the implemented content, sources, coverage, uncertainties, and actual validation results to the maintainer for review. Never approve your own work.

## 2. Explicit maintainer approval

Treat an explicit instruction such as "aprovar", "aprovado", "pode aprovar" or "approve" as approval of the specific guide(s) just presented for review, not approval of every pending guide or an unrelated difficulty. If the scope cannot be identified, clarify it before changing approval metadata. Approval of a plan or permission to implement is not approval of the resulting content.

Once explicit content approval is received, perform the following on the **implementation branch / PR head, before merge**:

1. Verify that the approval applies to the current content revision and that the approved scope has passed the relevant review checks. Do not silently add new unreviewed content.
2. Update the approved guide variant's `validation.status` to `'approved'` and set `reviewedBy` to the actual maintainer identity (use the established repository convention; never invent a reviewer). Preserve sources, uncertainty and patch metadata; do not invent in-game verification.
3. For each matching roadmap row, **always** set **Done** as soon as the guide has explicit maintainer approval (`validation.status: 'approved'`), and recompute category and overall totals. Do not keep an approved guide in **Pending review** solely because its Summary or Detailed coverage is still partial — preserve the guide's actual `coverage` metadata and note any remaining gaps in the roadmap prose. If the approved variant is outside the current roadmap scope, do not mark a different variant Done or expand the backlog without authorization.
4. Recompute category totals and overall totals from the actual rows; refresh the snapshot date if applicable. Maintain the roadmap in the same change as the guide status, not in a follow-up commit after merging.
5. Run `npm run check` and applicable manual checks from the content guidelines and diagram skill. Report actual results, and resolve failures or explicitly report blockers before declaring the PR ready.
6. Commit and push the metadata and roadmap changes together to the PR head. Verify the resulting diff/branch and report the affected guides, statuses, totals, checks, and commit/PR reference. If the branch or remote is unavailable, report what is missing; do not claim it was updated.

## 3. Pre-merge gate

Before merging any guide PR, verify that the final PR head contains the approved guide metadata and matching roadmap status/totals. For changed or newly implemented content, require explicit approval for the scope being merged; do not silently publish a pending-review draft. Every approved guide in the tracked roadmap scope must be marked **Done** with recomputed totals even if its Summary or Detailed coverage remains partial.

If the base branch roadmap changed during work, reconcile with the latest base and recompute totals without overwriting other guides' progress. Revalidate the final diff. Approval does not by itself authorize merging a PR; merge only when separately authorized. Never merge first and fix the roadmap afterwards.

## Checklist

- [ ] Exact guide variant and approval scope identified.
- [ ] Guide registered; coverage and review metadata truthful.
- [ ] Matching roadmap row and totals updated on the same branch (or explicitly outside scope).
- [ ] Done whenever the guide has explicit maintainer approval (even with partial Summary or Detailed coverage).
- [ ] Applicable checks performed; failures or limitations disclosed.
- [ ] Changes committed/pushed and verified on the PR head before any authorized merge.
