# Spec Delta

## MODIFIED Requirements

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
