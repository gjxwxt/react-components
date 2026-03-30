import React from 'react';
import { Button, Modal } from 'antd';
import type { ModalProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale';
import { useStyles } from './style';

const DEFAULT_DIALOG_MAX_WIDTH = 720;
const DEFAULT_DIALOG_WIDTH = 'calc(100vw - 32px)';

type InternalProDialogProps = ProDialogProps & {
  'data-testid'?: string;
};

export interface ProDialogProps extends Omit<
  ModalProps,
  'visible' | 'title' | 'width' | 'onCancel' | 'footer'
> {
  /** 对话框显示状态 */
  dialogVisible?: boolean;
  /** 对话框标题 */
  title?: React.ReactNode;
  /** 对话框宽度 */
  width?: number | string;
  /** 是否显示底部按钮区 */
  showFootButton?: boolean;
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
  /** 确认按钮回调 */
  onSubmit?: () => void;
  /** 取消按钮回调，不传时回退到 onClose */
  onCancel?: () => void;
}

function resolveMaxHeight(maxHeight: ProDialogProps['maxHeight']): string {
  if (typeof maxHeight === 'string') {
    return maxHeight.trim() || '300px';
  }

  const value = Number(maxHeight ?? 300);

  // 数字型 maxHeight 仍然保持保护上限，避免业务直接把内容区撑到不可控高度。
  if (value > 500) {
    return '500px';
  }

  if (value < 1 || Number.isNaN(value)) {
    return '300px';
  }

  return `${value}px`;
}

export const ProDialog: React.FC<ProDialogProps> = (rawProps) => {
  const locale = useLocale('ProDialog');
  const props = rawProps as InternalProDialogProps;
  const {
    'data-testid': explicitTestId,
    dialogVisible = false,
    title,
    width,
    showFootButton = true,
    maxHeight = 300,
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
    ...rest
  } = props;
  const { styles } = useStyles();
  const scope = dataTestid ?? 'pro-dialog';
  const bodyMaxHeight = resolveMaxHeight(maxHeight);
  const rootTestId = explicitTestId ?? createTestId(scope, 'dialog');
  const cancelHandler = onCancel ?? onClose;

  const resolvedWidth = width ?? DEFAULT_DIALOG_WIDTH;
  const resolvedStyle =
    width === undefined ? { ...(style ?? {}), maxWidth: `${DEFAULT_DIALOG_MAX_WIDTH}px` } : style;

  const footer = showFootButton
    ? (operation ?? (
        <>
          <Button
            type="primary"
            onClick={onSubmit}
            data-testid={createTestId(scope, 'submit-button')}
          >
            {okText ?? locale.okText}
          </Button>
          <Button onClick={cancelHandler} data-testid={createTestId(scope, 'cancel-button')}>
            {cancelText ?? locale.cancelText}
          </Button>
        </>
      ))
    : null;

  return (
    <div data-testid={rootTestId}>
      <Modal
        open={dialogVisible}
        title={title}
        width={resolvedWidth}
        style={resolvedStyle}
        footer={footer}
        onCancel={onClose}
        getContainer={appendToBody ? () => document.body : false}
        maskClosable={false}
        destroyOnHidden
        {...rest}
      >
        <div
          className={styles.body}
          data-testid={createTestId(scope, 'body')}
          style={{ maxHeight: bodyMaxHeight }}
        >
          {children}
        </div>
      </Modal>
    </div>
  );
};
