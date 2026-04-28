import React from 'react';
import { Alert, Input, Space, Tag } from 'antd';
import {
  DynamicForm,
  ProAlert,
  ProButton,
  ProCard,
  ProDescription,
  ProConfigProvider,
  type DynamicFormRef,
  type ProDescriptionSchemaItem,
} from '@cvicse/react-components';

type RowValues = Record<string, unknown>;

const ReviewerInput: React.FC<{
  value?: string;
  onChange?: (nextValue: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder }) => (
  <Input
    style={{
      width: '100%',
      border: '1px solid #d9d9d9',
      borderRadius: 6,
      padding: '4px 10px',
      minHeight: 32,
    }}
    value={value ?? ''}
    placeholder={placeholder}
    onChange={(event) => onChange?.(event.target.value)}
  />
);

const resultSchema: ProDescriptionSchemaItem[] = [
  { label: '任务数量', prop: 'count' },
  { label: '高优先级数量', prop: 'highPriority' },
  { label: '负责人集合', prop: 'owners' },
  { label: '最后提交时间', prop: 'submitTime', span: 3 },
  { label: '快照摘要', prop: 'summary', span: 3 },
];

const getSummary = (rows: RowValues[]) => {
  if (!rows.length) return '暂无任务';
  return rows
    .map(
      (row, index) =>
        `${index + 1}. ${String(row.taskName ?? '-')}/${String(row.mode ?? '-')}/${String(row.template ?? '-')}`,
    )
    .join(' | ');
};

const DynamicFormLabPage: React.FC = () => {
  const formRef = React.useRef<DynamicFormRef>(null);
  const [liveRows, setLiveRows] = React.useState<RowValues[]>([
    {
      taskName: '审批流状态机重构',
      mode: 'simple',
      template: 'basic',
      priority: 'P1',
      owner: '陈舟',
      reviewer: '王维',
      autoNotify: true,
    },
  ]);

  const [report, setReport] = React.useState<Record<string, unknown>>({
    count: 1,
    highPriority: 0,
    owners: '陈舟',
    submitTime: '尚未提交',
    summary: getSummary(liveRows),
  });

  const updateReport = (rows: RowValues[]) => {
    const owners = Array.from(
      new Set(rows.map((row) => String(row.owner ?? '-')).filter((owner) => owner !== '-')),
    );
    const highPriority = rows.filter((row) => row.priority === 'P0').length;

    setReport({
      count: rows.length,
      highPriority,
      owners: owners.length ? owners.join('、') : '-',
      submitTime: new Date().toLocaleString('zh-CN', { hour12: false }),
      summary: getSummary(rows),
    });
  };

  return (
    <div className="page">
      <ProAlert
        showIcon
        type="success"
        message="DynamicForm 能力展厅：动态行、行级联动、只读态、注册组件、统一校验、ref 控制。"
        style={{ marginBottom: 12 }}
      />

      <ProCard
        header="主场景：任务批量编排（企业级动态表单）"
        shadow="always"
        style={{ marginBottom: 12 }}
      >
        <Space wrap style={{ marginBottom: 12 }}>
          <ProButton
            onClick={() => {
              formRef.current?.addRow({
                taskName: '新增巡检任务',
                mode: 'advanced',
                template: 'flow',
                priority: 'P2',
                owner: '杨璇',
                reviewer: '平台管理员',
                autoNotify: false,
              });
            }}
          >
            ref 新增默认行
          </ProButton>
          <ProButton
            onClick={() => {
              formRef.current?.setValues([
                {
                  taskName: '风险任务批量推进',
                  mode: 'advanced',
                  template: 'risk',
                  priority: 'P0',
                  owner: '风控小组',
                  reviewer: '审计经理',
                  autoNotify: true,
                  advancedConfig: '触发审计链路与灰度策略',
                },
                {
                  taskName: '流程治理巡检',
                  mode: 'simple',
                  template: 'approval',
                  priority: 'P1',
                  owner: '流程组',
                  reviewer: '陈舟',
                  autoNotify: true,
                },
              ]);
            }}
          >
            ref 填充高复杂样例
          </ProButton>
          <ProButton
            onClick={async () => {
              try {
                const rows = await formRef.current?.validate();
                if (rows) {
                  setLiveRows(rows);
                  updateReport(rows);
                }
              } catch {
                // ignore
              }
            }}
          >
            ref 触发校验
          </ProButton>
        </Space>

        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 12 }}
          message={`实时草稿行数：${liveRows.length}，高优先级任务：${liveRows.filter((item) => item.priority === 'P0').length}`}
        />

        <ProConfigProvider componentRegistry={{ reviewer: ReviewerInput }}>
          <DynamicForm
            ref={formRef}
            dataTestid="dynamic-form-lab"
            columns={3}
            minRows={1}
            maxRows={6}
            defaultValue={liveRows}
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
                    { label: '流程模板', value: 'flow' },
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
                name: 'taskName',
                label: '任务名称',
                type: 'input',
                colSpan: 2,
                placeholder: '请输入任务名称',
                formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] },
              },
              {
                name: 'priority',
                label: '优先级',
                type: 'select',
                options: [
                  { label: 'P0', value: 'P0' },
                  { label: 'P1', value: 'P1' },
                  { label: 'P2', value: 'P2' },
                ],
                formItemProps: { rules: [{ required: true, message: '请选择优先级' }] },
              },
              {
                name: 'mode',
                label: '模式',
                type: 'select',
                options: [
                  { label: '简单模式', value: 'simple' },
                  { label: '高级模式', value: 'advanced' },
                ],
                formItemProps: { rules: [{ required: true, message: '请选择模式' }] },
              },
              {
                name: 'template',
                label: '模板',
                type: 'select',
                placeholder: '请先选择模式',
                formItemProps: { rules: [{ required: true, message: '请选择模板' }] },
              },
              {
                name: 'owner',
                label: '负责人',
                type: 'input',
                placeholder: '请输入负责人',
                formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
              },
              {
                name: 'reviewer',
                label: '评审人',
                type: 'reviewer',
                componentProps: { placeholder: '组件注册能力：自定义评审人控件' },
                formItemProps: { rules: [{ required: true, message: '请输入评审人' }] },
              },
              {
                name: 'schedule',
                label: '执行日期',
                type: 'dateRange',
              },
              {
                name: 'autoNotify',
                label: '自动通知',
                type: 'switch',
              },
              {
                name: 'advancedConfig',
                label: '高级配置',
                type: 'textarea',
                colSpan: 3,
                placeholder: '仅高级模式显示：可填写编排策略、风控阈值等',
              },
            ]}
            onChange={(rows) => setLiveRows(rows)}
            onSubmit={(rows) => {
              setLiveRows(rows);
              updateReport(rows);
            }}
          />
        </ProConfigProvider>
      </ProCard>

      <ProCard header="只读态回放" shadow="always" style={{ marginBottom: 12 }}>
        <div style={{ marginBottom: 10 }}>
          <Tag color="blue">展示提交后的最终快照</Tag>
        </div>
        <DynamicForm
          readonly
          showActionBar={false}
          columns={2}
          defaultValue={liveRows.slice(0, 2)}
          fields={[
            { name: 'taskName', label: '任务名称', type: 'input' },
            { name: 'owner', label: '负责人', type: 'input' },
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
              name: 'mode',
              label: '模式',
              type: 'select',
              options: [
                { label: '简单模式', value: 'simple' },
                { label: '高级模式', value: 'advanced' },
              ],
            },
          ]}
        />
      </ProCard>

      <ProCard header="业务结果摘要" shadow="always">
        <ProDescription data={report} schema={resultSchema} column={3} />
      </ProCard>
    </div>
  );
};

export default DynamicFormLabPage;
