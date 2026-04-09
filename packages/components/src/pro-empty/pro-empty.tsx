import React from 'react';
import { Empty } from 'antd';
import type { EmptyProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { DefaultEmptyIllustration } from './empty-illustration.js';

type InternalProEmptyProps = ProEmptyProps & {
  'data-testid'?: string;
};

export interface ProEmptyProps extends Omit<EmptyProps, 'data-testid'> {
  /** 开启后使用 antd 自带简约空态图，默认使用组件库内联空态插画 */
  simpleImage?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const ProEmpty = React.forwardRef<HTMLDivElement, ProEmptyProps>((rawProps, ref) => {
  const props = rawProps as InternalProEmptyProps;
  const { simpleImage = false, image, dataTestid, ...rest } = props;
  const scope = dataTestid ?? 'pro-empty';
  const testId = props['data-testid'] ?? createTestId(scope, 'empty');
  const resolvedImage =
    image ??
    (simpleImage ? (
      Empty.PRESENTED_IMAGE_SIMPLE
    ) : (
      <DefaultEmptyIllustration data-testid={createTestId(scope, 'illustration-svg')} />
    ));

  return (
    <div ref={ref} data-testid={createTestId(scope, 'root')}>
      <Empty {...rest} image={resolvedImage} data-testid={testId} />
    </div>
  );
});

ProEmpty.displayName = 'ProEmpty';
