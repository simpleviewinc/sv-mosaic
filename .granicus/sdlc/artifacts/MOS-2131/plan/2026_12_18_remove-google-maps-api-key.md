---
status: draft
author: sdlc-workflow-agent
depends:
  - none
---

# Plan: Remove Google Maps API key from sv-mosaic (re-delivery)

**Date:** 2026-12-18  
**Ticket:** [MOS-2131](https://jira.granicus.com/browse/MOS-2131)  
**Approach:** Storybook-control-only (no committed default) — re-apply after revert  
**Effort baseline:** AI-augmented delivery — story points 2 (S)

## Context

- [#1049](https://github.com/simpleviewinc/sv-mosaic/pull/1049) merged the fix, then [#1050](https://github.com/simpleviewinc/sv-mosaic/pull/1050) reverted it so the change can be re-opened for human review.
- [#1051](https://github.com/simpleviewinc/sv-mosaic/pull/1051) was opened and closed without merge.
- This run re-applies the same Storybook secret-removal on current `develop` (post-revert tip `607fff521`).

## Decision / Spec

### Goal
Stop shipping a committed Google Maps / Google Cloud API key in sv-mosaic; Storybook map-backed stories accept a key only via control/args with empty default.

### Non-goals
- Rotating or revoking the key in Google Cloud (SA-157440)
- Changing runtime Mosaic library APIs that already take `googleMapsApiKey` as a prop
- Adding CI secrets for Storybook Maps smoke tests
- Product UI redesign beyond Storybook docs/controls

### Constraints (locked)
| Item | Value |
|------|--------|
| Harness | `security-remediation` (operator-confirmed); artifacts adapted to secret-removal |
| Target branch | `develop` |
| Branch | `feature/MOS-2131-remove-google-maps-api-key` |
| Known key literal | Must not remain in source or committed Storybook assets |
| Fail-closed | Empty/missing Storybook key must not fall back to any in-repo default |
| Exemplar | Mirror Address Playground `googleKey` argType pattern; remove `defaultGoogleKey` |

### Chosen approach
Remove all committed key literals from Storybook stories (MapCoordinates, Address, Form Playground/Profile/DrawerForm). Wire map-backed stories to a Storybook text control (or story arg) defaulting to empty string. Update MDX/docs to state that developers must supply their own key. Produce harness evidence: impact assessment, migration notes, and post-change repo grep as rescan evidence.

### Architecture / API / UI design
N/A — Storybook story/docs change only. Design tracks `not-applicable`.

### Security & compliance
- Remove committed credential material from *new* commits (history rewrite out of scope)
- Docs may use placeholder `YOUR_GOOGLE_MAPS_API_KEY` only — never a live key
- Linked: SA-151211 (closed), SA-157440 (rotate)

### Test strategy
- Repo-wide search: no `AIza…` committed key; no `defaultGoogleKey` holding a real key
- Unit tests keep mock `"test"` keys
- Storybook: empty control → maps do not load with committed fallback (manual)

### Harness artifact mapping
| Required artifact | Adaptation |
|-------------------|------------|
| `dependency_impact_assessment.md` | Secret-removal blast radius |
| `migration_notes.md` | Storybook local key control |
| `scanner_rescan_evidence` | Post-change `rg` under `packages/` |

### Implementation notes (this run)
- Worktree: `.worktrees/MOS-2131-remove-google-maps-api-key`
- Re-applied prior fix via cherry-pick onto post-revert `develop`
- Exemplar used: Address Playground empty `googleKey` control pattern
- Pattern: Storybook story/docs control wiring (no library API change)
