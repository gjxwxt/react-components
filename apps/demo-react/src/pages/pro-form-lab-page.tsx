import React from 'react';
import { Alert, Space, Tag } from 'antd';
import {
  ProAlert,
  ProButton,
  ProCard,
  ProDescription,
  ProForm,
  type ProDescriptionSchemaItem,
  type ProFormRef,
} from '@cvicse/react-components';

type FormResult = Record<string, unknown>;

type StrategyValue = {
  level: 'strict' | 'normal' | 'flexible';
  timeoutMinutes: number;
  autoEscalate: boolean;
};

const defaultStrategy: StrategyValue = {
  level: 'normal',
  timeoutMinutes: 30,
  autoEscalate: true,
};

const formatStrategy = (value: unknown) => {
  const strategy = (value as StrategyValue | undefined) ?? defaultStrategy;
  return `级别: ${strategy.level} / 超时: ${strategy.timeoutMinutes}分钟 / ${strategy.autoEscalate ? '自动升级' : '不自动升级'}`;
};

const ProFormLabPage: React.FC = () => {
  const [result, setResult] = React.useState<FormResult>({
    mode: 'simple',
    name: '审批任务',
    owner: '陈舟',
    strategyText: formatStrategy(defaultStrategy),
  });
  const [operationHint, setOperationHint] = React.useState('尚未触发自定义操作。');
  const [refHint, setRefHint] = React.useState('尚未执行 ref 操作。');
  const linkageRef = React.useRef<ProFormRef>(null);

  const resultSchema: ProDescriptionSchemaItem[] = [
    { label: '模式', prop: 'mode' },
    { label: '任务名称', prop: 'name' },
    { label: '负责人', prop: 'owner' },
    { label: '优先级', prop: 'priority' },
    { label: '状态', prop: 'status' },
    { label: '模板', prop: 'template' },
    { label: '执行日期', prop: 'executeDate' },
    { label: '执行时间', prop: 'executeTime' },
    { label: '生效区间', prop: 'effectiveRange', span: 2 },
    { label: '审批策略', prop: 'strategyText', span: 2 },
  ];

  return (
    <div className="page">
      <ProAlert
        showIcon
        type="success"
        message="ProForm 能力展厅：校验、只读/禁用、依赖联动、内置日期时间类型、ref 控制、整体自定义表单项。"
        style={{ marginBottom: 12 }}
      />

      <ProCard
        header="主场景：依赖联动 + 日期时间 + ref 控制"
        shadow="always"
        style={{ marginBottom: 12 }}
      >
        <Space style={{ marginBottom: 10 }} wrap>
          <ProButton
            onClick={() => {
              linkageRef.current?.setValues({
                mode: 'advanced',
                template: 'flow',
                name: '流程编排升级任务',
                owner: '平台管理员',
              });
              setRefHint('已通过 ref.setValues 快速填充高级场景。');
            }}
          >
            ref 快速填充高级场景
          </ProButton>
          <ProButton
            onClick={async () => {
              try {
                const values = await linkageRef.current?.validate();
                setRefHint(`ref.validate 成功: ${JSON.stringify(values)}`);
              } catch {
                setRefHint('ref.validate 失败：请先补全必填项。');
              }
            }}
          >
            ref 触发校验
          </ProButton>
          <ProButton
            onClick={() => {
              linkageRef.current?.resetFields();
              setRefHint('已通过 ref.resetFields 重置表单。');
            }}
          >
            ref 重置
          </ProButton>
        </Space>
        <Alert type="info" showIcon style={{ marginBottom: 10 }} message={refHint} />

        <ProForm
          ref={linkageRef}
          dataTestid="pro-form-lab"
          formItemStyle={{ width: 420 }}
          initialValues={{
            mode: 'simple',
            name: '审批任务',
            owner: '陈舟',
            priority: 'P1',
            status: '待执行',
            template: 'basic',
            strategy: defaultStrategy,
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
            {
              source: 'mode',
              target: 'owner',
              hidden: {
                simple: false,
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
              tooltip: '切换模式后，会联动模板选项，并控制高级配置字段显示。',
              formItemProps: { rules: [{ required: true, message: '请选择模式' }] },
            },
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
              formItemProps: {
                rules: [
                  { required: true, message: '请输入任务名称' },
                  { min: 3, message: '至少 3 个字符' },
                ],
              },
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '请输入负责人',
              formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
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
            { name: 'executeDate', label: '执行日期', type: 'date' },
            { name: 'executeTime', label: '执行时间', type: 'time' },
            { name: 'effectiveRange', label: '生效区间', type: 'dateRange' },
            {
              name: 'advancedConfig',
              label: '高级配置',
              type: 'input',
              placeholder: '仅高级模式显示',
            },
            {
              name: 'strategy',
              label: '审批策略（整体自定义表单项）',
              type: 'input',
              formItemProps: {
                rules: [{ required: true, message: '请配置审批策略' }],
              },
              render: ({ values, form }) => {
                const strategy = (values.strategy as StrategyValue | undefined) ?? defaultStrategy;

                const updateStrategy = (patch: Partial<StrategyValue>) => {
                  form.setFieldValue('strategy', { ...strategy, ...patch });
                };

                return (
                  <div
                    style={{
                      border: '1px solid #d9e6ff',
                      borderRadius: 10,
                      padding: 12,
                      background: '#f7faff',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                      }}
                    >
                      <div style={{ fontWeight: 600 }}>企业审批策略面板</div>
                      <Tag color={strategy.autoEscalate ? 'blue' : 'default'}>
                        {strategy.autoEscalate ? '自动升级已开启' : '自动升级已关闭'}
                      </Tag>
                    </div>
                    <Space direction="vertical" size={8} style={{ width: '100%' }}>
                      <Space>
                        <ProButton
                          type={strategy.level === 'strict' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'strict' })}
                        >
                          严格
                        </ProButton>
                        <ProButton
                          type={strategy.level === 'normal' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'normal' })}
                        >
                          标准
                        </ProButton>
                        <ProButton
                          type={strategy.level === 'flexible' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'flexible' })}
                        >
                          灵活
                        </ProButton>
                      </Space>
                      <Space>
                        <ProButton
                          type={strategy.timeoutMinutes === 15 ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ timeoutMinutes: 15 })}
                        >
                          15 分钟
                        </ProButton>
                        <ProButton
                          type={strategy.timeoutMinutes === 30 ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ timeoutMinutes: 30 })}
                        >
                          30 分钟
                        </ProButton>
                        <ProButton
                          type={strategy.timeoutMinutes === 60 ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ timeoutMinutes: 60 })}
                        >
                          60 分钟
                        </ProButton>
                      </Space>
                      <ProButton
                        type={strategy.autoEscalate ? 'primary' : 'default'}
                        onClick={() => updateStrategy({ autoEscalate: !strategy.autoEscalate })}
                      >
                        {strategy.autoEscalate ? '关闭自动升级' : '开启自动升级'}
                      </ProButton>
                      <Alert
                        showIcon
                        type={strategy.level === 'strict' ? 'warning' : 'info'}
                        message={formatStrategy(strategy)}
                      />
                    </Space>
                  </div>
                );
              },
            },
          ]}
          onSubmit={(values) =>
            setResult({
              ...values,
              strategyText: formatStrategy(values.strategy),
            })
          }
          onCancel={(values) =>
            setResult({
              ...values,
              strategyText: formatStrategy(values.strategy),
            })
          }
        />
      </ProCard>

      <ProCard header="只读 / 禁用 / 行内表单" shadow="always" style={{ marginBottom: 12 }}>
        <div style={{ display: 'grid', gap: 12 }}>
          <ProForm
            showFootButton={false}
            fields={[
              {
                name: 'readonlyName',
                label: '只读字段',
                type: 'input',
                componentProps: { readOnly: true },
              },
              {
                name: 'readonlyMode',
                label: '禁用选择',
                type: 'select',
                options: [
                  { label: '简单模式', value: 'simple' },
                  { label: '高级模式', value: 'advanced' },
                ],
                componentProps: { disabled: true },
              },
            ]}
            initialValues={{ readonlyName: '只读内容', readonlyMode: 'simple' }}
          />

          <ProForm
            disabled
            showFootButton={false}
            fields={[
              { name: 'disabledName', label: '全表单禁用-任务', type: 'input' },
              { name: 'disabledOwner', label: '全表单禁用-负责人', type: 'input' },
            ]}
            initialValues={{ disabledName: '归档任务', disabledOwner: '系统用户' }}
          />

          <ProForm
            layout="inline"
            fields={[
              {
                name: 'keyword',
                label: '关键词',
                type: 'input',
                placeholder: '任务名称 / 编号 / 负责人',
              },
              {
                name: 'searchStatus',
                label: '状态',
                type: 'select',
                options: [
                  { label: '全部', value: 'all' },
                  { label: '待执行', value: 'todo' },
                  { label: '已完成', value: 'done' },
                ],
                placeholder: '请选择状态',
                style: { width: 220 },
              },
              {
                name: 'searchPriority',
                label: '优先级',
                type: 'select',
                options: [
                  { label: 'P0', value: 'P0' },
                  { label: 'P1', value: 'P1' },
                  { label: 'P2', value: 'P2' },
                ],
                placeholder: '请选择优先级',
                style: { width: 220 },
              },
            ]}
            operation={
              <Space>
                <ProButton type="primary">查询</ProButton>
                <ProButton>重置</ProButton>
              </Space>
            }
          />
        </div>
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
            <Space>
              <ProButton onClick={() => setOperationHint('已触发：保存草稿（自定义按钮）')}>
                保存草稿
              </ProButton>
              <ProButton
                type="primary"
                onClick={() => setOperationHint('已触发：提交审批（自定义按钮）')}
              >
                提交审批
              </ProButton>
            </Space>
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
