import React from 'react';
import {
  ProAlert,
  ProButton,
  ProCard,
  ProDescription,
  ProForm,
  type ProDescriptionSchemaItem,
  type ProFormRef,
} from '@cvicse/components';

type FormResult = Record<string, unknown>;

const ProFormLabPage: React.FC = () => {
  const [result, setResult] = React.useState<FormResult>({
    mode: 'simple',
    name: '审批任务',
    owner: '陈舟',
  });
  const [operationHint, setOperationHint] = React.useState('尚未触发自定义操作。');
  const linkageRef = React.useRef<ProFormRef>(null);

  const resultSchema: ProDescriptionSchemaItem[] = [
    { label: '模式', prop: 'mode' },
    { label: '任务名称', prop: 'name' },
    { label: '负责人', prop: 'owner' },
    { label: '优先级', prop: 'priority' },
    { label: '状态', prop: 'status' },
    { label: '模板', prop: 'template' },
    { label: '高级配置', prop: 'advancedConfig' },
    { label: '说明', prop: 'description', span: 2 },
  ];

  return (
    <div className="page">
      <ProAlert
        showIcon
        type="success"
        message="ProForm 二开演示：配置驱动、依赖联动、ref 控制、统一操作区。"
        style={{ marginBottom: 12 }}
      />

      <ProCard header="配置驱动 + 依赖联动" shadow="always" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <ProButton onClick={() => linkageRef.current?.setValues({ mode: 'advanced', template: 'flow' })}>快速切高级模式</ProButton>
          <ProButton onClick={() => linkageRef.current?.resetFields()}>重置联动表单</ProButton>
        </div>
        <ProForm
          ref={linkageRef}
          dataTestid="pro-form-lab"
          initialValues={{
            mode: 'simple',
            name: '审批任务',
            owner: '陈舟',
            priority: 'P1',
            status: '待执行',
            template: 'basic',
            description: '用于演示 ProForm 的配置化能力。',
          }}
          dependencies={[
            {
              source: 'mode',
              target: 'template',
              optionsMap: {
                simple: [
                  { label: '基础模板', value: 'basic' },
                  { label: '审批模板', value: 'approval' },
                ],
                advanced: [
                  { label: '流程编排模板', value: 'flow' },
                  { label: '风控模板', value: 'risk' },
                ],
              },
            },
            {
              source: 'mode',
              target: 'advancedConfig',
              hidden: {
                simple: true,
                advanced: false,
              },
            },
          ]}
          fields={[
            {
              name: 'mode',
              label: '模式',
              type: 'select',
              options: [
                { label: '简单模式', value: 'simple' },
                { label: '高级模式', value: 'advanced' },
              ],
              tooltip: '切换为高级模式后，会显示高级配置字段，并切换模板选项。',
            },
            { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' },
            { name: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
            {
              name: 'priority',
              label: '优先级',
              type: 'select',
              options: [
                { label: 'P0', value: 'P0' },
                { label: 'P1', value: 'P1' },
                { label: 'P2', value: 'P2' },
              ],
            },
            {
              name: 'status',
              label: '状态',
              type: 'select',
              options: [
                { label: '待执行', value: '待执行' },
                { label: '执行中', value: '执行中' },
                { label: '已完成', value: '已完成' },
              ],
            },
            { name: 'template', label: '模板', type: 'select', placeholder: '请先选择模式' },
            {
              name: 'advancedConfig',
              label: '高级配置',
              type: 'input',
              placeholder: '仅高级模式显示',
            },
            {
              name: 'description',
              label: '说明',
              type: 'textarea',
              placeholder: '请输入任务说明',
            },
            {
              name: 'customAction',
              label: '字段级自定义',
              type: 'input',
              render: () => (
                <div style={{ display: 'flex', gap: 8 }}>
                  <ProButton>预检查</ProButton>
                  <ProButton type="primary">模拟触发流转</ProButton>
                </div>
              ),
            },
          ]}
          onSubmit={(values) => setResult(values)}
          onCancel={(values) => setResult(values)}
        />
      </ProCard>

      <ProCard header="自定义 operation 区块" shadow="always" style={{ marginBottom: 12 }}>
        <ProForm
          dataTestid="pro-form-custom-operation"
          initialValues={{ title: '批量推进', owner: '杨璇' }}
          fields={[
            { name: 'title', label: '流程标题', type: 'input', placeholder: '请输入流程标题' },
            { name: 'owner', label: '处理人', type: 'input', placeholder: '请输入处理人' },
          ]}
          operation={
            <div style={{ display: 'flex', gap: 8 }}>
              <ProButton onClick={() => setOperationHint('已触发：保存草稿（自定义按钮）')}>保存草稿</ProButton>
              <ProButton type="primary" onClick={() => setOperationHint('已触发：提交审批（自定义按钮）')}>
                提交审批
              </ProButton>
            </div>
          }
        />
        <div style={{ marginTop: 8 }}>{operationHint}</div>
      </ProCard>

      <ProCard header="提交结果回显" shadow="always">
        <ProDescription data={result} schema={resultSchema} column={2} />
      </ProCard>
    </div>
  );
};

export default ProFormLabPage;
