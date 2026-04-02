# Storybook 简明规则

1. 示例优先展示最常见业务场景，不只堆功能点；基础示例要像真实页面。
2. 复杂 story 如果用了 `render: () =>`，必须补 `parameters.docs.source.code`，保证 Code 面板能看到完整示例代码。
3. Props Table 里的复杂类型不要只放裸类型名；用 `summary + detail`，并优先复用 `packages/components/stories/story-type-detail.ts` 补字段说明、备注和示例。
4. 列表、表单、导航这类组合组件，示例要把主链路讲完整，比如查询、重置、分页、批量操作、弹窗联动、折叠等。
5. Story 中的中英文文案不要随手硬编码到组件实现里；组件内部文案统一走 i18n / locale。
6. 组件能力、示例、测试、文档口径要保持一致；改了 props 或行为，相关 story / test / docs 一起同步。
