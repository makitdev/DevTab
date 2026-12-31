# Design

## Context

See [proposal.md](proposal.md). DevTab uses a single `manifest.json` for Chrome MV3 and a zero-build vanilla JS layout (`newtab.html`, `css/`, `js/`, `icons/`). Issue #8 asks for `chrome_settings_overrides.homepage` so Firefox's Home button opens DevTab.

Two constraints shape the solution:
- DevTab's extension page is `newtab.html` (not `index.html`).
- Google Chrome MV3 rejects relative paths in `chrome_settings_overrides.homepage`, whereas Firefox WebExtensions MV3 accepts `"homepage": "newtab.html"`.

## Goals / Non-Goals

**Goals:**
- Support Firefox Home button / `Alt+Home` override opening `newtab.html`.
- Keep `manifest.json` 100% Chrome MV3 compatible.
- Prevent manifest drift automatically via `scripts/validate-manifest.mjs`.
- Ship a ready-to-load `devtab-firefox-$GITHUB_REF_NAME.zip` on every tagged release.

**Non-Goals:**
- Adding a build pipeline or bundler.
- Changing Chrome's `manifest.json` permissions or homepage behavior.
- Adding a synthetic `browser_specific_settings.gecko.id` before an AMO ID is chosen.

## Decisions

1. **Dedicated `manifest.firefox.json` instead of modifying `manifest.json`**
   - *Why:* Chrome MV3 rejects relative extension paths in `chrome_settings_overrides.homepage`. A dedicated Firefox manifest keeps Chrome intact while giving Firefox full Home-button support with `newtab.html`.
   - *Permissions:* `["storage", "topSites"]` (omits Chromium-only `"favicon"` so Firefox avoids unknown-permission warnings; `favicon()` already falls back directly to `<origin>/favicon.ico` per #7).

2. **Automated parity and compatibility checks in `scripts/validate-manifest.mjs`**
   - Validate `manifest.firefox.json` exists, parses as valid JSON, sets `manifest_version: 3`, matches `manifest.json` on `name`, `short_name`, `version`, `description`, `homepage_url`, `icons`, and `chrome_url_overrides.newtab`, sets `chrome_settings_overrides.homepage` to an existing file, and uses only allowed permissions.
   - Fail if `manifest.json` sets `chrome_settings_overrides.homepage` to a non-`http(s)://` value, guarding Chrome MV3 compatibility.

3. **Dual zip artifacts in `.github/workflows/release.yml`**
   - Keep `devtab-$GITHUB_REF_NAME.zip` unchanged for Chrome and build `devtab-firefox-$GITHUB_REF_NAME.zip` with `manifest.firefox.json` copied to `dist-firefox/manifest.json`.
   - Upload both assets when creating or updating a GitHub Release.

## Risks / Trade-offs

- **Unpacked Firefox loads from repo root still read `manifest.json`** -> Document clearly in `README.md` that Firefox users should load `devtab-firefox-vX.Y.Z.zip` or copy `manifest.firefox.json` over `manifest.json` locally.
- **No `gecko.id` in `manifest.firefox.json`** -> Fine for temporary unpacked loading and keeps us from hardcoding an unconfirmed AMO ID; can be added later when publishing to AMO.
