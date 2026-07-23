import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { UploadFile } from 'antd/es/upload/interface';

import './setup';
import { ProUpload } from '../pro-upload/index.js';
import { ProECharts } from '../pro-echarts/index.js';
import { ProForm } from '../pro-form/index.js';
import { ProTable, type ProTableColumn } from '../pro-table/index.js';

vi.mock('echarts-for-react', () => {
  const MockECharts = React.forwardRef<
    { getEchartsInstance: () => { resize: () => void } },
    Record<string, unknown>
  >((props, ref) => {
    React.useImperativeHandle(ref, () => ({
      getEchartsInstance: () => ({ resize: () => undefined }),
    }));
    return (
      <div data-testid={String(props['data-testid'] ?? 'mock-echarts')}>
        <span>{JSON.stringify(props.option)}</span>
      </div>
    );
  });
  MockECharts.displayName = 'MockECharts';
  return { default: MockECharts };
});

type TaskRecord = {
  id: string;
  name: string;
  owner: string;
};

const taskColumns: ProTableColumn<TaskRecord>[] = [
  { key: 'name', title: '任务名称', dataIndex: 'name' },
  { key: 'owner', title: '负责人', dataIndex: 'owner' },
];

describe('High Risk Regression Scenarios', () => {
  afterEach(cleanup);

  it('keeps form-table linkage stable in query workflow', async () => {
    const rows: TaskRecord[] = [
      { id: '1', name: '流程引擎重构', owner: '陈舟' },
      { id: '2', name: '组件库验收', owner: '李欣' },
    ];

    const QueryPage: React.FC = () => {
      const [filteredRows, setFilteredRows] = React.useState<TaskRecord[]>(rows);
      return (
        <div>
          <ProForm
            dataTestid="risk-form"
            submitText="查询"
            fields={[
              { name: 'keyword', label: '关键词', type: 'input', placeholder: '请输入关键词' },
            ]}
            onSubmit={(values) => {
              const keyword = String(values.keyword ?? '').trim();
              if (!keyword) {
                setFilteredRows(rows);
                return;
              }
              setFilteredRows(
                rows.filter((item) => item.name.includes(keyword) || item.owner.includes(keyword)),
              );
            }}
          />
          <ProTable<TaskRecord>
            columns={taskColumns}
            dataSource={filteredRows}
            pagination={false}
            rowKey="id"
            dataTestid="risk-table"
          />
        </div>
      );
    };

    render(<QueryPage />);
    expect(screen.getByText('流程引擎重构')).toBeInTheDocument();
    expect(screen.getByText('组件库验收')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('请输入关键词'), { target: { value: '流程' } });
    fireEvent.click(screen.getByTestId('risk-form-submit-button--button'));

    await waitFor(() => {
      expect(screen.getByText('流程引擎重构')).toBeInTheDocument();
      expect(screen.queryByText('组件库验收')).not.toBeInTheDocument();
    });
  }, 10000);

  it('keeps upload-table-chart linkage stable when clearing file list', async () => {
    const UploadPage: React.FC = () => {
      const [files, setFiles] = React.useState<UploadFile[]>([
        { uid: '1', name: 'tasks.xlsx', status: 'done' },
      ]);
      const fileRows = files.map((file) => ({ id: file.uid, name: file.name, owner: '系统导入' }));
      return (
        <div>
          <ProUpload
            fileList={files}
            onFileListChange={setFiles}
            dataTestid="risk-upload"
            showClearButton
          />
          <ProECharts
            data-testid="risk-chart"
            option={{
              title: { text: `文件数:${files.length}` },
              series: [{ type: 'bar', data: [files.length] }],
            }}
          />
          <ProTable<TaskRecord>
            columns={taskColumns}
            dataSource={fileRows}
            pagination={false}
            rowKey="id"
            dataTestid="risk-upload-table"
          />
        </div>
      );
    };

    render(<UploadPage />);

    expect(screen.getAllByText('tasks.xlsx').length).toBe(2);
    expect(screen.getByText(/文件数:1/)).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('risk-upload-clear--button'));

    await waitFor(() => {
      expect(screen.queryAllByText('tasks.xlsx').length).toBe(0);
      expect(screen.getByText(/文件数:0/)).toBeInTheDocument();
    });
  }, 10000);
});
