import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { UploadFile } from 'antd/es/upload/interface';
import '../../__tests__/setup';

import { ProUpload } from '..';
import { ProConfigProvider } from '../../index.js';

describe('ProUpload', () => {
  afterEach(cleanup);

  it('renders trigger text', () => {
    render(<ProUpload />);
    expect(screen.getByText('点击或拖拽文件到此区域上传')).toBeInTheDocument();
    expect(screen.getByTestId('pro-upload--illustration')).toBeInTheDocument();
    expect(screen.getByTestId('pro-upload--illustration')).toHaveAttribute(
      'src',
      expect.stringContaining('%23CED0D2'),
    );
  });

  it('switches illustration when files have been selected', () => {
    render(<ProUpload defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'done' }]} />);

    expect(screen.getByTestId('pro-upload--illustration')).toHaveAttribute(
      'src',
      expect.stringContaining('%23409EFF'),
    );
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<ProUpload data-testid="explicit-upload" dataTestid="legacy-upload" />);

    expect(screen.getByTestId('explicit-upload')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-upload--uploader')).not.toBeInTheDocument();
  });

  it('supports custom dragText and dragHintText', () => {
    render(<ProUpload dragText="上传文件" dragHintText="仅支持 CSV" />);
    expect(screen.getByText('上传文件')).toBeInTheDocument();
    expect(screen.getByText('仅支持 CSV')).toBeInTheDocument();
  });

  it('calls onFileListChange when clearing list', () => {
    const onFileListChange = vi.fn();
    const file: UploadFile = {
      uid: '1',
      name: 'demo.csv',
      status: 'done',
    };

    render(
      <ProUpload defaultFileList={[file]} onFileListChange={onFileListChange} showClearButton />,
    );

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

    render(
      <ProUpload
        defaultFileList={files}
        onSubmitUpload={onSubmitUpload}
        showUploadButton
        showSummary
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));

    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    expect(onSubmitUpload.mock.calls[0][0].files).toHaveLength(2);
    expect(screen.getByText('成功 1 个')).toBeInTheDocument();
    expect(screen.getByText('失败 1 个')).toBeInTheDocument();
    expect(screen.getByText('bad.xlsx：格式不合法')).toBeInTheDocument();
  });

  it('passes failedFiles to onSubmitUpload context', async () => {
    const onSubmitUpload = vi.fn().mockResolvedValue([]);
    const files: UploadFile[] = [
      { uid: '1', name: 'ok.csv', status: 'done' },
      { uid: '2', name: 'bad.xlsx', status: 'error', error: { message: '错误' } as Error },
    ];

    render(<ProUpload defaultFileList={files} onSubmitUpload={onSubmitUpload} showUploadButton />);
    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));

    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    expect(onSubmitUpload.mock.calls[0][0].failedFiles).toHaveLength(1);
    expect(onSubmitUpload.mock.calls[0][0].failedFiles[0].uid).toBe('2');
  });

  it('calls onRetry with failed files only', () => {
    const onRetry = vi.fn();
    const files: UploadFile[] = [
      { uid: '1', name: 'ok.csv', status: 'done' },
      { uid: '2', name: 'bad.xlsx', status: 'error', error: { message: '错误' } as Error },
    ];

    render(<ProUpload defaultFileList={files} onRetry={onRetry} />);
    fireEvent.click(screen.getByRole('button', { name: '重试失败项' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onRetry.mock.calls[0][0]).toHaveLength(1);
    expect(onRetry.mock.calls[0][0][0].uid).toBe('2');
  });

  it('calls onComplete after submit finished', async () => {
    const onComplete = vi.fn();
    const onSubmitUpload = vi.fn().mockResolvedValue([
      { uid: '1', status: 'done' as const },
      { uid: '2', status: 'error' as const, errorMessage: '格式不合法' },
    ]);
    const files: UploadFile[] = [
      { uid: '1', name: 'ok.csv', status: 'done' },
      { uid: '2', name: 'bad.xlsx', status: 'done' },
    ];

    render(
      <ProUpload
        defaultFileList={files}
        onSubmitUpload={onSubmitUpload}
        onComplete={onComplete}
        showUploadButton
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));

    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        successCount: 1,
        errorCount: 1,
      }),
    );
  });

  it('calls onComplete when upload is cancelled', async () => {
    const onComplete = vi.fn();
    const onSubmitUpload = vi.fn().mockImplementation(
      ({ signal }: { signal: AbortSignal }) =>
        new Promise<void>((_resolve, reject) => {
          signal.addEventListener('abort', () => reject(new Error('aborted')));
        }),
    );

    render(
      <ProUpload
        defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'uploading' }]}
        onSubmitUpload={onSubmitUpload}
        onComplete={onComplete}
        showUploadButton
        showCancelButton
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));
    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole('button', { name: '取消上传' }));

    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
  });

  it('preserves done files when submit throws an error', async () => {
    const onFileListChange = vi.fn();
    const files: UploadFile[] = [
      { uid: '1', name: 'already-done.csv', status: 'done' },
      { uid: '2', name: 'pending.xlsx', status: 'uploading' },
    ];

    const onSubmitUpload = vi.fn().mockRejectedValue(new Error('网络错误'));

    render(
      <ProUpload
        defaultFileList={files}
        onSubmitUpload={onSubmitUpload}
        onFileListChange={onFileListChange}
        showUploadButton
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));
    await waitFor(() => expect(onFileListChange).toHaveBeenCalled());

    const nextFileList: UploadFile[] = onFileListChange.mock.calls.at(-1)![0];
    const doneFile = nextFileList.find((f) => f.uid === '1');
    const errorFile = nextFileList.find((f) => f.uid === '2');
    expect(doneFile?.status).toBe('done');
    expect(errorFile?.status).toBe('error');
  });

  it('supports controlled uploading state', async () => {
    const onSubmitUpload = vi.fn().mockResolvedValue([]);
    const ControlledCase: React.FC = () => {
      const [uploading, setUploading] = React.useState(false);
      return (
        <ProUpload
          uploading={uploading}
          defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'done' }]}
          showUploadButton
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

  it('ends uploading state immediately when cancelling a pending submit', async () => {
    const onComplete = vi.fn();
    const onUploadingChange = vi.fn();
    const onSubmitUpload = vi.fn().mockImplementation(
      () =>
        new Promise<void>(() => {
          // keep pending to simulate a business uploader that does not resolve on abort
        }),
    );

    render(
      <ProUpload
        defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'done' }]}
        onSubmitUpload={onSubmitUpload}
        onUploadingChange={onUploadingChange}
        onComplete={onComplete}
        showUploadButton
        showCancelButton
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));
    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(onUploadingChange).toHaveBeenCalledWith(true));

    fireEvent.click(screen.getByRole('button', { name: '取消上传' }));

    await waitFor(() => expect(onUploadingChange).toHaveBeenCalledWith(false));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('clears stale error metadata when setFileStatus marks a failed file as done', async () => {
    const onFileListChange = vi.fn();
    const onSubmitUpload = vi
      .fn()
      .mockImplementation(
        async ({
          setFileStatus,
        }: {
          setFileStatus: (uid: string, status: 'done' | 'error', errorMessage?: string) => void;
        }) => {
          setFileStatus('1', 'done');
        },
      );

    render(
      <ProUpload
        defaultFileList={[
          { uid: '1', name: 'retry.csv', status: 'error', error: { message: '校验失败' } as Error },
        ]}
        onSubmitUpload={onSubmitUpload}
        onFileListChange={onFileListChange}
        showUploadButton
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));

    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(onFileListChange).toHaveBeenCalled());

    const latestFileList: UploadFile[] = onFileListChange.mock.calls.at(-1)![0];
    expect(latestFileList[0]).toMatchObject({
      uid: '1',
      status: 'done',
      error: undefined,
    });
  });

  it('ignores late submit results after the user cancels upload', async () => {
    const onFileListChange = vi.fn();
    const onComplete = vi.fn();
    let resolveSubmit: ((value: Array<{ uid: string; status: 'done' }>) => void) | undefined;
    const onSubmitUpload = vi.fn().mockImplementation(
      () =>
        new Promise<Array<{ uid: string; status: 'done' }>>((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    render(
      <ProUpload
        defaultFileList={[
          { uid: '1', name: 'late.csv', status: 'error', error: { message: '旧错误' } as Error },
        ]}
        onSubmitUpload={onSubmitUpload}
        onFileListChange={onFileListChange}
        onComplete={onComplete}
        showUploadButton
        showCancelButton
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '开始上传' }));
    await waitFor(() => expect(onSubmitUpload).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: '取消上传' }));
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
    const callCountAfterCancel = onFileListChange.mock.calls.length;

    resolveSubmit?.([{ uid: '1', status: 'done' }]);

    await waitFor(() => {
      expect(onFileListChange).toHaveBeenCalledTimes(callCountAfterCancel);
    });
  });

  it('refreshes summary fallback error text after locale changes', async () => {
    const fileList: UploadFile[] = [{ uid: '1', name: 'locale.csv', status: 'error' }];
    const { rerender } = render(
      <ProConfigProvider locale="zh-CN">
        <ProUpload defaultFileList={fileList} showSummary />
      </ProConfigProvider>,
    );

    expect(screen.getByText('locale.csv：上传失败')).toBeInTheDocument();

    rerender(
      <ProConfigProvider locale="en-US">
        <ProUpload defaultFileList={fileList} showSummary />
      </ProConfigProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('locale.csv：Upload failed')).toBeInTheDocument();
    });
  });

  it('applies adaptive-rem upload variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProUpload
          defaultFileList={[{ uid: '1', name: 'demo.csv', status: 'error' }]}
          showSummary
          showUploadButton
        />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-upload-illustration-size: 4.8rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-upload-title-font-size: var(--cvicse-font-size-md);',
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-upload-illustration-size');
    expect(styleText).toContain('var(--cvicse-pro-upload-summary-font-size');
  });
});
