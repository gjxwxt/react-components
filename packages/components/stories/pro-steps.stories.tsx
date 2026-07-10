import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Card, Tag, message } from 'antd';
import { SmileOutlined, SolutionOutlined, UserOutlined } from '@ant-design/icons';

import { ProConfigProvider } from '../src/pro-config-provider';
import { ProForm } from '../src/pro-form';
import { ProSteps } from '../src/pro-steps';
import { ProTable } from '../src/pro-table';
import { createObjectTypeDetail } from './story-type-detail';

const proStepItemDetail = createObjectTypeDetail({
  name: 'ProStepItem',
  fields: [
    { name: 'title', type: 'ReactNode', description: '步骤标题' },
    {
      name: 'description',
      type: 'ReactNode',
      optional: true,
      description: '步骤详细描述（副标题）',
    },
    { name: 'icon', type: 'ReactNode', optional: true, description: '步骤图标' },
    { name: 'panel', type: 'ReactNode', optional: true, description: '当前步骤对应的内容面板' },
    {
      name: 'beforeNext',
      type: '(ctx) => boolean | Promise<boolean>',
      optional: true,
      description:
        '进入下一步前的守卫逻辑。返回 false 或 Promise.reject 会拦截跳转。常用于表单校验。',
    },
    {
      name: 'beforeLeave',
      type: '(ctx) => boolean | Promise<boolean>',
      optional: true,
      description: '离开当前步前的守卫逻辑（包含上一步/跳转）。',
    },
  ],
  notes: [
    'beforeNext 是最常用的拦截器，通常用于在提交表单或发起 API 请求成功后才允许进入下一步。',
    '返回 false、Promise.reject 或抛出错误均会阻止步骤跳转，并自动取消下一步按钮的 loading 状态。',
  ],
  example: [
    'beforeNext: async () => {',
    '  const success = await validateForm();',
    '  return success;',
    '}',
  ],
});

const proStepsContextDetail = createObjectTypeDetail({
  name: 'ProStepsContextValue',
  fields: [
    { name: 'current', type: 'number', description: '当前步骤索引' },
    { name: 'total', type: 'number', description: '总步骤数' },
    { name: 'isFirst', type: 'boolean', description: '是否为第一步' },
    { name: 'isLast', type: 'boolean', description: '是否为最后一步' },
    { name: 'next', type: '() => Promise<void>', description: '进入下一步（触发守卫）' },
    { name: 'prev', type: '() => void', description: '回到上一步' },
    { name: 'goTo', type: '(index) => Promise<void>', description: '跳转到指定步' },
    { name: 'loading', type: 'boolean', description: '是否正在执行异步守卫' },
  ],
  notes: [
    '这些属性和方法通常在 renderFooter 中使用，用于构建完全自定义的导航栏（如进度条、自定义文案的按钮等）。',
    'next() 方法会触发当前步骤的 beforeNext 守卫逻辑。',
  ],
  example: [
    'renderFooter={({ current, total, next }) => (',
    '  <div>',
    '    第 {current + 1} 步 / 共 {total} 步',
    "    <Button onClick={next}>{current === total - 1 ? '完成' : '下一页'}</Button>",
    '  </div>',
    ')}',
  ],
});

const meta = {
  title: '导航/ProSteps-步骤条',
  component: ProSteps,
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: '步骤配置列表；包含标题、描述、图标、面板内容及相应守卫钩子。',
      table: {
        type: {
          summary: 'ProStepItem[]',
          detail: proStepItemDetail,
        },
      },
    },
    renderFooter: {
      description: '自定义底部操作栏渲染逻辑。通过回调获取当前步骤与进度控制能力。',
      table: {
        type: {
          summary: '(context: ProStepsContextValue) => ReactNode',
          detail: proStepsContextDetail,
        },
      },
    },
    footerAlign: {
      control: 'radio',
      options: ['left', 'center', 'right'],
    },
    current: { control: 'number' },
  },
  args: {
    items: [],
  },
} satisfies Meta<typeof ProSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '基础用法 (自动切换)',
  render: () => (
    <ProSteps
      items={[
        {
          title: '第一步',
          description: '填写基本信息',
          panel: (
            <div style={{ padding: 40, background: '#fafafa', textAlign: 'center' }}>
              这是第一步的内容面板
            </div>
          ),
        },
        {
          title: '第二步',
          description: '配置系统参数',
          panel: (
            <div style={{ padding: 40, background: '#fafafa', textAlign: 'center' }}>
              这是第二步的内容面板
            </div>
          ),
        },
        {
          title: '第三步',
          description: '完成确认',
          panel: (
            <div style={{ padding: 40, background: '#fafafa', textAlign: 'center' }}>
              这是最后一步的内容面板
            </div>
          ),
        },
      ]}
      onFinish={() => {
        message.success('流程已完成');
      }}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProSteps
  items={[
    { title: '第一步', description: '填写基本信息', panel: <div>这是第一步的内容面板</div> },
    { title: '第二步', description: '配置系统参数', panel: <div>这是第二步的内容面板</div> },
    { title: '第三步', description: '完成确认', panel: <div>这是最后一步的内容面板</div> },
  ]}
  onFinish={() => {
    message.success('流程已完成');
  }}
/>`,
      },
    },
  },
};

const StepGuardFormDemo = () => {
  const [basicForm] = ProForm.useForm();
  const [teamForm] = ProForm.useForm();

  return (
    <Card title="分步表单（beforeNext 驱动）">
      <ProSteps
        items={[
          {
            title: '基本信息',
            beforeNext: async () => {
              try {
                await basicForm.validateFields();
                return true;
              } catch {
                return false;
              }
            },
            panel: (
              <ProForm
                form={basicForm}
                showFootButton={false}
                fields={[
                  {
                    name: 'name',
                    label: '姓名',
                    type: 'input',
                    placeholder: '请输入姓名',
                    formItemProps: { rules: [{ required: true, message: '请输入姓名' }] },
                  },
                  {
                    name: 'email',
                    label: '邮箱',
                    type: 'input',
                    placeholder: '请输入邮箱',
                    formItemProps: {
                      rules: [{ required: true, type: 'email', message: '请输入正确邮箱' }],
                    },
                  },
                ]}
              />
            ),
          },
          {
            title: '团队设置',
            beforeNext: async () => {
              try {
                await teamForm.validateFields();
                return true;
              } catch {
                return false;
              }
            },
            panel: (
              <ProForm
                form={teamForm}
                showFootButton={false}
                fields={[
                  {
                    name: 'team',
                    label: '所属团队',
                    type: 'select',
                    formItemProps: { rules: [{ required: true, message: '请选择团队' }] },
                    options: [
                      { label: '技术部', value: 'tech' },
                      { label: '设计部', value: 'design' },
                    ],
                  },
                ]}
              />
            ),
          },
          {
            title: '结果确认',
            panel: (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <SmileOutlined style={{ fontSize: 48, color: '#52c41a' }} />
                <h3>一切就绪！</h3>
                <p>点击完成即可提交。</p>
              </div>
            ),
          },
        ]}
        onFinish={() => {
          message.success('步骤流转完成');
        }}
      />
    </Card>
  );
};

export const StepGuardForm = {
  name: '分步表单 (beforeNext)',
  render: () => <StepGuardFormDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const StepGuardFormDemo = () => {
  const [basicForm] = ProForm.useForm();
  const [teamForm] = ProForm.useForm();

  return (
    <ProSteps
      items={[
        {
          title: '基本信息',
          beforeNext: async () => {
            try {
              await basicForm.validateFields();
              return true;
            } catch {
              return false;
            }
          },
          panel: <ProForm form={basicForm} showFootButton={false} fields={[/* ... */]} />,
        },
        {
          title: '团队设置',
          beforeNext: async () => {
            try {
              await teamForm.validateFields();
              return true;
            } catch {
              return false;
            }
          },
          panel: <ProForm form={teamForm} showFootButton={false} fields={[/* ... */]} />,
        },
        { title: '结果确认', panel: <div>确认内容</div> },
      ]}
      onFinish={() => message.success('步骤流转完成')}
    />
  );
};`,
      },
    },
  },
};

const CompositeGuardDemo = () => {
  const [form] = ProForm.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const rows = [
    { key: '1', name: '资源 A', owner: '陈舟' },
    { key: '2', name: '资源 B', owner: '李青' },
  ];

  return (
    <Card title="复合内容校验 (ProForm + ProTable)">
      <ProSteps
        items={[
          {
            title: '选择资源',
            beforeNext: async () => {
              try {
                await form.validateFields();
              } catch {
                return false;
              }

              if (selectedRowKeys.length === 0) {
                message.error('请至少选择一条资源');
                return false;
              }

              return true;
            },
            panel: (
              <div style={{ display: 'grid', gap: 16 }}>
                <ProForm
                  form={form}
                  showFootButton={false}
                  fields={[
                    {
                      name: 'projectName',
                      label: '项目名称',
                      type: 'input',
                      placeholder: '请输入项目名称',
                      formItemProps: { rules: [{ required: true, message: '请输入项目名称' }] },
                    },
                  ]}
                />
                <ProTable
                  rowKey="key"
                  rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
                  pagination={false}
                  dataSource={rows}
                  columns={[
                    { title: '资源名称', dataIndex: 'name', key: 'name' },
                    { title: '负责人', dataIndex: 'owner', key: 'owner' },
                  ]}
                />
              </div>
            ),
          },
          {
            title: '完成确认',
            panel: (
              <div style={{ padding: 24 }}>这里可以继续放审批摘要、上传结果或其他展示内容。</div>
            ),
          },
        ]}
        onFinish={() => {
          message.success('复合内容校验已通过');
        }}
      />
    </Card>
  );
};

export const CompositeGuard = {
  name: '复合内容校验',
  render: () => <CompositeGuardDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const CompositeGuardDemo = () => {
  const [form] = ProForm.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  return (
    <ProSteps
      items={[
        {
          title: '选择资源',
          beforeNext: async () => {
            try {
              await form.validateFields();
            } catch {
              return false;
            }

            if (selectedRowKeys.length === 0) {
              message.error('请至少选择一条资源');
              return false;
            }

            return true;
          },
          panel: (
            <>
              <ProForm form={form} showFootButton={false} fields={[/* 表单区 */]} />
              <ProTable
                rowKey="key"
                rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
                pagination={false}
                dataSource={rows}
                columns={[
                  { title: '资源名称', dataIndex: 'name', key: 'name' },
                  { title: '负责人', dataIndex: 'owner', key: 'owner' },
                ]}
              />
            </>
          ),
        },
        { title: '完成确认', panel: <div>确认内容</div> },
      ]}
      onFinish={() => message.success('复合内容校验已通过')}
    />
  );
};`,
      },
    },
  },
};

export const AsyncInterceptor = {
  name: '异步拦截器',
  render: () => (
    <ProSteps
      items={[
        {
          title: '配置项 A',
          panel: <p>离开这一步时，会触发一个模拟的异步保存请求。</p>,
          beforeLeave: async () => {
            message.loading('正在保存当前配置...', 1);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            return true;
          },
        },
        {
          title: '配置项 B',
          panel: <p>这一步离开时会弹窗确认。</p>,
          beforeLeave: () => window.confirm('你确定要离开这一步吗？未保存的内容可能会丢失。'),
        },
        {
          title: '收尾',
          panel: <p>完成所有操作</p>,
        },
      ]}
      onFinish={() => {
        message.success('异步链路全部通过');
      }}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProSteps
  items={[
    {
      title: '配置项 A',
      panel: <p>离开这一步时，会触发一个模拟的异步保存请求。</p>,
      beforeLeave: async () => {
        message.loading('正在保存当前配置...', 1);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return true;
      },
    },
    {
      title: '配置项 B',
      panel: <p>这一步离开时会弹窗确认。</p>,
      beforeLeave: () => window.confirm('你确定要离开这一步吗？'),
    },
    { title: '收尾', panel: <p>完成所有操作</p> },
  ]}
  onFinish={() => message.success('异步链路全部通过')}
/>`,
      },
    },
  },
};

const ControlledDemo = () => {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ background: '#f5f5f5', padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <Tag color="blue">外部持有状态 Current: {current}</Tag>
        <Button size="small" onClick={() => setCurrent(0)}>
          强制重置到第一步
        </Button>
      </div>
      <Card>
        <ProSteps
          current={current}
          onChange={setCurrent}
          allowJump
          items={[
            { title: '受控项 1', panel: <p>我是第一页，由外部 State 驱动</p> },
            { title: '受控项 2', panel: <p>我是第二页，我可以自由跳转（allowJump=true）</p> },
            { title: '受控项 3', panel: <p>我是第三页</p> },
          ]}
          onFinish={() => {
            message.success('受控模式完成');
          }}
        />
      </Card>
    </div>
  );
};

export const Controlled = {
  name: '受控模式',
  render: () => <ControlledDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const ControlledDemo = () => {
  const [current, setCurrent] = useState(0);

  return (
    <ProSteps
      current={current}
      onChange={setCurrent}
      allowJump
      items={[
        { title: '受控项 1', panel: <p>我是第一页，由外部 State 驱动</p> },
        { title: '受控项 2', panel: <p>我是第二页，我可以自由跳转</p> },
        { title: '受控项 3', panel: <p>我是第三页</p> },
      ]}
      onFinish={() => message.success('受控模式完成')}
    />
  );
};`,
      },
    },
  },
};

const FooterAlignmentDemo = () => {
  const items = [
    { title: '步骤一', panel: <div style={{ padding: 16 }}>内容区域 A</div> },
    { title: '步骤二', panel: <div style={{ padding: 16 }}>内容区域 B</div> },
  ];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Card title="左对齐（默认）">
        <ProSteps
          items={items}
          footerAlign="left"
          footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
          onFinish={() => {
            message.success('左对齐完成');
          }}
        />
      </Card>
      <Card title="居中对齐">
        <ProSteps
          items={items}
          footerAlign="center"
          footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
          onFinish={() => {
            message.success('居中对齐完成');
          }}
        />
      </Card>
      <Card title="右对齐">
        <ProSteps
          items={items}
          footerAlign="right"
          footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
          onFinish={() => {
            message.success('右对齐完成');
          }}
        />
      </Card>
    </div>
  );
};

export const FooterAlignment = {
  name: '默认 Footer 布局',
  render: () => <FooterAlignmentDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const items = [
  { title: '步骤一', panel: <div>内容区域 A</div> },
  { title: '步骤二', panel: <div>内容区域 B</div> },
];

<>
  <ProSteps
    items={items}
    footerAlign="left"
    footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
    onFinish={() => message.success('左对齐完成')}
  />

  <ProSteps
    items={items}
    footerAlign="center"
    footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
    onFinish={() => message.success('居中对齐完成')}
  />

  <ProSteps
    items={items}
    footerAlign="right"
    footerStyle={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}
    onFinish={() => message.success('右对齐完成')}
  />
</>`,
      },
    },
  },
};

const CustomFooterDemo = () => {
  const [agree, setAgree] = useState(false);

  return (
    <Card title="自定义 Footer">
      <ProSteps
        items={[
          {
            title: '阅读说明',
            panel: (
              <div style={{ display: 'grid', gap: 12 }}>
                <p>
                  这是一个完全自定义 footer 的示例。你可以在 footer
                  里放状态提示、协议勾选、辅助操作或自定义按钮布局。
                </p>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(event) => setAgree(event.target.checked)}
                  />
                  我已阅读并理解本次操作说明
                </label>
              </div>
            ),
          },
          {
            title: '确认信息',
            panel: (
              <div style={{ padding: '12px 0' }}>这里可以放确认摘要、风险提示或其他业务内容。</div>
            ),
          },
          {
            title: '完成',
            panel: <div style={{ padding: '12px 0' }}>流程已走到最后一步。</div>,
          },
        ]}
        renderFooter={(ctx) => (
          <div
            style={{
              display: 'flex',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <Tag color={ctx.isLast ? 'green' : 'blue'}>
              当前步骤：{ctx.current + 1} / {ctx.total}
            </Tag>
            <div style={{ display: 'flex', gap: 8 }}>
              {!ctx.isFirst && (
                <Button onClick={ctx.prev} disabled={ctx.loading}>
                  返回上一步
                </Button>
              )}
              <Button onClick={() => ctx.goTo(0)} disabled={ctx.loading}>
                重新开始
              </Button>
              <Button
                type="primary"
                loading={ctx.loading}
                disabled={!ctx.isLast && ctx.current === 0 && !agree}
                onClick={ctx.next}
              >
                {ctx.isLast ? '确认完成' : '继续下一步'}
              </Button>
            </div>
          </div>
        )}
        onFinish={() => {
          message.success('自定义 footer 流程完成');
        }}
      />
    </Card>
  );
};

export const CustomFooter = {
  name: '自定义 Footer',
  render: () => <CustomFooterDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const CustomFooterDemo = () => {
  const [agree, setAgree] = useState(false);

  return (
    <ProSteps
      items={[
        {
          title: '阅读说明',
          panel: (
            <>
              <p>这里放说明内容</p>
              <label>
                <input type="checkbox" checked={agree} onChange={(event) => setAgree(event.target.checked)} />
                我已阅读并理解本次操作说明
              </label>
            </>
          ),
        },
        { title: '确认信息', panel: <div>确认摘要</div> },
        { title: '完成', panel: <div>流程结束</div> },
      ]}
      renderFooter={(ctx) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Tag color={ctx.isLast ? 'green' : 'blue'}>
            当前步骤：{ctx.current + 1} / {ctx.total}
          </Tag>
          <div style={{ display: 'flex', gap: 8 }}>
            {!ctx.isFirst && <Button onClick={ctx.prev}>返回上一步</Button>}
            <Button onClick={() => ctx.goTo(0)}>重新开始</Button>
            <Button
              type="primary"
              loading={ctx.loading}
              disabled={!ctx.isLast && ctx.current === 0 && !agree}
              onClick={ctx.next}
            >
              {ctx.isLast ? '确认完成' : '继续下一步'}
            </Button>
          </div>
        </div>
      )}
      onFinish={() => {
        message.success('自定义 footer 流程完成');
      }}
    />
  );
};`,
      },
    },
  },
};

export const ReadonlyMode = {
  name: '展示模式 (隐藏页脚)',
  render: () => (
    <ProSteps
      hideFooter
      allowJump
      initialStep={1}
      items={[
        { title: '已提交', icon: <UserOutlined />, panel: <p>申报已于 2023-10-01 提交</p> },
        { title: '审批中', icon: <SolutionOutlined />, panel: <p>当前正在由技术委员会进行二审</p> },
        { title: '已通过', icon: <SmileOutlined />, panel: <p>等待最终打款</p> },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProSteps
  hideFooter
  allowJump
  initialStep={1}
  items={[
    { title: '已提交', icon: <UserOutlined />, panel: <p>申报已于 2023-10-01 提交</p> },
    { title: '审批中', icon: <SolutionOutlined />, panel: <p>当前正在由技术委员会进行二审</p> },
    { title: '已通过', icon: <SmileOutlined />, panel: <p>等待最终打款</p> },
  ]}
/>`,
      },
    },
  },
};

export const HorizontalCompact = {
  name: '水平布局',
  render: () => (
    <ProSteps
      direction="horizontal"
      items={[
        { title: '第一步', panel: '内容 1' },
        { title: '第二步', panel: '内容 2' },
        { title: '第三步', panel: '内容 3' },
      ]}
      onFinish={() => undefined}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProSteps
  direction="horizontal"
  items={[
    { title: '第一步', panel: '内容 1' },
    { title: '第二步', panel: '内容 2' },
    { title: '第三步', panel: '内容 3' },
  ]}
  onFinish={() => undefined}
/>`,
      },
    },
  },
};

export const VerticalLayout = {
  name: '垂直方向布局',
  render: () => (
    <ProSteps
      direction="vertical"
      items={[
        {
          title: '步骤一',
          description: '详细描述信息 A',
          panel: (
            <div style={{ height: 100, border: '1px dashed #ccc', padding: 10 }}>
              垂直模式下的内容区域
            </div>
          ),
        },
        {
          title: '步骤二',
          description: '详细描述信息 B',
          panel: <div style={{ height: 100, border: '1px dashed #ccc', padding: 10 }}>内容 B</div>,
        },
        { title: '完成', panel: '搞定' },
      ]}
      onFinish={() => undefined}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProSteps
  direction="vertical"
  items={[
    { title: '步骤一', description: '详细描述信息 A', panel: <div>垂直模式下的内容区域</div> },
    { title: '步骤二', description: '详细描述信息 B', panel: <div>内容 B</div> },
    { title: '完成', panel: '搞定' },
  ]}
  onFinish={() => undefined}
/>`,
      },
    },
  },
};

const ProFormIntegrationDemo = () => {
  const [enterpriseForm] = ProForm.useForm();
  const [contactForm] = ProForm.useForm();

  return (
    <Card title="企业入驻申请 (ProForm + beforeNext)">
      <ProSteps
        items={[
          {
            title: '主体信息',
            beforeNext: async () => {
              try {
                await enterpriseForm.validateFields();
                return true;
              } catch {
                return false;
              }
            },
            panel: (
              <ProForm
                form={enterpriseForm}
                showFootButton={false}
                columns={2}
                fields={[
                  {
                    name: 'enterprise',
                    label: '企业名称',
                    type: 'input',
                    formItemProps: { rules: [{ required: true, message: '请输入企业名称' }] },
                  },
                  {
                    name: 'type',
                    label: '企业类型',
                    type: 'select',
                    options: [
                      { label: '国有', value: '1' },
                      { label: '私有', value: '2' },
                    ],
                  },
                  {
                    name: 'address',
                    label: '注册地址',
                    type: 'textarea',
                    colSpan: 2,
                  },
                ]}
              />
            ),
          },
          {
            title: '联系人信息',
            beforeNext: async () => {
              try {
                await contactForm.validateFields();
                return true;
              } catch {
                return false;
              }
            },
            panel: (
              <ProForm
                form={contactForm}
                showFootButton={false}
                fields={[
                  {
                    name: 'contact',
                    label: '联系人',
                    type: 'input',
                    formItemProps: { rules: [{ required: true, message: '请输入联系人' }] },
                  },
                  {
                    name: 'phone',
                    label: '联系电话',
                    type: 'input',
                    formItemProps: { rules: [{ pattern: /^1[3-9]\d{9}$/, message: '格式错误' }] },
                  },
                ]}
              />
            ),
          },
          {
            title: '申请提交',
            panel: (
              <div style={{ textAlign: 'center', padding: 32 }}>
                <Tag color="processing">请确认以上信息无误后提交</Tag>
                <p style={{ marginTop: 16, color: '#999' }}>提交后将进入人工审核流程</p>
              </div>
            ),
          },
        ]}
        onFinish={() => {
          message.success('申请提交成功');
        }}
      />
    </Card>
  );
};

export const ProFormIntegration = {
  name: '与 ProForm 结合',
  render: () => <ProFormIntegrationDemo />,
  parameters: {
    docs: {
      source: {
        code: `
const ProFormIntegrationDemo = () => {
  const [enterpriseForm] = ProForm.useForm();
  const [contactForm] = ProForm.useForm();

  return (
    <ProSteps
      items={[
        {
          title: '主体信息',
          beforeNext: async () => {
            try {
              await enterpriseForm.validateFields();
              return true;
            } catch {
              return false;
            }
          },
          panel: <ProForm form={enterpriseForm} showFootButton={false} fields={[/* ... */]} />,
        },
        {
          title: '联系人信息',
          beforeNext: async () => {
            try {
              await contactForm.validateFields();
              return true;
            } catch {
              return false;
            }
          },
          panel: <ProForm form={contactForm} showFootButton={false} fields={[/* ... */]} />,
        },
        { title: '申请提交', panel: <Tag color="processing">请确认以上信息无误后提交</Tag> },
      ]}
      onFinish={() => message.success('申请提交成功')}
    />
  );
};`,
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
        '--cvicse-pro-steps-footer-gap': '1.6rem',
      }}
    >
      <ProSteps
        items={[
          {
            title: '第一步',
            description: '填写基本信息',
            panel: (
              <div style={{ padding: '2.4rem', background: '#fafafa', textAlign: 'center' }}>
                这是第一步的内容面板
              </div>
            ),
          },
          {
            title: '第二步',
            description: '配置审批规则',
            panel: (
              <div style={{ padding: '2.4rem', background: '#fafafa', textAlign: 'center' }}>
                这是第二步的内容面板
              </div>
            ),
          },
        ]}
      />
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProSteps 的面板上边距和 footer 按钮间距走组件 alias 变量；这里额外覆盖 footer gap，便于观察 alias 单点覆盖。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-steps-footer-gap': '1.6rem',
  }}
>
  <ProSteps
    items={[
      { title: '第一步', panel: <div>这是第一步的内容面板</div> },
      { title: '第二步', panel: <div>这是第二步的内容面板</div> },
    ]}
  />
</ProConfigProvider>`,
      },
    },
  },
};
