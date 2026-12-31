# extension-security Specification

## Purpose

Defines DevTab's security boundaries, Manifest V3 posture, XSS prevention, URL scheme allowlisting, cryptographic/decoding caveats, zero-telemetry guarantees, supply-chain constraints, and vulnerability reporting policy verified across `manifest.json`, `js/*.js`, and `SECURITY.md`.

## Requirements

### Requirement: Least-privilege Manifest V3 permissions and CSP
`manifest.json` SHALL declare `manifest_version: 3`, request only the three permissions `storage`, `favicon`, and `topSites`, declare zero `host_permissions` or `content_scripts`, and rely on Chrome's Manifest V3 default extension CSP (no `'unsafe-eval'`, no remote scripts).

#### Scenario: Auditing manifest permissions
- **WHEN** `scripts/validate-manifest.mjs` inspects `manifest.json`
- **THEN** any permission outside `storage`, `favicon`, or `topSites` triggers a warning requiring README and SECURITY updates

### Requirement: Safe DOM rendering and zero dynamic code execution
All extension modules (`js/*.js`) SHALL render user-supplied and decoded content exclusively via `textContent` / DOM helper `h()` in `js/ui.js` and MUST NOT use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, or `new Function`.

#### Scenario: Rendering untrusted payloads as text
- **WHEN** a link name, note, snippet, target, JWT payload, or decoded HTML entity contains `<script>alert(1)</script>`
- **THEN** the literal text is displayed safely with zero HTML parsing or script execution

#### Scenario: Static sink audit
- **WHEN** scanning `js/*.js` and `newtab.html` for unsafe DOM/code sinks
- **THEN** zero occurrences of `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, or `new Function` exist

### Requirement: Strict http(s) URL scheme allowlisting
`normalizeUrl(input)` SHALL accept only `http:` and `https:` URLs after parsing with `new URL()`, reject `javascript:`, `data:`, `vbscript:`, `file:`, `blob:`, `ftp:`, and empty/malformed URLs, default bare loopback hosts (`localhost`, `127.x.x.x`, `0.0.0.0`, `[::1]`) to `http://`, and default other bare hosts to `https://`.

#### Scenario: Blocking dangerous URL schemes
- **WHEN** `normalizeUrl()` receives `javascript:alert(1)`, `data:text/html,hi`, `vbscript:x`, `file:///etc/passwd`, `blob:https://x`, or `ftp://example.com`
- **THEN** it throws `Error("only http(s) links are allowed")`

### Requirement: Zero external telemetry and clear network boundary
The extension MUST NOT transmit local user data to external analytics or third-party favicon proxies, or load remote scripts. Any outbound connection SHALL be limited to user-triggered navigation (`window.open(..., "_blank", "noopener")` / `window.location.assign`), user-configured loopback checks (`http://localhost:<port>/`, `mode: "no-cors"`), and direct `<origin>/favicon.ico` image fallbacks (`referrerPolicy="no-referrer"`) for non-local `http(s)` links.

#### Scenario: Inspecting extension fetch calls
- **WHEN** auditing `js/*.js` for `fetch`, `XMLHttpRequest`, or `WebSocket`
- **THEN** the only programmatic network call is `ping()` in `js/workspace.js` targeting `http://localhost:${port}/`

#### Scenario: Restricting favicon image fallback boundary
- **WHEN** `favicon()` falls back to a remote image request
- **THEN** it requests only `<origin>/favicon.ico` for non-local `http(s)` hosts with `referrerPolicy="no-referrer"` and never contacts a third-party favicon proxy

### Requirement: Honest cryptographic and JWT boundaries
DevTab MUST clearly state that `jwtDecode()` performs decoding only and never verifies signatures, claims, or trust, MUST treat `MD5` and `SHA-1` strictly as non-cryptographic checksum/learning utilities, and SHALL use `crypto.getRandomValues` with rejection sampling for random string generation.

#### Scenario: JWT warning visibility
- **WHEN** any JWT is decoded in the workspace
- **THEN** the UI displays `decoded only. The signature is not verified.`

### Requirement: Supply-chain hygiene and vulnerability reporting
The extension SHALL maintain zero runtime npm dependencies and zero build pipeline; `SECURITY.md` SHALL direct vulnerability reports to GitHub private vulnerability reporting (never public issues) and exclude profile-local readability of `chrome.storage.local` as an expected local-only boundary.

#### Scenario: Blank issue disabled
- **WHEN** a user opens a new issue via `.github/ISSUE_TEMPLATE/config.yml`
- **THEN** blank issues are disabled and security reports route to GitHub Security Advisories

## Dependencies & Testing Notes

- **Dependencies:** `manifest.json`, `js/ui.js`, `js/codec.js`, `js/store.js`, `js/main.js`, `js/workspace.js`, `scripts/validate-manifest.mjs`, `SECURITY.md`.
- **Current test coverage:** `normalizeUrl()` and `sanitizeImport()` URL filtering are unit tested in `test/codec.test.mjs` and `test/store.test.mjs`; manifest permission allowlist is checked by `scripts/validate-manifest.mjs`.
- **Known security gaps / hardening opportunities:**
  - `manifest.json` omits an explicit `content_security_policy` declaration (relies on MV3 defaults).
  - `runRegex()` runs user patterns synchronously on the main thread (ReDoS risk).
  - `js/ui.js` `h()` checks `else if (k in el) el[k] = v;` (safe today with internal callers, though worth documenting so untrusted keys are never passed as props).
  - No automated CI check enforces absence of `innerHTML`/`eval` sinks.
