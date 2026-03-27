import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => {
  return {
    root: css`
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      
      /* 增强的默认树样式：确保图标和文字垂直居中 */
      .ant-tree .ant-tree-node-content-wrapper {
        display: inline-flex !important;
        align-items: center !important;
        min-height: 24px;
      }
      .ant-tree .ant-tree-title {
        display: inline-flex !important;
        align-items: center !important;
        flex: 1;
        min-width: 0;
      }
    `,
    
    header: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
      padding: 0 4px;
    `,
    
    searchBox: css`
      flex: 1;
      min-width: 0;
    `,
    
    toolbar: css`
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    `,
    
    body: css`
      flex: 1;
      min-height: 0;
      height: 100%;
      overflow: hidden;
    `,
    
    highlight: css`
      background-color: transparent;
      color: ${token.colorPrimary};
      font-weight: 600;
      padding: 0;
    `,

    customNodeBase: css`
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      width: 100% !important;
      position: relative;
      min-height: 24px;
    `,
    
    customTitle: css`
      flex: 1 !important;
      min-width: 0 !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
      padding-right: 24px;
      display: flex !important;
      align-items: center !important;
      line-height: normal !important;
      
      .anticon {
        margin-right: 6px !important;
        font-size: 14px !important;
        display: flex !important;
        align-items: center !important;
      }
    `,

    customAction: css`
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      display: none;
      align-items: center;
      gap: 4px;
      background: ${token.colorBgContainer};
      padding-left: 4px;
      
      /* 当鼠标悬浮在该行，或者内部操作按钮被 focus (键盘操作) 时显示 */
      .ant-tree-treenode:hover &,
      &:focus-within {
        display: flex;
        z-index: 1;
      }
      
      /* 选中的节点背景通常不是纯白，为了掩盖后面的文字，取主容器背景 */
      .ant-tree-node-selected & {
        background: ${token.controlItemBgActive};
      }
    `,
  };
});
