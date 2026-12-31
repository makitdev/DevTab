# Proposal

## Why

Users want an atmospheric sci-fi ambient background option beyond rain or static scanlines — glowing emerald and gold branching timeline strands with a subtle entrance surge and drifting sparks — while preserving readability, offline operation, and zero dependencies ([Issue #12](https://github.com/makitdev/DevTab/issues/12)).

## What Changes

- Add `"timeline"` to `EFFECTS` in `js/store.js` (selectable via Settings, `effect timeline`, and the `Ctrl+K` command palette).
- Implement `drawTimeline(ts)` in `js/rain.js` using 8 layered sine-wave ribbons in emerald (`#00FF9D`) and temporal gold (`#FFD700`) with `shadowBlur`, `globalCompositeOperation = "lighter"`, branching phase shifts, temporal spark particles, and a 1.2 s entrance surge settling to a low-opacity ambient idle state.
- Add `"timeline"` coverage to `test/store.test.mjs`.
- Bump version to `1.4.0` across `manifest.json`, `manifest.firefox.json`, `package.json`, `README.md`, and `CHANGELOG.md`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `themes-customization`: Extend the background effect requirement to include the `timeline` (Multiverse Strands) canvas mode.

## Impact

- Code: `js/store.js`, `js/rain.js`
- Tests: `test/store.test.mjs`
- Docs & release metadata: `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, `package.json`
- Specs: `openspec/specs/themes-customization/spec.md`
