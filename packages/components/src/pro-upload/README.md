# ProUpload API

## 组件定位

`ProUpload` 用于文件上传场景，支持单文件与多文件模式，内置上传流程控制、错误汇总与失败项重试能力。

## 测试标识约定

1. 推荐使用 `dataTestid` 作为组件入参。
2. 同时兼容外部直接透传 `'data-testid'`，且显式传入时优先级更高。
3. 组件最终渲染的 DOM 属性统一为标准 `data-testid`。

## 关键能力

1. 通过 `onSubmitUpload` 接管实际上传逻辑。
2. 通过 `failedFiles` 快速识别失败文件，支持二次重试。
3. 通过 `onComplete` 在流程结束（包括取消）后统一收口。

## 主要 Props

| Prop                | 类型                                                                          | 默认值                  | 说明                                 |
| ------------------- | ----------------------------------------------------------------------------- | ----------------------- | ------------------------------------ |
| `fileList`          | `UploadFile[]`                                                                | -                       | 受控文件列表                         |
| `defaultFileList`   | `UploadFile[]`                                                                | `[]`                    | 非受控初始文件列表                   |
| `onFileListChange`  | `(fileList: UploadFile[]) => void`                                            | -                       | 文件列表变化回调                     |
| `onSubmitUpload`    | `(context: ProUploadSubmitContext) => Promise<ProUploadResultItem[] \| void>` | -                       | 上传提交回调                         |
| `onRetry`           | `(files: UploadFile[]) => void`                                               | -                       | 点击“重试失败项”回调，仅回传失败文件 |
| `onComplete`        | `(summary: ProUploadSummary) => void`                                         | -                       | 上传流程结束回调（含 cancel）        |
| `uploading`         | `boolean`                                                                     | -                       | 受控上传状态                         |
| `onUploadingChange` | `(uploading: boolean) => void`                                                | -                       | 上传状态变化回调                     |
| `showSummary`       | `boolean`                                                                     | `true`                  | 是否显示成功/失败汇总                |
| `maxCount`          | `number`                                                                      | -                       | 最大文件数（透传 Upload）            |
| `accept`            | `string`                                                                      | `.csv,.xlsx,.xls,.json` | 文件类型（透传 Upload）              |

## onSubmitUpload Context

```ts
interface ProUploadSubmitContext {
  files: UploadFile[];
  failedFiles: UploadFile[];
  signal: AbortSignal;
  setFileStatus: (uid: string, status: 'done' | 'error', errorMessage?: string) => void;
}
```

- `files`：本轮提交的文件列表。
- `failedFiles`：当前文件列表中状态为 `error` 的文件，可用于优先重试策略。
- `signal`：上传中断信号，组件触发取消时会 `abort`。
- `setFileStatus`：支持业务在上传过程中逐条回写状态。

## 完成态回调

```ts
interface ProUploadSummary {
  successCount: number;
  errorCount: number;
  errors: Array<{ uid: string; name: string; message: string }>;
}
```

`onComplete(summary)` 在以下场景触发：

1. `onSubmitUpload` 正常结束；
2. `onSubmitUpload` 异常结束；
3. 上传流程被取消（cancel）。
