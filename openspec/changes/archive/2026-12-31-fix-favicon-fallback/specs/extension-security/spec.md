# Spec Delta

## MODIFIED Requirements

### Requirement: Zero external telemetry and clear network boundary
The extension MUST NOT transmit local user data to external analytics or third-party favicon proxies, or load remote scripts. Any outbound connection SHALL be limited to user-triggered navigation (`window.open(..., "_blank", "noopener")` / `window.location.assign`), user-configured loopback checks (`http://localhost:<port>/`, `mode: "no-cors"`), and direct `<origin>/favicon.ico` image fallbacks (`referrerPolicy="no-referrer"`) for non-local `http(s)` links.

#### Scenario: Inspecting extension fetch calls
- **WHEN** auditing `js/*.js` for `fetch`, `XMLHttpRequest`, or `WebSocket`
- **THEN** the only programmatic network call is `ping()` in `js/workspace.js` targeting `http://localhost:${port}/`

#### Scenario: Restricting favicon image fallback boundary
- **WHEN** `favicon()` falls back to a remote image request
- **THEN** it requests only `<origin>/favicon.ico` for non-local `http(s)` hosts with `referrerPolicy="no-referrer"` and never contacts a third-party favicon proxy
