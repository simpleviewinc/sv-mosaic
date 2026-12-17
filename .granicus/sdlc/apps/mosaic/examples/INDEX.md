# Canonical examples — Mosaic UI Library

Reference these paths when implementing new features. **Open the cited file/directory and mirror its structure** before writing new components or tests. Do not duplicate code here.

| Pattern | Path | Notes |
|---------|------|-------|
| List view (DataView) | `packages/mosaic/src/components/DataView` | Primary list/table composition |
| Form | `packages/mosaic/src/components/Form` | Form shell + field patterns |
| Pagination (via DataView) | `packages/mosaic/src/components/DataView` | Prefer DataView paging over ad hoc pagers |
| Error handling (Form) | `packages/mosaic/src/components/Form` | Validation / error presentation |
| Unit test (DataView) | `packages/mosaic/src/__tests__/components/DataView` | Vitest + Testing Library |
| E2E config | `packages/e2e/playwright.config.ts` | Playwright (sibling package) |
| E2E pages | `packages/e2e/pages` | Page objects / fixtures |
