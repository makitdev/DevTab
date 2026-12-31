# Tasks

## 1. Search bangs and command palette

- [x] 1.1 Add pure `parseBang(input)` helper to `js/codec.js` and unit tests in `test/codec.test.mjs`; verify `npm test` passes
- [x] 1.2 Support `!` search bangs in `suggestions()` and add native `<dialog>` `openPalette()` wired to `Ctrl+K`/`Cmd+K` in `js/main.js` with `.palette` styles in `css/style.css`; verify with `node --check js/main.js`
- [x] 1.3 Update `README.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, and `package.json` for `v1.3.0`; verify `npm test && npm run validate` pass
