---
title: "sv-mosaic — Repository Overview"
type: reference
---

# sv-mosaic

Mosaic is a React + MUI UI component library for admin interfaces. Published as `@simpleview/sv-mosaic`.

## Package layout

| Package | Path | Role |
|---------|------|------|
| `@simpleview/sv-mosaic` | `packages/mosaic` | **Primary app** — published component library |
| `@simpleview/sv-mosaic-storybook` | `packages/storybook` | Storybook docs (supporting) |
| `@simpleview/sv-mosaic-consumer-tests` | `packages/consumer-tests` | Export / types smoke tests |
| `@simpleview/sv-mosaic-e2e` | `packages/e2e` | Playwright e2e tests |

## Delivery context

- SDLC config: `.granicus/sdlc/`
- Tickets: Jira project **MOS**
- SCM: GitHub `simpleviewinc/sv-mosaic` (default branch `develop`)
- CI: `.github/workflows/ci.yml` + AI Code Review workflows

## Shared libraries

None extracted as `rules/shared/` — patterns live under `apps/mosaic/`.
