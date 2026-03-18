import React from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';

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
          <ProButton
            type="text"
            size="small"
            aria-label="Back"
            onClick={onBack}
            icon={<ArrowLeftOutlined />}
            data-testid={createTestId(scope, 'back-button')}
          />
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
