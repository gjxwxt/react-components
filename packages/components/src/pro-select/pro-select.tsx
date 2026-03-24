import React from 'react';
import { Select } from 'antd';
import type { SelectProps } from 'antd';
import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface ProSelectProps extends Omit<SelectProps, 'mode' | 'data-testid'> {
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 附加的 CSS 类名 */
  className?: string;
  /** 内联样式表 */
  style?: React.CSSProperties;
  /** 下拉框模式，屏蔽了 tags 外部不可用模式 */
  mode?: 'multiple' | 'tags' | undefined;
  /** 是否支持清除 */
  allowClear?: boolean;
  /** 下拉选项数据源 */
  options?: SelectProps['options'];
}

export const ProSelect: React.FC<ProSelectProps> = ({
  className,
  dataTestid,
  options = [],
  getPopupContainer,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const mergedClassName = cx(className, styles.root);
  const testId = createTestId(dataTestid ?? 'pro-select', 'select');
  const mergedGetPopupContainer =
    getPopupContainer ?? ((triggerNode: HTMLElement) => triggerNode.parentElement ?? document.body);

  return (
    <Select
      className={mergedClassName || undefined}
      data-testid={testId}
      options={options}
      getPopupContainer={mergedGetPopupContainer}
      {...restProps}
    />
  );
};
