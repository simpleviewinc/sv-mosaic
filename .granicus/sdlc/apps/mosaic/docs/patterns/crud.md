# Pattern: crud (Form)

## When

Building or changing forms, field wrappers, drawers/modals that edit records, or validation UX.

## Exemplar

See `examples/INDEX.md` → **Form**  
Path: `packages/mosaic/src/components/Form`

## Do

- Prefer existing `Form` / `FormField*` components and controlled-input patterns
- Keep error presentation consistent with the Form exemplar

## Do not

- Invent parallel form state libraries for core Mosaic fields without an ADR / team decision
