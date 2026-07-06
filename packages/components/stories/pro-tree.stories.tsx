import React, { useState, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, message, Tag } from 'antd';
import {
  EditOutlined,
  PlusOutlined,
  DeleteOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { TreeDataNode } from 'antd';

import { ProTree } from '../src/pro-tree';
import { ProCard } from '../src/pro-card';
import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { createObjectTypeDetail } from './story-type-detail';

const proTreeNodeDetail = createObjectTypeDetail({
  name: 'ProTreeNode',
  fields: [
    { name: 'title', type: 'ReactNode', description: '节点显示的文本' },
    { name: 'key', type: 'string | number', description: '节点唯一标识' },
    { name: 'children', type: 'ProTreeNode[]', optional: true, description: '子节点' },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用选择和点击' },
    { name: 'disableCheckbox', type: 'boolean', optional: true, description: '禁选复选框' },
    { name: 'selectable', type: 'boolean', optional: true, description: '是否可选中' },
    { name: 'icon', type: 'ReactNode', optional: true, description: '自定义节点图标' },
    { name: 'isLeaf', type: 'boolean', optional: true, description: '是否为叶子节点' },
  ],
  notes: [
    '这是 standard antd Tree 节点数据结构的扩展，增加了一些业务特化属性。',
    '大部分情况你只需要关注 title, key 和 children。',
  ],
  example: [
    'const treeData: ProTreeNode[] = [',
    "  { title: '部门组', key: 'dept', children: [",
    "    { title: '前端', key: 'fe', isLeaf: true }",
    '  ] }',
    '];',
  ],
});

const searchPropsDetail = createObjectTypeDetail({
  name: 'SearchProps',
  fields: [
    { name: 'placeholder', type: 'string', optional: true, description: '搜索框占位符' },
    { name: 'allowClear', type: 'boolean', optional: true, description: '是否允许清除' },
    { name: 'onSearch', type: '(value, event) => void', optional: true, description: '搜索回调' },
  ],
  notes: [
    '这是 antd 原生 Input.Search 配置的透传。',
    '如果不传该属性或传 true，将使用默认配置。传对象可以高度定制。',
  ],
});

const meta: Meta<typeof ProTree> = {
  title: '数据展示/ProTree-高级树',
  component: ProTree,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: '面板标题，适用于左侧筛选树等业务场景',
    },
    panel: {
      control: 'boolean',
      description: '是否启用类卡片面板外观，默认 true',
    },
    showSearch: {
      control: false,
      description: '顶部搜索区，支持 boolean 或 Input.Search 的 SearchProps',
      table: {
        type: {
          summary: 'boolean | SearchProps',
          detail: searchPropsDetail,
        },
      },
    },
    empty: {
      control: false,
      description: '自定义空状态节点',
      table: {
        type: {
          summary: 'ReactNode',
        },
      },
    },
    emptyImageSize: {
      control: 'object',
      description: '默认空状态插画尺寸，仅在未传 empty 时生效',
      table: {
        type: {
          summary: '{ width?: number | string; height?: number | string }',
        },
      },
    },
    treeHeight: {
      control: 'number',
      description: '显式树高度，传入后启用虚拟滚动与内部滚动',
    },
    defaultExpandLevel: {
      control: 'number',
      description:
        '默认展开层级，仅在未设置 expandedKeys / defaultExpandedKeys / defaultExpandAll 时生效',
    },
    defaultExpandAll: {
      control: 'boolean',
      description: '默认全部展开',
    },
    checkable: {
      control: 'boolean',
      description: '显示复选框，适合多选树场景',
    },
    multiple: {
      control: 'boolean',
      description: '支持多选节点',
    },
    disabled: {
      control: 'boolean',
      description: '禁用整棵树',
    },
    toolbar: {
      control: false,
      table: { type: { summary: 'ReactNode' } },
    },
    actionRender: {
      control: false,
      table: { type: { summary: '(node) => ReactNode' } },
    },
    treeData: {
      description: '树的数据源。',
      table: {
        type: {
          summary: 'ProTreeNode[]',
          detail: proTreeNodeDetail,
        },
      },
    },
    onExpand: {
      control: false,
      description: '展开/收起节点时触发',
      table: {
        type: {
          summary: '(expandedKeys, info) => void',
        },
      },
    },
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

const disabledTreeData: TreeDataNode[] = [
  {
    title: '生产环境',
    key: 'prod',
    children: [
      { title: '核心服务', key: 'prod-core', disabled: true },
      { title: '外围服务', key: 'prod-edge', disabled: true },
    ],
  },
  {
    title: '测试环境',
    key: 'test',
    children: [
      { title: '联调环境', key: 'test-joint' },
      { title: '回归环境', key: 'test-regression' },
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
            showSearch={{ placeholder: '模糊搜索名称1' }}
            defaultExpandAll
            defaultExpandLevel={2}
            panel={false}
            style={{ padding: 8, height: '100%' }}
            treeHeight={400}
          />
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const basicTreeData = [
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
    ],
  },
];

<ProCard header="组织架构树" shadow="never" bodyStyle={{ padding: 0 }}>
  <ProTree
    treeData={basicTreeData}
    showSearch={{ placeholder: '模糊搜索名称' }}
    defaultExpandAll
    defaultExpandLevel={2}
    panel={false}
    style={{ padding: 8, height: '100%' }}
    treeHeight={400}
  />
</ProCard>`,
      },
    },
  },
};

export const 默认面板外观: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="组织架构树"
  treeData={basicTreeData}
  showSearch={{ placeholder: '模糊搜索名称' }}
  defaultExpandAll
  treeHeight={360}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <ProTree
        title="组织架构树"
        treeData={basicTreeData}
        showSearch={{ placeholder: '模糊搜索名称' }}
        defaultExpandAll
        treeHeight={360}
      />
    </div>
  ),
};

export const 纯内容树: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  treeData={basicTreeData}
  defaultExpandLevel={1}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <ProTree treeData={basicTreeData} defaultExpandLevel={1} panel={false} />
    </div>
  ),
};

export const 面板标题与默认空态: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="业务域筛选"
  treeData={[]}
  treeHeight={220}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      {' '}
      <ProTree title="业务域筛选" treeData={[]} treeHeight={220} />{' '}
    </div>
  ),
};

export const 默认空态插画尺寸: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="业务域筛选"
  treeData={[]}
  treeHeight={220}
  emptyImageSize={{ width: 220, height: 140 }}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <ProTree
        title="业务域筛选"
        treeData={[]}
        treeHeight={220}
        emptyImageSize={{ width: 220, height: 140 }}
      />
    </div>
  ),
};

export const 自定义空态: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="目录同步"
  treeData={[]}
  treeHeight={220}
  empty={
    <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <strong>当前还没有可展示的目录</strong>
      <span style={{ color: '#8c8c8c' }}>请先创建根节点或执行一次同步任务</span>
    </div>
  }
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <ProTree
        title="目录同步"
        treeData={[]}
        treeHeight={220}
        empty={
          <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
            <strong>当前还没有可展示的目录</strong>
            <span style={{ color: '#8c8c8c' }}>请先创建根节点或执行一次同步任务</span>
          </div>
        }
      />
    </div>
  ),
};

export const 默认展开层级: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="分级展开"
  treeData={basicTreeData}
  defaultExpandLevel={1}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <ProTree title="分级展开" treeData={basicTreeData} defaultExpandLevel={1} />
    </div>
  ),
};

export const 左侧筛选树: Story = {
  parameters: {
    docs: {
      source: {
        code: `
const [selectedKey, setSelectedKey] = React.useState<React.Key>('fe');

return (
  <div style={{ width: 320, height: 460, display: 'flex' }}>
    <ProCard header="业务域筛选" shadow="never" bodyStyle={{ padding: 0 }}>
      <div style={{ padding: '12px 12px 0' }}>
        <Tag color="blue">当前节点：{String(selectedKey)}</Tag>
      </div>
      <ProTree
        treeData={basicTreeData}
        selectedKeys={[selectedKey]}
        onSelect={(keys) => setSelectedKey(keys[0] ?? 'fe')}
        showSearch={{ placeholder: '筛选业务域' }}
        defaultExpandedKeys={['dev', 'pm']}
        style={{ padding: 12, height: '100%' }}
        treeHeight={360}
      />
    </ProCard>
  </div>
);`,
      },
    },
  },
  render: () => {
    const [selectedKey, setSelectedKey] = React.useState<React.Key>('fe');

    return (
      <div style={{ width: 320, height: 460, display: 'flex' }}>
        <ProCard header="业务域筛选" shadow="never" bodyStyle={{ padding: 0 }}>
          <div style={{ padding: '12px 12px 0' }}>
            <Tag color="blue">当前节点：{String(selectedKey)}</Tag>
          </div>
          <ProTree
            treeData={basicTreeData}
            selectedKeys={[selectedKey]}
            onSelect={(keys) => setSelectedKey(keys[0] ?? 'fe')}
            showSearch={{ placeholder: '筛选业务域' }}
            defaultExpandedKeys={['dev', 'pm']}
            panel={false}
            style={{ padding: 12, height: '100%' }}
            treeHeight={360}
          />
        </ProCard>
      </div>
    );
  },
};

export const 复选树与禁用节点: Story = {
  parameters: {
    docs: {
      source: {
        code: `
const [checkedKeys, setCheckedKeys] = React.useState<React.Key[]>(['test-joint']);

return (
  <ProTree
    title="环境选择"
    treeData={disabledTreeData}
    checkable
    checkedKeys={checkedKeys}
    onCheck={(keys) => setCheckedKeys(Array.isArray(keys) ? keys : keys.checked)}
    defaultExpandAll
    treeHeight={280}
  />
);`,
      },
    },
  },
  render: () => {
    const [checkedKeys, setCheckedKeys] = React.useState<React.Key[]>(['test-joint']);

    return (
      <div style={{ width: 320, height: 500, display: 'flex' }}>
        <ProTree
          title="环境选择"
          treeData={disabledTreeData}
          checkable
          checkedKeys={checkedKeys}
          onCheck={(keys) => setCheckedKeys(Array.isArray(keys) ? keys : keys.checked)}
          defaultExpandAll
          treeHeight={280}
        />
      </div>
    );
  },
};

export const 自定义搜索图标: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProTree
  title="图标检索"
  treeData={basicTreeData}
  defaultExpandAll
  treeHeight={320}
  showSearch={{
    placeholder: '输入关键字检索节点',
    enterButton: <SearchOutlined />,
  }}
/>`,
      },
    },
  },
  render: () => (
    <div style={{ width: 320, height: 500, display: 'flex' }}>
      <ProTree
        title="图标检索"
        treeData={basicTreeData}
        defaultExpandAll
        treeHeight={320}
        showSearch={{
          placeholder: '输入关键字检索节点',
          enterButton: <SearchOutlined />,
        }}
      />
    </div>
  ),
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
                <EditOutlined
                  onClick={() => message.info(`编辑: ${node.title}`)}
                  style={{ color: '#1677ff', cursor: 'pointer' }}
                />
                <PlusOutlined
                  onClick={() => message.success(`新增下级: ${node.title}`)}
                  style={{ color: '#52c41a', cursor: 'pointer' }}
                />
                <DeleteOutlined
                  onClick={() => message.error(`删除: ${node.title}`)}
                  style={{ color: '#ff4d4f', cursor: 'pointer' }}
                />
              </Space>
            )}
            panel={false}
            style={{ padding: 8, height: '100%' }}
            treeHeight={400}
          />
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard header="分类管理" shadow="never" bodyStyle={{ padding: 0 }}>
  <ProTree
    treeData={basicTreeData}
    showSearch
    toolbar={
      <Space size={4}>
        <ProButton type="text" icon={<PlusOutlined />} onClick={() => message.info('新建根节点')} />
        <ProButton type="text" icon={<ReloadOutlined />} onClick={() => message.info('刷新树')} />
      </Space>
    }
    actionRender={(node) => (
      <Space size={4} className="tree-node-actions">
        <EditOutlined onClick={() => message.info(\`编辑: \${node.title}\`)} />
        <PlusOutlined onClick={() => message.success(\`新增下级: \${node.title}\`)} />
        <DeleteOutlined onClick={() => message.error(\`删除: \${node.title}\`)} />
      </Space>
    )}
    panel={false}
    style={{ padding: 8, height: '100%' }}
    treeHeight={400}
  />
</ProCard>`,
      },
    },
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
      <div style={{ width: 320, display: 'flex' }}>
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
            panel={false}
            style={{ padding: 8, height: '100%', opacity: loading ? 0.5 : 1 }}
          />
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [keyword, setKeyword] = useState('');
// 模拟服务端根据 keyword 返回过滤后的 treeData
const remoteData = useMemo(() => {
  if (!keyword) return basicTreeData;
  return searchRemote(keyword);
}, [keyword]);

return (
  <ProTree
    searchMode="remote"
    showSearch={{ placeholder: '搜索词会发送给后端' }}
    treeData={remoteData}
    onSearch={(val) => {
      // 开启 loading 或触发异步请求
      setKeyword(val);
    }}
    defaultExpandAll
  />
);`,
      },
    },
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
            panel={false}
            style={{ padding: 8 }}
            treeHeight={400}
          />
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// 渲染 8000 个节点
const bigData = useMemo(() => generateBigData(20, 20, 20), []);

return (
  <ProTree
    treeData={bigData}
    showSearch={{ placeholder: '在 8000 个节点中搜索' }}
    panel={false}
    style={{ padding: 8 }}
    treeHeight={400} // 必须指定高度以启用虚拟滚动
  />
);`,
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
        '--cvicse-pro-tree-empty-min-height': '18rem',
        '--cvicse-pro-tree-title-font-size': '1.8rem',
      }}
    >
      <div style={{ width: '32rem', display: 'grid', gap: '1.2rem' }}>
        <ProCard header="业务域筛选" shadow="never" bodyStyle={{ padding: 0 }}>
          <ProTree
            title="资产树"
            treeData={basicTreeData}
            showSearch={{ placeholder: '搜索业务域' }}
            toolbar={
              <Space size={8}>
                <ProButton type="text" size="small" icon={<ReloadOutlined />} />
                <ProButton type="text" size="small" icon={<PlusOutlined />} />
              </Space>
            }
            defaultExpandAll
            panel={false}
            style={{ padding: '0.8rem' }}
            treeHeight={40 * 10}
          />
        </ProCard>
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProTree 的节点最小高度、标题字号、头部间距、空态区尺寸以及搜索输入框会一起进入 rem 缩放链路；这里额外覆盖了空态最小高度和标题字号，便于观察 alias 单点覆盖。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-tree-empty-min-height': '18rem',
    '--cvicse-pro-tree-title-font-size': '1.8rem',
  }}
>
  <ProTree title="资产树" treeData={treeData} showSearch defaultExpandAll />
</ProConfigProvider>`,
      },
    },
  },
};
