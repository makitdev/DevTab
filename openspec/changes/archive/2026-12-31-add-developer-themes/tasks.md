# Tasks

## 1. Developer themes

- [x] 1.1 Add `tokyonight`, `catppuccin`, and `gruvbox` to `THEMES` in `js/store.js` and define their CSS custom property blocks in `css/style.css`; verify with `npm test`
- [x] 1.2 Add unit tests in `test/store.test.mjs` verifying `THEMES` contains all nine themes and `sanitizeImport()` accepts the new theme names; verify `npm test` passes
- [x] 1.3 Update `README.md` theme list, bump version to `1.1.0` in `manifest.json`, `manifest.firefox.json`, `package.json`, `README.md`, and `CHANGELOG.md`; verify `npm test && npm run validate` pass
