import React from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import { useStyles } from './style/index.js';

type InternalProPageHeaderProps = ProPageHeaderProps & {
  'data-testid'?: string;
};

export interface ProPageHeaderProps {
  /** 页面顶部的标题内容 */
  title?: React.ReactNode;
  /** 标题区域附加类名 */
  titleClassName?: string;
  /** 标题区域内联样式 */
  titleStyle?: React.CSSProperties;
  /** 标题旁边的副标题或描述说明 */
  subTitle?: React.ReactNode;
  /** 副标题区域附加类名 */
  subTitleClassName?: string;
  /** 副标题区域内联样式 */
  subTitleStyle?: React.CSSProperties;
  /** 页面顶端右侧的操作区内容 */
  extra?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 点击标题左侧返回箭头的回调，不传则不显示返回箭头 */
  onBack?: () => void;
  /** 附加到根容器的 CSS 类名 */
  className?: string;
  /** 根容器内联样式 */
  style?: React.CSSProperties;
}

export const ProPageHeader = React.forwardRef<HTMLDivElement, ProPageHeaderProps>(
  (rawProps, ref) => {
    const props = rawProps as InternalProPageHeaderProps;
    const {
      title,
      titleClassName,
      titleStyle,
      subTitle,
      subTitleClassName,
      subTitleStyle,
      extra,
      dataTestid,
      onBack,
      className,
      style,
    } = props;
    const { styles, cx } = useStyles();
    const scope = dataTestid ?? 'pro-page-header';
    const testId = props['data-testid'] ?? createTestId(scope, 'page-header');

    return (
      <div
        ref={ref}
        className={cx('cvicse-pro-page-header', styles.root, className)}
        style={style}
        data-testid={testId}
      >
        <div className={styles.left}>
          {onBack && (
            <ProButton
              type="text"
              size="small"
              aria-label="返回"
              onClick={onBack}
              icon={<ArrowLeftOutlined />}
              data-testid={createTestId(scope, 'back-button')}
            />
          )}
          <div className={styles.titleWrap}>
            {title && (
              <div
                className={cx(styles.title, titleClassName)}
                style={titleStyle}
                data-testid={createTestId(scope, 'title')}
              >
                {title}
              </div>
            )}
            {subTitle && (
              <div
                className={cx(styles.subTitle, subTitleClassName)}
                style={subTitleStyle}
                data-testid={createTestId(scope, 'sub-title')}
              >
                {subTitle}
              </div>
            )}
          </div>
        </div>
        {extra ? <div data-testid={createTestId(scope, 'extra')}>{extra}</div> : null}
      </div>
    );
  },
);

ProPageHeader.displayName = 'ProPageHeader';
