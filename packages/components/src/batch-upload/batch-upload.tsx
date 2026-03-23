import React from 'react';
import { Alert, Upload } from 'antd';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export type BatchUploadResultStatus = 'done' | 'error';

export interface BatchUploadResultItem {
  uid: string;
  status: BatchUploadResultStatus;
  errorMessage?: string;
  response?: unknown;
}

export interface BatchUploadSubmitContext {
  files: UploadFile[];
  failedFiles: UploadFile[];
  signal: AbortSignal;
  setFileStatus: (uid: string, status: BatchUploadResultStatus, errorMessage?: string) => void;
}

export interface BatchUploadSummary {
  successCount: number;
  errorCount: number;
  errors: Array<{ uid: string; name: string; message: string }>;
}

export interface BatchUploadProps extends Omit<UploadProps, 'onChange' | 'fileList'> {
  fileList?: UploadFile[];
  defaultFileList?: UploadFile[];
  onFileListChange?: (fileList: UploadFile[]) => void;
  onSubmitUpload?: (context: BatchUploadSubmitContext) => Promise<BatchUploadResultItem[] | void>;
  onRetry?: (files: UploadFile[]) => void;
  onComplete?: (summary: BatchUploadSummary) => void;
  uploading?: boolean;
  onUploadingChange?: (uploading: boolean) => void;
  showUploadButton?: boolean;
  showSummary?: boolean;
  uploadText?: React.ReactNode;
  uploadingText?: React.ReactNode;
  cancelText?: React.ReactNode;
  retryText?: React.ReactNode;
  clearText?: React.ReactNode;
  /** 拖拽区域主提示文字，默认"点击或拖拽文件到此区域上传" */
  dragText?: React.ReactNode;
  /** 拖拽区域副提示文字，默认显示支持格式说明 */
  dragHintText?: React.ReactNode;
  dataTestid?: string;
  /** @deprecated 请改用 dataTestid */
  'data-testid'?: string;
}

const getFileErrorMessage = (file: UploadFile): string =>
  (
    (file.error as { message?: string } | undefined)?.message ??
    file.response ??
    file.percent?.toString()
  )?.toString() ?? '上传失败';

const buildSummary = (fileList: UploadFile[]): BatchUploadSummary => {
  let successCount = 0;
  const errors: BatchUploadSummary['errors'] = [];

  fileList.forEach((file) => {
    if (file.status === 'done') {
      successCount += 1;
      return;
    }
    if (file.status === 'error') {
      errors.push({
        uid: file.uid,
        name: file.name,
        message: getFileErrorMessage(file),
      });
    }
  });

  return {
    successCount,
    errorCount: errors.length,
    errors,
  };
};

export const BatchUpload: React.FC<BatchUploadProps> = ({
  fileList,
  defaultFileList = [],
  onFileListChange,
  onSubmitUpload,
  onRetry,
  onComplete,
  uploading,
  onUploadingChange,
  showUploadButton,
  showSummary = true,
  uploadText = '开始上传',
  uploadingText = '上传中...',
  cancelText = '取消上传',
  retryText = '重试失败项',
  clearText = '清空列表',
  dragText = '点击或拖拽文件到此区域上传',
  dragHintText,
  className,
  dataTestid,
  'data-testid': explicitTestId,
  multiple = true,
  accept = '.csv,.xlsx,.xls,.json',
  disabled,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const isControlled = fileList !== undefined;
  const isUploadingControlled = uploading !== undefined;
  const [innerFileList, setInnerFileList] = React.useState<UploadFile[]>(defaultFileList);
  const [innerUploading, setInnerUploading] = React.useState(false);

  const mergedFileList = isControlled ? fileList : innerFileList;
  const mergedUploading = isUploadingControlled ? Boolean(uploading) : innerUploading;
  const mergedShowUploadButton = showUploadButton ?? Boolean(onSubmitUpload);
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'batch-upload', 'uploader');
  const abortControllerRef = React.useRef<AbortController | null>(null);

  // 用 ref 持有最新 fileList，避免 setFileStatus 在异步上传过程中捕获旧快照
  const fileListRef = React.useRef<UploadFile[]>(mergedFileList);

  fileListRef.current = mergedFileList;

  // summary 从 mergedFileList 派生，受控模式下外部更新也能同步
  const summary = React.useMemo<BatchUploadSummary | null>(
    () => (showSummary && mergedFileList.length > 0 ? buildSummary(mergedFileList) : null),
    [showSummary, mergedFileList],
  );

  const failedFiles = React.useMemo(
    () => mergedFileList.filter((file) => file.status === 'error'),
    [mergedFileList],
  );

  const mergedDragHintText =
    dragHintText !== undefined ? dragHintText : `当前支持 ${accept.split(',').join(' / ')}，默认手动上传模式。`;

  const emitComplete = React.useCallback(
    (nextFileList: UploadFile[]) => {
      onComplete?.(buildSummary(nextFileList));
    },
    [onComplete],
  );

  const updateFileList = React.useCallback(
    (nextFileList: UploadFile[]) => {
      fileListRef.current = nextFileList;
      if (!isControlled) {
        setInnerFileList(nextFileList);
      }
      onFileListChange?.(nextFileList);
    },
    [isControlled, onFileListChange],
  );

  const setUploadingState = React.useCallback(
    (nextUploading: boolean) => {
      if (!isUploadingControlled) {
        setInnerUploading(nextUploading);
      }
      onUploadingChange?.(nextUploading);
    },
    [isUploadingControlled, onUploadingChange],
  );

  const setFileStatus: BatchUploadSubmitContext['setFileStatus'] = React.useCallback(
    (uid, status, errorMessage) => {
      // 使用 ref 读取最新 fileList，避免异步逐条回写时的 stale closure 问题
      const nextFileList = fileListRef.current.map((file) => {
        if (file.uid !== uid) return file;
        if (status === 'error') {
          return {
            ...file,
            status,
            error: { message: errorMessage ?? '上传失败' } as Error,
          };
        }
        return { ...file, status };
      });
      updateFileList(nextFileList);
    },
    [updateFileList],
  );

  const applySubmitResults = React.useCallback(
    (results: BatchUploadResultItem[]) => {
      if (!results.length) return;
      const resultMap = new Map(results.map((item) => [item.uid, item]));
      const nextFileList = fileListRef.current.map((file) => {
        const result = resultMap.get(file.uid);
        if (!result) return file;
        if (result.status === 'error') {
          return {
            ...file,
            status: result.status,
            error: { message: result.errorMessage ?? '上传失败' } as Error,
            response: result.response,
          };
        }
        return {
          ...file,
          status: result.status,
          response: result.response,
          error: undefined,
        };
      });
      updateFileList(nextFileList);
    },
    [updateFileList],
  );

  const handleSubmitUpload = async () => {
    if (!onSubmitUpload || mergedUploading || mergedFileList.length === 0) return;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setUploadingState(true);

    try {
      const results = await onSubmitUpload({
        files: mergedFileList,
        failedFiles,
        signal: controller.signal,
        setFileStatus,
      });
      if (Array.isArray(results)) {
        applySubmitResults(results);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        const message = (error as { message?: string } | undefined)?.message ?? '上传失败';
        // 只把尚未成功（非 done）的文件标为 error，保留已成功文件的状态
        const nextFileList = fileListRef.current.map((file) => {
          if (file.status === 'done') return file;
          return {
            ...file,
            status: 'error' as const,
            error: { message } as Error,
          };
        });
        updateFileList(nextFileList);
      }
    } finally {
      setUploadingState(false);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      emitComplete(fileListRef.current);
    }
  };

  const handleCancelUpload = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      return;
    }
    if (mergedUploading) {
      setUploadingState(false);
      emitComplete(fileListRef.current);
    }
  };

  const handleRetry = () => {
    if (!onRetry || mergedUploading || failedFiles.length === 0) return;
    onRetry(failedFiles);
  };

  return (
    <div className={cx(styles.root, className)}>
      <div className={styles.draggerWrap}>
        <Upload.Dragger
          data-testid={testId}
          fileList={mergedFileList}
          beforeUpload={() => false}
          onChange={({ fileList: nextFileList }) => updateFileList(nextFileList)}
          multiple={multiple}
          accept={accept}
          disabled={disabled || mergedUploading}
          {...restProps}
        >
          <p>{dragText}</p>
          {mergedDragHintText ? <p>{mergedDragHintText}</p> : null}
        </Upload.Dragger>
      </div>

      <div className={styles.actions}>
        {mergedShowUploadButton ? (
          <ProButton
            size="small"
            type="primary"
            loading={mergedUploading}
            disabled={disabled || mergedFileList.length === 0}
            onClick={handleSubmitUpload}
            dataTestid={createTestId(dataTestid ?? 'batch-upload', 'submit')}
          >
            {mergedUploading ? uploadingText : uploadText}
          </ProButton>
        ) : null}

        {onRetry ? (
          <ProButton
            size="small"
            disabled={disabled || mergedUploading || failedFiles.length === 0}
            onClick={handleRetry}
            dataTestid={createTestId(dataTestid ?? 'batch-upload', 'retry')}
          >
            {retryText}
          </ProButton>
        ) : null}

        <ProButton
          size="small"
          disabled={!mergedUploading}
          onClick={handleCancelUpload}
          dataTestid={createTestId(dataTestid ?? 'batch-upload', 'cancel')}
        >
          {cancelText}
        </ProButton>

        <ProButton
          size="small"
          onClick={() => updateFileList([])}
          disabled={disabled || mergedUploading || !mergedFileList.length}
          dataTestid={createTestId(dataTestid ?? 'batch-upload', 'clear')}
        >
          {clearText}
        </ProButton>
      </div>

      {showSummary && summary ? (
        <div className={styles.summary}>
          <span>成功 {summary.successCount} 个</span>
          <span>失败 {summary.errorCount} 个</span>
          {summary.errors.length ? (
            <Alert
              type="error"
              showIcon
              className={styles.errorAlert}
              message={summary.errors.map((item) => `${item.name}：${item.message}`).join('；')}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};
