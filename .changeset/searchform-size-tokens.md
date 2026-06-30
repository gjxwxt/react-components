---
'@cvicse/react-components': minor
'@cvicse/react-style-base': minor
---

## 🎨 Design System

- **`@cvicse/react-style-base`**: Added `SearchForm` dimension tokens to `tokens.css` (defaults in px) and configured `adaptive-rem.css` mappings for rem-based responsive scaling.
- **`@cvicse/react-components`**: `SearchForm` dimension props (`fieldMinWidth`, `fieldMaxWidth`, `labelWidth`) now support string CSS length values in addition to numbers. Removed default hardcoded pixel values; component now delegates to CSS variable fallbacks by default, ensuring layout aligns with global responsive presets.
