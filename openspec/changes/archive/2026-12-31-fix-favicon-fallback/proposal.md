# Proposal

## Why

On fresh Firefox installations (where Chromium's extension-only `/_favicon/` endpoint does not exist) and unvisited Chromium profiles, every shortcut favicon in DevTab fails to load and falls back to a single-letter monochrome badge ([Issue #7](https://github.com/makitdev/DevTab/issues/7)). Adding a direct `<origin>/favicon.ico` fallback lets site icons load automatically for reachable public hosts without routing saved bookmark domains through a third-party favicon proxy.

## What Changes

- Add a pure helper `faviconFallbackUrl(url)` in `js/codec.js` that returns `<origin>/favicon.ico` for public `http(s)` URLs and `null` for invalid, non-`http(s)`, loopback, private-network (RFC1918 / link-local / `.local`), or bare-hostname URLs.
- Update `favicon(url, name)` in `js/ui.js` to follow a three-step chain:
  1. Try Chromium's local cache (`chrome.runtime.getURL("/_favicon/?pageUrl=...&size=32")`) when available.
  2. On error or when `/_favicon/` is unavailable (such as Firefox), try `faviconFallbackUrl(url)` with `referrerPolicy = "no-referrer"`.
  3. On error, or when no remote fallback URL is permitted, render the `.fav.fallback` uppercase initial letter badge.
- Add unit tests for `faviconFallbackUrl()` in `test/codec.test.mjs`.
- **BREAKING (privacy boundary)**: Update `extension-security` and `browser-integration` specs plus `README.md` and `SECURITY.md` to document direct `<origin>/favicon.ico` requests alongside the existing user-configured loopback port checks. No third-party favicon proxy, analytics, or telemetry is introduced.
- Update `CHANGELOG.md` (and `gh-pages:changelog.html` separately on the `gh-pages` branch) with the fix.

## Capabilities

### New Capabilities

### Modified Capabilities

- `browser-integration`: Extend the favicon requirement so `favicon(url, name)` tries Chromium's `/_favicon/` cache first, then falls back to direct `<origin>/favicon.ico` for eligible public `http(s)` URLs with `referrerPolicy="no-referrer"`, before rendering the `.fav.fallback` letter badge.
- `extension-security`: Update the outbound network boundary requirement to explicitly permit direct `<origin>/favicon.ico` image loads for non-local `http(s)` links with `no-referrer`, with no third-party favicon proxy or telemetry.

## Impact

- Code: `js/codec.js`, `js/ui.js`
- Tests: `test/codec.test.mjs`
- Docs: `README.md`, `SECURITY.md`, `CHANGELOG.md` (and `changelog.html` on `gh-pages` via separate branch/PR)
- Specs: `openspec/specs/browser-integration/spec.md`, `openspec/specs/extension-security/spec.md`
- Permissions & dependencies: Unchanged (`storage`, `favicon`, `topSites`; zero `host_permissions`, zero runtime dependencies, zero build step)
