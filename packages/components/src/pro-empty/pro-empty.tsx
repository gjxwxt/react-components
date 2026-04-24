import React from 'react';
import { Empty } from 'antd';
import type { EmptyProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';
import { DefaultEmptyIllustration } from './empty-illustration.js';

type InternalProEmptyProps = ProEmptyProps & {
  'data-testid'?: string;
};

export interface ProEmptyProps extends Omit<EmptyProps, 'data-testid'> {
  /** 开启后使用 antd 自带简约空态图，默认使用组件库内联空态插画 */
  simpleImage?: boolean;
  /** 是否将描述文案覆盖在插画区域内，默认开启；关闭后文案走正常文档流布局 */
  overlayDescription?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const defaultDescriptionStyle: React.CSSProperties = {
  position: 'absolute',
  top: '70%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
};

export const ProEmpty = React.forwardRef<HTMLDivElement, ProEmptyProps>((rawProps, ref) => {
  const props = rawProps as InternalProEmptyProps;
  const {
    simpleImage = false,
    image,
    dataTestid,
    styles,
    overlayDescription = true,
    ...rest
  } = props;
  const resolvedStyles =
    styles?.description === undefined
      ? overlayDescription
        ? { ...styles, description: defaultDescriptionStyle }
        : styles
      : (styles ?? {});
  const scope = dataTestid ?? 'pro-empty';
  const testId = props['data-testid'] ?? createTestId(scope, 'empty');
  const { styles: emptyStyles, cx } = useStyles();
  const resolvedImage =
    image ??
    (simpleImage ? (
      Empty.PRESENTED_IMAGE_SIMPLE
    ) : (
      <DefaultEmptyIllustration
        data-testid={createTestId(scope, 'illustration-svg')}
        style={resolvedStyles?.image}
      />
    ));

  return (
    <div ref={ref} data-testid={createTestId(scope, 'root')} className={cx(emptyStyles.root)}>
      <Empty {...rest} styles={resolvedStyles} image={resolvedImage} data-testid={testId} />
    </div>
  );
});

ProEmpty.displayName = 'ProEmpty';
