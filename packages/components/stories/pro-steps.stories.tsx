import React, { useState } from 'react';
import { Button, Card, Form, Input, Select, Table, Tag, message } from 'antd';
import { SmileOutlined, SolutionOutlined, UserOutlined } from '@ant-design/icons';

import { ProForm } from '../src/pro-form';
import { ProSteps } from '../src/pro-steps';

const meta = {
  title: '通用/ProSteps-步骤条',
  component: ProSteps,
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: `步骤项列表。除 antd Steps 的展示字段外，还支持：

\`\`\`ts
type ProStepItem = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  panel?: React.ReactNode;
  beforeNext?: (context: ProStepsGuardContext) => boolean | Promise<boolean>;
  beforeLeave?: (context: ProStepsGuardContext) => boolean | Promise<boolean>;
};
\`\`\``,
    },
    current: {
      control: 'number',
      description: '受控模式：当前步骤索引。优先级高于 initialStep',
    },
    initialStep: {
      control: 'number',
      description: '非受控模式：初始步骤索引',
      table: { defaultValue: { summary: '0' } },
    },
    allowJump: {
      control: 'boolean',
      description: '是否允许点击步骤图标直接跳转',
      table: { defaultValue: { summary: 'false' } },
    },
    onFinish: {
      description: '完成最后一步后的回调，不承接业务数据聚合',
      action: 'onFinish',
    },
    renderFooter: {
      description: `自定义底部操作区。

\`\`\`ts
(ctx: ProStepsContextValue) => React.ReactNode
\`\`\`

可通过 ctx.current / ctx.isLast / ctx.next / ctx.prev / ctx.goTo / ctx.loading 控制自己的按钮和展示。`,
    },
    footerAlign: {
      control: 'radio',
      options: ['left', 'center', 'right'],
      description: '默认底部操作区对齐方式',
      table: { defaultValue: { summary: "'left'" } },
    },
    footerClassName: {
      description: '默认底部操作区容器 className，便于业务自定义样式',
    },
    footerStyle: {
      description: '默认底部操作区容器 style',
    },
    hideFooter: {
      control: 'boolean',
      description: '隐藏默认底部按钮区',
    },
    isHorizontal: {
      control: 'boolean',
      description: '【已废弃】强制水平紧凑布局，建议改用 direction="horizontal"',
    },
  },
};

export default meta;

export const Default = {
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
  const [basicForm] = Form.useForm();
  const [teamForm] = Form.useForm();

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
              <Form form={basicForm} layout="vertical">
                <Form.Item
                  name="name"
                  label="姓名"
                  rules={[{ required: true, message: '请输入姓名' }]}
                >
                  <Input placeholder="请输入姓名" />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[{ required: true, type: 'email', message: '请输入正确邮箱' }]}
                >
                  <Input placeholder="请输入邮箱" />
                </Form.Item>
              </Form>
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
              <Form form={teamForm} layout="vertical">
                <Form.Item
                  name="team"
                  label="所属团队"
                  rules={[{ required: true, message: '请选择团队' }]}
                >
                  <Select placeholder="请选择团队">
                    <Select.Option value="tech">技术部</Select.Option>
                    <Select.Option value="design">设计部</Select.Option>
                  </Select>
                </Form.Item>
              </Form>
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
  const [basicForm] = Form.useForm();
  const [teamForm] = Form.useForm();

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
          panel: (
            <Form form={basicForm} layout="vertical">
              <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Form>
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
            <Form form={teamForm} layout="vertical">
              <Form.Item name="team" label="所属团队" rules={[{ required: true }]}>
                <Select />
              </Form.Item>
            </Form>
          ),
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
  const [form] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const rows = [
    { key: '1', name: '资源 A', owner: '陈舟' },
    { key: '2', name: '资源 B', owner: '李青' },
  ];

  return (
    <Card title="复合内容校验 (Form + Table)">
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
                <Form form={form} layout="vertical">
                  <Form.Item
                    name="projectName"
                    label="项目名称"
                    rules={[{ required: true, message: '请输入项目名称' }]}
                  >
                    <Input placeholder="请输入项目名称" />
                  </Form.Item>
                </Form>
                <Table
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
  const [form] = Form.useForm();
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
              <Form form={form} layout="vertical">{/* 表单区 */}</Form>
              <Table rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }} />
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
  name: '水平紧凑布局 (Deprecated)',
  render: () => (
    <ProSteps
      isHorizontal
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
  isHorizontal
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
  const [enterpriseForm] = Form.useForm();
  const [contactForm] = Form.useForm();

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
  const [enterpriseForm] = Form.useForm();
  const [contactForm] = Form.useForm();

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
