---
'@cvicse/react-components': patch
'@cvicse/react-style-base': patch
---

收口组件库历史 API 双轨入口，统一主路径协议并保持 antd 参数透传能力：

- ProNavigation 移除 legacy actions/user 兼容分支，仅保留 `actions` + `user` 语义模型。
- ProTable 移除 `onColumnVisibilityChange`，统一使用 `onVisibleColumnKeysChange`。
- ProSteps 移除废弃的 `isHorizontal` 入口，统一按 `direction` 控制方向。
- ProDialog / ProDrawer 可见性协议统一为 `open`，并同步 stories、demo 与测试。
