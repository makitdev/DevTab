# Spec Delta

## MODIFIED Requirements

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
