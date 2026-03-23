# Pilot Evaluation (ProButton / ProCard / ProDialog)

## Scope

- Components: `ProButton`, `ProCard`, `ProDialog`
- Framework baseline: `React16 + Antd4`
- Delivery baseline: monorepo CI + Storybook examples

## Outcome

1. Functional migration finished for all 3 pilot components.
2. Test coverage added for key interactions and compatibility behaviors.
3. Storybook stories added and `build-storybook` passes.
4. Monorepo `pnpm run ci` passes end-to-end.

## Quantitative Snapshot

1. New/updated component tests: 12 (pilot only)
2. Total components package tests passing: 14
3. CI pipeline status: passing (`lint + typecheck + test + build`)
4. Storybook build status: passing

## Risks Observed

1. `ProCard` dropdown emits a React unmounted-state warning in jsdom tests (non-blocking, runtime behavior unaffected).
2. Storybook on this stack requires Babel TypeScript preset to parse TS syntax in component files.
3. Cross-package source-path mapping can break package build if runtime imports point to sibling source files.

## Decisions for Next Batch

1. Keep Antd-wrapper migration pattern as default.
2. Keep compatibility props/events in wrapper layer, while passing through antd props by default.
3. Keep per-component TDD as mandatory gate before implementation.
