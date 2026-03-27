import React, { useState, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, message, Tag } from 'antd';
import { EditOutlined, PlusOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import type { TreeDataNode } from 'antd';

import { ProTree } from '../src/pro-tree';
import { ProCard } from '../src/pro-card';
import { ProButton } from '../src/pro-button';

const meta: Meta<typeof ProTree> = {
  title: '组件/导航/ProTree 高级树',
  component: ProTree,
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// --- Mock 数据准备 ---
const basicTreeData: TreeDataNode[] = [
  {
    title: '研发中心',
    key: 'dev',
    children: [
      {
        title: '前端架构组',
        key: 'fe',
        children: [
          { title: '李架构', key: 'li' },
          { title: '张核心', key: 'zhang' },
        ],
      },
      {
        title: '后端架构组',
        key: 'be',
        children: [
          { title: '王后台', key: 'wang' },
          { title: '赵数据库', key: 'zhao' },
        ],
      },
    ],
  },
  {
    title: '产品中心',
    key: 'pm',
    children: [
      { title: '体验设计部', key: 'ued' },
      { title: '商业产品部', key: 'commercial' },
    ],
  },
];

// 大数据生成器
function generateBigData(x: number, y: number, z: number): TreeDataNode[] {
  const data: TreeDataNode[] = [];
  for (let i = 0; i < x; i++) {
    const parentKey = `0-${i}`;
    const pNode: TreeDataNode = { title: `父节点 ${parentKey}`, key: parentKey, children: [] };
    for (let j = 0; j < y; j++) {
      const childKey = `${parentKey}-${j}`;
      const cNode: TreeDataNode = { title: `子节点 ${childKey}`, key: childKey, children: [] };
      for (let k = 0; k < z; k++) {
        const leafKey = `${childKey}-${k}`;
        cNode.children!.push({ title: `叶子 ${leafKey}`, key: leafKey });
      }
      pNode.children!.push(cNode);
    }
    data.push(pNode);
  }
  return data;
}

export const 基础用法与本地搜索: Story = {
  render: () => {
    return (
      <div style={{ width: 320, height: 500, display: 'flex' }}>
        <ProCard header="组织架构树" shadow="never" bodyStyle={{ padding: 0 }}>
          <ProTree
            treeData={basicTreeData}
            showSearch={{ placeholder: '模糊搜索名称' }}
            defaultExpandAll
            style={{ padding: 8, height: '100%' }}
          />
        </ProCard>
      </div>
    );
  },
};

export const 节点快捷操作与工具栏: Story = {
  render: () => {
    return (
      <div style={{ width: 360, height: 500, display: 'flex' }}>
        <ProCard header="分类管理" shadow="never" bodyStyle={{ padding: 0 }}>
          <ProTree
            treeData={basicTreeData}
            showSearch
            toolbar={
              <Space size={4}>
                <ProButton
                  type="text"
                  icon={<PlusOutlined />}
                  onClick={() => message.info('新建根节点')}
                />
                <ProButton
                  type="text"
                  icon={<ReloadOutlined />}
                  onClick={() => message.info('刷新树')}
                />
              </Space>
            }
            actionRender={(node) => (
              <Space size={4} className="tree-node-actions">
                <EditOutlined onClick={() => message.info(`编辑: ${node.title}`)} style={{ color: '#1677ff', cursor: 'pointer' }} />
                <PlusOutlined onClick={() => message.success(`新增下级: ${node.title}`)} style={{ color: '#52c41a', cursor: 'pointer' }} />
                <DeleteOutlined onClick={() => message.error(`删除: ${node.title}`)} style={{ color: '#ff4d4f', cursor: 'pointer' }} />
              </Space>
            )}
            style={{ padding: 8, height: '100%' }}
          />
        </ProCard>
      </div>
    );
  },
};

export const 异步远程搜索_受控模式: Story = {
  render: () => {
    const [keyword, setKeyword] = useState('');
    const [loading, setLoading] = useState(false);

    // 模拟服务端根据 keyword 返回过滤树
    const remoteData = useMemo(() => {
      if (!keyword) return basicTreeData;
      // 简单模拟服务端精确匹配返回（仅为演示）
      return [
        {
          title: '搜索结果',
          key: 'search-root',
          children: [{ title: `匹配项目: ${keyword}`, key: 'match-1' }],
        },
      ];
    }, [keyword]);

    return (
      <div style={{ width: 320, height: 500, display: 'flex' }}>
        <ProCard header="受控的远程搜索树" shadow="never" bodyStyle={{ padding: 0 }}>
          <ProTree
            searchMode="remote"
            showSearch={{ placeholder: '搜索词会发送给后端' }}
            treeData={remoteData}
            onSearch={(val) => {
              setLoading(true);
              setTimeout(() => {
                setKeyword(val);
                setLoading(false);
              }, 600);
            }}
            defaultExpandAll
            style={{ padding: 8, height: '100%', opacity: loading ? 0.5 : 1 }}
          />
        </ProCard>
      </div>
    );
  },
};

export const 海量数据虚拟滚动压测: Story = {
  render: () => {
    // 渲染 20 * 20 * 20 = 8000 个节点
    const bigData = useMemo(() => generateBigData(20, 20, 20), []);

    return (
      <div style={{ width: 400, height: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <Tag color="volcano">当前渲染节点数: 8000 (20父 * 20子 * 20叶)</Tag>
        </div>
        <ProCard header="海量节点树 (虚拟滚动)" shadow="never" bodyStyle={{ padding: 0 }}>
          <ProTree
            treeData={bigData}
            showSearch={{ placeholder: '在 8000 个节点中搜索' }}
            style={{ padding: 8 }}
            treeHeight={400}
            virtual
          />
        </ProCard>
      </div>
    );
  },
};
