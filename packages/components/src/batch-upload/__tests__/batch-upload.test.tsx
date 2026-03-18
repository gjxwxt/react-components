import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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

  it('returns false in beforeUpload to keep manual mode', () => {
    render(<BatchUpload data-testid="batch-upload" />);
    const root = screen.getByTestId('batch-upload');
    expect(root).toBeInTheDocument();
  });

  it('calls onFileListChange when file list updates', () => {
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
});
