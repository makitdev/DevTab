# Spec Delta

## MODIFIED Requirements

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
