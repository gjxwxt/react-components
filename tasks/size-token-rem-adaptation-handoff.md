# Size Token and Rem Adaptation Handoff

Updated: 2026-07-01

## 1. Current Goal

Build a component-library-level size token and rem adaptation strategy so rem-based
host projects do not need to ask the component team for many manual overrides.

Implementation started with `SideBar` and is now moving component by component
through common layout and atomic wrappers.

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

## 5. Next Implementation Step

Phase 1 (`SideBar`), Phase 2 (`ProConfigProvider.sizePreset`), Phase 3
(`SearchForm`), and Phase 4 (`ProForm`) are complete and committed.

Next steps:

1. **Phase 5 (`Atomic and overlay wrappers`)**: finish and verify scoped size
   tokens for `ProButton`, `ProSelect`, `ProAlert`, `ProCard`, `ProEmpty`, and
   `ProDialog`.
2. **Phase 6 (`ProTable`)**: start table rem adaptation after atomic wrappers are
   accepted, following the same token/fallback strategy and treating table
   popovers/dropdowns as separate portal render trees.

## 6. Acceptance Checklist for SideBar (✅ COMPLETED)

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

## 7. Known Dirty Worktree Notes

At the time this handoff was written, the worktree already had unrelated dirty or
untracked files. Do not revert them unless the user explicitly asks.

Relevant known changes from this thread:

1. `.husky/pre-commit` and `.husky/commit-msg` were changed to use
   `corepack pnpm` so hooks use the project pnpm version.
2. The size-token/rem adaptation docs were added after the user requested durable
   handoff documents.

## 8. What Not To Do

1. Do not bulk replace px with rem across the repo.
2. Do not change numeric prop semantics.
3. Do not make `@cvicse/react-components` import `style-base` automatically.
4. Do not use `rem-10` naming unless strict 10px root font-size is guaranteed.
5. Do not globally override native antd selectors from style-base or wrapper
   styles unless the user explicitly accepts host-wide antd impact.
6. Do not stage or commit these changes unless the user asks.
7. Do not add package `exports` to `@cvicse/react-style-base` just for the preset
   CSS path unless compatibility is reviewed; add `presets` to `files` first.
8. Do not assume popup, tooltip, dropdown, modal, or drawer content inherits
   component-root variables. Treat portal content as a separate host during review.
