# 非功能观测基线报告

- 生成时间：2026-03-23T01:35:31.841Z
- 基线 JSON：`docs\reports\2026-03-23-nonfunctional-baseline.json`
- Latest JSON：`docs\reports\nonfunctional-latest.json`

## 1. Bundle 基线

- JS 总体积：2406.66 KB
- CSS 总体积：6.24 KB
- Entry JS 体积：124.42 KB
- Async JS 体积：2282.24 KB
- 最大资源：charts-vendor-8953db47.js (2282.24 KB)

Top 10 资源（按原始体积）：

| 文件 | 类型 | Entry | 原始体积 | gzip 体积 |
| --- | --- | --- | ---: | ---: |
| charts-vendor-8953db47.js | js | - | 2282.24 KB | 734.47 KB |
| index-a90d04ca.js | js | Y | 124.35 KB | 39.64 KB |
| index-56f32cde.css | css | - | 6.24 KB | 2.05 KB |
| index-480b0d73.js | js | Y | 0.07 KB | 0.08 KB |

## 2. a11y 相关 warning 基线

- 统计口径：`Can't perform a React state update on an unmounted component`
- 当前计数：4

说明：该报告用于趋势追踪，是否阻断以阈值检查脚本为准。
