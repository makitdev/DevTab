# Tasks

## 1. Multi-mode ambient effects

- [x] 1.1 Add `EFFECTS` and `effect: "off"` (with legacy `rain: true` -> `"matrix"` migration) to `js/store.js`; verify with `npm test`
- [x] 1.2 Upgrade `js/rain.js` with `setEffect(mode)` supporting `off`, `rain`, `matrix`, and `scanlines` plus full cleanup; add `body.scanlines::after` to `css/style.css`; verify with a quick Node module syntax check
- [x] 1.3 Wire `effect` select, `effect [mode]` command, `rain` toggle, and Help text in `js/main.js`; verify with `node --check js/main.js`
- [x] 1.4 Add unit tests in `test/store.test.mjs`, update `README.md`, and bump version to `1.2.0` across `manifest.json`, `manifest.firefox.json`, `package.json`, and `CHANGELOG.md`; verify `npm test && npm run validate` pass
