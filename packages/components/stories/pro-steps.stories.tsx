import React, { useState } from 'react';
import { Card, Form, Input, Select } from 'antd';
import { LoadingOutlined, SmileOutlined, SolutionOutlined, UserOutlined } from '@ant-design/icons';

import { ProButton } from '../src/pro-button';
import { ProSteps } from '../src/pro-steps';

const meta = {
  title: '通用/ProSteps-步骤条',
  component: ProSteps,
  tags: ['autodocs'],
};

export default meta;

const baseSteps = [{ title: '开始' }, { title: '进行中' }, { title: '测试中' }, { title: '完成' }];

const descSteps = [
  { title: '开始', description: '初始化任务与参数配置' },
  { title: '进行中', description: '执行流程并记录中间结果' },
  { title: '测试中', description: '校验结果与异常处理' },
  { title: '完成', description: '归档并通知相关人员' },
];

const iconSteps = [
  { title: '开始', icon: <UserOutlined /> },
  { title: '进行中', icon: <SolutionOutlined /> },
  { title: '测试中', icon: <LoadingOutlined /> },
  { title: '完成', icon: <SmileOutlined /> },
];

const baseStepsCode = `const baseSteps = [
  { title: '开始' },
  { title: '进行中' },
  { title: '测试中' },
  { title: '完成' },
];`;

const descStepsCode = `const descSteps = [
  { title: '开始', description: '初始化任务与参数配置' },
  { title: '进行中', description: '执行流程并记录中间结果' },
  { title: '测试中', description: '校验结果与异常处理' },
  { title: '完成', description: '归档并通知相关人员' },
];`;

const iconStepsCode = `const iconSteps = [
  { title: '开始', icon: <UserOutlined /> },
  { title: '进行中', icon: <SolutionOutlined /> },
  { title: '测试中', icon: <LoadingOutlined /> },
  { title: '完成', icon: <SmileOutlined /> },
];`;

const formComboCode = `const steps = [
  { title: '基础信息' },
  { title: '团队信息' },
  { title: '确认提交' },
];

const formNode =
  current === 0 ? (
    <Form layout="vertical">
      <Form.Item label="姓名">
        <Input placeholder="请输入姓名" />
      </Form.Item>
      <Form.Item label="邮箱">
        <Input placeholder="请输入邮箱" />
      </Form.Item>
    </Form>
  ) : current === 1 ? (
    <Form layout="vertical">
      <Form.Item label="所属团队">
        <Select placeholder="请选择团队">
          <Select.Option value="frontend">前端</Select.Option>
          <Select.Option value="backend">后端</Select.Option>
          <Select.Option value="qa">测试</Select.Option>
        </Select>
      </Form.Item>
    </Form>
  ) : (
    <p>请确认填写信息无误后提交。</p>
  );

<ProSteps current={current} steps={steps} />
<Card>{formNode}</Card>`;

const StepSwitcher = ({
  steps,
  direction = 'horizontal',
  isHorizontal = false,
}: {
  steps: Array<{ title: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode }>;
  direction?: 'horizontal' | 'vertical';
  isHorizontal?: boolean;
}) => {
  const [current, setCurrent] = useState(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProSteps current={current} direction={direction} isHorizontal={isHorizontal} steps={steps} />
      <div style={{ display: 'flex', gap: 8 }}>
        <ProButton onClick={() => setCurrent((v) => Math.max(0, v - 1))}>上一步</ProButton>
        <ProButton type="primary" onClick={() => setCurrent((v) => Math.min(steps.length - 1, v + 1))}>
          下一步
        </ProButton>
      </div>
    </div>
  );
};

const ProFormLikeDemo = () => {
  const [current, setCurrent] = useState(0);

  const formNode =
    current === 0 ? (
      <Form layout="vertical">
        <Form.Item label="姓名">
          <Input placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item label="邮箱">
          <Input placeholder="请输入邮箱" />
        </Form.Item>
      </Form>
    ) : current === 1 ? (
      <Form layout="vertical">
        <Form.Item label="所属团队">
          <Select placeholder="请选择团队">
            <Select.Option value="frontend">前端</Select.Option>
            <Select.Option value="backend">后端</Select.Option>
            <Select.Option value="qa">测试</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    ) : (
      <p>请确认填写信息无误后提交。</p>
    );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProSteps current={current} steps={[{ title: '基础信息' }, { title: '团队信息' }, { title: '确认提交' }]} />
      <Card>{formNode}</Card>
      <div style={{ display: 'flex', gap: 8 }}>
        <ProButton onClick={() => setCurrent((v) => Math.max(0, v - 1))}>上一步</ProButton>
        <ProButton type="primary" onClick={() => setCurrent((v) => Math.min(2, v + 1))}>
          下一步
        </ProButton>
      </div>
    </div>
  );
};

export const 基础用法 = {
  render: () => <StepSwitcher steps={baseSteps} />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${baseStepsCode}
<StepSwitcher steps={baseSteps} />`,
      },
    },
  },
};

export const 带描述的步骤条 = {
  render: () => <StepSwitcher steps={descSteps} />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${descStepsCode}
<StepSwitcher steps={descSteps} />`,
      },
    },
  },
};

export const 带图标的步骤条 = {
  render: () => <StepSwitcher steps={iconSteps} />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${iconStepsCode}
<StepSwitcher steps={iconSteps} />`,
      },
    },
  },
};

export const 标题与图标水平排列的步骤条 = {
  render: () => <StepSwitcher steps={iconSteps} isHorizontal />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${iconStepsCode}
<StepSwitcher steps={iconSteps} isHorizontal />`,
      },
    },
  },
};

export const 简洁风格 = {
  render: () => <StepSwitcher steps={baseSteps} />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${baseStepsCode}
<StepSwitcher steps={baseSteps} />`,
      },
    },
  },
};

export const 垂直步骤条 = {
  render: () => <StepSwitcher steps={baseSteps} direction="vertical" />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `${baseStepsCode}
<StepSwitcher steps={baseSteps} direction="vertical" />`,
      },
    },
  },
};

export const 与ProForm组合 = {
  render: () => <ProFormLikeDemo />,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: formComboCode,
      },
    },
  },
};


