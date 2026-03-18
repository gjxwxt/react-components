import React from 'react';
import { Button, Modal } from 'antd';
import type { ModalProps } from 'antd';

import { createTestId } from '@cvicse/utils';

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

export const ProDialog: React.FC<ProDialogProps> = ({
  dialogVisible = false,
  title = 'title',
  width = '',
  showFootButton = true,
  maxHeight = 300,
  appendToBody = true,
  dataTestid,
  operation,
  onClose,
  onSubmit,
  onCancel,
  children,
  ...rest
}) => {
  const scope = dataTestid ?? 'pro-dialog';
  const bodyMaxHeight = resolveMaxHeight(maxHeight);

  const footer = showFootButton
    ? operation ?? (
        <>
          <Button type="primary" onClick={onSubmit} data-testid={createTestId(scope, 'submit-button')}>
            确定
          </Button>
          <Button onClick={onCancel} data-testid={createTestId(scope, 'cancel-button')}>
            取消
          </Button>
        </>
      )
    : null;

  return (
    <div data-testid={createTestId(scope, 'dialog')}>
      <Modal
        open={dialogVisible}
        title={title}
        width={width}
        footer={footer}
        onCancel={onClose}
        getContainer={appendToBody ? () => document.body : false}
        maskClosable={false}
        destroyOnClose
        {...rest}
      >
        <div
          className="pro-dialog-body"
          data-testid={createTestId(scope, 'body')}
          style={{ maxHeight: bodyMaxHeight, overflowY: 'auto' }}
        >
          {children}
        </div>
      </Modal>
    </div>
  );
};


