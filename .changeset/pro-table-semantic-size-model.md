---
'@cvicse/react-components': minor
'@cvicse/react-style-base': minor
---

Complete the current rem / size-token migration batch for `ProTable` and the
shared four-layer size model.

### `@cvicse/react-components`

- add scoped rem/token control coverage for `SearchForm`, `ProForm`, and
  `ProTable.search` native antd controls under stable `cvicse-*` wrapper /
  popup classes
- move `ProTable` owned geometry to scoped size variables, including root/search
  split layout, toolbar spacing, selection alert, column setting panel, empty
  state, and fullscreen container
- add regression stories and focused tests that prove both:
  - semantic-role overrides can move related components together
  - component alias overrides still affect only one component

### `@cvicse/react-style-base`

- add the first stable semantic role size families:
  - `action-*`
  - `field-*`
  - `surface-*`
  - `list-*`
- make component alias tokens reference semantic role defaults where ownership is
  stable, while keeping existing alias hooks public and backward-compatible
- extend the built-in `adaptive-rem` preset coverage for picker panel, choice /
  switch geometry, and `ProTable` size tokens

Compatibility:

- explicit numeric props still keep `number -> px` semantics
- string CSS lengths still pass through unchanged
- direct host usage of native antd remains host-owned and is not globally resized
  by the component library preset
