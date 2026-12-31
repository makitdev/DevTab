# Changelog

All notable changes to DevTab are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.4.0] - 2026-12-31

### Added

- **Multiverse Timeline** (`timeline`) ambient canvas effect featuring 8 glowing
  emerald (`#00FF9D`) and temporal gold (`#FFD700`) branching sine-wave strands,
  drifting sparks, and a 1.2 s entrance surge settling into a subtle idle state
  — pausing when hidden and honoring `prefers-reduced-motion` (#12).

## [1.3.0] - 2026-12-31

### Added

- Keyboard command palette (`Ctrl+K` / `Cmd+K`) built as a zero-dependency
  native `<dialog>` to fuzzy-filter bookmarks, built-in themes, ambient effects,
  density toggle, and app commands (#11).
- Developer search bangs (`!gh`, `!mdn`, `!so`, `!npm`, `!g`, `!yt`, `!shodan`,
  `!edb`) in both the prompt and command palette, alongside existing bare
  prefixes.

## [1.2.0] - 2026-12-31

### Added

- Multi-mode ambient background effects selector (`off`, `rain`, `matrix`,
  `scanlines`) in Settings and via the `effect <mode>` prompt command (#10).
- Pure CSS retro monitor `scanlines` overlay running with zero canvas loop,
  plus subtle angled falling `rain` streaks.

### Changed

- Legacy `settings.rain: true` values automatically migrate to
  `settings.effect: "matrix"`; `rain` command toggles between `matrix` and
  `off`.

## [1.1.0] - 2026-12-31

### Added

- Three new built-in developer color themes: `tokyonight` (Tokyo Night),
  `catppuccin` (Catppuccin Mocha), and `gruvbox` (Gruvbox Dark), bringing the
  total to nine built-in themes selectable via Settings or `theme <name>` (#9).

## [1.0.2] - 2026-12-31

### Added

- Dedicated `manifest.firefox.json` with `chrome_settings_overrides.homepage` set
  to `newtab.html` (and omitting Chromium-only `favicon` permission) so
  Firefox's Home button and `Alt+Home` open DevTab while keeping `manifest.json`
  Chrome MV3 compatible (#8).
- Release workflow now builds and attaches `devtab-firefox-vX.Y.Z.zip`
  alongside `devtab-vX.Y.Z.zip`, and `scripts/validate-manifest.mjs` enforces
  parity between both manifests and rejects relative
  `chrome_settings_overrides.homepage` paths in `manifest.json`.
- Dedicated **Firefox Setup & Compatibility** documentation in `README.md` and
  Firefox local testing notes in `CONTRIBUTING.md`, covering temporary loading,
  permissions, compatibility requirements, and Chrome vs. Firefox differences
  (#6).

### Fixed

- Shortcut favicons now fall back directly to `<origin>/favicon.ico` (with
  `referrerPolicy="no-referrer"`) when the browser's local `/_favicon/` cache is
  unavailable or fails to load — fixing fresh Firefox installs where every link
  dropped to a single-letter avatar (#7). Local, loopback, private-network,
  link-local, `.local`, single-label, and non-`http(s)` hosts skip the remote
  fallback and render the letter badge directly.

### Changed

- Updated `README.md`, `SECURITY.md`, and OpenSpec specs (`browser-integration`,
  `extension-security`) to document the direct `<origin>/favicon.ico` fallback
  boundary honestly. No third-party favicon proxies, analytics, or telemetry
  were added.

## [1.0.1] - 2026-12-31

### Added

- Dedicated `changelog.html` page and navbar link on the DevTab website
  (`gh-pages`), matching the landing page themes and layout.
- OpenSpec baseline specifications covering core app, command prompt, workspace,
  grouped links, themes, local storage, import/export, security, browser
  integration, release management, website deployment, and the demo screenshot
  carousel (`openspec/`).
- Project website and live demo links (`https://makitdev.github.io/DevTab/`) added to `manifest.json`, `README.md`, dialogs, prompt commands, and issue templates.
- Community files: contributing guide, code of conduct, security policy, changelog,
  and issue/pull request templates.
- GitHub Actions CI for tests and manifest validation, plus a tagged release
  workflow that builds and attaches the extension zip.

### Changed

- Landing page (`gh-pages`) `#demo` section now replaces MP4 demo videos with an
  accessible, responsive sliding screenshot carousel covering the main new tab,
  command prompt, all workspace tabs, and all six themes.
- Landing page screenshot carousel now auto-slides every 4.5 seconds with a
  pause/play toggle, automatic pause on hover, focus, or hidden tabs, timer
  reset on manual navigation, and `prefers-reduced-motion` support.
- Deleting a group now asks for confirmation and shows the group name and link count.
- README expanded with badges, structured overview tables, product demo links,
  and an optimized local animated demo GIF.
- Upgraded GitHub Actions workflows (`ci.yml`, `release.yml`,
  `publish-package.yml`) to `actions/checkout@v7`, `actions/setup-node@v7`, and
  Node 24 with `package-manager-cache: false` and 10-minute job timeouts, and
  added `workflow_dispatch` to CI.
- Hardened release and GitHub Packages publish workflows to check existing
  releases and published versions explicitly instead of suppressing errors, and
  normalized `repository.url` in `package.json` to `git+https://`.
- Updated `.gitignore` to ignore `.agents/` and `/brag-output-*/`.

## [1.0.0] - 2026-11-09

### Added

- Terminal-style new tab page for Chrome (Manifest V3), no build step and no
  dependencies.
- Command prompt with fuzzy link search, Tab completion, and site shortcuts.
- Unlimited grouped links with drag-to-reorder, pinning, and right-click actions.
- Workspace tools: Base64/URL/hex/HTML-entity encoding, JWT decoding,
  MD5/SHA hashing, timestamp conversion, JSON formatting, regex testing, and
  random string generation.
- Notes, snippets, targets, localhost ports, and a focus timer.
- Six themes, JSON export/import, and Chrome top-sites import.
- Local-only storage in `chrome.storage.local`; no network requests or analytics.

[Unreleased]: https://github.com/makitdev/DevTab/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/makitdev/DevTab/releases/tag/v1.4.0
[1.3.0]: https://github.com/makitdev/DevTab/releases/tag/v1.3.0
[1.2.0]: https://github.com/makitdev/DevTab/releases/tag/v1.2.0
[1.1.0]: https://github.com/makitdev/DevTab/releases/tag/v1.1.0
[1.0.2]: https://github.com/makitdev/DevTab/releases/tag/v1.0.2
[1.0.1]: https://github.com/makitdev/DevTab/releases/tag/v1.0.1
[1.0.0]: https://github.com/makitdev/DevTab/releases/tag/v1.0.0
