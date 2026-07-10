import React from 'react';
import { Empty } from 'antd';
import type { EmptyProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';
import noDataIllustration from '../assets/illustrations/pro-table/no-data.svg';

type InternalProEmptyProps = ProEmptyProps & {
  'data-testid'?: string;
};

export interface ProEmptyProps extends Omit<EmptyProps, 'data-testid' | 'style' | 'styles'> {
  /** 开启后使用 antd 自带简约空态图，默认使用组件库内联空态插画 */
  simpleImage?: boolean;
  /** 是否将描述文案覆盖在插画区域内，默认开启；关闭后文案走正常文档流布局 */
  overlayDescription?: boolean;
  /** 空态根节点样式 */
  rootStyle?: React.CSSProperties;
  /** 图片容器样式 */
  imageStyle?: React.CSSProperties;
  /** 描述文案样式 */
  descriptionStyle?: React.CSSProperties;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const defaultIllustrationStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
};

export const ProEmpty = React.forwardRef<HTMLDivElement, ProEmptyProps>((rawProps, ref) => {
  const props = rawProps as InternalProEmptyProps;
  const {
    simpleImage = false,
    image,
    dataTestid,
    rootStyle,
    imageStyle,
    descriptionStyle,
    classNames,
    overlayDescription = true,
    description,
    ...rest
  } = props;
  const scope = dataTestid ?? 'pro-empty';
  const testId = props['data-testid'] ?? createTestId(scope, 'empty');
  const { styles: emptyStyles, cx } = useStyles();
  const hasExplicitDescription = description !== undefined && description !== null;
  const shouldOverlayDescription = overlayDescription && hasExplicitDescription;
  const imageAlt = typeof description === 'string' ? description : 'empty';
  const { description: descriptionClassName, ...restClassNames } = classNames ?? {};
  const emptyClassNamesProp = shouldOverlayDescription ? restClassNames : classNames;
  const resolvedImageContent =
    typeof image === 'string' ? (
      <img draggable={false} alt={imageAlt} src={image} />
    ) : (
      (image ??
      (simpleImage ? (
        Empty.PRESENTED_IMAGE_SIMPLE
      ) : (
        <img
          draggable={false}
          alt={imageAlt}
          src={noDataIllustration}
          data-testid={createTestId(scope, 'illustration-svg')}
          style={defaultIllustrationStyle}
        />
      )))
    );
  const resolvedImage = (
    <div className={cx(emptyStyles.imageShell)} data-testid={createTestId(scope, 'image-shell')}>
      <div className={cx(emptyStyles.imageContent)}>{resolvedImageContent}</div>
      {shouldOverlayDescription ? (
        <div
          data-testid={createTestId(scope, 'overlay-description')}
          className={cx(emptyStyles.overlayDescription, descriptionClassName)}
          style={descriptionStyle}
        >
          {description}
        </div>
      ) : null}
    </div>
  );

  return (
    <div
      ref={ref}
      data-testid={createTestId(scope, 'root')}
      className={cx('cvicse-pro-empty', emptyStyles.root)}
    >
      <Empty
        {...rest}
        classNames={emptyClassNamesProp}
        description={shouldOverlayDescription ? null : description}
        style={rootStyle}
        styles={{
          image: imageStyle,
          ...(shouldOverlayDescription ? {} : { description: descriptionStyle }),
        }}
        image={resolvedImage}
        data-testid={testId}
      />
    </div>
  );
});

ProEmpty.displayName = 'ProEmpty';
