# Design

## Context

See [proposal.md](proposal.md) for motivation. `favicon(url, name)` in `js/ui.js` currently queries only Chromium's `chrome.runtime.getURL("/_favicon/")` endpoint and immediately replaces failed loads with `.fav.fallback`. On Firefox MV3, `/_favicon/` does not exist, so 100% of default and custom shortcuts display letter avatars.

DevTab has zero runtime dependencies, no build step, and pure unit-testable helpers isolated in `js/codec.js` (`node --test`).

## Goals / Non-Goals

**Goals:**
- Render real site favicons on fresh Firefox installs (and when `/_favicon/` errors) using direct `<origin>/favicon.ico`.
- Preserve Chromium's local `/_favicon/` cache as the first attempt so Chromium stays offline-first for cached sites.
- Prevent accidental probing of loopback, private-network, link-local, or `.local` hosts on new tab open.
- Avoid sending referrer headers on fallback favicon requests.
- Keep `faviconFallbackUrl()` pure and unit-tested in `js/codec.js` / `test/codec.test.mjs`.

**Non-Goals:**
- Third-party favicon proxy services (Google `s2/favicons`, DuckDuckGo `icons.duckduckgo.com`).
- Bundled static brand icon assets for default shortcuts that lack `/favicon.ico` (13 of 31 default links missed during Node `fetch` probing: Supabase, ChatGPT, Gemini, DevTab, npm, Can I use, Hack The Box, picoCTF, Intigriti, Shodan, Censys, OWASP, GTFOBins).
- Full Firefox packaging changes (`browser_specific_settings.gecko.id`, removing `"favicon"` permission warnings).
- Adding a user toggle for favicon fallback (always-on per decision C1).

## Decisions

1. **Three-stage chain: `/_favicon/` -> `<origin>/favicon.ico` -> `.fav.fallback`**
   - *Why:* Keeps Chromium's zero-network local cache as the primary source, fixes Firefox (and `/_favicon/` errors) with zero extra permissions, and always degrades cleanly to letter badges when offline or blocked.
   - *Alternative rejected:* Always requesting `<origin>/favicon.ico` directly would generate unnecessary network traffic in Chromium even when cached icons exist.

2. **Pure `faviconFallbackUrl(url)` helper in `js/codec.js`**
   - *Why:* Keeps DOM/browser-free logic testable under `node --test` without adding JSDOM or mocking dependencies.
   - *Rules:*
     - Parse with `new URL(url)`.
     - Allow only `http:` and `https:` protocols.
     - Reject empty hostnames, bare hostnames without a dot, `localhost`, `*.localhost`, `*.local`, IPv4 loopback (`127.0.0.0/8`), unspecified (`0.0.0.0`), RFC1918 private (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local (`169.254.0.0/16`), and IPv6 loopback/unspecified/ULA/link-local (`::1`, `::`, `fc00::/7`, `fe80::/10`, plus bracketed forms and IPv4-mapped loopback/private).
     - Return `${parsed.origin}/favicon.ico`.

3. **Guarded single-retry error handler in `js/ui.js`**
   - Track a boolean (`triedRemote`) so the `error` handler can never loop.
   - Set `img.referrerPolicy = "no-referrer"`, `img.decoding = "async"`, and `alt=""`, `width=16`, `height=16`.
   - When `chrome.runtime.getURL` is missing (non-extension or Firefox without `/_favicon/`), skip straight to stage 2 — wait: in Firefox, `chrome.runtime.getURL` *exists* and returns `moz-extension://<uuid>/_favicon/...`, which then fires `error` and cleanly advances to stage 2! When `chrome.runtime.getURL` is undefined (e.g., plain page context), stage 2 runs directly.

4. **Honest privacy/security documentation updates**
   - Update `README.md`, `SECURITY.md`, and both specs (`browser-integration`, `extension-security`) so the direct `<origin>/favicon.ico` fallback is explicitly disclosed.

## Risks / Trade-offs

- **Incomplete coverage on default links (~18/31 at `/favicon.ico`)** -> Documented as expected; sites serving icons only via `<link rel="icon">` or returning 403/404/HTML gracefully degrade to `.fav.fallback`.
- **Direct origin requests on new tab open** -> Limited to non-local `http(s)` origins with `referrerPolicy="no-referrer"`, zero third-party proxy aggregation, and documented in `SECURITY.md` and `README.md`.
- **Private DNS resolving to internal IPs** -> Public hostnames cannot be statically distinguished from split-horizon internal DNS; documented as a known limitation alongside loopback/RFC1918/link-local/dotless checks.
- **Chrome `/_favicon/` returning 200 generic globe on unvisited sites** -> Out of scope for this fix; Chromium still loads cached icons normally once visited.
