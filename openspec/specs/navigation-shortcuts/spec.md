# navigation-shortcuts Specification

## Purpose

Defines external site search shortcuts, CVE/NVD lookup commands, pinned link hotkeys (`1`–`9`), external link navigation rules, and documentation links implemented in `js/main.js`.

## Requirements

### Requirement: Site search engine shortcuts
The prompt SHALL recognize search prefixes `g`, `gh`, `so`, `yt`, `mdn`, `npm`, `shodan`, and `edb` (with or without a leading `!` bang, e.g., `!gh`) followed by a non-empty query, URL-encoding the argument with `encodeURIComponent()` before navigating.

#### Scenario: Running a site search shortcut
- **WHEN** the user types `gh devtab extension` and submits
- **THEN** the prompt shows `GitHub › devtab extension` and navigates to `https://github.com/search?q=devtab%20extension`

#### Scenario: Running a developer search bang
- **WHEN** the user types `!mdn fetch` and submits
- **THEN** the prompt shows `MDN › fetch` and navigates to `https://developer.mozilla.org/en-US/search?q=fetch`

#### Scenario: Prefix entered without a query
- **WHEN** the user types `gh` with no trailing argument
- **THEN** the prompt falls back to fuzzy-matching saved links and the Google search option instead of triggering an empty GitHub search

### Requirement: CVE and NVD lookup command
When the prompt receives `cve <arg>`, it SHALL navigate to `https://nvd.nist.gov/vuln/detail/CVE-<YYYY>-<NNNN+>` if `<arg>` matches `/^(?:cve-)?(\d{4})-(\d{4,})$/i`, and otherwise search NVD with `encodeURIComponent(arg)`.

#### Scenario: Exact CVE identifier lookup
- **WHEN** the user submits `cve 2024-3094` or `cve CVE-2024-3094`
- **THEN** the browser navigates to `https://nvd.nist.gov/vuln/detail/CVE-2024-3094`

#### Scenario: Keyword NVD search fallback
- **WHEN** the user submits `cve openssl`
- **THEN** the browser navigates to NVD's search results page with `query=openssl`

### Requirement: Pinned shortcuts bar and number-key hotkeys
The `#pinned` row SHALL list all links with `item.pin === true` in group/item order, remain hidden when none are pinned, prepend `<kbd>1</kbd>`–`<kbd>9</kbd>` badges to the first nine pins, and open the matching pinned link when keys `1`–`9` are pressed globally.

#### Scenario: Pressing a pinned number hotkey
- **WHEN** at least three links are pinned and the user presses `2` outside editable controls and modals
- **THEN** the second pinned link opens via `go(item.url)`

#### Scenario: Pressing an unassigned number key
- **WHEN** fewer than nine links are pinned and the user presses `9`
- **THEN** no navigation occurs and no error is thrown

### Requirement: External navigation tab behavior and opener safety
`go(url, newTab = state.settings.newTab)` SHALL open links in a new tab using `window.open(url, "_blank", "noopener")` when `newTab` is true, or navigate the current tab via `window.location.assign(url)` when false. Rendered anchors in link lists, help/settings dialogs, and targets SHALL set `rel="noopener noreferrer"`; the `docs` command and `open in new tab` menu item SHALL always force a new tab.

#### Scenario: Respecting newTab preference
- **WHEN** `settings.newTab` is `true` and the user opens a saved link or runs a search shortcut
- **THEN** the destination opens in a new tab with `noopener` protection

#### Scenario: Opening project documentation
- **WHEN** the user runs `docs` or clicks `website & docs` in Help or Settings
- **THEN** `https://makitdev.github.io/DevTab/` opens in a new tab with `noopener` protection

## Dependencies & Testing Notes

- **Dependencies:** `js/main.js` (`ENGINES`, `go`, `pinned`, `renderPinned`, `initKeys`), `js/store.js` (`state.settings.newTab`).
- **Security note:** External navigation is strictly user-triggered (submit, click, or hotkey); there is no background prefetching or telemetry.
- **Current test coverage:** No automated tests currently cover `ENGINES`, `cve` regex routing, `1`–`9` key handling, or `go()` tab semantics.
