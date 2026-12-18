# Migration notes — MOS-2131 (Storybook Google Maps API key)

**Ticket:** [MOS-2131](https://jira.granicus.com/browse/MOS-2131)  
**Date:** 2026-12-18 (re-delivery after #1050 revert)

## Who is affected

Developers running Storybook stories that use Map Coordinates or Address autocomplete (including Form Playground, Profile, and DrawerForm demos).

## What changed

- The previously committed Google Maps API key was removed from Storybook stories.
- Map-backed stories expose a **Google Maps API Key** / **Google API Key** Storybook control (or story arg) with an **empty default**.
- Library components still accept `inputSettings.googleMapsApiKey` as before — no published API break.

## What you need to do

1. Open the Storybook story for the map/address demo you need.
2. Paste your own Google Maps / Google Cloud API key into the Storybook control.
3. Do not commit a real key into this repository.

## Empty key behavior

With an empty or missing key, Maps features that require a key fail closed — they do not fall back to any in-repo default.
