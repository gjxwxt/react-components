# Size Token and Rem Adaptation Plan

Updated: 2026-07-03

## 1. Objective

Make rem-based host projects work through an official size preset instead of
manual per-component overrides, while preserving existing px-based host behavior.

## 1A. Current Status

As of 2026-07-03, the current planned migration batch is complete:

1. `SideBar`
2. `ProConfigProvider.sizePreset="adaptive-rem"`
3. `SearchForm`
4. `ProForm`
5. atomic / overlay wrappers
6. `ProTable`
7. four-layer size model upgrade
8. unified Storybook and host acceptance

This document remains the design and replay reference, but it should no longer
be read as "resume Phase 6/7 implementation immediately". Future work should
start only when one of these is true:

1. a new component enters the audit scope;
2. a host project exposes a new ownership gap;
3. a new semantic-role family has a clear real reuse case.

This plan is global, but implementation starts with `SideBar`. Other components
must wait until the `SideBar` sample is reviewed and accepted.

Primary decision document:

- `docs/size-token-rem-adaptation-decision.md`

Handoff document:

- `tasks/size-token-rem-adaptation-handoff.md`

SideBar phase debugging notes:

- `tasks/side-bar-size-token-rem-debugging-summary.md`

## 2. Global Execution Phases

## 2A. Current Execution Mode

The execution mode is no longer "one phase, then pause and wait".

From 2026-07-03 onward, this task should be executed in larger continuous blocks:

1. finish as much of the component-library-side size-token work as can be decided
   without host ambiguity;
2. update tests, Storybook, and task documents in the same run;
3. only then switch to a unified acceptance pass in Storybook and real hosts.

This task is time-consuming mainly because of consistency and verification breadth,
not because the individual code changes are conceptually hard. Repeated "small batch"
execution creates unnecessary context switching and duplicate acceptance work.

### Current holistic execution sequence

1. inventory remaining size aliases and consumers;
2. complete semantic-role -> component-alias migration for all high-value
   component-library-owned geometry;
3. add or update regression stories that can visibly prove:
   - semantic-role linkage
   - component-alias single-component override
4. complete targeted tests for provider injection and component consumption;
5. perform a single unified acceptance run in:
   - Storybook
   - the `search` host project

### Current coverage checkpoint

As of 2026-07-03, explicit `adaptive-rem` regression stories or targeted preset
tests already exist for the main high-frequency components in the current
migration batch:

1. `ProButton`
2. `ProSelect`
3. `ProAlert`
4. `ProCard`
5. `ProDialog`
6. `SearchForm`
7. `ProForm`
8. `ProTable`

As of the latest follow-up wrapper batch, this explicit coverage has been
extended to another set of library-owned wrapper components:

9. `DynamicForm`
10. `HeaderTags`
11. `ProPageHeader`
12. `ProSteps`
13. `ProTreeSelect`

That means the remaining work is now biased toward:

1. inventorying leftover alias direct values;
2. deciding which ones belong to the current semantic-role families versus
   which ones should intentionally stay component-specific;
3. running one unified acceptance pass instead of continuing to add scattered
   one-off examples.

### Latest unified acceptance result

The current batch has already been validated end-to-end in this order:

1. Storybook regression stories:
   - `ProTable`
   - `ProSelect`
   - `ProButton`
   - `ProAlert`
   - `ProDialog`
   - `ProCard`
   - `ProForm`
2. verify two override patterns separately:
   - semantic-role override changes multiple related components together;
   - component-alias override only changes one component
3. `search` host verification:
   - confirm host no longer duplicates component-library-owned button/select
     sizing
   - confirm `ProTable` owned geometry no longer depends on host global antd
     fallbacks
   - keep documented host-owned branches unchanged, especially native antd table
     and pagination internals
4. record anything that still needs host ownership instead of forcing another
   tokenization pass

Result:

1. the component-library-owned geometry is now covered by scoped tokens / preset
   paths;
2. the remaining host-owned branch is explicit and documented, especially native
   antd table / pagination internals and direct primitive usage;
3. future work should extend the system only when there is clear ownership and
   reuse, not by mechanically flattening every remaining px literal.

### Scope rule for the current run

Do:

1. component-library-owned geometry and spacing;
2. stable wrapper / popup class based sizing;
3. provider preset maps and token chain consistency;
4. Storybook regression harnesses for recently changed components.

Do not:

1. globally take over native antd table / pagination internals;
2. force every remaining px literal into a semantic role when it is not clearly
   shared;
3. add semantic token families that do not yet have at least one real reuse case.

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
2. Keep native antd table structural sizing host-owned in this phase; do not
   introduce `--cvicse-*` coverage for `.ant-table` cell padding or `.ant-pagination`
   internals.
3. Audit column setting popover, action buttons, selection alert, empty state,
   fixed-column shadows, and scrollbars separately.
4. Add a clearer preset/regression story and host verification notes.

Acceptance:

1. Existing table layout stays stable.
2. Search area, toolbar, selection alert, empty state, fullscreen container, and
   column setting panel scale coherently under the preset.
3. Existing table request, pagination, selection, and column visibility behavior
   are unchanged.
4. Portal-based panels use the same size token strategy as the table root.
5. Direct host overrides only remain for native antd table / pagination branches,
   not for ProTable-owned geometry.

### Phase 7: Four-layer size model upgrade

Tasks:

1. upgrade the size system from:
   - `foundation -> component alias -> component consumption`
   to:
   - `foundation -> semantic role -> component alias -> component consumption`
2. introduce the first semantic-role families:
   - `action-*`
   - `field-*`
   - `surface-*`
   - `list-*`
3. migrate high-frequency components first:
   - `ProButton`
   - `ProSelect`
   - `SearchForm`
   - `ProForm`
   - `ProTable`
   - `ProDialog`
   - `ProCard`
   - `ProEmpty`
4. only migrate additional components if one of the following is true:
   - the component already exposes stable size aliases;
   - the geometry is clearly component-library-owned;
   - the geometry belongs to a shared semantic role already in use.
5. do not force-fit components into the current semantic-role families if the
   mapping is weak. In those cases:
   - keep the existing alias layer;
   - document why no semantic-role migration was done yet.

Acceptance:

1. a semantic-role variable can visibly move a group of related components together;
2. a component alias variable can still override only that single component;
3. provider preset maps, CSS preset files, and default tokens remain consistent;
4. Storybook contains explicit regression examples for semantic linkage and
   alias-only override;
5. host verification no longer depends on large duplicate `.ant-*` overrides for
   component-library-owned geometry.

### Phase 8: Unified acceptance

Tasks:

1. run Storybook acceptance against the regression stories added in Phases 6-7;
2. verify root font-size switching scenarios such as:
   - `10px`
   - `12px`
   - `13.333px`
3. verify real host pages after the component-library-side migration is complete,
   starting with `search`;
4. classify each remaining host override:
   - should be deleted
   - should remain host-owned
   - should be converted into a semantic-role or alias override

Acceptance:

1. component-library regression stories are sufficient to validate the majority
   of rem / token behavior before entering host pages;
2. host pages only keep minimal intentional overrides;
3. the final acceptance summary can clearly distinguish:
   - component-library-owned behavior
   - host-owned behavior
   - intentionally deferred behavior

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
