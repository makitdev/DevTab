# Proposal

## Why

DevTab currently only offers a binary `rain` boolean that renders falling monospace glyphs ([Issue #10](https://github.com/makitdev/DevTab/issues/10)). Users want a selector with subtle ambient modes (`off`, `rain`, `matrix`, `scanlines`) that remain disabled by default, respect `prefers-reduced-motion`, and pause when the tab is hidden.

## What Changes

- Add `EFFECTS = ["off", "rain", "matrix", "scanlines"]` and `effect: "off"` to `js/store.js`, migrating legacy `settings.rain: true` to `effect: "matrix"` in `loadState()` and `sanitizeImport()`.
- Upgrade `js/rain.js` to support `setEffect(mode)` for `off`, `rain` (subtle falling streaks), `matrix` (theme-accented glyphs), and `scanlines` (pure CSS overlay without a canvas animation loop), keeping `setRain()` as a wrapper for compatibility.
- Add `body.scanlines::after` pure CSS overlay in `css/style.css`.
- Update `js/main.js` Settings dialog (`background effect` select), `effect [mode]` command, `rain` toggle shortcut, and Help dialog.
- Add unit tests in `test/store.test.mjs` covering `EFFECTS`, valid selection, invalid fallback, and legacy `rain: true` migration.
- Bump version to `1.2.0` across `manifest.json`, `manifest.firefox.json`, `package.json`, `README.md`, and `CHANGELOG.md`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `themes-customization`: Extend the background effect requirement to support `off`, `rain`, `matrix`, and `scanlines` modes with legacy `rain` compatibility and resource cleanup.

## Impact

- Code: `js/store.js`, `js/rain.js`, `css/style.css`, `js/main.js`
- Tests: `test/store.test.mjs`
- Docs & release metadata: `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, `package.json`
- Specs: `openspec/specs/themes-customization/spec.md`
