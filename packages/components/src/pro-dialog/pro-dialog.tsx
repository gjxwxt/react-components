import React from 'react';
import { Button, Modal } from 'antd';
import type { ModalProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { useLocale } from '../locale/useLocale';
import { useStyles } from './style';

const DEFAULT_DIALOG_MAX_WIDTH = 720;
const DEFAULT_DIALOG_WIDTH = 'calc(100vw - 32px)';

export interface ProDialogProps
  extends Omit<ModalProps, 'visible' | 'title' | 'width' | 'onCancel' | 'footer'> {
  dialogVisible?: boolean;
  title?: React.ReactNode;
  width?: number | string;
  showFootButton?: boolean;
  maxHeight?: number | string;
  appendToBody?: boolean;
  dataTestid?: string;
  operation?: React.ReactNode;
  onClose?: () => void;
  onSubmit?: () => void;
  onCancel?: () => void;
}

function resolveMaxHeight(maxHeight: ProDialogProps['maxHeight']): string {
  const value = Number(maxHeight ?? 300);

  if (value > 500) {
    return '500px';
  }

  if (value < 1 || Number.isNaN(value)) {
    return '300px';
  }

  return `${value}px`;
}

export const ProDialog: React.FC<ProDialogProps> = (props) => {
  const locale = useLocale('ProDialog');
  const {
  dialogVisible = false,
  title = 'title',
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

  const resolvedWidth = width ?? DEFAULT_DIALOG_WIDTH;
  const resolvedStyle =
    width === undefined
      ? { ...(style ?? {}), maxWidth: `${DEFAULT_DIALOG_MAX_WIDTH}px` }
      : style;

  const footer = showFootButton
    ? operation ?? (
        <>
          <Button type="primary" onClick={onSubmit} data-testid={createTestId(scope, 'submit-button')}>
            {okText ?? locale.okText}
          </Button>
          <Button onClick={onCancel} data-testid={createTestId(scope, 'cancel-button')}>
            {cancelText ?? locale.cancelText}
          </Button>
        </>
      )
    : null;

  return (
    <div data-testid={createTestId(scope, 'dialog')}>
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


