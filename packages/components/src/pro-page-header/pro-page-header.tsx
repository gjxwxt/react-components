import React from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';

export interface ProPageHeaderProps {
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  extra?: React.ReactNode;
  dataTestid?: string;
  onBack?: () => void;
}

export const ProPageHeader: React.FC<ProPageHeaderProps> = ({
  title,
  subTitle,
  extra,
  dataTestid,
  onBack,
}) => {
  const scope = dataTestid ?? 'pro-page-header';

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}
      data-testid={createTestId(scope, 'page-header')}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {onBack && (
          <button
            type="button"
            aria-label="Back"
            onClick={onBack}
            data-testid={createTestId(scope, 'back-button')}
            style={{ border: 0, background: 'transparent', cursor: 'pointer' }}
          >
            <ArrowLeftOutlined />
          </button>
        )}
        <div>
          {title && <div style={{ fontWeight: 600 }}>{title}</div>}
          {subTitle && <div style={{ opacity: 0.7, fontSize: 12 }}>{subTitle}</div>}
        </div>
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
};
