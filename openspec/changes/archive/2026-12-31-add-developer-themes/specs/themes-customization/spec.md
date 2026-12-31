# Spec Delta

## MODIFIED Requirements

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
