# Proposal

## Why

Developers want quick `!` bang prefixes (`!gh`, `!mdn`, `!so`, `!npm`) and a keyboard command palette (`Ctrl+K` / `Cmd+K`) to fuzzy-filter bookmarks, themes, ambient effects, and commands without reaching for the mouse ([Issue #11](https://github.com/makitdev/DevTab/issues/11)).

## What Changes

- Add pure helper `parseBang(input)` to `js/codec.js` with unit tests in `test/codec.test.mjs`.
- Support `!` bang prefixes in `suggestions()` in `js/main.js` for all configured search engines (`!gh`, `!mdn`, `!so`, `!npm`, `!g`, `!yt`, `!shodan`, `!edb`) while preserving existing bare prefixes (`gh`, `mdn`, etc.).
- Add a zero-dependency native `<dialog>` command palette (`openPalette()`) triggered by `Ctrl+K` / `Cmd+K` to fuzzy-filter saved links, built-in themes, ambient effects, density toggle, and workspace/app commands with `ArrowDown`/`ArrowUp`, `Enter`, and `Escape`. `/` continues to focus `#cmd`.
- Add `.palette` modal styles in `css/style.css`.
- Bump version to `1.3.0` across `manifest.json`, `manifest.firefox.json`, `package.json`, `README.md`, and `CHANGELOG.md`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `navigation-shortcuts`: Support optional leading `!` bang syntax for site search shortcuts.
- `core-application`: Route `Ctrl+K`/`Cmd+K` to the keyboard command palette while `/` focuses `#cmd`.

## Impact

- Code: `js/codec.js`, `js/main.js`, `css/style.css`
- Tests: `test/codec.test.mjs`
- Docs & release metadata: `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, `package.json`
- Specs: `openspec/specs/navigation-shortcuts/spec.md`, `openspec/specs/core-application/spec.md`
