# Size Token and Rem Adaptation Handoff

Updated: 2026-07-03

## 1. Current Status

The component-library-level size token and rem adaptation work is complete for the
current migration batch.

Completed phases:

1. `SideBar`
2. `ProConfigProvider.sizePreset="adaptive-rem"`
3. `SearchForm`
4. `ProForm`
5. atomic / overlay wrappers:
   - `ProButton`
   - `ProSelect`
   - `ProAlert`
   - `ProCard`
   - `ProEmpty`
   - `ProDialog`
6. `ProTable`
7. four-layer size model upgrade:
   - `foundation -> semantic role -> component alias -> component consumption`
8. unified Storybook + host acceptance for the current batch

The task is no longer in "keep implementing the same batch" mode. Future work
should be treated as either:

1. a new component audit;
2. a host-specific ownership clarification;
3. a follow-up semantic-role expansion with a clear reuse case.

## 2. User-approved Direction

The user agreed with these points:

1. Existing `number -> px` behavior must not be changed.
2. Add a size-token layer.
3. Use 10px design baseline for rem preset values.
4. Provide official rem/adaptive presets.
5. Use `SideBar` as the first sample.
6. Keep the plan global, but implement component by component.
7. Rem host projects should not need to override many variables manually.
8. Prefer one-line preset usage, such as:

```ts
import '@cvicse/react-style-base/presets/adaptive-rem.css';
```

or:

```tsx
<ProConfigProvider sizePreset="adaptive-rem">
  <App />
</ProConfigProvider>
```

Implementation note for provider preset:

1. Current `ProConfigProvider` has no DOM root wrapper.
2. Do not add a wrapper by default for `sizePreset`.
3. Do not mutate `document.documentElement` by default.
4. Resolve `sizePreset` to a variable map and merge it into the existing
   `<style data-cvicse-theme-vars>` injection path before user `cssVariables`.

## 3. Key Findings

### 3.1 SideBar inline defaults block presets

Current `SideBar` has `SIDE_BAR_DIMENSION_DEFAULTS` and injects converted values
as inline CSS variables by default.

Impact:

1. Root-level preset variables cannot override those inline defaults.
2. This must be fixed before a rem preset can be useful.

Required correction:

1. Defaults move to `tokens.css` or CSS fallback.
2. Inline variables are emitted only for explicit props.
3. Keep raw props before applying defaults. Avoid destructuring defaults such as
   `width = SIDE_BAR_DIMENSION_DEFAULTS.width`, because it loses whether the user
   explicitly provided a value.

### 3.2 Current style-base root font-size is adaptive

`packages/style-base/normalize.css` sets:

```css
html {
  font-size: max(calc(100vw / 144), 10px);
}
```

Impact:

1. This is not strict `1rem = 10px`.
2. The primary preset should be called `adaptive-rem`.
3. A strict `rem-10` name would be misleading unless a host guarantees
   `html { font-size: 10px; }`.

### 3.3 Atomic wrappers must stay scoped

Wrappers such as `ProButton`, `ProSelect`, and `ProDialog` should not globally
override native antd selectors. The accepted rule is to add stable
component-library classes such as `.cvicse-pro-button`,
`.cvicse-pro-select-popup`, or `.cvicse-pro-dialog-root`, then consume
`--cvicse-*` variables only under those classes.

Reason:

1. Direct host usage of native antd components must remain host-owned.
2. Antd sizing tokens are mostly numeric and generate px; rem strings are not a
   stable `ThemeConfig` contract.
3. Portal content, such as Select dropdowns and Modal overlays, needs a scoped
   root/popup class because it does not reliably inherit component-root styling.

## 4. Files To Read Before Continuing

Read in this order:

1. `AGENTS.md`
2. `docs/rules.md`
3. `docs/size-token-rem-adaptation-decision.md`
4. `tasks/size-token-rem-adaptation-plan.md`
5. `tasks/side-bar-size-token-rem-debugging-summary.md`
6. `packages/components/src/side-bar/side-bar.tsx`
7. `packages/components/src/side-bar/style/index.ts`
8. `packages/style-base/tokens.css`
9. `packages/style-base/normalize.css`
10. `docs/api-compatibility-boundaries.md`

## 5. Accepted End State For This Batch

The current batch is accepted with these boundaries:

1. Component-library-owned geometry is handled through scoped `cvicse-*`
   wrapper / popup classes plus `--cvicse-*` size variables.
2. Native antd components used directly by hosts remain host-owned.
3. `native antd table` cell padding and `pagination` internals remain host-owned
   even when rendered inside `ProTable`.
4. The preferred override chain is now:
   - foundation token
   - semantic role token
   - component alias token
   - local instance override
5. Existing explicit prop semantics remain unchanged:
   - `number -> px`
   - string CSS length passes through unchanged
6. Storybook must continue to prove two patterns separately:
   - semantic role override changes a group of related components
   - component alias override changes only one component

## 6. Current Verification Summary

Verified in the current batch:

1. focused component tests
2. package lint / typecheck / test
3. `pnpm api:check`
4. `pnpm build:packages`
5. `pnpm storybook:build`
6. `pnpm changeset:check`
7. `pnpm release:check`

Host-side ownership conclusions are recorded in:

1. `tasks/search-host-antd-override-mapping.md`

Primary regression stories now exist for:

1. `ProButton`
2. `ProSelect`
3. `ProAlert`
4. `ProCard`
5. `ProDialog`
6. `SearchForm`
7. `ProForm`
8. `ProTable`

## 7. Acceptance Checklist for SideBar (✅ COMPLETED)

- [x] Existing default visual output is stable.
- [x] Default render does not inline all dimension defaults.
- [x] Explicit numeric props still output px.
- [x] Explicit string props pass through unchanged.
- [x] Preset variables can affect `SideBar` without passing `dimensions`.
- [x] Explicit props override preset variables.
- [x] Collapse and expand icon movement remains smooth.
- [x] Collapsed icons are centered (now uses `collapsedIconWidth`).
- [x] Popup submenu padding and width remain correct.
- [x] Header logo and title remain stable during collapse.
- [x] Targeted tests pass (413 tests passed, coverage added for new APIs).
- [x] Storybook has default and preset examples (added `CollapsedIconDemo`).
- [x] If the change was validated in a real host project, package output was rebuilt first.

## 8. Known Dirty Worktree Notes

At the time this handoff was written, the worktree already had unrelated dirty or
untracked files. Do not revert them unless the user explicitly asks.

Relevant known changes from this thread:

1. `.husky/pre-commit` and `.husky/commit-msg` were changed to use
   `corepack pnpm` so hooks use the project pnpm version.
2. The size-token/rem adaptation docs were added after the user requested durable
   handoff documents.

## 9. What Not To Do

1. Do not bulk replace px with rem across the repo.
2. Do not change numeric prop semantics.
3. Do not make `@cvicse/react-components` import `style-base` automatically.
4. Do not use `rem-10` naming unless strict 10px root font-size is guaranteed.
5. Do not globally override native antd selectors from style-base or wrapper
   styles unless the user explicitly accepts host-wide antd impact.
6. Do not reopen the completed Phase 6 / Phase 7 batch just to mechanically
   replace more px literals. New work must be justified by clear ownership or
   real cross-component reuse.
7. Do not stage or commit these changes unless the user asks.
8. Do not add package `exports` to `@cvicse/react-style-base` just for the preset
   CSS path unless compatibility is reviewed; add `presets` to `files` first.
9. Do not assume popup, tooltip, dropdown, modal, or drawer content inherits
   component-root variables. Treat portal content as a separate host during review.
