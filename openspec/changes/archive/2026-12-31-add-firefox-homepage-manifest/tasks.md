# Tasks

## 1. Firefox manifest and validation

- [x] 1.1 Add `manifest.firefox.json` mirroring `manifest.json` metadata/version/icons/`newtab.html` with `"chrome_settings_overrides": { "homepage": "newtab.html" }` and `permissions: ["storage", "topSites"]`; verify JSON parses cleanly
- [x] 1.2 Extend `scripts/validate-manifest.mjs` to validate `manifest.firefox.json` parity, `chrome_settings_overrides.homepage` file existence, permission allowlist, and reject relative `chrome_settings_overrides.homepage` in `manifest.json`; verify with `npm run validate`

## 2. Release workflow and documentation

- [x] 2.1 Update `.github/workflows/release.yml` to build and upload `devtab-firefox-$GITHUB_REF_NAME.zip` (using `manifest.firefox.json` as `manifest.json`) alongside `devtab-$GITHUB_REF_NAME.zip`; verify YAML syntax and copy lists
- [x] 2.2 Update `README.md` with Firefox Home-button installation notes (`devtab-firefox-*.zip` / `manifest.firefox.json`) and update `CHANGELOG.md` under `## [Unreleased]` with the Issue #8 fix; verify Keep a Changelog formatting

## 3. Verification

- [x] 3.1 Run `npm test`, `npm run validate`, and `openspec validate add-firefox-homepage-manifest --strict`, plus a negative validation check confirming drift/Chrome-relative-homepage are caught

## Workflow follow-up

- Archive `add-firefox-homepage-manifest` after syncing delta specs into `openspec/specs/`.
- Commit, open PRs for `main` and `gh-pages:changelog.html`, merge once approved (keeping all branches intact), and verify Issue #8 closes.
