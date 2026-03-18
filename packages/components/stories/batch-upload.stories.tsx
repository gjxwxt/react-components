import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import type { UploadFile } from 'antd/es/upload/interface';

import { BatchUpload } from '../src/batch-upload';

const meta = {
  title: 'Components/BatchUpload/basic',
  component: BatchUpload,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BatchUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {},
};

export const Controlled: Story = {
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([]);
    return <BatchUpload fileList={fileList} onFileListChange={setFileList} />;
  },
};

