---
status: draft
author: sdlc-workflow-agent
depends:
  - none
---

# Plan: Remove Google Maps API key from sv-mosaic

**Date:** 2026-12-17  
**Ticket:** [MOS-2131](https://jira.granicus.com/browse/MOS-2131)  
**Approach:** Storybook-control-only (no committed default)  
**Effort baseline:** AI-augmented delivery (`sdlc-scope-estimation`) — story points 2 (S)

## Decision / Spec

### Goal
Stop shipping a committed Google Maps / Google Cloud API key in sv-mosaic; Storybook map-backed stories accept a key only via control/args with empty default.

### Non-goals
- Rotating or revoking the key in Google Cloud (tracked separately as SA-157440)
- Changing runtime Mosaic library APIs that already take `googleMapsApiKey` as a prop
- Adding CI secrets for Storybook Maps smoke tests
- Product UI redesign beyond Storybook docs/controls

### Constraints (locked)
| Item | Value |
|------|--------|
| Harness | `security-remediation` (operator-confirmed); dependency-upgrade artifacts adapted to secret-removal |
| Target branch | `develop` |
| Branch | `feature/MOS-2131-remove-google-maps-api-key` |
| Known key literal | Must not remain in source or committed Storybook assets |
| Fail-closed | Empty/missing Storybook key must not fall back to any in-repo default |
| Exemplar | Mirror Address Playground `googleKey` argType pattern; remove `defaultGoogleKey` |

### Chosen approach
Remove all committed key literals from Storybook stories (MapCoordinates, Address, Form Playground/Profile/DrawerForm). Wire map-backed stories to a Storybook text control (or story arg) defaulting to empty string. Update MDX/docs to state that developers must supply their own key. Produce harness evidence: impact assessment, migration notes, and post-change repo grep as rescan evidence.

### Architecture
N/A — single-package Storybook story/docs change; no service topology change.

### Database / data model
N/A — no data changes.

### API design
N/A — no public API changes; components already accept `googleMapsApiKey` via `inputSettings`.

### UI / interaction design
N/A — no Mosaic product UI redesign. Storybook-only: text control for API key + documentation callouts. Design phase tracks recorded `not-applicable`.

### Security & compliance
- Remove committed credential material from git history of *new* commits (history rewrite out of scope)
- Do not log or embed the key in docs examples as a real key (use empty or clearly fake placeholders like `YOUR_GOOGLE_MAPS_API_KEY` only in docs tables if needed — never a live key)
- Linked: SA-151211 (closed), SA-157440 (rotate)

### Test strategy
- Repo-wide search assertion (manual/script): no `AIza…` committed key; no `defaultGoogleKey` holding a real key
- Unit tests already use `"test"` mock keys — keep mocks; do not introduce real keys
- Storybook: empty control → maps do not load with committed fallback (manual check)
- No new a11y surface in product UI

### Key interfaces / schemas
```yaml
storybook_control:
  name: googleMapsApiKey # or googleKey (Address existing)
  type: string
  default: ""   # REQUIRED empty — never a committed real key
inputSettings.googleMapsApiKey: string | undefined  # unchanged library contract
```

### Upstream artifacts
- Brainstorm: confirmed in-session from ticket AC + operator (remove key; Storybook control; no Security AC)
- Design anchors: Storybook control + docs only
- PRD / ADR: none — plan-only sufficient

### Harness artifact mapping (security-remediation)
| Required artifact | Adaptation for this ticket |
|-------------------|----------------------------|
| `dependency_impact_assessment.md` | Secret-removal impact: files/consumers that embedded the key |
| `migration_notes.md` | Storybook: set Google API Key control locally; no lib API break |
| `scanner_rescan_evidence` | Post-change `rg` / search proof key literal is gone |

## Current state (anchor)

Committed key `AIzaSyArV4f-KFF86Zn9VWAu9wS4hHlG1TXxqac` appears in:
- `packages/storybook/stories/components/Field/FormFieldMapCoordinates/MapCoordinates.stories.tsx`
- `packages/storybook/stories/components/Field/FormFieldAddress/Address.stories.tsx` (`defaultGoogleKey`)
- `packages/storybook/stories/components/Form/Playground.stories.tsx`
- `packages/storybook/stories/components/Form/Profile.stories.tsx`
- `packages/storybook/stories/components/Form/DrawerForm.stories.tsx`

Address already exposes a `googleKey` control but defaults to the real key. MapCoordinates hardcodes the key in `inputSettings` without a control. Form stories hardcode keys in field defs.

## Tasks

- [x] TASK-001: Write secret-removal impact assessment | verify: file exists under artifacts/MOS-2131/security/ | risk: miss a consumer path | effort: S
- [x] TASK-002: Remove key + add empty-default Storybook controls (MapCoordinates, Address, Form stories) | verify: `rg 'AIzaSyArV4f' packages` empty; stories compile | risk: KitchenSink needs shared arg wiring | effort: M
- [x] TASK-003: Update Storybook MDX/docs for MapCoordinates + Address (must provide own key) | verify: docs text present; no real key in MDX | risk: low | effort: S
- [x] TASK-004: Write migration_notes.md + scanner_rescan_evidence (grep output) | verify: harness required_artifacts paths non-null | risk: low | effort: S
- [x] TASK-005: Verify unit tests still pass (MapCoordinates mocks unchanged) | verify: targeted vitest/npm test for MapCoordinates | risk: flaky maps mocks | effort: S

## Self-review
- [x] Every AC maps to a task (1→002/004, 2→002, 3→003, 4→002)
- [x] No XL tasks
- [x] Security constraints locked
- [x] Design N/A recorded intentionally
