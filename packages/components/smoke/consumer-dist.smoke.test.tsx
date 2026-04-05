import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

import '../src/__tests__/setup';
import {
  ProConfigProvider,
  ProDialog,
  ProDrawer,
  ProForm,
  ProTable,
  SearchForm,
} from '../dist-cjs/index.js';

describe('consumer dist smoke', () => {
  it('renders core components from built cjs dist', () => {
    render(
      <ProConfigProvider locale="zh-CN">
        <div>
          <SearchForm
            fields={[
              {
                type: 'text',
                name: 'keyword',
                label: '关键词',
                placeholder: '请输入关键词',
              },
            ]}
          />

          <ProTable
            rowKey="id"
            pagination={false}
            columns={[
              { key: 'name', title: '名称', dataIndex: 'name' },
              { key: 'owner', title: '负责人', dataIndex: 'owner' },
            ]}
            dataSource={[
              { id: '1', name: 'API 网关', owner: '组件库' },
              { id: '2', name: '内部接入', owner: '试点项目' },
            ]}
          />

          <ProForm
            showFootButton={false}
            fields={[
              {
                name: 'name',
                label: '名称',
                type: 'input',
                placeholder: '请输入名称',
              },
            ]}
          />

          <ProDialog open title="弹窗标题">
            弹窗内容
          </ProDialog>

          <ProDrawer open title="抽屉标题">
            抽屉内容
          </ProDrawer>
        </div>
      </ProConfigProvider>,
    );

    expect(screen.getByPlaceholderText('请输入关键词')).toBeInTheDocument();
    expect(screen.getByText('API 网关')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('请输入名称')).toBeInTheDocument();
    expect(screen.getByText('弹窗标题')).toBeInTheDocument();
    expect(screen.getByText('抽屉标题')).toBeInTheDocument();
  });
});
