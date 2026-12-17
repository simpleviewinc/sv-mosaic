# Pattern: list-view (DataView)

## When

Building or changing table/list experiences, filters, sorting, or bulk actions in Mosaic.

## Exemplar

See `examples/INDEX.md` → **List view (DataView)**  
Path: `packages/mosaic/src/components/DataView`

## Do

- Open the DataView package and mirror existing composition before inventing a new list shell
- Preserve keyboard and accessibility behaviors already covered by tests

## Do not

- Fork a one-off table that duplicates DataView responsibilities without team agreement
- Drop filter/sort/pagination affordances that the exemplar provides for the same use case
