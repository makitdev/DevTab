# Spec Delta

## MODIFIED Requirements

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
