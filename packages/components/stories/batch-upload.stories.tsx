import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Alert, Space, Tag } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';

import { BatchUpload } from '../src/batch-upload';
import { ProCard } from '../src/pro-card';
import { ProPageHeader } from '../src/pro-page-header';

const meta = {
  title: '业务组件/BatchUpload-批量上传',
  component: BatchUpload,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BatchUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 导入中心模板: Story = {
  name: '导入中心模板',
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => {
    const [fileList, setFileList] = React.useState<UploadFile[]>([
      { uid: 'import-1', name: '资产基础模板.xlsx', status: 'done' },
      { uid: 'import-2', name: '资源映射失败.csv', status: 'error', response: '字段映射缺失' },
      { uid: 'import-3', name: '组织校验失败.json', status: 'error', response: '组织编码不存在' },
    ]);

    const successCount = fileList.filter((item) => item.status === 'done').length;
    const errorCount = fileList.filter((item) => item.status === 'error').length;

    return (
      <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 16 }}>
        <ProPageHeader
          title="批量导入中心"
          subTitle="页面模板 / 批量上传页"
          extra={
            <Space>
              <Tag color="blue">支持：csv / xlsx / json</Tag>
              <Tag color="green">当前成功：{successCount}</Tag>
              <Tag color={errorCount > 0 ? 'volcano' : 'green'}>失败：{errorCount}</Tag>
            </Space>
          }
        />

        <div style={{ display: 'grid', gridTemplateColumns: '360px minmax(0, 1fr)', gap: 16 }}>
          <ProCard header="导入规范" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
            <Alert
              type="info"
              showIcon
              message="推荐把批量上传作为独立导入中心"
              description="页面左侧展示规则与状态，右侧承载上传动作和结果回显，更接近业务场景里的真实导入页。"
            />

            <div style={{ display: 'grid', gap: 8, color: '#4b5563', lineHeight: 1.8 }}>
              <div>1. 先按模板整理数据，再进行上传校验。</div>
              <div>2. 校验失败后优先使用重试，而不是重新从头上传。</div>
              <div>3. 导入结果应保留错误明细，方便业务方快速定位。</div>
            </div>

            <Space wrap>
              <Tag color="blue">模板下载</Tag>
              <Tag color="gold">字段校验</Tag>
              <Tag color="green">失败重试</Tag>
              <Tag color="purple">结果汇总</Tag>
            </Space>
          </ProCard>

          <div style={{ display: 'grid', gap: 16 }}>
            <ProCard header="批量上传模板" shadow="never">
              <BatchUpload
                fileList={fileList}
                onFileListChange={setFileList}
                onSubmitUpload={async ({ files }) => {
                  await new Promise((resolve) => window.setTimeout(resolve, 600));
                  return files.map((file) =>
                    file.name.includes('失败')
                      ? { uid: file.uid, status: 'error', errorMessage: '模拟校验失败' }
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
                  console.log('BatchUpload completed:', summary);
                }}
                showSummary
                uploadText="开始校验并导入"
                uploadingText="正在校验..."
                retryText="重试失败项"
                clearText="清空模板"
                dragText="拖拽或点击选择导入文件"
                dragHintText="支持 csv / xlsx / json，建议单次导入 20 个文件以内"
              />
            </ProCard>

            <ProCard header="结果摘要" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
                {[
                  { label: '成功文件', value: successCount, color: 'green' },
                  { label: '失败文件', value: errorCount, color: errorCount > 0 ? 'volcano' : 'green' },
                  { label: '当前批次', value: fileList.length, color: 'blue' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: 16,
                      borderRadius: 8,
                      background: '#f8fafc',
                      display: 'grid',
                      gap: 6,
                    }}
                  >
                    <Tag color={item.color}>{item.label}</Tag>
                    <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ color: '#4b5563', lineHeight: 1.8 }}>
                这类导入页的价值不只是文件上传，而是把模板、校验、失败重试和结果回显连成一条业务闭环。
              </div>
            </ProCard>
          </div>
        </div>
      </div>
    );
  },
};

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
