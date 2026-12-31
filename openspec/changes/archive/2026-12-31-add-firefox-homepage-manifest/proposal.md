# Proposal

## Why

In Firefox, DevTab loads on New Tab (`Ctrl+T`), but clicking the Home button (or pressing `Alt+Home`) opens `about:home` instead of DevTab ([Issue #8](https://github.com/makitdev/DevTab/issues/8)). Adding `chrome_settings_overrides.homepage: "newtab.html"` directly to `manifest.json` would break Google Chrome MV3 loading because Chrome rejects relative extension paths in `chrome_settings_overrides.homepage`, so DevTab needs a dedicated Firefox manifest while keeping `manifest.json` Chrome-compatible.

## What Changes

- Add `manifest.firefox.json` matching `manifest.json`'s MV3 identity, version, description, `homepage_url`, icons, and `chrome_url_overrides.newtab` (`newtab.html`), adding `"chrome_settings_overrides": { "homepage": "newtab.html" }` and omitting the Chromium-only `"favicon"` permission (`["storage", "topSites"]`).
- Update `scripts/validate-manifest.mjs` to validate `manifest.firefox.json` parity with `manifest.json`, verify `chrome_settings_overrides.homepage` points to an existing local file, check permissions against the known allowlist, and ensure `manifest.json` does not set a relative `chrome_settings_overrides.homepage`.
- Update `.github/workflows/release.yml` to build and upload `devtab-firefox-$GITHUB_REF_NAME.zip` (with `manifest.firefox.json` placed as `manifest.json`) alongside `devtab-$GITHUB_REF_NAME.zip`.
- Update `README.md` with Firefox installation instructions (using the Firefox release zip or `manifest.firefox.json`).
- Update `CHANGELOG.md` (and `gh-pages:changelog.html` via a separate PR).

## Capabilities

### New Capabilities

### Modified Capabilities

- `browser-integration`: Add a Firefox manifest homepage override requirement covering `manifest.firefox.json`, parity validation, and keeping `manifest.json` Chrome-compatible.
- `release-management`: Extend tagged release packaging to build and attach `devtab-firefox-$GITHUB_REF_NAME.zip` alongside `devtab-$GITHUB_REF_NAME.zip`.

## Impact

- Files: `manifest.firefox.json`, `scripts/validate-manifest.mjs`, `.github/workflows/release.yml`, `README.md`, `CHANGELOG.md` (and `gh-pages:changelog.html` on `gh-pages`)
- Specs: `openspec/specs/browser-integration/spec.md`, `openspec/specs/release-management/spec.md`
- Compatibility: Zero change to Chrome MV3 `manifest.json`; zero new dependencies or permissions
