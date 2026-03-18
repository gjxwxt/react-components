import React from 'react';
import { Upload } from 'antd';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface BatchUploadProps extends Omit<UploadProps, 'onChange' | 'fileList'> {
  fileList?: UploadFile[];
  defaultFileList?: UploadFile[];
  onFileListChange?: (fileList: UploadFile[]) => void;
  dataTestid?: string;
  'data-testid'?: string;
}

export const BatchUpload: React.FC<BatchUploadProps> = ({
  fileList,
  defaultFileList = [],
  onFileListChange,
  className,
  dataTestid,
  'data-testid': explicitTestId,
  multiple = true,
  accept = '.csv,.xlsx,.xls,.json',
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const isControlled = fileList !== undefined;
  const [innerFileList, setInnerFileList] = React.useState<UploadFile[]>(defaultFileList);
  const mergedFileList = isControlled ? fileList : innerFileList;
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'batch-upload', 'uploader');

  const updateFileList = (nextFileList: UploadFile[]) => {
    if (!isControlled) {
      setInnerFileList(nextFileList);
    }
    onFileListChange?.(nextFileList);
  };

  return (
    <div className={cx(styles.root, className)}>
      <Upload.Dragger
        data-testid={testId}
        fileList={mergedFileList}
        beforeUpload={() => false}
        onChange={({ fileList: nextFileList }) => updateFileList(nextFileList)}
        multiple={multiple}
        accept={accept}
        {...restProps}
      >
        <p>点击或拖拽文件到此区域上传</p>
        <p>当前支持 csv / xlsx / xls / json，默认手动上传模式。</p>
      </Upload.Dragger>

      <div className={styles.actions}>
        <ProButton
          size="small"
          onClick={() => updateFileList([])}
          disabled={!mergedFileList.length}
          dataTestid={createTestId(dataTestid ?? 'batch-upload', 'clear')}
        >
          清空列表
        </ProButton>
      </div>
    </div>
  );
};

