---
'@cvicse/react-components': minor
'@cvicse/react-style-base': patch
---

Move `SideBar` default size values into shared CSS tokens and style fallbacks so
rem/adaptive hosts can override the component through `--cvicse-sidebar-*`
variables without losing existing `number -> px` prop semantics.

Also scope collapsed submenu popups and collapsed leaf-item tooltips to the same
SideBar variable layer so rem/adaptive hosts can keep popup text and spacing in
sync with the inline menu.

Collapsed submenu popup item geometry now overrides antd's default px height and
line-height, and collapsed icon/title slots are normalized so hidden title text
and antd icon defaults do not change item height under zoom.

Collapsed top-level menu items now also consume SideBar item size tokens for
margin, width, height, and line-height. The collapsed icon target offset is
computed from the final collapsed width token instead of the animated item width,
so expand/collapse keeps the existing one-way icon animation.

SideBar radius values are also exposed as size tokens. Defaults stay px-based,
while rem/adaptive hosts can override container, menu-item, popup, popup-item,
and footer-toggle radius variables together with the rest of the size preset.

Compatibility:

- existing numeric `width`, `collapsedWidth`, and `dimensions` props still resolve
  to `px`
- explicit props and local CSS variables still override default size tokens
- collapsed submenu hover popups are no longer blocked by controlled inline
  `openKeys`

Upgrade:

- no host change is required for current px-based usage
- rem/adaptive hosts can start overriding `--cvicse-sidebar-*` tokens instead of
  passing per-instance default dimension overrides
