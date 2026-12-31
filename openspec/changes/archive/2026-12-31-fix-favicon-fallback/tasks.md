# Tasks

## 1. Favicon fallback helper and UI integration

- [x] 1.1 Add pure `faviconFallbackUrl(url)` helper to `js/codec.js` allowing only non-local public `http(s)` origins (`<origin>/favicon.ico`) and rejecting invalid, non-`http(s)`, bare-hostname, loopback, private-network, link-local, and `.local` hosts; verify with `npm test`
- [x] 1.2 Add unit tests for `faviconFallbackUrl()` in `test/codec.test.mjs` covering public `http(s)` URLs, subpaths/ports, non-`http(s)` schemes, loopback/RFC1918/link-local/IPv6/bare/`.local` hosts, and malformed input; verify `npm test` passes
- [x] 1.3 Update `favicon(url, name)` in `js/ui.js` to try Chromium `/_favicon/` first when available, fall back once to `faviconFallbackUrl(url)` with `referrerPolicy="no-referrer"` and `decoding="async"`, and degrade to `.fav.fallback` initial badge on error or skipped host; verify via static review and a Node mock check of the state transitions

## 2. Documentation and changelog updates

- [x] 2.1 Update `README.md` and `SECURITY.md` to honestly document the direct `<origin>/favicon.ico` fallback (and no third-party favicon proxies or telemetry); verify references match the implemented network boundary
- [x] 2.2 Update `CHANGELOG.md` under `## [Unreleased]` with the Issue #7 favicon fallback fix; verify Keep a Changelog formatting

## 3. Verification

- [x] 3.1 Run `npm test`, `npm run validate`, and `openspec validate fix-favicon-fallback --strict`, confirming all pass with zero errors

## Workflow follow-up

- Sync delta specs to `openspec/specs/` and archive `fix-favicon-fallback`.
- Commit and merge the `fix/favicon-fallback` PR into `main`, and update `gh-pages:changelog.html` on a separate branch/PR.
- Close GitHub issue #7.
