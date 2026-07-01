# Size Token and Rem Adaptation Decision

Updated: 2026-07-01

## 1. Background

The component library is entering a stage where common components such as `SideBar`,
`SearchForm`, `ProForm`, and `ProTable` are reused across multiple host projects.
Some hosts use traditional pixel layout, while some hosts use rem-based adaptive
layout. The library needs one stable strategy so rem hosts do not need to ask the
component team to override many component-specific variables one by one.

Current facts:

1. `@cvicse/react-components` does not import `@cvicse/react-style-base` from its
   main entry. Host projects are expected to import the style base explicitly.
2. `@cvicse/react-style-base/index.css` imports `normalize.css`, `fonts.css`, and
   `tokens.css`.
3. `packages/style-base/normalize.css` currently sets:

```css
html {
  -webkit-text-size-adjust: none;
  font-size: max(calc(100vw / 144), 10px);
}
```

This is an adaptive rem baseline with a 10px lower bound. It is not a strict
"1rem always equals 10px" contract. For example, at 1920px viewport width,
`1rem` is about 13.33px.

4. `SideBar` currently converts many default numeric dimensions to inline CSS
   variables. Inline variables have higher priority than `:root` preset variables,
   so a global preset cannot override these defaults.
5. The internal Vue component library at `/Users/imac/Documents/code/infor/components`
   uses a mixed strategy: many business component sizes are expressed as rem using
   a 10px design baseline, while borders, shadows, and some fixed visual values
   remain in px.

## 2. Goals

1. Keep existing host projects stable.
2. Preserve the current public API rule: numeric length props are treated as px.
3. Allow rem-based hosts to opt into an official preset with one entry point.
4. Avoid asking host projects to override many component-specific variables.
5. Build a reusable size-token pattern that can be applied from `SideBar` to
   `SearchForm`, `ProForm`, and `ProTable`.
6. Keep `@cvicse/react-components` free from hidden global root-font-size side effects.

## 3. Non-goals

1. Do not bulk replace every px value with rem.
2. Do not make `@cvicse/react-components` set `html font-size`.
3. Do not globally redesign native antd sizing from inside the component library.
4. Do not remove support for numeric props or change their semantics.
5. Do not force every host to adopt adaptive rem.

## 4. Decisions

### 4.1 Keep `number -> px`

For existing public props such as `SideBar.width`, `SideBar.collapsedWidth`, and
`SideBar.dimensions.*`, a number continues to mean px.

Example:

```tsx
<SideBar width={220} dimensions={{ menuFontSize: 14 }} />
```

continues to resolve to `220px` and `14px`.

Reason:

1. This is already documented in `docs/api-compatibility-boundaries.md`.
2. Changing it would be a breaking change.
3. It preserves current business projects without migration.

### 4.2 Move default dimensions out of component inline styles

Component defaults must be available through `tokens.css` or CSS fallback, not
injected as inline CSS variables by default.

Wrong pattern:

```tsx
style={{
  '--cvicse-sidebar-menu-font-size': '14px',
}}
```

This blocks global presets:

```css
:root[data-cvicse-size-preset='adaptive-rem'] {
  --cvicse-sidebar-menu-font-size: 1.4rem;
}
```

Correct pattern:

```css
.cvicse-side-bar {
  font-size: var(--cvicse-sidebar-menu-font-size, 14px);
}
```

Only explicit user props should become inline overrides.

### 4.3 Introduce a size-token layer

Add public size tokens to `@cvicse/react-style-base/tokens.css`.

Recommended layers:

1. Foundation size tokens:
   - `--cvicse-font-size-sm`
   - `--cvicse-font-size-md`
   - `--cvicse-control-height-md`
   - `--cvicse-space-md`
2. Component semantic size tokens:
   - `--cvicse-sidebar-width`
   - `--cvicse-sidebar-collapsed-width`
   - `--cvicse-sidebar-menu-item-height`
   - `--cvicse-search-form-field-min-width`
   - `--cvicse-pro-form-row-gap`
   - `--cvicse-pro-form-label-width`
   - `--cvicse-pro-form-footer-button-gap`
   - `--cvicse-pro-button-height-md`
   - `--cvicse-pro-select-option-height`
   - `--cvicse-pro-card-body-padding`
3. Component internal consumption:
   - component styles read variables and provide safe fallback values.

### 4.4 Provide official rem presets

Host projects should be able to choose a preset instead of overriding component
variables manually.

CSS entry example:

```ts
import '@cvicse/react-style-base/index.css';
import '@cvicse/react-style-base/presets/adaptive-rem.css';
```

Provider example:

```tsx
<ProConfigProvider sizePreset="adaptive-rem">
  <App />
</ProConfigProvider>
```

`sizePreset="adaptive-rem"` uses the same size-token values as
`@cvicse/react-style-base/presets/adaptive-rem.css`. Hosts that need a custom
size scale can pass `sizePresets` and still use `cssVariables` for final
per-variable overrides.

Implementation rule:

1. `ProConfigProvider` currently has no DOM wrapper. It renders `children` directly
   inside `ConfigProvider` / `StyleProvider` and injects CSS variables through
   `<style data-cvicse-theme-vars>`.
2. `sizePreset` must not add a wrapper by default.
3. `sizePreset` must not mutate `document.documentElement` by default.
4. `sizePreset` should resolve to a size-preset variable map and merge into the
   existing `mergedCssVariables` path before user-provided `cssVariables`.

Provider merge order:

```text
theme preset cssVariables
  -> size preset cssVariables
  -> user cssVariables
```

CSS-only preset import remains an independent entry point:

```css
:root {
  --cvicse-font-size-md: 1.4rem;
  --cvicse-control-height-md: 3.2rem;
}
```

Reason:

1. It avoids introducing a DOM wrapper that may break layout, selectors, portals,
   or tests.
2. It reuses the provider's current CSS variable injection mechanism.
3. It keeps CSS-only adoption possible for hosts that do not want provider changes.

### 4.5 Name presets by behavior, not by misleading math

Because current `normalize.css` uses `max(calc(100vw / 144), 10px)`, the primary
preset should be named `adaptive-rem`, not `rem-10`.

Possible preset names:

1. `adaptive-rem`: 10px design baseline with viewport scaling.
2. `rem-100`: for hosts where `html { font-size: 100px; }`.
3. `rem-16`: optional preset for conventional `1rem = 16px` sizing if needed.

### 4.6 Keep native antd sizing host-owned

Native antd components used directly by host projects remain host-owned. The
component library must not publish a preset that globally targets selectors such
as `.ant-btn`, `.ant-select`, or `.ant-card`, because that would also resize
business code that did not opt into the component-library wrapper.

Antd theme tokens should still be used for color and standard antd configuration
where they fit. For adaptive rem sizing, however, antd component tokens are mostly
numeric and generate px CSS. Passing rem strings through `ThemeConfig` is not a
stable public contract.

Therefore the atomic wrapper rule is:

1. `ProButton`, `ProSelect`, `ProAlert`, `ProCard`, `ProEmpty`, and `ProDialog`
   may add stable `cvicse-*` classes and consume `--cvicse-*` size variables under
   those classes.
2. Portal content owned by a wrapper, such as `ProSelect` popup options, must add a
   scoped popup class and consume root-level preset variables there.
3. Direct host usage of native antd components is not affected by the component
   library size preset. Hosts can still configure native antd through their own
   `ConfigProvider` or global CSS.

## 5. Priority Order

1. `SideBar`: first sample component because it already has dimension props,
   collapse animation, popup menus, header, footer, and strong host-specific needs.
2. `SearchForm`: field width, label width, actions width, row gap, column gap.
3. `ProForm`: label width, footer offset, form item spacing, control layout.
4. Atomic and overlay wrappers: `ProButton`, `ProSelect`, `ProAlert`, `ProCard`,
   `ProEmpty`, and `ProDialog`, because they are widely reused and expose common
   rem drift points such as popup/modal geometry.
5. `ProTable`: root padding, split layout, toolbar, column setting panel, empty state.

## 6. Compatibility Rules

1. Existing numeric props must keep px semantics.
2. Existing string props must pass through unchanged, including `rem`, `%`, and `calc()`.
3. Explicit props override size tokens.
4. Size presets override default tokens.
5. Local `style` CSS variables override preset values for one component instance.
6. Borders, shadows, focus outlines, and hairline values may stay in px for visual stability.
7. `ProForm.labelWidth` follows the same explicit length rule: numbers stay px, while
   strings such as `14rem` pass through unchanged. The adaptive preset covers the
   default variable values, but it must not reinterpret explicit numeric props.
8. Atomic wrapper size tokens must be scoped to component-library classes and must
   not globally override native antd selectors.

## 7. Risks and Mitigations

Risk: Moving defaults out of inline styles may change computed styles.

Mitigation: Add tests that assert default render no longer injects dimension defaults
inline, while computed fallback remains stable through CSS variables.

Risk: Host projects may confuse `adaptive-rem` with strict `1rem = 10px`.

Mitigation: Document that current style-base root font-size is adaptive and has a
10px lower bound. Use `adaptive-rem` naming.

Risk: Presets may be incomplete for hosts with uncommon root font-size.

Mitigation: Provide provider-level preset selection and document how to add a new
preset without changing component internals.

Risk: Over-tokenizing every value increases maintenance cost.

Mitigation: Tokenize component-scale dimensions first. Keep purely visual constants
such as `1px` borders and focus outlines in px unless a real host problem appears.

## 8. Handoff Summary

The core design is:

1. Defaults live in CSS tokens or fallback values.
2. Explicit props become inline overrides.
3. Rem hosts use an official preset entry.
4. Component-library wrappers consume preset variables through stable scoped
   classes, while native antd usage remains host-owned.
5. `SideBar` is the first implementation sample.
6. Other common components follow only after `SideBar` is accepted.
