# core-application Specification

## Purpose

Defines DevTab's Chrome New Tab replacement shell, zero-dependency ES module runtime, application boot lifecycle, global keyboard routing, help dialog, clock/timer status bar, and responsive layout verified on `main` (`c3128fc`).

## Requirements

### Requirement: Chrome New Tab page override
The extension SHALL replace Chrome's default New Tab page by declaring `chrome_url_overrides.newtab` as `newtab.html` in `manifest.json` and loading `css/style.css` and `js/main.js` as a native ES module without any bundler or runtime dependency.

#### Scenario: Opening a new tab
- **WHEN** the user opens a new browser tab with DevTab installed
- **THEN** Chrome renders `newtab.html` with the `#prompt` search bar, `#clock`, `#pinned` row (hidden if empty), `#groups` container, footer toolbar (`tools`, `settings`), and `#toasts` live region

#### Scenario: Running without a build step
- **WHEN** the repository folder is loaded unpacked at `chrome://extensions`
- **THEN** all ES modules load directly via `type="module"` with zero compilation step and zero third-party runtime packages

### Requirement: Deterministic boot and render lifecycle
On startup, `js/main.js` SHALL execute `init()` by loading persisted state via `loadState()`, applying settings via `applySettings()`, rendering pinned and grouped links via `render()`, binding prompt and global key handlers, attaching `tools`/`settings` button listeners, running `tick()` immediately, and scheduling `tick()` every 1000 ms.

#### Scenario: First-run startup
- **WHEN** `chrome.storage.local` contains no array for `groups`
- **THEN** `loadState()` populates `defaultGroups()`, persists `groups`, applies `DEFAULT_SETTINGS`, and renders all six default groups and pinned shortcuts

#### Scenario: Active timer tick expiration
- **WHEN** `tick()` runs and `state.timer.endsAt - Date.now() <= 0`
- **THEN** the extension displays a completion toast (`<mode> session finished`, 10 s), clears `state.timer` to `null`, persists `timer`, and hides `#timer`

### Requirement: Global keyboard shortcut routing
The application SHALL route global shortcuts (`/`, `Ctrl+K`/`Cmd+K`, `t`, `?`, `1`–`9`, `Escape`) while suppressing single-key shortcuts whenever focus is inside an editable element (`INPUT`, `TEXTAREA`, `SELECT`, or `isContentEditable`), a modifier key is held, the workspace is open, or a modal `<dialog open>` is active.

#### Scenario: Focusing the prompt from anywhere
- **WHEN** the user presses `/` (without typing in a field or open modal)
- **THEN** keyboard focus moves to `#cmd` and the default browser action is prevented

#### Scenario: Opening the command palette with Ctrl+K
- **WHEN** the user presses `Ctrl+K` or `Cmd+K` while the workspace is closed
- **THEN** the native `<dialog>` command palette opens to fuzzy-filter bookmarks, themes, ambient effects, and commands with arrow keys, `Enter`, and `Escape`

#### Scenario: Opening workspace and help
- **WHEN** no dialog/workspace is open and focus is not in an editable control, and the user presses `t` or `?`
- **THEN** `t` opens the workspace on the `tools` tab and `?` opens the help dialog

#### Scenario: Dismissing overlays with Escape
- **WHEN** the user presses `Escape`
- **THEN** an open context menu (`#ctx`) closes first; otherwise, if the workspace is open with no open `<dialog>`, the workspace closes

### Requirement: Help dialog documentation
The application SHALL provide an accessible modal help dialog (`openHelp()`) triggered by `?` or the `help` command, listing keyboard shortcuts, prompt commands, all six theme names, and a safe external link (`target="_blank"`, `rel="noopener noreferrer"`) to `https://makitdev.github.io/DevTab/`.

#### Scenario: Viewing help
- **WHEN** the user presses `?` or runs `help`
- **THEN** a modal `<dialog>` opens displaying keybindings, command summaries, and a close button

### Requirement: Responsive terminal layout
The shell layout SHALL use CSS columns (`column-width: 300px; column-gap: 36px;`) up to `max-width: 1560px` and adapt below `700px` by tightening padding, stacking `.top` vertically, and hiding `.hints` in the footer bar.

#### Scenario: Narrow viewport rendering
- **WHEN** the viewport width is `700px` or narrower
- **THEN** the prompt and clock stack vertically, shell padding reduces to `16px`, and footer shortcut hints are hidden while `tools` and `settings` remain accessible

## Architecture Overview

```mermaid
flowchart TD
  NT["newtab.html"] --> CSS["css/style.css"]
  NT --> MAIN["js/main.js"]
  MAIN --> STORE["js/store.js"]
  MAIN --> UI["js/ui.js"]
  MAIN --> CODEC["js/codec.js"]
  MAIN --> WS["js/workspace.js"]
  MAIN --> RAIN["js/rain.js"]
  WS --> STORE
  WS --> UI
  WS --> CODEC
  STORE --> CODEC
  STORE --> CHROME_ST["chrome.storage.local"]
  MAIN --> CHROME_TS["chrome.topSites.get (top cmd)"]
  UI --> CHROME_FAV["chrome.runtime.getURL /_favicon/"]
  WS -. "localhost no-cors ping" .-> LOCAL["http://localhost:&lt;port&gt;/"]
```

```mermaid
sequenceDiagram
  participant User
  participant Browser as Chrome New Tab
  participant Main as js/main.js
  participant Store as js/store.js
  participant Storage as chrome.storage.local

  User->>Browser: Open New Tab
  Browser->>Main: Load newtab.html + ES modules
  Main->>Store: loadState()
  Store->>Storage: get(KEYS)
  Storage-->>Store: saved state (or empty)
  Store-->>Main: hydrated state (+ defaultGroups if first run)
  Main->>Main: applySettings(), render(), initPrompt(), initKeys()
  Main->>Main: tick() + setInterval(tick, 1000)
```

## Dependencies & Testing Notes

- **Dependencies:** `manifest.json`, `newtab.html`, `css/style.css`, `js/main.js`, `js/store.js`, `js/ui.js`, `js/codec.js`, `js/workspace.js`, `js/rain.js`.
- **Current test coverage:** No automated DOM/browser tests exist for `js/main.js` or `newtab.html`; `npm test` covers pure helpers in `js/codec.js` and `js/store.js`. Boot, keys, clock/timer, and responsive checks are currently manual.
- **Known gap:** No automated end-to-end test verifies `newtab.html` initialization or focus restoration after closing dialogs/workspace.
