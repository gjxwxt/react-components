# Size Token and Rem Adaptation Plan

Updated: 2026-07-01

## 1. Objective

Make rem-based host projects work through an official size preset instead of
manual per-component overrides, while preserving existing px-based host behavior.

This plan is global, but implementation starts with `SideBar`. Other components
must wait until the `SideBar` sample is reviewed and accepted.

Primary decision document:

- `docs/size-token-rem-adaptation-decision.md`

Handoff document:

- `tasks/size-token-rem-adaptation-handoff.md`

SideBar phase debugging notes:

- `tasks/side-bar-size-token-rem-debugging-summary.md`

## 2. Global Execution Phases

### Phase 0: Documentation and contract

Tasks:

1. Record the size-token and rem adaptation decision.
2. Record the global task list and acceptance criteria.
3. Add discoverable task and knowledge indexes.

Acceptance:

1. A new agent can read the docs and understand the goal, current risks, next step,
   and why the design was chosen.
2. No component source code is changed in this phase.

### Phase 1: SideBar sample

Tasks:

1. Move `SideBar` default dimension values from inline CSS variables into
   `tokens.css` or CSS fallback values.
2. Keep `number -> px` for explicit `width`, `collapsedWidth`, and `dimensions`.
3. Inline only explicitly provided dimension props.
4. Make `SideBar` styles consume variables with fallback values.
5. Add local/private preset verification for `SideBar` by using root/story-level
   variables or `cssVariables`. Do not require the public preset entry yet.
6. Add Storybook examples for default sizing and simulated preset sizing.
7. Add tests for inline override behavior and preset compatibility.

Acceptance:

1. Existing `SideBar` default visual behavior remains stable.
2. Existing numeric props still resolve to px.
3. Existing string props such as `22rem` and `calc(...)` pass through unchanged.
4. Default render does not inline all dimension defaults and therefore can be
   affected by size presets.
5. Explicit props still override presets.
6. Collapse and expand icon movement remains stable.
7. Popup submenu padding and width behavior remain stable.
8. Header logo and title remain stable during collapse.
9. Targeted tests pass.
10. Storybook can demonstrate default and simulated preset modes.

### Phase 2: Provider and preset public entry

Tasks:

1. Add CSS preset entry under `@cvicse/react-style-base`, for example:
   `presets/adaptive-rem.css`.
2. Add `presets` to `@cvicse/react-style-base` package `files`.
3. Do not add a package `exports` field only for this CSS subpath unless a separate
   compatibility review approves it. The current package has no `exports`, and
   adding one changes subpath resolution boundaries.
4. Add optional `ProConfigProvider.sizePreset`.
5. Implement `sizePreset` by merging a size-preset variable map into the existing
   `mergedCssVariables` / `<style data-cvicse-theme-vars>` injection path.
6. Do not add a provider DOM wrapper by default, and do not mutate
   `document.documentElement` by default.
7. Add docs showing both CSS import and provider usage.
8. Add tests for provider variable injection and merge priority.

Acceptance:

1. Host can use CSS-only preset import.
2. Host can use `ProConfigProvider sizePreset="adaptive-rem"`.
3. Existing `ProConfigProvider` behavior remains compatible.
4. The preset affects `SideBar` without per-instance overrides.
5. User `cssVariables` can override `sizePreset` variables.

### Phase 3: SearchForm

Tasks:

1. Move field width, max width, action width, label width, row gap, and column gap
   to size tokens or CSS fallback.
2. Keep existing numeric prop semantics.
3. Ensure auto label measurement still works.
4. Audit antd-owned Form / Grid / Space gap, margin, and control tokens before
   adding component-local overrides.
5. Check popup controls used inside fields, such as Select, DatePicker, Cascader,
   and TreeSelect. Popup variables may need root-level preset coverage or scoped
   popup class names because portal nodes do not always inherit from form roots.
6. Add preset story and tests.

Acceptance:

1. Existing forms do not visually regress.
2. Adaptive rem preset scales field layout consistently.
3. Multiple `SearchForm` instances remain independently scoped.
4. Field popups and collapsed / expanded search layouts are checked separately.
5. Tests cover default, explicit px, and preset behavior.

### Phase 4: ProForm

Tasks:

1. Tokenize label width, footer offset, form item gap, helper text spacing, and
   control-related layout where the component owns it.
2. Keep antd-owned control height in antd token configuration where possible.
3. Audit disabled/read-only styles, tag/chip sizes, validation message spacing,
   and any Upload / Select / DatePicker popup geometry used by form fields.
4. Add preset story and tests.

Acceptance:

1. Existing label and footer alignment stays stable.
2. Explicit `labelWidth` and antd form layout props continue to work.
3. Rem preset scales component-owned layout without changing form semantics.
4. Popup / portal field controls are validated under the same preset.
5. Numeric `labelWidth` continues to resolve to px; string CSS lengths such as
   `14rem` pass through unchanged and are mirrored to footer offset variables.

### Phase 5: Atomic and overlay wrappers

Tasks:

1. Add scoped size tokens for widely used thin wrappers: `ProButton`,
   `ProSelect`, `ProAlert`, `ProCard`, `ProEmpty`, and `ProDialog`.
2. Do not globally override native antd selectors. Only consume variables under
   stable component-library classes such as `.cvicse-pro-button`.
3. Add scoped popup classes for portal content owned by wrappers, starting with
   `ProSelect` options.
4. Remove inline default dimensions that block presets, such as ProCard default
   `bodyStyle` padding.
5. Treat modal geometry as an overlay host: top offset, close button size, width,
   max-width, and body max-height need default token fallbacks.
6. Add preset story coverage and focused tests.

Acceptance:

1. Existing antd API pass-through behavior remains compatible.
2. Direct host usage of native antd components is not affected by the component
   library size preset.
3. Atomic and overlay wrappers scale under `adaptive-rem` through scoped CSS variables.
4. Explicit user inline styles and props keep highest priority.
5. Portal options and overlays, such as `ProSelect` popup items and `ProDialog`,
   consume the same preset.

### Phase 6: ProTable

Tasks:

1. Tokenize root padding, split padding, layout gap, toolbar gap, column setting
   popover dimensions, empty image dimensions, and scrollbar dimensions where needed.
2. Keep antd table structural sizing in antd tokens where possible.
3. Audit column setting popover, dropdown menus, pagination, action buttons, empty
   state, fixed-column shadows, and scrollbars separately.
4. Add preset story and tests.

Acceptance:

1. Existing table layout stays stable.
2. Search area, toolbar, table body, empty state, and column setting panel scale
   coherently under the preset.
3. Existing table request, pagination, selection, and column visibility behavior
   are unchanged.
4. Portal-based panels use the same size token strategy as the table root.

## 3. Reusable Debugging Checklist

Use this checklist for every component after `SideBar`.

1. Classify each geometry value before changing it:
   - layout proportion: width, height, font-size, padding, gap, margin, indent,
     icon size, popup size; these should usually enter scoped size tokens.
   - shape geometry: border radius; default can stay px, but rem hosts need token
     coverage when shape should scale with the component.
   - visual details: border width, hairline, shadow blur/spread, SVG internal
     stroke; these can often stay px or unitless.
2. Use computed styles in the browser to identify the source of a value before
   changing code. Distinguish component style, antd token, inline style, and host
   global CSS.
3. Search antd token / prop ownership for layout drift. Examples from SideBar:
   `inlineIndent`, `itemMarginBlock`, collapsed menu geometry, arrow implementation.
4. Do not solve scoped component issues with host-level `.ant-*` overrides. Prefer
   component-local tokens, component props, or scoped popup class names.
5. Treat popup, tooltip, dropdown, modal, drawer, and portal content as independent
   render trees. Verify width, padding, font size, radius, and item height separately.
6. For SVG icons, split outer box sizing from inner drawing geometry. Use CSS length
   tokens for the box, and prefer viewBox coordinates or unitless values for
   internal `stroke-width`.
7. Verify collapsed and expanded states separately. Collapsed state often switches
   third-party internal class names and can fall back to px defaults.
8. Verify both Storybook and a real host project. Storybook validates component
   defaults and preset examples; the host validates the actual root font-size and
   bundling strategy.
9. When a host consumes built package output, rebuild the component package before
   host verification. Source edits alone may not be visible through aliases to
   `dist` / package output.
10. Keep tests focused on three categories:
    - defaults do not inline size tokens.
    - explicit `number -> px` and string pass-through still work.
    - CSS text consumes tokens in normal, collapsed, and portal/popup branches.
11. For thin antd wrappers, do not use global `.ant-*` overrides as the default
    solution. Add stable `cvicse-*` wrapper or popup classes and scope variable
    consumption there.

## 4. SideBar Detailed Task List

### 4.1 Audit current dimensions

Files:

1. `packages/components/src/side-bar/side-bar.tsx`
2. `packages/components/src/side-bar/style/index.ts`
3. `packages/style-base/tokens.css`
4. `packages/components/stories/side-bar.stories.tsx`
5. `packages/components/src/side-bar/__tests__/side-bar.test.tsx`

Checks:

1. List every current `SIDE_BAR_DIMENSION_DEFAULTS` key.
2. List every hardcoded px value in `style/index.ts`.
3. Classify each value:
   - public component dimension
   - internal layout dimension
   - shape geometry such as border radius
   - visual constant that may stay px

Acceptance:

1. The classification is documented in the implementation notes or PR summary.

### 4.2 Move defaults to tokens or fallback

Tasks:

1. Add public defaults to `tokens.css` where they are part of the component size contract.
2. Use CSS fallback for narrow internal values when a public token is unnecessary.
3. Keep color and theme variables separate from size variables.

Acceptance:

1. `SideBar` default dimensions can be overridden by root/story-level variables in
   Phase 1, and by the formal preset entry after Phase 2.
2. Component source no longer injects all default dimensions inline.

### 4.3 Rewrite inline variable generation

Tasks:

1. Build dimension variables only from explicitly provided `dimensions` fields.
2. Build `--cvicse-sidebar-width` only when `width` prop is explicitly provided.
3. Build `--cvicse-sidebar-collapsed-width` only when `collapsedWidth` prop is
   explicitly provided.
4. Preserve raw props before applying defaults. Do not destructure like
   `width = SIDE_BAR_DIMENSION_DEFAULTS.width`, because that loses whether the
   caller explicitly provided `width`.
5. Preserve local `style` CSS variable priority.

Acceptance:

1. Default render does not contain inline `--cvicse-sidebar-menu-font-size: 14px`.
2. `<SideBar dimensions={{ menuFontSize: 14 }} />` does contain
   `--cvicse-sidebar-menu-font-size: 14px`.
3. `<SideBar dimensions={{ menuFontSize: '1.4rem' }} />` contains
   `--cvicse-sidebar-menu-font-size: 1.4rem`.

### 4.4 Update width and collapse calculations

Tasks:

1. Root width should consume `--cvicse-sidebar-width`.
2. Collapsed root width should consume `--cvicse-sidebar-collapsed-width`.
3. Icon centering calculations should use tokenized width, border width, item margin,
   and icon size variables.
4. Avoid layout anchor changes such as switching between `flex-start` and `center`.

Acceptance:

1. Collapse and expand animation has no visible rebound.
2. Icon is centered in collapsed state.
3. Popup submenu layout is not affected by collapsed inline rules.
4. Collapsed leaf-item tooltip and collapsed submenu popup are both checked as
   independent portal outputs.

### 4.5 Add preset coverage

Tasks:

1. Add or prepare `adaptive-rem` values for all public `SideBar` size tokens.
2. Document the px-to-rem mapping using 10px design baseline.
3. Do not call this strict `rem-10` unless root font-size is guaranteed to be 10px.

Acceptance:

1. Preset can scale `SideBar` without passing `dimensions`.
2. Explicit props can override preset values.
3. Header padding, menu padding, item block margin, submenu indent, radius, popup,
   collapsed tooltip, and submenu arrow variables are included in the audit.

### 4.6 Storybook and tests

Tasks:

1. Add default sizing story.
2. Add simulated adaptive rem preset story.
3. Add explicit override story if useful for logo width/height.
4. Add tests for default inline behavior, explicit override behavior, and string pass-through.
5. Add CSS consumption assertions for collapsed state, popup state, and radius tokens.
6. Add assertions for default SVG submenu arrow, user `menuProps.expandIcon`
   override, and disabled custom arrow behavior.
7. Keep existing collapse animation and popup behavior tests passing.

Acceptance:

1. Targeted SideBar tests pass.
2. Storybook shows the two modes clearly.
3. No unrelated stories are reformatted.

## 5. Verification Commands

Run the smallest relevant checks first:

```bash
pnpm --filter @cvicse/react-components test -- src/side-bar
pnpm --filter @cvicse/react-components typecheck
```

If `style-base` package `files` change, also run:

```bash
pnpm --filter @cvicse/react-style-base build
```

If a public component API changes, such as adding `ProConfigProvider.sizePreset`,
also run:

```bash
pnpm api:check
```

Add a changeset when the change affects published package behavior or public API.

If Storybook examples change significantly, run a build or visually verify Storybook:

```bash
pnpm storybook:build
```

If a real host project is used for verification and it consumes built package
artifacts, rebuild the component package before testing the host:

```bash
pnpm build:packages
```

## 6. Stop Conditions

Stop and ask for review if any of these happen:

1. A change would alter the meaning of numeric props.
2. A change would require host projects to import a different main CSS entry.
3. A preset requires modifying host `html font-size` unexpectedly.
4. SideBar default visual behavior changes in a way not requested by the user.
5. antd token behavior conflicts with component-local size variables.
