# Pattern: error-handling

## When

Validation, submit failures, or user-visible error states in forms/components.

## Exemplar

See `examples/INDEX.md` → **Error handling (Form)**  
Path: `packages/mosaic/src/components/Form`

## Do

- Surface field- and form-level errors consistently with Form patterns
- Keep console noise out of published library paths unless intentional for diagnostics

## Do not

- Swallow errors silently in interactive controls
