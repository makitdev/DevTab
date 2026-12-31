# Spec Delta

## MODIFIED Requirements

### Requirement: Optional motion-safe background rain effect
`js/rain.js` SHALL support `off` (default), `rain` (subtle falling streaks), `matrix` (theme-accented glyphs), and `scanlines` (pure CSS overlay with zero animation loop) via `setEffect(mode)` (migrating legacy `rain: true` to `matrix`). Canvas loops SHALL pause when `document.hidden`, throttle frames, refuse to run under `prefers-reduced-motion: reduce`, handle missing 2D contexts gracefully, and clean up `requestAnimationFrame` and `resize` listeners when switched off or to `scanlines`.

#### Scenario: Reduced motion suppresses rain
- **WHEN** `settings.effect` is `"rain"` or `"matrix"` and the OS enables `prefers-reduced-motion: reduce`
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
