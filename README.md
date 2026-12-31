<div align="center">

# DevTab

A terminal-style new tab for Chrome, built for developers and security learners.<br>
A command prompt, unlimited grouped links, and a set of offline tools. No logo, no search box, no analytics.

[![Version](https://img.shields.io/badge/version-1.4.0-3fb950?style=flat-square)](https://github.com/makitdev/DevTab/releases/tag/v1.4.0)
[![Manifest](https://img.shields.io/badge/Chrome-Manifest%20V3-blue?style=flat-square)](manifest.json)
[![Dependencies](https://img.shields.io/badge/dependencies-0-lightgrey?style=flat-square)](package.json)
[![Build](https://img.shields.io/badge/build%20step-none-lightgrey?style=flat-square)](package.json)

[Website & Live Demo](https://makitdev.github.io/DevTab/) · [Install](#installation) · [Commands](#prompt-commands) · [Privacy](#privacy) · [Contributing](#contributing)

</div>

---

## Overview

DevTab replaces Chrome's new tab page with a keyboard-first command prompt. Type to find a saved link, jump to a site-specific search, look up a CVE, or open a workspace of small utilities that run entirely inside the page.

It is written in vanilla JavaScript (ES modules) for Manifest V3, with no build step, no dependencies, and no analytics or third-party proxies.

## Product demo

<img src="devtab.gif" alt="DevTab demo: prompt, grouped links and the built-in workspace" width="100%">

[Watch the demo on the project website](https://makitdev.github.io/DevTab/#demo)

### Highlights

- **Prompt-driven navigation:** Fuzzy-find links, complete with <kbd>Tab</kbd>, open with <kbd>Enter</kbd>.
- **Site search shortcuts:** `gh`, `so`, `mdn`, `npm`, `shodan`, `edb` and more, followed by a query.
- **Unlimited grouped links:** Drag to reorder or move between groups, pin with <kbd>1</kbd>–<kbd>9</kbd> hotkeys, right-click to edit, copy or delete.
- **Built-in workspace:** Encoders, hashes, a JWT decoder, a JSON formatter, a regex tester, notes, snippets, a target tracker, a port checker and a focus timer.
- **Nine themes:** `github`, `matrix`, `dracula`, `nord`, `amber`, `cyber`, `tokyonight`, `catppuccin`, `gruvbox`.
- **Local-only data:** Stored in `chrome.storage.local`. Nothing is synced or transmitted.

---

## Installation

DevTab is installed as an unpacked extension:

**Chrome / Chromium:**

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the DevTab repository folder.
3. Open a new tab. Chrome may ask you to confirm keeping the extension's new tab page.

**Firefox (includes Home button / `Alt+Home` override):**

Chrome MV3 rejects relative extension paths in `chrome_settings_overrides.homepage`, so DevTab ships a dedicated `manifest.firefox.json` alongside `manifest.json` (both pointing to `newtab.html`).

1. Download `devtab-firefox-vX.Y.Z.zip` from GitHub Releases and extract it — or copy `manifest.firefox.json` over `manifest.json` in a local clone.
2. Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…**, and select the extracted `manifest.json`.
3. DevTab now opens on both **New Tab** (`Ctrl+T`) and **Home** (`Alt+Home`).

### Firefox Setup & Compatibility

- **Temporary loading during development:** Firefox removes temporary add-ons on browser restart. After editing source files, click **Reload** next to DevTab on `about:debugging#/runtime/this-firefox`.
- **Permissions in Firefox:** `manifest.firefox.json` requests only `storage` and `topSites`. The Chromium-only `favicon` permission is omitted to avoid unknown-permission warnings.
- **Compatibility requirements:** Firefox MV3 (desktop) with support for `chrome_url_overrides.newtab` and `chrome_settings_overrides.homepage`. Note that `manifest.firefox.json` does not set a `browser_specific_settings.gecko.id`, which is fine for temporary unpacked loading; signing for permanent installation via AMO requires choosing an add-on ID.
- **Browser differences (Chrome vs. Firefox):**

| Feature | Chrome / Chromium (`manifest.json`) | Firefox (`manifest.firefox.json`) |
| --- | --- | --- |
| New Tab override | `chrome_url_overrides.newtab` → `newtab.html` | `chrome_url_overrides.newtab` → `newtab.html` |
| Home button / `Alt+Home` | Not overridden (Chrome rejects relative paths) | `chrome_settings_overrides.homepage` → `newtab.html` |
| Permissions | `storage`, `favicon`, `topSites` | `storage`, `topSites` |
| Favicons | Local `/_favicon/` cache first, then `<origin>/favicon.ico` fallback, then initial badge | Direct `<origin>/favicon.ico` fallback (public `http(s)` only, `no-referrer`), then initial badge |
| Release archive | `devtab-vX.Y.Z.zip` | `devtab-firefox-vX.Y.Z.zip` |
| `top` command | Imports Chromium `topSites` | Uses `chrome.topSites.get` when exposed; shows toast if unavailable |

---

## Usage

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus the prompt |
| `Ctrl+K` / `Cmd+K` | Open command palette (bookmarks, themes, effects, commands) |
| `t` | Open the workspace |
| `1`–`9` | Open the numbered pinned link |
| `?` | Show help |
| `Esc` | Close / clear |

Right-click a link to edit, pin, copy or delete it. Drag links to reorder them or move them between groups.

### Prompt commands

| Input | Action |
| --- | --- |
| `<text>` | Fuzzy-find a shortcut (<kbd>Tab</kbd> completes, <kbd>Enter</kbd> opens) |
| `!gh` `!mdn` `!so` `!npm` (or `g` `gh` `so` `yt` `mdn` `npm` `shodan` `edb`) `<query>` | Search the matching site |
| `cve 2024-3094` | Open the NVD entry (any other input searches NVD) |
| `add <url> [name]` | Add a link to the `inbox` group |
| `rm <name>` | Delete the best match (with undo) |
| `theme <name>` | Switch theme: `github`, `matrix`, `dracula`, `nord`, `amber`, `cyber`, `tokyonight`, `catppuccin`, `gruvbox` |
| `tools` `notes` `snippets` `targets` `ports` `timer` | Open a workspace tab |
| `top` | Import Chrome's most-visited sites |
| `effect <mode>` | Switch background effect: `off`, `rain`, `matrix`, `scanlines`, `timeline` |
| `rain` `settings` `export` `help` `docs` | Toggle matrix rain, open preferences, back up data, show help, open the website |

### Workspace

| Tab | Contents |
| --- | --- |
| **tools** | Base64 / URL / hex / HTML-entity encode and decode, JWT decoder (decode only, never verifies), MD5 / SHA-1 / SHA-256 / SHA-512, timestamp converter, JSON formatter, regex tester, random string generator |
| **notes** | Autosaved scratchpad |
| **snippets** | Saved commands and templates with one-click copy |
| **targets** | Status tracker (todo / testing / reported / done) |
| **ports** | Saved localhost ports with an up/down indicator |
| **timer** | Focus/break timer; alerts only while a new tab is open |

> [!NOTE]
> Only record programs you are authorized to test in targets.

---

## Privacy

DevTab collects no analytics and uses no third-party favicon proxies. All data lives in `chrome.storage.local` on your machine. Nothing is synced or sent anywhere.

When the browser's local favicon cache is unavailable or fails (for example, on Firefox or unvisited profiles), DevTab falls back to requesting `<origin>/favicon.ico` directly with `no-referrer` for non-local `http(s)` links, skipping loopback, private-network, link-local, `.local`, and single-label hosts. The only other programmatic request is the user-configured localhost port check in the workspace.

Settings provides JSON export and import for backups. Imports are validated, and any non-http(s) link is dropped.

| Permission | Purpose |
| --- | --- |
| `storage` | Save your links, notes and settings |
| `favicon` | Show site icons from Chrome's cache (falls back to `<origin>/favicon.ico` for public `http(s)` links) |
| `topSites` | Used only by the `top` command |

---

## Development

Requires Node 18+ for the test tooling. The extension itself needs no build step.

```bash
npm test          # unit tests for the pure logic in js/codec.js
npm run validate  # check manifest.json (version, icons, referenced files)
```

After editing, reload the extension at `chrome://extensions` and open a new tab.

### Project structure

```
newtab.html      page shell
css/style.css    themes and layout
js/main.js       links, prompt, keys, settings
js/workspace.js  tools, notes, snippets, targets, ports, timer
js/codec.js      pure functions (encoding, hashing, URL safety, fuzzy search), unit tested
js/store.js      state, defaults, backup validation
js/ui.js         DOM helpers (text-only rendering, no innerHTML)
js/rain.js       optional background effect
test/            node:test suite
```

---

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) for how to run and test the project and how to open a pull request, and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community expectations.

- **Bugs and feature requests:** use the issue templates.
- **Security issues:** report privately as described in [SECURITY.md](SECURITY.md).
- **Release history:** see [CHANGELOG.md](CHANGELOG.md).

CI runs `npm test` and `npm run validate` on every push and pull request. Pushing a `vX.Y.Z` tag builds the extension zip and publishes a GitHub Release.

---

## License

See [LICENSE](LICENSE).
