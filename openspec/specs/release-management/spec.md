# release-management Specification

## Purpose

Defines DevTab's CI verification, semantic versioning, GitHub Release zip packaging, GitHub Packages publishing workflows, and repository governance templates verified in `.github/`, `package.json`, and `CHANGELOG.md`.

## Requirements

### Requirement: Continuous integration checks
`.github/workflows/ci.yml` SHALL run on `push` to `main`, `pull_request`, and `workflow_dispatch` using `ubuntu-latest`, Node 24 (`actions/checkout@v7`, `actions/setup-node@v7`, `package-manager-cache: false`), minimal `contents: read` permissions, concurrency cancellation per ref, executing `npm test` and `npm run validate`.

#### Scenario: Running CI checks locally
- **WHEN** a contributor executes `npm test && npm run validate` on Node 18+ (CI uses Node 24)
- **THEN** all 20 unit tests (`test/codec.test.mjs`: 14, `test/store.test.mjs`: 6) pass and `scripts/validate-manifest.mjs` prints `manifest.json is valid (DevTab 1.0.0)`

### Requirement: Tagged release packaging and GitHub Release creation
`.github/workflows/release.yml` SHALL trigger on `v*` tag pushes, verify `v<manifest.json.version>` equals `$GITHUB_REF_NAME`, run `npm test` and `npm run validate`, build `devtab-$GITHUB_REF_NAME.zip` (Chrome `manifest.json`) and `devtab-firefox-$GITHUB_REF_NAME.zip` (`manifest.firefox.json` as `manifest.json`) from runtime assets only, and upload both zips to the matching GitHub Release.

#### Scenario: Tag mismatch rejection
- **WHEN** a pushed tag `v1.1.0` does not match `manifest.json`'s `version` (`1.0.0`)
- **THEN** the workflow fails before building or publishing any artifact

#### Scenario: Clean extension package contents
- **WHEN** `devtab-vX.Y.Z.zip` is built by `release.yml`
- **THEN** it excludes `test/`, `scripts/`, `.github/`, `openspec/`, `devtab.gif`, and `package.json`

#### Scenario: Firefox release archive packaging
- **WHEN** `devtab-firefox-vX.Y.Z.zip` is built by `release.yml`
- **THEN** it contains `manifest.firefox.json` as `manifest.json` plus `newtab.html`, `LICENSE`, `README.md`, `css/`, `js/`, and `icons/`, and is uploaded alongside `devtab-vX.Y.Z.zip`

### Requirement: Idempotent GitHub Packages publishing
Both `.github/workflows/release.yml` and `.github/workflows/publish-package.yml` (`release: published` and `workflow_dispatch`) SHALL publish `@makitdev/devtab` to `https://npm.pkg.github.com` only if `npm view "<name>@<version>" version` returns `404` / `E404`, skipping cleanly when the version is already published.

#### Scenario: Re-running publish for an existing version
- **WHEN** `publish-package.yml` triggers after `release.yml` has already published `@makitdev/devtab@1.0.0`
- **THEN** `npm view` succeeds and publishing is skipped without failing the workflow

### Requirement: Version, changelog, and governance consistency
`package.json` and `manifest.json` SHALL match on `version` and `homepage`/`homepage_url`, `CHANGELOG.md` SHALL follow Keep a Changelog and SemVer, `package.json` `files` SHALL mirror the runtime zip contents, and `.github/` templates plus root policy docs SHALL govern contributions.

#### Scenario: Package files parity
- **WHEN** comparing `package.json` `files` with `release.yml`'s `dist/` copy list
- **THEN** both include the same runtime files (`manifest.json`, `newtab.html`, `css`, `js`, `icons`, `README.md`, `LICENSE`) and version/homepage match `1.0.0` / `https://makitdev.github.io/DevTab/`

## Dependencies & Testing Notes

- **Dependencies:** `.github/workflows/ci.yml`, `.github/workflows/release.yml`, `.github/workflows/publish-package.yml`, `package.json`, `manifest.json`, `scripts/validate-manifest.mjs`, `CHANGELOG.md`, `LICENSE`.
- **Observed tags:** `v1.0.0` (matching `manifest.json` and `package.json` `1.0.0`). Note: `devtab-v1.0.0.zip` exists locally untracked and is ignored by `.gitignore` (`*.zip`).
- **Known documentation & workflow gaps:**
  - `README.md` and `CONTRIBUTING.md` state `npm test` covers only `js/codec.js`, omitting `test/store.test.mjs`.
  - `release.yml` and `publish-package.yml` both publish to GitHub Packages; relying on `npm view` prevents failure, though consolidating to a single owner would reduce duplication.
  - `package.json` specifies `"engines": { "node": ">=18" }` while CI uses Node `24`.
  - Release workflow does not verify `zip` contents programmatically after archiving.
