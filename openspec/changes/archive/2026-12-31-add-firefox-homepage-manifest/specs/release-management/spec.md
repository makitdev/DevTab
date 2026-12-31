# Spec Delta

## MODIFIED Requirements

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
