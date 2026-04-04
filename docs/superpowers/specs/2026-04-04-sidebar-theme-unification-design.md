# SideBar Theme Unification Design

Date: 2026-04-04

## Goal

Unify `SideBar` onto the documented three-layer style architecture:

1. `packages/style-base/tokens.css` provides default semantic theme variables.
2. `packages/components/src/pro-config-provider/theme-presets.ts` provides `light / dark / brand` semantic theme overrides.
3. `SideBar` consumes those semantic variables and maps them to its local runtime variables.

## Current Problem

`SideBar` still carries an internal `SIDE_BAR_THEME_PRESETS` layer and legacy `--cvicse-theme-sidebar-dark-* / light-*` variable names. That creates an extra theme layer inside the component and forces pages to map `themeKey` to `SideBar theme` manually.

## Decision

1. Remove `SideBar` internal theme preset constants.
2. Remove legacy `--cvicse-theme-sidebar-dark-* / light-*` variable usage.
3. Keep public semantic variables in `tokens.css` and `theme-presets.ts`.
4. Keep component-local `--cvicse-sidebar-*` variables inside `SideBar` as the local mapping layer.
5. Remove `theme`, `themeTokens`, and `menuBackgroundColor` from `SideBar` props so the component follows `ProConfigProvider(themeKey)` as the single theme driver.

## Expected Result

1. `SideBar` reads `--cvicse-theme-sidebar-*` directly, with local fallbacks.
2. `ProConfigProvider themeKey` becomes the only built-in theme preset entry point for `SideBar`.
3. Stories and page templates no longer duplicate theme selection logic for `SideBar`.
4. Tests assert the unified semantic-variable chain instead of legacy component-private presets.
