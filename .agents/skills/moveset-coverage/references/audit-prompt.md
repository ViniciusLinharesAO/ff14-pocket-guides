# Moveset audit prompt

Give this prompt to a fresh agent or session that did not write the inventory,
right after the inventory is written and before any card is. Replace the
placeholders.

---

You are auditing the moveset inventory for **<duty name> (<difficulty>)** in
the FF14 Pocket Guides repository.

1. Without opening `src/content/movesets/` or `src/content/guides/`, research
   each encounter (<encounter ids>) from at least two independent sources (for
   example Console Games Wiki, Gamer Escape, footage). List every cast, add,
   arena hazard, debuff or marker, phase transition and enrage, with source
   URLs. Include phases that roulette groups usually skip.
2. Open `src/content/movesets/<duty-id>.ts` and diff your list against it.
3. Report, grouped by encounter:
   - entries missing from the inventory (name, kind, one-line effect, URL);
   - inventory entries you could not confirm;
   - `omit` reasons you disagree with;
   - only if cards already exist: `covers` links whose card in
     `src/content/guides/<duty-id>.ts` does not explain the tell and the
     response.
4. End with the audit record for the author to paste once your findings are
   applied:
   `audit: { on: '<today>', by: '<your agent/model and session>', method: '<subagent | fresh-session>', encounters: [<ids you audited>], added: <number of missing entries you reported>, notes: '<unconfirmed entries, questioned omissions>' }`

Do not edit files. If a source refuses automated access, say which and try
another host instead of settling for one source.
