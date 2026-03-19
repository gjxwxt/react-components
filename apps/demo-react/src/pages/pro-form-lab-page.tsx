import React from 'react';
import { ProAlert, ProCard, ProDescription, ProForm, type ProDescriptionSchemaItem } from '@cvicse/components';

type FormResult = Record<string, unknown>;

const ProFormLabPage: React.FC = () => {
  const [result, setResult] = React.useState<FormResult>({
    mode: 'simple',
    name: '审批任务',
    owner: '陈舟',
  });

  const resultSchema: ProDescriptionSchemaItem[] = [
    { label: '模式', prop: 'mode' },
    { label: '任务名称', prop: 'name' },
    { label: '负责人', prop: 'owner' },
    { label: '优先级', prop: 'priority' },
    { label: '状态', prop: 'status' },
    { label: '高级配置', prop: 'advancedConfig' },
    { label: '说明', prop: 'description', span: 2 },
  ];

  return (
    <div className="page">
      <ProAlert
        showIcon
        type="success"
        message="ProForm 二开演示：配置驱动、条件联动、统一操作区。"
        style={{ marginBottom: 12 }}
      />

      <ProCard header="配置驱动表单" shadow="always" style={{ marginBottom: 12 }}>
        <ProForm
          dataTestid="pro-form-lab"
          initialValues={{
            mode: 'simple',
            name: '审批任务',
            owner: '陈舟',
            priority: 'P1',
            status: '待执行',
            description: '用于演示 ProForm 的配置化能力。',
          }}
          fields={[
            {
              name: 'mode',
              label: '模式',
              type: 'select',
              options: [
                { label: '简单模式', value: 'simple' },
                { label: '高级模式', value: 'advanced' },
              ],
              tooltip: '切换为高级模式后，会显示高级配置字段。',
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
            {
              name: 'advancedConfig',
              label: '高级配置',
              type: 'input',
              placeholder: '仅高级模式显示',
              hidden: (values) => values.mode !== 'advanced',
            },
            {
              name: 'description',
              label: '说明',
              type: 'textarea',
              placeholder: '请输入任务说明',
            },
          ]}
          onSubmit={(values) => setResult(values)}
          onCancel={(values) => setResult(values)}
        />
      </ProCard>

      <ProCard header="提交结果回显" shadow="always">
        <ProDescription data={result} schema={resultSchema} column={2} />
      </ProCard>
    </div>
  );
};

export default ProFormLabPage;

