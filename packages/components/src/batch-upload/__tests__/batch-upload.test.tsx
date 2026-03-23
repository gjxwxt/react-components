import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { UploadFile } from 'antd/es/upload/interface';
import '../../__tests__/setup';

import { BatchUpload } from '..';

describe('BatchUpload', () => {
  afterEach(cleanup);

  it('renders trigger text', () => {
    render(<BatchUpload />);
    expect(screen.getByText('点击或拖拽文件到此区域上传')).toBeInTheDocument();
  });

  it('calls onFileListChange when clearing list', () => {
    const onFileListChange = vi.fn();
    const file: UploadFile = {
      uid: '1',
      name: 'demo.csv',
      status: 'done',
    };

    render(<BatchUpload defaultFileList={[file]} onFileListChange={onFileListChange} />);

    fireEvent.click(screen.getByRole('button', { name: '清空列表' }));
    expect(onFileListChange).toHaveBeenCalledWith([]);
  });

  it('runs custom submit uploader and marks file status', async () => {
    const onSubmitUpload = vi.fn().mockResolvedValue([
      { uid: '1', status: 'done' as const },
      { uid: '2', status: 'error' as const, errorMessage: '格式不合法' },
    ]);
    const files: UploadFile[] = [
      { uid: '1', name: 'ok.csv', status: 'done' },
      { uid: '2', name: 'bad.xlsx', status: 'done' },
    ];

    render(<BatchUpload defaultFileList={files} onSubmitUpload={onSubmitUpload} />);

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));

    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    expect(onSubmitUpload.mock.calls[0][0].files).toHaveLength(2);
    expect(screen.getByText('成功 1 个')).toBeInTheDocument();
    expect(screen.getByText('失败 1 个')).toBeInTheDocument();
    expect(screen.getByText('bad.xlsx：格式不合法')).toBeInTheDocument();
  });

  it('supports controlled uploading state', async () => {
    const onSubmitUpload = vi.fn().mockResolvedValue([]);
    const ControlledCase: React.FC = () => {
      const [uploading, setUploading] = React.useState(false);
      return (
        <BatchUpload
          uploading={uploading}
          defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'done' }]}
          onSubmitUpload={async ({ files }) => {
            setUploading(true);
            await onSubmitUpload(files);
            setUploading(false);
            return [];
          }}
        />
      );
    };

    render(<ControlledCase />);
    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));
    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
  });
});
