# Secret-removal impact assessment — MOS-2131

**Ticket:** [MOS-2131](https://jira.granicus.com/browse/MOS-2131)  
**Date:** 2026-12-18 (re-delivery after #1050 revert)  
**Harness artifact:** `dependency_impact_assessment.md` (adapted for committed API key removal)

## Finding

A Google Maps / Google Cloud browser API key was committed in Storybook stories under `packages/storybook`. Linked SA tickets: SA-151211 (closed), SA-157440 (rotate).

## Blast radius

| Area | Impact | Action |
|------|--------|--------|
| Storybook MapCoordinates stories | Hardcoded `googleMapsApiKey` in Playground + KitchenSink | Control with empty default |
| Storybook Address stories | `defaultGoogleKey` used as Playground/Single args default | Empty default; keep existing control |
| Form Playground / Profile / DrawerForm | Hardcoded key in address/map field defs | Story arg/control; empty default |
| Mosaic library (`packages/mosaic`) | Accepts `googleMapsApiKey` via `inputSettings` — no committed key | No API change |
| Unit tests | Use mock value `"test"` | Unchanged |
| Consumers of published `@simpleview/sv-mosaic` | Already pass their own keys at runtime | No breaking change |

## Non-impact

- No dependency version upgrades
- No production runtime default key in the library package
- History rewrite of old commits is out of scope

## Residual risk

Key may still be valid in Google Cloud until rotated (SA-157440). Removing from the repo stops further leakage via clone/fork of current `develop`.
