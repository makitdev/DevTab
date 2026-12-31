# Proposal

## Why

Developers want DevTab to match popular editor color schemes without editing CSS or installing extensions ([Issue #9](https://github.com/makitdev/DevTab/issues/9)). DevTab already includes `github`, `matrix`, `dracula`, `nord`, `amber`, and `cyber`, so adding `tokyonight`, `catppuccin`, and `gruvbox` completes the requested set of developer themes.

## What Changes

- Add `tokyonight`, `catppuccin`, and `gruvbox` to `THEMES` in `js/store.js`.
- Define CSS custom property palettes for `[data-theme="tokyonight"]`, `[data-theme="catppuccin"]`, and `[data-theme="gruvbox"]` in `css/style.css`.
- Add unit tests in `test/store.test.mjs` verifying all nine themes are exported and accepted by `sanitizeImport()`.
- Update `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, and `package.json` for `v1.1.0`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `themes-customization`: Extend built-in themes from six to nine by adding `tokyonight`, `catppuccin`, and `gruvbox`.

## Impact

- Code: `js/store.js`, `css/style.css`
- Tests: `test/store.test.mjs`
- Docs & release metadata: `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, `package.json`
- Specs: `openspec/specs/themes-customization/spec.md`
