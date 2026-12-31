# Spec Delta

## ADDED Requirements

### Requirement: Firefox manifest homepage override
`manifest.firefox.json` SHALL mirror `manifest.json`'s `manifest_version`, `name`, `short_name`, `version`, `description`, `homepage_url`, `icons`, and `chrome_url_overrides.newtab` (`newtab.html`), declare `chrome_settings_overrides.homepage` as `"newtab.html"`, request only permissions from the allowlist (omitting Chromium-only `favicon`), and keep `manifest.json` free of relative `chrome_settings_overrides.homepage` paths so Chrome MV3 remains valid.

#### Scenario: Validating Firefox manifest parity
- **WHEN** `npm run validate` runs `scripts/validate-manifest.mjs`
- **THEN** the script validates `manifest.firefox.json` matches `manifest.json` metadata/version/icons/`newtab`, confirms `chrome_settings_overrides.homepage` references an existing file, and exits `0`

#### Scenario: Rejecting relative homepage in Chrome manifest
- **WHEN** `manifest.json` sets `chrome_settings_overrides.homepage` to a relative path such as `"newtab.html"`
- **THEN** `scripts/validate-manifest.mjs` reports a Chrome MV3 compatibility error and exits with code `1`

#### Scenario: Catching Firefox manifest drift
- **WHEN** `manifest.firefox.json` diverges from `manifest.json` on `version`, `homepage_url`, `name`, `description`, `icons`, or `chrome_url_overrides.newtab`
- **THEN** `scripts/validate-manifest.mjs` logs specific errors and exits with code `1`
