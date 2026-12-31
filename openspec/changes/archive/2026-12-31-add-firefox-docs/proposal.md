# Proposal

## Why

Issue [#6](https://github.com/makitdev/DevTab/issues/6) asks for complete Firefox configuration documentation covering installation, temporary loading during development, permissions, compatibility requirements, and Chrome vs. Firefox differences. Now that #7 (favicon fallback) and #8 (`manifest.firefox.json` + Firefox release zip) are merged, shipping full Firefox docs and releasing `v1.0.2` wraps up the Firefox support patch cycle.

## What Changes

- Expand `README.md` with a dedicated **Firefox Setup & Compatibility** section covering installation, temporary loading in `about:debugging`, permissions, compatibility notes, and a Chrome vs. Firefox differences table.
- Update `CONTRIBUTING.md` to mention testing locally in Firefox with `manifest.firefox.json`.
- Bump version to `1.0.2` across `manifest.json`, `manifest.firefox.json`, `package.json`, `README.md` badge, and promote `[Unreleased]` entries (#6, #7, #8) to `## [1.0.2] - 2026-12-31` in `CHANGELOG.md`.

## Impact

- Docs & metadata: `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `manifest.json`, `manifest.firefox.json`, `package.json`
- Specs: None (`skip_specs: true` — pure docs and patch release metadata)
