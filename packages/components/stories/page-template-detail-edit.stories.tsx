import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProDescription } from '../src/pro-description';
import { ProForm, type ProFormRef } from '../src/pro-form';
import { ProPageHeader } from '../src/pro-page-header';
import { ProCard } from '../src/pro-card';

type AssetDetail = {
  id: string;
  name: string;
  status: string;
  owner: string;
  level: string;
};

const meta = {
  title: '页面模板/详情编辑页',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const 详情编辑页: Story = {
  render: () => {
    const formRef = React.useRef<ProFormRef>(null);
    const [mode, setMode] = React.useState<'detail' | 'edit'>('detail');
    const [saving, setSaving] = React.useState(false);
    const [detailData, setDetailData] = React.useState<AssetDetail>({
      id: 'asset-001',
      name: '核心资产主机',
      status: '运行中',
      owner: '陈舟',
      level: '一级',
    });

    const handleSave = async () => {
      const values = await formRef.current?.validate();
      if (!values) return;

      setSaving(true);
      try {
        setDetailData((prev) => ({ ...prev, ...(values as Partial<AssetDetail>) }));
        setMode('detail');
      } finally {
        setSaving(false);
      }
    };

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: 16,
          background: '#f5f7fa',
          minHeight: '100vh',
        }}
      >
        <ProPageHeader
          title="资产详情"
          subTitle={`页面模板 / 资产编号：${detailData.id}`}
          onBack={() => undefined}
          extra={
            mode === 'detail' ? (
              <Space>
                <ProButton type="primary" onClick={() => setMode('edit')}>
                  编辑
                </ProButton>
              </Space>
            ) : (
              <Space>
                <ProButton onClick={() => setMode('detail')}>取消</ProButton>
                <ProButton type="primary" loading={saving} onClick={handleSave}>
                  保存
                </ProButton>
              </Space>
            )
          }
        />

        <ProCard>
          {mode === 'detail' ? (
            <ProDescription
              title="基础信息"
              data={detailData}
              schema={[
                { label: '资产名称', prop: 'name' },
                { label: '运行状态', prop: 'status' },
                { label: '负责人', prop: 'owner' },
                { label: '资产级别', prop: 'level' },
              ]}
              column={2}
            />
          ) : (
            <ProForm
              ref={formRef}
              showFootButton={false}
              initialValues={detailData}
              fields={[
                {
                  name: 'name',
                  label: '资产名称',
                  type: 'input',
                  formItemProps: { rules: [{ required: true, message: '请输入资产名称' }] },
                },
                {
                  name: 'status',
                  label: '运行状态',
                  type: 'select',
                  options: [
                    { label: '运行中', value: '运行中' },
                    { label: '已停止', value: '已停止' },
                    { label: '维护中', value: '维护中' },
                  ],
                },
                {
                  name: 'owner',
                  label: '负责人',
                  type: 'input',
                  formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
                },
                {
                  name: 'level',
                  label: '资产级别',
                  type: 'select',
                  options: [
                    { label: '一级', value: '一级' },
                    { label: '二级', value: '二级' },
                    { label: '三级', value: '三级' },
                  ],
                },
              ]}
            />
          )}
        </ProCard>
      </div>
    );
  },
};
