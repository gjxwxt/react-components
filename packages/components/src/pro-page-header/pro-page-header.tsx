import React from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface ProPageHeaderProps {
  /** 页面顶部的标题内容 */
  title?: React.ReactNode;
  /** 标题旁边的副标题或描述说明 */
  subTitle?: React.ReactNode;
  /** 页面顶端右侧的操作区内容 */
  extra?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 点击标题左侧返回箭头的回调，不传则不显示返回箭头 */
  onBack?: () => void;
}

export const ProPageHeader = React.forwardRef<HTMLDivElement, ProPageHeaderProps>(({
  title,
  subTitle,
  extra,
  dataTestid,
  onBack,
}, ref) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-page-header';

  return (
    <div
      ref={ref}
      className={cx('cvicse-pro-page-header', styles.root)}
      data-testid={createTestId(scope, 'page-header')}
    >
      <div className={styles.left}>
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
        <div className={styles.titleWrap}>
          {title && <div className={styles.title}>{title}</div>}
          {subTitle && <div className={styles.subTitle}>{subTitle}</div>}
        </div>
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
});

ProPageHeader.displayName = 'ProPageHeader';
