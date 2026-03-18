import React from 'react';
import type { CSSProperties } from 'react';

import { createTestId } from '@cvicse/utils';

export interface SvgIconProps {
  name: string;
  prefix?: string;
  iconStyle?: CSSProperties;
  dataTestid?: string;
}

export const SvgIcon: React.FC<SvgIconProps> = ({
  name,
  prefix = 'icon',
  iconStyle = {},
  dataTestid,
}) => {
  const scope = dataTestid ?? 'svg-icon';
  const className = `${prefix} ${prefix}-${name}`;

  return <div className={className} style={iconStyle} data-testid={createTestId(scope, 'icon')} />;
};

