---
'@cvicse/react-components': minor
---

Add `ProConfigProvider.sizePreset` and `sizePresets` so hosts can inject built-in
or custom component size token presets through the existing global CSS variable
path. The built-in `adaptive-rem` preset matches
`@cvicse/react-style-base/presets/adaptive-rem.css`, and user `cssVariables`
continue to override preset values.
