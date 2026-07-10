import React from 'react';
import { Button, Modal } from 'antd';
import type { ModalProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale.js';
import { useStyles } from './style/index.js';

const DEFAULT_DIALOG_MAX_WIDTH = 'var(--cvicse-pro-dialog-max-width, 720px)';
const DEFAULT_DIALOG_WIDTH = 'var(--cvicse-pro-dialog-width, calc(100vw - 32px))';
const DEFAULT_DIALOG_MAX_HEIGHT = 420;
const DEFAULT_DIALOG_BODY_MAX_HEIGHT = 'var(--cvicse-pro-dialog-body-max-height, 420px)';
const DIALOG_MAX_HEIGHT_LIMIT = 600;

type InternalProDialogProps = ProDialogProps & {
  'data-testid'?: string;
};

export interface ProDialogProps extends Omit<
  ModalProps,
  'visible' | 'title' | 'width' | 'onCancel' | 'footer'
> {
  /** 对话框标题 */
  title?: React.ReactNode;
  /** 对话框宽度 */
  width?: number | string;
  /** 是否显示底部按钮区 */
  showFootButton?: boolean;
  /** 确认按钮文本 */
  okText?: React.ReactNode;
  /** 取消按钮文本 */
  cancelText?: React.ReactNode;
  /** 是否显示关闭图标 */
  closable?: boolean;
  /** 自定义关闭图标 */
  closeIcon?: React.ReactNode;
  /** 内容区最大高度，超出后内部滚动 */
  maxHeight?: number | string;
  /** 是否挂载到 body */
  appendToBody?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 自定义底部区域 */
  operation?: React.ReactNode;
  /** 关闭图标 / 遮罩关闭回调 */
  onClose?: () => void;
  /** 确认按钮回调，返回 Promise 时可自动触发 loading 状态 */
  onSubmit?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<unknown>;
  /** 取消按钮回调，不传时回退到 onClose */
  onCancel?: () => void;
  /** 关闭后的回调 */
  afterClose?: () => void;
}

function resolveMaxHeight(maxHeight: ProDialogProps['maxHeight']): string {
  if (typeof maxHeight === 'string') {
    return maxHeight.trim() || `${DEFAULT_DIALOG_MAX_HEIGHT}px`;
  }

  const value = Number(maxHeight ?? DEFAULT_DIALOG_MAX_HEIGHT);

  if (value < 1 || Number.isNaN(value)) {
    return `${DEFAULT_DIALOG_MAX_HEIGHT}px`;
  }

  return `${Math.min(value, DIALOG_MAX_HEIGHT_LIMIT)}px`;
}

type ProDialogComponent = React.FC<ProDialogProps> & {
  info: typeof Modal.info;
  success: typeof Modal.success;
  error: typeof Modal.error;
  warning: typeof Modal.warning;
  confirm: typeof Modal.confirm;
  destroyAll: typeof Modal.destroyAll;
  useModal: typeof Modal.useModal;
};

const InternalProDialog: React.FC<ProDialogProps> = (rawProps) => {
  const locale = useLocale('ProDialog');
  const props = rawProps as InternalProDialogProps;
  const {
    'data-testid': explicitTestId,
    open = false,
    title,
    width,
    showFootButton = true,
    maxHeight,
    appendToBody = true,
    dataTestid,
    operation,
    onClose,
    onSubmit,
    onCancel,
    children,
    style,
    okText,
    cancelText,
    confirmLoading,
    closeIcon,
    className,
    rootClassName,
    ...rest
  } = props;
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-dialog';
  const bodyMaxHeight =
    maxHeight === undefined ? DEFAULT_DIALOG_BODY_MAX_HEIGHT : resolveMaxHeight(maxHeight);
  const rootTestId = explicitTestId ?? createTestId(scope, 'dialog');
  const cancelHandler = onCancel ?? onClose;

  const resolvedWidth = width ?? DEFAULT_DIALOG_WIDTH;
  const resolvedStyle =
    width === undefined ? { maxWidth: DEFAULT_DIALOG_MAX_WIDTH, ...(style ?? {}) } : style;

  // 解决异步提交后，弹窗关闭，但 loading 状态仍然存在的问题
  const mounted = React.useRef(true);
  React.useEffect(() => {
    return () => {
      mounted.current = false;
    };
  }, []);

  const [internalLoading, setInternalLoading] = React.useState(false);

  const handleAsyncSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    const ret = onSubmit?.(e);
    if (ret && typeof ret.then === 'function') {
      setInternalLoading(true);
      ret.finally(() => {
        // 通过判断组件是否挂载来决定是否更新 loading 状态
        if (mounted.current) {
          setInternalLoading(false);
        }
      });
    }
  };

  let footer: React.ReactNode = null;
  if (operation !== undefined) {
    footer = operation;
  } else if (showFootButton) {
    footer = (
      <>
        <Button onClick={cancelHandler} data-testid={createTestId(scope, 'cancel-button')}>
          {cancelText ?? locale.cancelText}
        </Button>
        <Button
          type="primary"
          onClick={handleAsyncSubmit}
          loading={confirmLoading || internalLoading}
          data-testid={createTestId(scope, 'submit-button')}
        >
          {okText ?? locale.okText}
        </Button>
      </>
    );
  }

  return (
    <Modal
      open={open}
      title={title}
      width={resolvedWidth}
      style={resolvedStyle}
      className={cx('cvicse-pro-dialog', className)}
      rootClassName={cx('cvicse-pro-dialog-root', styles.root, rootClassName)}
      footer={footer}
      onCancel={onClose}
      getContainer={appendToBody ? () => document.body : false}
      maskClosable={false}
      destroyOnHidden
      closeIcon={closeIcon}
      {...rest}
      data-testid={rootTestId}
    >
      <div
        className={styles.body}
        data-testid={createTestId(scope, 'body')}
        style={{ maxHeight: bodyMaxHeight }}
      >
        {children}
      </div>
    </Modal>
  );
};

export const ProDialog = InternalProDialog as ProDialogComponent;

ProDialog.info = Modal.info;
ProDialog.success = Modal.success;
ProDialog.error = Modal.error;
ProDialog.warning = Modal.warning;
ProDialog.confirm = Modal.confirm;
ProDialog.destroyAll = Modal.destroyAll;
ProDialog.useModal = Modal.useModal;

ProDialog.displayName = 'ProDialog';
