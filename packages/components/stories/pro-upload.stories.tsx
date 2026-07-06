import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Alert, Space, Tag, message } from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';

import { ProUpload } from '../src/pro-upload';
import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProDialog } from '../src/pro-dialog';
import { ProPageHeader } from '../src/pro-page-header';
import { createObjectTypeDetail } from './story-type-detail';

const ProUploadSubmitContextDetail = createObjectTypeDetail({
  name: 'ProUploadSubmitContext',
  fields: [
    { name: 'files', type: 'UploadFile[]', description: '当前待上传的所有文件' },
    { name: 'failedFiles', type: 'UploadFile[]', description: '当前状态为 error 的文件' },
    { name: 'signal', type: 'AbortSignal', description: '用于取消上传的信号' },
    {
      name: 'setFileStatus',
      type: '(uid, status, error?) => void',
      description: '手动回写单个文件状态',
    },
  ],
});

const ProUploadSummaryDetail = createObjectTypeDetail({
  name: 'ProUploadSummary',
  fields: [
    { name: 'successCount', type: 'number', description: '成功上传的文件总数' },
    { name: 'errorCount', type: 'number', description: '失败上传的文件总数' },
    { name: 'errors', type: 'Array<{ uid, name, message }>', description: '错误文件明细列表' },
  ],
});

const meta = {
  title: '数据展示/ProUpload-上传',
  component: ProUpload,
  argTypes: {
    onSubmitUpload: {
      description: ProUploadSubmitContextDetail,
    },
    onComplete: {
      description: ProUploadSummaryDetail,
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 导入中心模板: Story = {
  name: '导入中心模板',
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
          title="导入中心"
          subTitle="页面模板 / 上传页"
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
              message="推荐把上传能力作为独立导入中心"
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
            <ProCard header="上传模板" shadow="never">
              <ProUpload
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
                  console.log('ProUpload completed:', summary);
                }}
                showSummary
                showUploadButton
                showClearButton
                showCancelButton
                uploadText="开始校验并导入"
                uploadingText="正在校验..."
                retryText="重试失败项"
                clearText="清空模板"
                dragText="拖拽或点击选择导入文件"
                dragHintText="支持 csv / xlsx / json，建议单次导入 20 个文件以内"
              />
            </ProCard>

            <ProCard header="结果摘要" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 12,
                }}
              >
                {[
                  { label: '成功文件', value: successCount, color: 'green' },
                  {
                    label: '失败文件',
                    value: errorCount,
                    color: errorCount > 0 ? 'volcano' : 'green',
                  },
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
  parameters: {
    controls: {
      disable: true,
    },
    docs: {
      source: {
        code: `
<ProPageHeader
  title="导入中心"
  extra={<Tag color="blue">支持：csv / xlsx / json</Tag>}
/>
<ProUpload
  onSubmitUpload={async ({ files }) => {
    // 模拟服务端校验
    return files.map(file => ({
      uid: file.uid,
      status: file.name.includes('失败') ? 'error' : 'done',
    }));
  }}
  onRetry={(failedFiles) => {
    // 模拟重试逻辑
  }}
  showSummary
  showUploadButton
  uploadText="开始校验并导入"
/>`,
      },
    },
  },
};

export const 按钮触发上传弹窗: Story = {
  name: '按钮触发上传弹窗',
  render: () => {
    const [open, setOpen] = React.useState(false);
    const [fileList, setFileList] = React.useState<UploadFile[]>([]);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开导入弹窗
        </ProButton>

        <ProDialog
          open={open}
          title="数据导入"
          width={720}
          showFootButton={false}
          onClose={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <div style={{ display: 'grid', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <Space wrap>
                <a href="#" onClick={(event) => event.preventDefault()}>
                  下载模板
                </a>
                <Tag color="blue">支持单文件与多文件</Tag>
                <Tag color="gold">建议单文件不超过 5MB</Tag>
              </Space>
              <span style={{ color: '#8c8c8c' }}>支持格式：csv / xlsx / json</span>
            </div>

            <Alert
              type="info"
              showIcon
              message="推荐流程：先下载模板填写数据，再上传校验并导入。"
            />

            <ProUpload
              fileList={fileList}
              onFileListChange={setFileList}
              onSubmitUpload={async ({ files }) => {
                await new Promise((resolve) => window.setTimeout(resolve, 600));
                return files.map((file) =>
                  file.name.includes('error')
                    ? { uid: file.uid, status: 'error', errorMessage: '模拟校验失败' }
                    : { uid: file.uid, status: 'done' },
                );
              }}
              onComplete={(summary) => {
                if (summary.errorCount > 0) {
                  message.warning(
                    `导入完成：成功 ${summary.successCount}，失败 ${summary.errorCount}`,
                  );
                  return;
                }
                message.success(`导入完成：共 ${summary.successCount} 个文件`);
              }}
              dragText="点击或拖拽文件到此区域"
              dragHintText="默认手动上传；如果只传单文件可设置 multiple={false} + maxCount={1}"
            />
          </div>
        </ProDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [open, setOpen] = React.useState(false);
const [fileList, setFileList] = React.useState<UploadFile[]>([]);

return (
  <>
    <ProButton type="primary" onClick={() => setOpen(true)}>
      打开导入弹窗
    </ProButton>

    <ProDialog open={open} title="数据导入" showFootButton={false} onClose={() => setOpen(false)}>
      <div style={{ display: 'grid', gap: 12 }}>
        <Space>
          <a href="#">下载模板</a>
          <Tag color="blue">支持单文件与多文件</Tag>
        </Space>
        <ProUpload fileList={fileList} onFileListChange={setFileList} showUploadButton />
      </div>
    </ProDialog>
  </>
);`,
      },
    },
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
    return <ProUpload fileList={fileList} onFileListChange={setFileList} />;
  },
  parameters: {
    docs: {
      source: {
        code: `
const [fileList, setFileList] = React.useState<UploadFile[]>([]);

return (
  <ProUpload
    fileList={fileList}
    onFileListChange={setFileList}
  />
);`,
      },
    },
  },
};

export const 单文件上传: Story = {
  name: '单文件上传',
  args: {
    multiple: false,
    maxCount: 1,
    dragHintText: '限制单文件上传，可用于头像、附件等场景。',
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
      <ProUpload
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
        showUploadButton
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProUpload
  onSubmitUpload={async ({ files }) => {
    // 注入了失败隔离和重试能力，返回结果数组即可
    return files.map(file => ({
      uid: file.uid,
      status: file.name.includes('failed') ? 'error' : 'done',
      errorMessage: '模拟校验失败',
    }));
  }}
/>`,
      },
    },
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
      <ProUpload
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
          console.log('ProUpload completed:', summary);
        }}
        showUploadButton
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProUpload
  onRetry={(failedFiles) => {
    // 用户点击重试按钮时触发，一般用于重新提交失败的文件
    console.log('重试文件:', failedFiles);
  }}
  onComplete={(summary) => {
    // 整个批次结束时的汇总
    console.log('成功:', summary.successCount, '失败:', summary.errorCount);
  }}
/>`,
      },
    },
  },
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-pro-upload-illustration-size': '5.6rem',
        '--cvicse-pro-upload-content-padding-block': '2rem',
      }}
    >
      <div style={{ display: 'grid', gap: '1.6rem' }}>
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--ant-color-text)' }}>
            已选文件与操作区
          </div>
          <ProUpload
            defaultFileList={[{ uid: '1', name: 'asset.csv', status: 'done' }]}
            showUploadButton
            showClearButton
          />
        </div>

        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--ant-color-text)' }}>
            错误汇总区
          </div>
          <ProUpload
            defaultFileList={[{ uid: '2', name: 'failed.xlsx', status: 'error', response: '字段缺失' }]}
            showSummary
            showUploadList={false}
          />
        </div>
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProUpload 的拖拽区 padding、插画尺寸、标题/提示字号、操作按钮和错误汇总区都会随组件预设同步缩放；示例拆成“文件列表/按钮”和“错误汇总”两个独立场景，避免把多种状态叠在同一个实例里影响观感判断。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-upload-illustration-size': '5.6rem',
    '--cvicse-pro-upload-content-padding-block': '2rem',
  }}
>
  <div style={{ display: 'grid', gap: '1.6rem' }}>
    <ProUpload
      defaultFileList={[{ uid: '1', name: 'asset.csv', status: 'done' }]}
      showUploadButton
      showClearButton
    />

    <ProUpload
      defaultFileList={[{ uid: '2', name: 'failed.xlsx', status: 'error', response: '字段缺失' }]}
      showSummary
      showUploadList={false}
    />
  </div>
</ProConfigProvider>`,
      },
    },
  },
};
