import React from 'react';
import { Alert, Upload } from 'antd';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

import { createTestId } from '@cvicse/react-utils';
import uploadIllustration from '../assets/illustrations/pro-upload/upload.svg';
import uploadedIllustration from '../assets/illustrations/pro-upload/uploaded.svg';
import { ProButton } from '../pro-button/index.js';
import { useLocale } from '../locale/useLocale.js';
import { useStyles } from './style/index.js';

export type ProUploadResultStatus = 'done' | 'error';

export interface ProUploadResultItem {
  uid: string;
  status: ProUploadResultStatus;
  errorMessage?: string;
  response?: unknown;
}

export interface ProUploadSubmitContext {
  files: UploadFile[];
  failedFiles: UploadFile[];
  signal: AbortSignal;
  setFileStatus: (uid: string, status: ProUploadResultStatus, errorMessage?: string) => void;
}

export interface ProUploadSummary {
  successCount: number;
  errorCount: number;
  errors: Array<{ uid: string; name: string; message: string }>;
}

export interface ProUploadProps extends Omit<UploadProps, 'onChange' | 'fileList' | 'data-testid'> {
  /** 当前选中的文件列表（受控模式） */
  fileList?: UploadFile[];
  /** 默认选中的文件列表（非受控模式） */
  defaultFileList?: UploadFile[];
  /** 文件列表发生变化（增删、状态改变）时的回调 */
  onFileListChange?: (fileList: UploadFile[]) => void;
  /** 点击主上传按钮时触发，需返回 Promise 以管控上传生命周期，注入了重试、失败隔离等能力 */
  onSubmitUpload?: (context: ProUploadSubmitContext) => Promise<ProUploadResultItem[] | void>;
  /** 当上传失败后，用户点击重试按钮触发此回调 */
  onRetry?: (files: UploadFile[]) => void;
  /** 所有文件（无论成功失败）上传流程结束后的汇总回调 */
  onComplete?: (summary: ProUploadSummary) => void;
  /** 当前是否处于上传中状态（受控模式） */
  uploading?: boolean;
  /** 上传状态改变时的回调（如开始、结束、取消） */
  onUploadingChange?: (uploading: boolean) => void;
  /** 是否渲染“开始上传”的主按钮（如果希望页面外部接管上传则传 false） */
  showUploadButton?: boolean;
  /** 上传完成后是否显示带有错误明细的报告/汇总 Alert, 默认 false */
  showSummary?: boolean;
  /** 是否显示“取消上传”按钮，默认 false */
  showCancelButton?: boolean;
  /** 是否显示“清空列表”按钮，默认 false */
  showClearButton?: boolean;
  /** 上传按钮默认文案 */
  uploadText?: React.ReactNode;
  /** 上传中按钮文案 */
  uploadingText?: React.ReactNode;
  /** 取消/中断上传按钮的文案 */
  cancelText?: React.ReactNode;
  /** 重试按钮的文案 */
  retryText?: React.ReactNode;
  /** 清空列表按钮的文案 */
  clearText?: React.ReactNode;
  /** 拖拽区域主提示文字，默认"点击或拖拽文件到此区域上传" */
  dragText?: React.ReactNode;
  /** 拖拽区域副提示文字，默认显示支持格式说明 */
  dragHintText?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const getFileErrorMessage = (file: UploadFile, fallbackMessage: string): string =>
  (
    (file.error as { message?: string } | undefined)?.message ??
    file.response ??
    file.percent?.toString()
  )?.toString() ?? fallbackMessage;

const buildSummary = (fileList: UploadFile[], fallbackErrorMessage: string): ProUploadSummary => {
  let successCount = 0;
  const errors: ProUploadSummary['errors'] = [];

  fileList.forEach((file) => {
    if (file.status === 'done') {
      successCount += 1;
      return;
    }
    if (file.status === 'error') {
      errors.push({
        uid: file.uid,
        name: file.name,
        message: getFileErrorMessage(file, fallbackErrorMessage),
      });
    }
  });

  return {
    successCount,
    errorCount: errors.length,
    errors,
  };
};

export const ProUpload: React.FC<ProUploadProps> = ({
  fileList,
  defaultFileList = [],
  onFileListChange,
  onSubmitUpload,
  onRetry,
  onComplete,
  uploading,
  onUploadingChange,
  showUploadButton = false,
  showSummary = false,
  showCancelButton = false,
  showClearButton = false,
  uploadText,
  uploadingText,
  cancelText,
  retryText,
  clearText,
  dragText,
  dragHintText,
  className,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  multiple = false,
  accept = '.csv,.xlsx,.xls,.json',
  disabled,
  ...restProps
}) => {
  const locale = useLocale('ProUpload');
  const { styles, cx } = useStyles();
  const mergedUploadText = uploadText ?? locale.uploadText;
  const mergedUploadingText = uploadingText ?? locale.uploadingText;
  const mergedCancelText = cancelText ?? locale.cancelText;
  const mergedRetryText = retryText ?? locale.retryText;
  const mergedClearText = clearText ?? locale.clearText;
  const mergedDragText = dragText ?? locale.dragText;
  const isControlled = fileList !== undefined;
  const isUploadingControlled = uploading !== undefined;
  const [innerFileList, setInnerFileList] = React.useState<UploadFile[]>(defaultFileList);
  const [innerUploading, setInnerUploading] = React.useState(false);

  const mergedFileList = isControlled ? fileList : innerFileList;
  const mergedUploading = isUploadingControlled ? Boolean(uploading) : innerUploading;
  const mergedShowUploadButton = showUploadButton;
  // 与组件库其余组件保持一致：显式 data-testid 优先于 dataTestid 派生值。
  const testId = explicitDataTestid ?? createTestId(dataTestid ?? 'pro-upload', 'uploader');
  const abortControllerRef = React.useRef<AbortController | null>(null);
  const submitSequenceRef = React.useRef(0);
  const activeSubmitIdRef = React.useRef<number | null>(null);

  // 用 ref 持有最新 fileList，避免 setFileStatus 在异步上传过程中捕获旧快照
  const fileListRef = React.useRef<UploadFile[]>(mergedFileList);

  fileListRef.current = mergedFileList;

  // summary 从 mergedFileList 派生，受控模式下外部更新也能同步
  const summary = React.useMemo<ProUploadSummary | null>(
    () =>
      showSummary && mergedFileList.length > 0
        ? buildSummary(mergedFileList, locale.uploadError)
        : null,
    [showSummary, mergedFileList, locale.uploadError],
  );

  const failedFiles = React.useMemo(
    () => mergedFileList.filter((file) => file.status === 'error'),
    [mergedFileList],
  );

  const mergedDragHintText =
    dragHintText !== undefined ? dragHintText : locale.dragHint(accept.split(',').join(' / '));
  const hasSelectedFiles = mergedFileList.length > 0;
  const dragIllustration = hasSelectedFiles ? uploadedIllustration : uploadIllustration;

  const emitComplete = React.useCallback(
    (nextFileList: UploadFile[]) => {
      onComplete?.(buildSummary(nextFileList, locale.uploadError));
    },
    [onComplete, locale.uploadError],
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

  const finalizeSubmit = React.useCallback(
    (submitId: number) => {
      if (activeSubmitIdRef.current !== submitId) {
        return;
      }

      activeSubmitIdRef.current = null;
      abortControllerRef.current = null;
      setUploadingState(false);
      emitComplete(fileListRef.current);
    },
    [emitComplete, setUploadingState],
  );

  const isLatestSubmit = React.useCallback((submitId: number, controller: AbortController) => {
    // 取消上传后，业务侧 Promise 仍可能晚到 resolve/reject，这里统一拦截旧批次回写。
    return (
      activeSubmitIdRef.current === submitId &&
      abortControllerRef.current === controller &&
      !controller.signal.aborted
    );
  }, []);

  const setFileStatus: ProUploadSubmitContext['setFileStatus'] = React.useCallback(
    (uid, status, errorMessage) => {
      // 使用 ref 读取最新 fileList，避免异步逐条回写时的 stale closure 问题
      const nextFileList = fileListRef.current.map((file) => {
        if (file.uid !== uid) return file;
        if (status === 'error') {
          return {
            ...file,
            status,
            error: { message: errorMessage ?? locale.uploadError } as Error,
          };
        }
        return {
          ...file,
          status,
          error: undefined,
        };
      });
      updateFileList(nextFileList);
    },
    [locale.uploadError, updateFileList],
  );

  const applySubmitResults = React.useCallback(
    (results: ProUploadResultItem[]) => {
      if (!results.length) return;
      const resultMap = new Map(results.map((item) => [item.uid, item]));
      const nextFileList = fileListRef.current.map((file) => {
        const result = resultMap.get(file.uid);
        if (!result) return file;
        if (result.status === 'error') {
          return {
            ...file,
            status: result.status,
            error: { message: result.errorMessage ?? locale.uploadError } as Error,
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
    [locale.uploadError, updateFileList],
  );

  const handleSubmitUpload = async () => {
    if (!onSubmitUpload || mergedUploading || mergedFileList.length === 0) return;

    const controller = new AbortController();
    const submitId = submitSequenceRef.current + 1;
    submitSequenceRef.current = submitId;
    activeSubmitIdRef.current = submitId;
    abortControllerRef.current = controller;
    setUploadingState(true);

    try {
      const results = await onSubmitUpload({
        files: mergedFileList,
        failedFiles,
        signal: controller.signal,
        setFileStatus,
      });
      if (!isLatestSubmit(submitId, controller)) {
        return;
      }
      if (Array.isArray(results)) {
        applySubmitResults(results);
      }
    } catch (error) {
      if (!isLatestSubmit(submitId, controller)) {
        return;
      }
      const message = (error as { message?: string } | undefined)?.message ?? locale.uploadError;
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
    } finally {
      if (abortControllerRef.current === controller) {
        finalizeSubmit(submitId);
      }
    }
  };

  React.useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
      activeSubmitIdRef.current = null;
    };
  }, []);

  const handleCancelUpload = () => {
    if (abortControllerRef.current && activeSubmitIdRef.current !== null) {
      abortControllerRef.current.abort();
      finalizeSubmit(activeSubmitIdRef.current);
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
          <div className={styles.draggerContent}>
            <img
              src={dragIllustration}
              alt=""
              aria-hidden="true"
              className={styles.illustration}
              data-testid={createTestId(dataTestid ?? 'pro-upload', 'illustration')}
            />
            <p className={styles.dragTitle}>{mergedDragText}</p>
            {mergedDragHintText ? <p className={styles.dragHint}>{mergedDragHintText}</p> : null}
          </div>
        </Upload.Dragger>
      </div>

      {mergedShowUploadButton || onRetry || showCancelButton || showClearButton ? (
        <div className={styles.actions}>
          {mergedShowUploadButton ? (
            <ProButton
              size="small"
              type="primary"
              loading={mergedUploading}
              disabled={disabled || mergedFileList.length === 0}
              onClick={handleSubmitUpload}
              dataTestid={createTestId(dataTestid ?? 'pro-upload', 'submit')}
            >
              {mergedUploading ? mergedUploadingText : mergedUploadText}
            </ProButton>
          ) : null}

          {onRetry ? (
            <ProButton
              size="small"
              disabled={disabled || mergedUploading || failedFiles.length === 0}
              onClick={handleRetry}
              dataTestid={createTestId(dataTestid ?? 'pro-upload', 'retry')}
            >
              {mergedRetryText}
            </ProButton>
          ) : null}

          {showCancelButton ? (
            <ProButton
              size="small"
              disabled={!mergedUploading}
              onClick={handleCancelUpload}
              dataTestid={createTestId(dataTestid ?? 'pro-upload', 'cancel')}
            >
              {mergedCancelText}
            </ProButton>
          ) : null}

          {showClearButton ? (
            <ProButton
              size="small"
              onClick={() => updateFileList([])}
              disabled={disabled || mergedUploading || !mergedFileList.length}
              dataTestid={createTestId(dataTestid ?? 'pro-upload', 'clear')}
            >
              {mergedClearText}
            </ProButton>
          ) : null}
        </div>
      ) : null}

      {showSummary && summary ? (
        <div className={styles.summary}>
          <div className={styles.summaryMeta}>
            <span>{locale.successCount(summary.successCount)}</span>
            <span>{locale.errorCount(summary.errorCount)}</span>
          </div>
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
