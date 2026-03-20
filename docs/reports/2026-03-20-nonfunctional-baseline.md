# 非功能观测基线报告

- 生成时间: 2026-03-20T09:21:45.508Z
- 报告文件: `docs\reports\2026-03-20-nonfunctional-baseline.json`

## 1. Bundle 基线

- JS 总体积: 2405.76 KB
- CSS 总体积: 6.24 KB

Top 10 资源（按原始体积）:

| 文件 | 类型 | 原始体积 | gzip 体积 |
| --- | --- | ---: | ---: |
| charts-vendor-8953db47.js | js | 2282.24 KB | 734.47 KB |
| index-76dcc56b.js | js | 123.45 KB | 39.43 KB |
| index-56f32cde.css | css | 6.24 KB | 2.05 KB |
| index-480b0d73.js | js | 0.07 KB | 0.08 KB |

## 2. a11y 相关警告基线

- 统计口径: `Can't perform a React state update on an unmounted component`
- 本次计数: 4

说明: 当前仅做基线观测，不作为 CI 阻断阈值。
