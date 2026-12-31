# browser-integration Specification

## Purpose

Defines DevTab's Chrome Extension Manifest V3 contract, browser API integration boundaries (`chrome.storage.local`, `chrome.topSites`, `chrome.runtime.getURL`), favicon fallback behavior, and automated manifest validation script (`scripts/validate-manifest.mjs`).

## Requirements

### Requirement: Manifest V3 identity and file references
`manifest.json` SHALL define `manifest_version: 3`, `name`, `short_name`, `version` (`MAJOR.MINOR.PATCH`), `description` (≤ 132 characters; currently 125), `homepage_url` matching `package.json` `homepage`, `chrome_url_overrides.newtab` (`newtab.html`), and existing PNG icons (`16`, `32`, `48`, `128`).

#### Scenario: Running manifest validation
- **WHEN** `npm run validate` runs `scripts/validate-manifest.mjs`
- **THEN** the script exits `0` when JSON parses, versions/homepage match `package.json`, referenced files exist, description ≤ 132 chars, and permissions are an array

#### Scenario: Catching version or missing file drift
- **WHEN** `manifest.json` version diverges from `package.json` or references a missing icon/page
- **THEN** `scripts/validate-manifest.mjs` logs specific errors and exits with code `1`

### Requirement: On-demand topSites import integration
`importTop()` in `js/main.js` SHALL be the sole consumer of `chrome.topSites.get()`, execute only when the user invokes the `top` command, guard gracefully when `chrome?.topSites?.get` is unavailable, validate each site URL with `normalizeUrl()`, deduplicate against existing links (stripping trailing `/`), truncate titles to 60 chars, and append new links to the `most visited` group.

#### Scenario: Importing most-visited sites
- **WHEN** the user runs `top` in Chrome
- **THEN** unique `http(s)` top sites are added to `most visited` and a toast reports the count added (or `nothing new to add`)

#### Scenario: API unavailable in browser context
- **WHEN** `chrome?.topSites?.get` is undefined
- **THEN** a toast displays `top sites not available in this browser` without throwing

### Requirement: Local favicon cache integration with fallback
`favicon(url, name)` in `js/ui.js` SHALL try Chrome's local favicon endpoint via `chrome.runtime.getURL("/_favicon/?pageUrl=...&size=32")` first when available, fall back on error or unavailability to direct `<origin>/favicon.ico` (computed by `faviconFallbackUrl(url)` for non-local `http(s)` URLs with `referrerPolicy="no-referrer"`), and render a single uppercase initial badge (`.fav.fallback`, or `?` when empty) when no icon can load.

#### Scenario: Favicon error or non-extension environment
- **WHEN** `chrome.runtime.getURL` is unavailable or the `<img>` fires an `error` event and no eligible origin favicon loads
- **THEN** `.fav.fallback` renders the link's uppercase first letter with zero broken image icons

#### Scenario: Chromium local cache hit
- **WHEN** `chrome.runtime.getURL` is available and `/_favicon/` loads successfully
- **THEN** the cached icon renders with zero outbound network requests

#### Scenario: Fallback to origin favicon when local cache is unavailable or fails
- **WHEN** `chrome.runtime.getURL` is unavailable (e.g., Firefox) or the `/_favicon/` image fires an `error` event for a public `http(s)` link
- **THEN** `favicon()` attempts `<origin>/favicon.ico` with `referrerPolicy="no-referrer"`

#### Scenario: Skipping remote fallback for local or private hosts
- **WHEN** the link URL targets a loopback, RFC1918 private, link-local, or `.local` host, or uses a non-`http(s)` scheme
- **THEN** `faviconFallbackUrl()` returns `null` and no direct `/favicon.ico` request is attempted

#### Scenario: Final fallback to letter badge
- **WHEN** both `/_favicon/` and `<origin>/favicon.ico` are unavailable or fire an `error` event
- **THEN** `.fav.fallback` renders the link's uppercase first letter with zero broken image icons

### Requirement: Clipboard integration with error toast
`copyText(text, what = "copied")` in `js/ui.js` SHALL use `navigator.clipboard.writeText()` and catch permission/focus rejections by displaying `copy failed: clipboard access was blocked`.

#### Scenario: Clipboard write failure
- **WHEN** `navigator.clipboard.writeText()` rejects
- **THEN** no unhandled rejection occurs and a toast notifies the user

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

## Dependencies & Testing Notes

- **Dependencies:** `manifest.json`, `package.json`, `scripts/validate-manifest.mjs`, `js/main.js`, `js/store.js`, `js/ui.js`, Chrome MV3 APIs.
- **Current test coverage:** `scripts/validate-manifest.mjs` runs in CI via `npm run validate`. `importTop()`, `favicon()`, and `copyText()` have no automated unit/mock tests yet.
- **Known note:** DevTab targets Chrome/Chromium (MV3). Firefox/Safari compatibility is not verified or configured.
