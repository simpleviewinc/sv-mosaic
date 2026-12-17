# sv-mosaic — Agent Instructions

## SDLC onboard

- **Delivery context:** `.granicus/sdlc/`
- **Onboard manifest:** `.granicus/sdlc/onboard-manifest.yaml`
- **Workflow config:** `.granicus/sdlc/workflow-config.yaml`
- **Primary app:** `mosaic` → `.granicus/sdlc/apps/mosaic/`
- **Canonical examples:** `.granicus/sdlc/apps/mosaic/examples/INDEX.md`
- **Pattern how-tos:** `.granicus/sdlc/apps/mosaic/docs/patterns/`
- **Enforcer rules:** `.cursor/rules/sdlc-*.mdc` (local Cursor summaries; this repo gitignores `.cursor/`)
- **AI Code Review:** `.granicus/ai-code-review/review_config.yml`

Read the mosaic app manifest before implementing library features.

### Mandatory rules

1. Read the relevant `.granicus/sdlc/apps/mosaic/rules/*.mdc` for the layer you touch
2. Open `.granicus/sdlc/apps/mosaic/examples/INDEX.md` and mirror the cited exemplar before inventing structure

This is non-negotiable. The `.cursor/rules/sdlc-*.mdc` enforcers remind you of constraints; the full `.granicus/sdlc/` rules contain the detail needed for correct implementation.

### Implementing changes (exemplar-first)

1. Identify the pattern (`list-view`, `crud`, `pagination`, `error-handling`, …)
2. Read `examples/INDEX.md` and open the cited exemplar
3. Mirror the exemplar skeleton; adapt props/API only after structure matches
4. Record `exemplar_used` and `pattern` in PR or agent handoff evidence

### Workflow run state

- Runtime state: `.granicus/sdlc-run/workflow/` (gitignored)
- Artifacts: `.granicus/sdlc/artifacts/`

### Tickets / SCM

- Jira: project **MOS**
- GitHub: `simpleviewinc/sv-mosaic` · default branch **develop**
