# Migration Rules and Codemod Baseline

## Rule 1: Wrapper First

- Implement React components as thin wrappers over antd components.
- Preserve old component name and compatibility props where needed.

## Rule 2: Compatibility Mapping

- Vue `v-model` style visibility props map to explicit React controlled props (e.g. `dialogVisible`).
- Vue event names map to React callback props (e.g. `actionClick` -> `onActionClick`).

## Rule 3: Data Test IDs

- Use normalized `scope--name` format.
- Keep `dataTestid` as optional scope override.

## Rule 4: Props Pass-through

- Extend antd prop types and pass unknown props through to underlying antd component.
- Add only minimal wrapper-specific props (`dashed`, `showActions`, etc.).

## Rule 5: Test-first Template

For each migrated component:

1. Add failing tests for render + compatibility props + callbacks + testid.
2. Implement minimal wrapper code.
3. Run component-level tests and full monorepo CI.

## Rule 6: Storybook Template

For each migrated component:

1. Add at least one default story and one behavior story.
2. Keep stories focused on compatibility props and expected usage.

## Rule 7: Secondary-Development Preservation Checklist

For each migrated component, you must explicitly verify secondary-development assets from Vue implementation:

1. Scenario capability: keep composed behaviors (search/pagination/column settings/form dependencies/dynamic rows) instead of only base UI wrappers.
2. Interaction enhancement: preserve custom behaviors (e.g. nested drawer resize, real overflow tooltip enablement).
3. Testing contract: keep `data-testid` and compatibility props/events (`dialogVisible`, `drawerVisible`, etc.).
4. Extensibility contract: preserve slot/render extensibility via React children/render props.

Delivery requirement per component:

1. Add a short parity note: `restored / replaced / not-restored`.
2. If not restored, record fallback plan and impact before merge.
