import React from 'react';
import { Select } from 'antd';
import type { SelectProps } from 'antd';
import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface ProSelectProps extends Omit<SelectProps, 'mode'> {
  /**
   * Data testing ID
   */
  dataTestid?: string;
  /** @deprecated 请改用 dataTestid */
  'data-testid'?: string;
  /**
   * Additional class name
   */
  className?: string;
  /**
   * Component style
   */
  style?: React.CSSProperties;
  /**
   * Mode of select
   */
  mode?: 'multiple' | 'tags' | undefined;
  /**
   * Allow to clear selected value
   */
  allowClear?: boolean;
  /**
   * Options data
   */
  options?: SelectProps['options'];
}

export const ProSelect: React.FC<ProSelectProps> = ({
  className,
  dataTestid,
  'data-testid': explicitTestId,
  options = [],
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const mergedClassName = cx(className, styles.root);
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'pro-select', 'select');

  return (
    <Select
      className={mergedClassName || undefined}
      data-testid={testId}
      options={options}
      {...restProps}
    />
  );
};
