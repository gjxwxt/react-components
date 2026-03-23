import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { UploadFile } from 'antd/es/upload/interface';

import { BatchUpload } from '../src/batch-upload';

const meta = {
  title: '业务组件/BatchUpload-批量上传',
  component: BatchUpload,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BatchUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  args: {},
};

export const Controlled: Story = {
  name: '受控模式',
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([]);
    return <BatchUpload fileList={fileList} onFileListChange={setFileList} />;
  },
};

export const WithCustomSubmit: Story = {
  name: '自定义提交流程',
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([
      { uid: 'a', name: 'ok.csv', status: 'done' },
      { uid: 'b', name: 'failed.xlsx', status: 'done' },
    ]);

    return (
      <BatchUpload
        fileList={fileList}
        onFileListChange={setFileList}
        onSubmitUpload={async ({ files }) => {
          await new Promise((resolve) => window.setTimeout(resolve, 500));
          return files.map((file) =>
            file.name.includes('failed')
              ? { uid: file.uid, status: 'error', errorMessage: '模拟校验失败' }
              : { uid: file.uid, status: 'done' },
          );
        }}
      />
    );
  },
};

export const PartialFailureWithRetry: Story = {
  name: '部分失败与重试',
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([
      { uid: 'task-1', name: 'alpha.csv', status: 'done' },
      { uid: 'task-2', name: 'beta_failed.xlsx', status: 'done' },
      { uid: 'task-3', name: 'gamma_failed.json', status: 'done' },
    ]);

    return (
      <BatchUpload
        fileList={fileList}
        onFileListChange={setFileList}
        onSubmitUpload={async ({ files }) => {
          await new Promise((resolve) => window.setTimeout(resolve, 600));
          return files.map((file) =>
            file.name.includes('failed')
              ? { uid: file.uid, status: 'error', errorMessage: '服务端校验失败' }
              : { uid: file.uid, status: 'done' },
          );
        }}
        onRetry={(failedFiles) => {
          setFileList((prev) =>
            prev.map((file) =>
              failedFiles.some((failed) => failed.uid === file.uid)
                ? { ...file, status: 'done', error: undefined, response: 'retry-success' }
                : file,
            ),
          );
        }}
        onComplete={(summary) => {
          // story 中保留回调用法，便于业务方参考整体流程收口点
          console.log('BatchUpload completed:', summary);
        }}
      />
    );
  },
};
