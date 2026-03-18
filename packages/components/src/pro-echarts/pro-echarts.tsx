import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

type BaseProps = React.ComponentProps<typeof ReactECharts>;

export interface ProEChartsProps extends Omit<BaseProps, 'option'> {
  option: EChartsOption;
  dataTestid?: string;
  'data-testid'?: string;
}

export const ProECharts: React.FC<ProEChartsProps> = ({
  option,
  className,
  style,
  dataTestid,
  'data-testid': explicitTestId,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'pro-echarts', 'chart');

  return (
    <ReactECharts
      className={cx(styles.root, className)}
      data-testid={testId}
      option={option}
      style={{ height: 240, width: '100%', ...style }}
      {...restProps}
    />
  );
};

