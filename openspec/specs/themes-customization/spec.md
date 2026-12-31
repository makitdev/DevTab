# themes-customization Specification

## Purpose

Defines DevTab's six visual themes, layout density, prompt username customization, `newTab` preference, optional background canvas rain effect, settings modal, and accessibility behavior implemented in `css/style.css`, `js/main.js`, and `js/rain.js`.

## Requirements

### Requirement: Six built-in terminal themes
The extension SHALL define CSS custom property themes (`--bg`, `--surface`, `--line`, `--text`, `--muted`, `--accent`, `--accent2`, `--danger`) for `github` (default), `matrix`, `dracula`, `nord`, `amber`, `cyber`, `tokyonight`, `catppuccin`, and `gruvbox` selected via `html[data-theme="<name>"]` and switchable from Settings or the `theme <name>` prompt command.

#### Scenario: Switching theme via command prompt
- **WHEN** the user executes `theme matrix`
- **THEN** `document.documentElement.dataset.theme` changes to `"matrix"`, `settings.theme` persists to `chrome.storage.local`, and the page re-renders with the Matrix palette

#### Scenario: Switching to a newly added developer theme
- **WHEN** the user selects `tokyonight`, `catppuccin`, or `gruvbox` via Settings or `theme <name>`
- **THEN** `document.documentElement.dataset.theme` updates to the selected theme, `settings.theme` persists, and the matching CSS custom property palette applies

#### Scenario: Rejecting an unknown theme name
- **WHEN** the user executes `theme solarized`
- **THEN** the current theme remains unchanged and a toast lists valid themes

### Requirement: Density, prompt name, and new-tab preferences
The settings dialog (`openSettings()`) SHALL allow configuring `user` (sanitized with `/[^\w.-]/g`, max 20 chars, fallback `"dev"`), `theme`, `density` (`comfortable` or `compact`, toggling `body.compact`), `newTab` (boolean controlling whether links open in a new tab), and `rain` (boolean).

#### Scenario: Sanitizing prompt username
- **WHEN** the user enters `dev@evil!<script>` as the prompt name and commits the input
- **THEN** disallowed characters are stripped, the value truncates to at most 20 characters (falling back to `"dev"` if empty), and `#ps1` renders via `textContent`

#### Scenario: Compact density mode
- **WHEN** `settings.density` is set to `"compact"`
- **THEN** `body.compact` is applied, tightening `.link` vertical padding to `1px` and `.group` bottom margin to `16px`

### Requirement: Optional motion-safe background rain effect
`js/rain.js` SHALL support `off` (default), `rain` (subtle falling streaks), `matrix` (theme-accented glyphs), `scanlines` (pure CSS overlay with zero animation loop), and `timeline` (emerald and gold branching sine-wave strands with temporal sparks and 1.2 s entrance surge) via `setEffect(mode)` (migrating legacy `rain: true` to `matrix`). Canvas loops SHALL pause when `document.hidden`, throttle frames, refuse to run under `prefers-reduced-motion: reduce`, handle missing 2D contexts gracefully, and clean up `requestAnimationFrame` and `resize` listeners when switched off or to `scanlines`.

#### Scenario: Reduced motion suppresses rain
- **WHEN** `settings.effect` is `"rain"`, `"matrix"`, or `"timeline"` and the OS enables `prefers-reduced-motion: reduce`
- **THEN** `#rain` stays hidden and no animation loop runs

#### Scenario: Toggling rain off cleans up resources
- **WHEN** the user disables effects (`"off"`) or switches to `"scanlines"` via Settings, `effect`, or `rain`
- **THEN** `cancelAnimationFrame` runs, the `resize` listener is removed, the canvas clears, and `canvas.hidden` is set to `true`

#### Scenario: Scanlines CSS overlay runs without canvas loop
- **WHEN** `settings.effect` is `"scanlines"`
- **THEN** `body.scanlines` is toggled on, the `#rain` canvas stays hidden, and zero `requestAnimationFrame` callbacks run

#### Scenario: Migrating legacy rain boolean
- **WHEN** stored or imported settings omit `effect` and set `rain: true`
- **THEN** `effect` resolves to `"matrix"`

#### Scenario: Selecting timeline ambient mode
- **WHEN** the user sets `settings.effect` to `"timeline"` with motion enabled
- **THEN** the `#rain` canvas displays 8 emerald (`#00FF9D`) and gold (`#FFD700`) branching strands with sparks and resets `globalCompositeOperation` and `shadowBlur` when leaving the mode

### Requirement: Accessibility and reduced-motion baseline
The UI SHALL use semantic landmarks and ARIA attributes (`role="search"`, `role="listbox"`, `role="option"`, `role="menu"`, `role="dialog"`, `aria-modal`, `role="tablist"`, `role="tab"`, `role="timer"`, `aria-live="polite"`, `role="status"`, `role="alert"`), provide `:focus-visible` outlines (`2px solid var(--accent2)`), and disable CSS transitions under `@media (prefers-reduced-motion: reduce)`.

#### Scenario: Focus visibility
- **WHEN** a user navigates interactive buttons or links via keyboard
- **THEN** elements display the `:focus-visible` outline and `#prompt` highlights its bottom border on `:focus-within`

## Dependencies & Testing Notes

- **Dependencies:** `css/style.css`, `js/main.js` (`applySettings`, `setSetting`, `openSettings`), `js/rain.js`, `js/store.js` (`THEMES`, `DENSITIES`, `DEFAULT_SETTINGS`).
- **Known gaps:** Exact hex values for `cyber` and `--muted` tokens differ slightly between extension `css/style.css` and `gh-pages:index.html`. `#cmd` sets `outline: 0` (relying solely on border-color change of `#prompt:focus-within`). Changing OS `prefers-reduced-motion` while the tab is already open does not dynamically attach a `MediaQueryList` listener to `rain.js`.
- **Current test coverage:** `test/store.test.mjs` verifies theme/density/user fallback in `sanitizeImport()`. Visual/theme switching and `rain.js` lifecycle are verified manually.
