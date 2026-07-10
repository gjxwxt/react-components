import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';

import { Button, Divider, Space, Tag, Tooltip } from 'antd';
import { PlusOutlined, SmileOutlined } from '@ant-design/icons';
import type { SelectProps } from 'antd';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProSelect } from '../src/pro-select';
import { createObjectTypeDetail } from './story-type-detail';

const proSelectOptionDetail = createObjectTypeDetail({
  name: 'ProSelectOption',
  fields: [{ name: 'role', type: 'string', optional: true, description: '业务字段：职位 (示例)' }],
  notes: [
    'ProSelect 支持在 options 中携带任意业务字段，这些字段会原样保留并在 onChange(value, option) 的第二个参数中完整返回。',
    '这对于需要根据选项变化来更新表单其他非值字段（如描述、关联 ID）的场景非常有用。',
  ],
  example: [
    'const options = [',
    "  { label: '张三', value: 'zs', dept: '开发部', role: '资深专家' },",
    "  { label: '李四', value: 'ls', dept: '设计部', role: '高级设计师' },",
    '];',
    '',
    'onChange={(val, option) => {',
    "  console.log('选中的部门:', option.dept);",
    '}}',
  ],
});

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta = {
  title: '数据展示/ProSelect-选择器',
  component: ProSelect,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['multiple', 'tags', undefined],
      description: '选择器模式',
    },
    allowClear: {
      control: 'boolean',
      description: '是否显示清空按钮',
    },
    placeholder: {
      control: 'text',
      description: '占位提示文案',
    },
    showSearch: {
      control: 'boolean',
      description: '是否启用搜索',
    },
    ellipsisTooltip: {
      control: 'boolean',
      description: '文字省略时自动展示 Tooltip（仅单选模式）',
    },
    options: {
      description: '下拉选择项数据源。',
      table: {
        type: {
          summary: 'ProSelectOption[]',
          detail: proSelectOptionDetail,
        },
      },
    },
  },
} satisfies Meta<typeof ProSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 共享数据 ──────────────────────────────────────────────────────────────────

const options = [
  { value: 'zhangsan', label: '张三' },
  { value: 'lisi', label: '李四' },
  { value: 'wangwu', label: '王五' },
];

// ─── 基础 Stories（args 模式，无需 render 函数）────────────────────────────────

export const Basic: Story = {
  name: '基础用法',
  args: {
    options,
    placeholder: '请选择一项',
    style: { width: 200 },
  },
};

export const Multiple: Story = {
  name: '多选模式',
  args: {
    mode: 'multiple',
    options,
    placeholder: '请选择多项',
    style: { width: '100%' },
  },
};

export const Clearable: Story = {
  name: '可清空',
  args: {
    allowClear: true,
    options,
    placeholder: '选择后可清空',
    style: { width: 200 },
  },
};

export const EdgeCases: Story = {
  name: '边界场景',
  args: {
    allowClear: true,
    options: [
      ...options,
      { value: 'very-long-option', label: '这是一个用于测试布局稳定性的超长选项文案示例' },
      { value: 'disabled-option', label: '禁用选项', disabled: true },
    ],
    placeholder: '用于验证选项渲染边界',
    style: { width: 320 },
  },
};

// ─── 受控模式 ──────────────────────────────────────────────────────────────────

const ControlledDemo = () => {
  const [value, setValue] = useState<string | undefined>('zhangsan');

  return (
    <Space direction="vertical" style={{ width: 240 }}>
      <ProSelect
        value={value}
        onChange={(next) => setValue(String(next))}
        options={options}
        style={{ width: '100%' }}
        allowClear
        placeholder="请选择"
      />
      <span style={{ color: '#666', fontSize: 12 }}>当前值：{value ?? '（空）'}</span>
    </Space>
  );
};

export const Controlled: Story = {
  name: '受控模式',
  render: () => <ControlledDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const ControlledDemo = () => {
  const [value, setValue] = useState<string | undefined>('zhangsan');

  return (
    <Space direction="vertical" style={{ width: 240 }}>
      <ProSelect
        value={value}
        onChange={(next) => setValue(String(next))}
        options={options}
        style={{ width: '100%' }}
        allowClear
        placeholder="请选择"
      />
      <span style={{ color: '#666', fontSize: 12 }}>当前值：{value ?? '（空）'}</span>
    </Space>
  );
};`,
      },
    },
  },
};

// ─── 本地搜索 ──────────────────────────────────────────────────────────────────

const SearchableDemo = () => {
  const [keyword, setKeyword] = useState('');

  return (
    <Space direction="vertical" style={{ width: 280 }}>
      <ProSelect
        showSearch
        options={options}
        placeholder="输入关键字搜索"
        style={{ width: '100%' }}
        onSearch={(val) => setKeyword(val)}
        filterOption={(input, option) =>
          String(option?.label ?? '')
            .toLowerCase()
            .includes(input.toLowerCase())
        }
      />
      <span style={{ color: '#666', fontSize: 12 }}>当前搜索词：{keyword || '（空）'}</span>
    </Space>
  );
};

export const Searchable: Story = {
  name: '本地搜索（onSearch）',
  render: () => <SearchableDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const SearchableDemo = () => {
  const [keyword, setKeyword] = useState('');

  return (
    <Space direction="vertical" style={{ width: 280 }}>
      <ProSelect
        showSearch
        options={options}
        placeholder="输入关键字搜索"
        style={{ width: '100%' }}
        onSearch={(val) => setKeyword(val)}
        filterOption={(input, option) =>
          String(option?.label ?? '')
            .toLowerCase()
            .includes(input.toLowerCase())
        }
      />
      <span style={{ color: '#666', fontSize: 12 }}>当前搜索词：{keyword || '（空）'}</span>
    </Space>
  );
};`,
      },
    },
  },
};

// ─── 只读模式 ──────────────────────────────────────────────────────────────────

const ReadonlyDemo = () => (
  <Space direction="vertical" size={16}>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>单选只读</div>
      <ProSelect readonly value="zhangsan" options={options} style={{ width: 200 }} />
    </div>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>多选只读</div>
      <ProSelect
        readonly
        mode="multiple"
        value={['zhangsan', 'lisi']}
        options={options}
        style={{ width: 300 }}
      />
    </div>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>无值只读</div>
      <ProSelect readonly value={undefined} options={options} style={{ width: 200 }} />
    </div>
  </Space>
);

export const ReadonlyMode: Story = {
  name: '只读模式',
  render: () => <ReadonlyDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const ReadonlyDemo = () => (
  <Space direction="vertical" size={16}>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>单选只读</div>
      <ProSelect readonly value="zhangsan" options={options} style={{ width: 200 }} />
    </div>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>多选只读</div>
      <ProSelect
        readonly
        mode="multiple"
        value={['zhangsan', 'lisi']}
        options={options}
        style={{ width: 300 }}
      />
    </div>
    <div>
      <div style={{ marginBottom: 4, color: '#666', fontSize: 12 }}>无值只读</div>
      <ProSelect readonly value={undefined} options={options} style={{ width: 200 }} />
    </div>
  </Space>
);`,
      },
    },
  },
};

// ─── 远程搜索 ──────────────────────────────────────────────────────────────────

const RemoteSearchDemo = () => {
  const fetchUserList = async (username: string): Promise<SelectProps['options']> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { label: `${username} - 结果 1`, value: `${username}_1` },
          { label: `${username} - 结果 2`, value: `${username}_2` },
          { label: `${username} - 结果 3`, value: `${username}_3` },
        ]);
      }, 800);
    });
  };

  return (
    <ProSelect
      onRemoteSearch={fetchUserList}
      placeholder="输入关键字进行远程搜索（防抖 300ms）"
      style={{ width: 320 }}
      options={[
        { value: 'recommended1', label: '默认推荐成员 A' },
        { value: 'recommended2', label: '默认推荐成员 B' },
      ]}
    />
  );
};

export const RemoteSearchMode: Story = {
  name: '远程搜索（onRemoteSearch）',
  render: () => <RemoteSearchDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const RemoteSearchDemo = () => {
  const fetchUserList = async (username: string): Promise<SelectProps['options']> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { label: \`\${username} - 结果 1\`, value: \`\${username}_1\` },
          { label: \`\${username} - 结果 2\`, value: \`\${username}_2\` },
          { label: \`\${username} - 结果 3\`, value: \`\${username}_3\` },
        ]);
      }, 800);
    });
  };

  return (
    <ProSelect
      onRemoteSearch={fetchUserList}
      placeholder="输入关键字进行远程搜索（防抖 300ms）"
      style={{ width: 320 }}
      options={[
        { value: 'recommended1', label: '默认推荐成员 A' },
        { value: 'recommended2', label: '默认推荐成员 B' },
      ]}
    />
  );
};`,
      },
    },
  },
};

// ─── 自定义 Item（options label 写法）────────────────────────────────────────

/**
 * antd >=5.11.0 推荐在 options 数组中直接传 label JSX，
 * 已不推荐使用 <Select.Option> 子节点写法。
 */
const CustomItemDemo = () => (
  <Space direction="vertical" size={24}>
    <div>
      <Tag color="green" style={{ marginBottom: 8 }}>
        ✅ 推荐写法（&gt;=5.11.0）— options 数组中传 JSX label
      </Tag>
      <ProSelect
        style={{ width: 200 }}
        placeholder="推荐写法"
        options={[
          {
            value: '1',
            label: (
              <Space>
                <SmileOutlined style={{ color: '#1677ff' }} />
                <span>选项一</span>
              </Space>
            ),
          },
          {
            value: '2',
            label: (
              <Space>
                <SmileOutlined style={{ color: '#52c41a' }} />
                <span>选项二</span>
              </Space>
            ),
          },
        ]}
      />
    </div>
    <div>
      <Tag color="volcano" style={{ marginBottom: 8 }}>
        🙅 不推荐写法 — Select.Option 子节点（5.x 仍可用但已过时）
      </Tag>
      <div
        style={{
          background: '#fff7e6',
          border: '1px solid #ffd591',
          borderRadius: 6,
          padding: '8px 12px',
          fontSize: 12,
          color: '#874d00',
          fontFamily: 'monospace',
          lineHeight: 1.8,
        }}
      >
        {'// ❌ 不推荐：使用 <Select.Option> 子节点'}
        <br />
        {'<Select onChange={onChange}>'}
        <br />
        {'  <Select.Option value="1">选项一</Select.Option>'}
        <br />
        {'  <Select.Option value="2">选项二</Select.Option>'}
        <br />
        {'</Select>'}
      </div>
    </div>
  </Space>
);

export const CustomItem: Story = {
  name: '自定义 Item（options label JSX）',
  render: () => <CustomItemDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// ✅ 推荐写法（>=5.11.0）— 在 options 数组中传 JSX label
<ProSelect
  options={[
    {
      value: '1',
      label: (
        <Space>
          <SmileOutlined style={{ color: '#1677ff' }} />
          <span>选项一</span>
        </Space>
      ),
    },
    {
      value: '2',
      label: (
        <Space>
          <SmileOutlined style={{ color: '#52c41a' }} />
          <span>选项二</span>
        </Space>
      ),
    },
  ]}
/>

// 🙅 不推荐写法 — Select.Option 子节点（5.x 仍可用但已过时）
<Select>
  <Select.Option value="1">选项一</Select.Option>
  <Select.Option value="2">选项二</Select.Option>
</Select>`,
      },
    },
  },
};

// ─── 自定义下拉选项（optionRender）────────────────────────────────────────────

const memberOptions = [
  { value: 'zhangsan', label: '张三', dept: '前端架构组', role: '高级工程师' },
  { value: 'lisi', label: '李四', dept: '后端架构组', role: '技术专家' },
  { value: 'wangwu', label: '王五', dept: '产品中心', role: '产品经理' },
];

const CustomOptionRenderDemo = () => (
  <ProSelect
    style={{ width: 280 }}
    placeholder="选择成员"
    options={memberOptions}
    optionRender={(option) => {
      const raw = option.data as (typeof memberOptions)[0];
      return (
        <Space>
          <span
            style={{
              display: 'inline-flex',
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#1677ff',
              color: '#fff',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            {String(raw.label).slice(0, 1)}
          </span>
          <div>
            <div style={{ fontWeight: 500 }}>{raw.label}</div>
            <div style={{ fontSize: 12, color: '#999' }}>
              {raw.dept} · {raw.role}
            </div>
          </div>
        </Space>
      );
    }}
  />
);

export const CustomOptionRender: Story = {
  name: '自定义下拉选项（optionRender）',
  render: () => <CustomOptionRenderDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const memberOptions = [
  { value: 'zhangsan', label: '张三', dept: '前端架构组', role: '高级工程师' },
  { value: 'lisi',     label: '李四', dept: '后端架构组', role: '技术专家' },
  { value: 'wangwu',   label: '王五', dept: '产品中心',   role: '产品经理' },
];

<ProSelect
  style={{ width: 280 }}
  placeholder="选择成员"
  options={memberOptions}
  optionRender={(option) => {
    const raw = option.data;
    return (
      <Space>
        <span style={{ /* 头像样式 */ }}>
          {String(raw.label).slice(0, 1)}
        </span>
        <div>
          <div style={{ fontWeight: 500 }}>{raw.label}</div>
          <div style={{ fontSize: 12, color: '#999' }}>
            {raw.dept} · {raw.role}
          </div>
        </div>
      </Space>
    );
  }}
/>`,
      },
    },
  },
};

// ─── 扩展下拉菜单（dropdownRender）────────────────────────────────────────────

const DropdownRenderDemo = () => {
  const [items, setItems] = useState(['工程部', '产品部', '设计部']);
  const [inputValue, setInputValue] = useState('');

  const addItem = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !items.includes(trimmed)) {
      setItems((prev) => [...prev, trimmed]);
    }
    setInputValue('');
  };

  return (
    <ProSelect
      style={{ width: 240 }}
      placeholder="选择或新增部门"
      options={items.map((item) => ({ value: item, label: item }))}
      dropdownRender={(menu) => (
        <>
          {menu}
          <Divider style={{ margin: '8px 0' }} />
          <Space style={{ padding: '0 8px 8px' }}>
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
              placeholder="输入新部门"
              style={{
                border: '1px solid #d9d9d9',
                borderRadius: 6,
                padding: '4px 8px',
                fontSize: 14,
                outline: 'none',
                width: 120,
              }}
            />
            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
              添加
            </Button>
          </Space>
        </>
      )}
    />
  );
};

export const CustomDropdownRender: Story = {
  name: '扩展下拉菜单（dropdownRender）',
  render: () => <DropdownRenderDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `const DropdownRenderDemo = () => {
  const [items, setItems] = useState(['工程部', '产品部', '设计部']);
  const [inputValue, setInputValue] = useState('');

  const addItem = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !items.includes(trimmed)) {
      setItems((prev) => [...prev, trimmed]);
    }
    setInputValue('');
  };

  return (
    <ProSelect
      style={{ width: 240 }}
      placeholder="选择或新增部门"
      options={items.map((item) => ({ value: item, label: item }))}
      dropdownRender={(menu) => (
        <>
          {menu}
          <Divider style={{ margin: '8px 0' }} />
          <Space style={{ padding: '0 8px 8px' }}>
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
              placeholder="输入新部门"
            />
            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
              添加
            </Button>
          </Space>
        </>
      )}
    />
  );
};`,
      },
    },
  },
};

// ─── 自定义字段映射（fieldNames）─────────────────────────────────────────────

/**
 * 后端接口有时返回 name/id 结构而非标准的 label/value，
 * 通过 fieldNames 可以无需转换数据直接使用。
 */
const FieldNamesDemo = () => {
  // 接口原始返回，key 是 name/id 而非 label/value
  const apiData = [
    { id: 'dept_fe', name: '前端架构组', parentId: 'dev' },
    { id: 'dept_be', name: '后端架构组', parentId: 'dev' },
    { id: 'dept_pm', name: '产品中心', parentId: null },
    { id: 'dept_ued', name: '体验设计部', parentId: 'dept_pm' },
  ];

  return (
    <Space direction="vertical" size={16} style={{ width: 280 }}>
      <div>
        <div style={{ marginBottom: 4, fontSize: 12, color: '#666' }}>
          接口返回 name/id 结构，通过 fieldNames 直接映射
        </div>
        <ProSelect
          style={{ width: '100%' }}
          placeholder="按部门选择"
          options={apiData as SelectProps['options']}
          fieldNames={{ label: 'name', value: 'id' }}
          allowClear
        />
      </div>
      <div style={{ background: '#f6f8fa', borderRadius: 6, padding: '8px 12px', fontSize: 12 }}>
        <code>{`// 无需转换数据，直接传 fieldNames`}</code>
        <br />
        <code>{`fieldNames={{ label: 'name', value: 'id' }}`}</code>
      </div>
    </Space>
  );
};

export const CustomFieldNames: Story = {
  name: '自定义字段映射（fieldNames）',
  render: () => <FieldNamesDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// 接口返回的原始数据（key 是 name/id，而非标准的 label/value）
const apiData = [
  { id: 'dept_fe', name: '前端架构组' },
  { id: 'dept_be', name: '后端架构组' },
  { id: 'dept_pm', name: '产品中心'   },
];

// 通过 fieldNames 直接映射，无需转换数据格式
<ProSelect
  options={apiData}
  fieldNames={{ label: 'name', value: 'id' }}
  placeholder="按部门选择"
  allowClear
/>`,
      },
    },
  },
};

// ─── 多选折叠（maxTagCount）──────────────────────────────────────────────────

/**
 * 多选默认会换行增加高度。
 * 使用 maxTagCount="responsive" 可以折叠超出的 tag，保持单行高度。
 */
const CollapseTagsDemo = () => {
  const multiOptions = Array.from({ length: 10 }).map((_, i) => ({
    value: `item_${i}`,
    label: `选项${i + 1}`,
  }));
  const defaultValue = multiOptions.slice(0, 6).map((o) => o.value);

  return (
    <Space direction="vertical" size={24} style={{ width: 380 }}>
      <div>
        <Tag style={{ marginBottom: 8 }}>默认：多行换行展示</Tag>
        <ProSelect
          mode="multiple"
          style={{ width: '100%' }}
          options={multiOptions}
          defaultValue={defaultValue}
          placeholder="多选换行模式"
        />
      </div>
      <div>
        <Tag color="blue" style={{ marginBottom: 8 }}>
          maxTagCount="responsive"：折叠为单行
        </Tag>
        <Tooltip title="超出宽度的 tag 会折叠为 +N 形式" placement="right">
          <ProSelect
            mode="multiple"
            style={{ width: '100%' }}
            options={multiOptions}
            defaultValue={defaultValue}
            maxTagCount="responsive"
            placeholder="多选折叠模式"
          />
        </Tooltip>
      </div>
    </Space>
  );
};

export const CollapseTagsMode: Story = {
  name: '多选折叠（maxTagCount）',
  render: () => <CollapseTagsDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// 默认多选：超出换行，select 高度增加
<ProSelect mode="multiple" options={options} defaultValue={['a', 'b', 'c', 'd', 'e']} />

// 推荐：maxTagCount="responsive" 折叠为单行，超出显示 +N
<ProSelect
  mode="multiple"
  options={options}
  defaultValue={['a', 'b', 'c', 'd', 'e']}
  maxTagCount="responsive"
/>`,
      },
    },
  },
};

/**
 * ellipsisTooltip 仅对「已选中值的展示区」生效（基于 labelRender），
 * 不会影响下拉列表 option 项。
 *
 * 为什么不处理下拉 option 的溢出？
 * 1. antd 的 option 元素已内置 title 属性，浏览器原生 hover 可显示完整文案。
 * 2. 接管 optionRender 会与用户自定义的 optionRender prop 冲突。
 * 3. 下拉宽度默认自适应内容，option 通常不会截断。
 */
const EllipsisTooltipDemo = () => {
  const longOptions = [
    { value: '1', label: '这是一段非常非常非常长的选项文案，用于测试溢出 Tooltip 效果' },
    { value: '2', label: '普通长度选项' },
    { value: '3', label: '另一段超级长的文字内容，超出选择框宽度后应该显示 Tooltip' },
  ];

  return (
    <Space direction="vertical" size={24} style={{ width: 260 }}>
      <div>
        <Tag style={{ marginBottom: 8 }}>默认：省略无提示</Tag>
        <ProSelect
          style={{ width: '100%' }}
          options={longOptions}
          defaultValue="1"
          placeholder="选择"
        />
      </div>
      <div>
        <Tag color="blue" style={{ marginBottom: 8 }}>
          ellipsisTooltip — 选中值省略时 hover 显示完整文案
        </Tag>
        <ProSelect
          style={{ width: '100%' }}
          options={longOptions}
          defaultValue="1"
          ellipsisTooltip
          placeholder="选择"
        />
      </div>
      <div
        style={{
          background: '#f0f5ff',
          border: '1px solid #adc6ff',
          borderRadius: 6,
          padding: '8px 12px',
          fontSize: 12,
          color: '#2f54eb',
          lineHeight: 1.7,
        }}
      >
        💡 下拉列表 option 项不受此 prop 影响。antd 已为每个 option 内置了 原生 title 属性，浏览器
        hover 时会显示完整文案。
      </div>
    </Space>
  );
};

export const EllipsisTooltipMode: Story = {
  name: '省略 Tooltip（ellipsisTooltip）',
  render: () => <EllipsisTooltipDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// 默认：文字省略时无 Tooltip 提示
<ProSelect
  options={longLabelOptions}
  defaultValue="1"
  style={{ width: 200 }}
/>

// 开启 ellipsisTooltip：选中值省略时 hover 自动显示完整文案（仅单选模式）
// 注意：下拉 option 项不受影响，antd 原生 title 已处理 option hover 提示
<ProSelect
  options={longLabelOptions}
  defaultValue="1"
  ellipsisTooltip
  style={{ width: 200 }}
/>`,
      },
    },
  },
};

// ─── onChange 第二参数获取完整 option 数据 ─────────────────────────────────────

/**
 * onChange 回调的第二参数是完整的 option 对象（含 options 中定义的所有字段），
 * 可以直接获取额外业务字段，无需再次查找。
 */
const richOptions = [
  {
    value: 'zhangsan',
    label: '张三',
    dept: '前端架构组',
    role: '高级工程师',
    email: 'zhangsan@example.com',
  },
  { value: 'lisi', label: '李四', dept: '后端架构组', role: '技术专家', email: 'lisi@example.com' },
  {
    value: 'wangwu',
    label: '王五',
    dept: '产品中心',
    role: '产品经理',
    email: 'wangwu@example.com',
  },
];

type RichOption = (typeof richOptions)[0];

const OnChangeWithOptionDemo = () => {
  const [selected, setSelected] = useState<RichOption | null>(null);

  return (
    <Space direction="vertical" size={16} style={{ width: 360 }}>
      <ProSelect
        style={{ width: '100%' }}
        placeholder="选择成员，观察 onChange 第二参数"
        options={richOptions}
        allowClear
        onChange={(_value, option) => {
          // option 是完整的 option 对象，包含 label/value 以外的所有字段
          setSelected((option as RichOption) ?? null);
        }}
      />
      {selected ? (
        <div
          style={{
            background: '#f6ffed',
            border: '1px solid #b7eb8f',
            borderRadius: 8,
            padding: '12px 16px',
            fontSize: 13,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8 }}>onChange 第二参数 option：</div>
          <div>姓名：{selected.label}</div>
          <div>部门：{selected.dept}</div>
          <div>职位：{selected.role}</div>
          <div>邮箱：{selected.email}</div>
        </div>
      ) : (
        <div style={{ color: '#999', fontSize: 12 }}>（清空选择后 option 为 undefined）</div>
      )}
    </Space>
  );
};

export const OnChangeWithOption: Story = {
  name: 'onChange 获取完整 option 数据',
  render: () => <OnChangeWithOptionDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// options 中可以携带任意业务字段
const richOptions = [
  { value: 'zhangsan', label: '张三', dept: '前端架构组', email: 'zhangsan@example.com' },
  { value: 'lisi',     label: '李四', dept: '后端架构组', email: 'lisi@example.com'     },
];

const Demo = () => {
  const [selected, setSelected] = useState(null);

  return (
    <ProSelect
      options={richOptions}
      onChange={(_value, option) => {
        // option 是完整的 option 对象
        // 可直接拿到额外业务字段，无需再次查找
        setSelected(option);
        console.log('部门:', option?.dept);
        console.log('邮箱:', option?.email);
      }}
    />
  );
};`,
      },
    },
  },
};

// ─── 虚拟滚动 ──────────────────────────────────────────────────────────────────

/**
 * antd 5.x 的 Select 默认开启虚拟滚动，无需额外配置。
 * 本示例用于对比开启/关闭虚拟滚动的效果差异。
 */
const VirtualScrollDemo = () => {
  const largeOptions = Array.from({ length: 500 }).map((_, i) => ({
    value: i,
    label: `选项 ${String(i).padStart(3, '0')}`,
  }));

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <div>
        <Tag color="green" style={{ marginBottom: 8 }}>
          virtual（默认）— 大数据流畅滚动
        </Tag>
        <ProSelect
          options={largeOptions}
          placeholder="500 条数据，默认开启虚拟滚动"
          style={{ width: 320 }}
        />
      </div>
      <div>
        <Tag color="orange" style={{ marginBottom: 8 }}>
          virtual={'{false}'} — 全量渲染（数据少时可用）
        </Tag>
        <ProSelect
          options={largeOptions.slice(0, 20)}
          placeholder="20 条数据，关闭虚拟滚动"
          virtual={false}
          style={{ width: 320 }}
        />
      </div>
    </Space>
  );
};

export const VirtualScroll: Story = {
  name: '虚拟滚动（antd 默认开启）',
  render: () => <VirtualScrollDemo />,
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: `// antd 5.x 的 Select 默认开启虚拟滚动，大数据量无需额外配置
<ProSelect
  options={largeOptions}       // 500 条数据
  placeholder="默认开启虚拟滚动"
  style={{ width: 320 }}
/>

// 数据量少时可主动关闭虚拟滚动
<ProSelect
  options={smallOptions}       // 20 条数据
  virtual={false}
  style={{ width: 320 }}
/>`,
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
        '--cvicse-field-height-md': '3rem',
        '--cvicse-field-option-height': '3rem',
      }}
    >
      <Space direction="vertical" size={16} style={{ width: 360 }}>
        <ProSelect
          open
          defaultValue="running"
          options={[
            { label: '运行中', value: 'running' },
            { label: '已完成', value: 'done' },
            { label: '已归档', value: 'archived' },
          ]}
          style={{ width: '100%' }}
        />
        <ProSelect
          readonly
          value="done"
          options={[
            { label: '运行中', value: 'running' },
            { label: '已完成', value: 'done' },
            { label: '已归档', value: 'archived' },
          ]}
          style={{ width: '100%' }}
        />
      </Space>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProSelect 通过 `field-*` 语义角色层统一驱动选择器高度、字号、下拉选项高度与只读态最小高度；这里额外覆盖了 `--cvicse-field-height-md` 与 `--cvicse-field-option-height`，便于观察联动。',
      },
      source: {
        language: 'tsx',
        code: `<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-field-height-md': '3rem',
    '--cvicse-field-option-height': '3rem',
  }}
>
  <Space direction="vertical" size={16} style={{ width: 360 }}>
    <ProSelect
      open
      defaultValue="running"
      options={[
        { label: '运行中', value: 'running' },
        { label: '已完成', value: 'done' },
        { label: '已归档', value: 'archived' },
      ]}
      style={{ width: '100%' }}
    />
    <ProSelect
      readonly
      value="done"
      options={[
        { label: '运行中', value: 'running' },
        { label: '已完成', value: 'done' },
        { label: '已归档', value: 'archived' },
      ]}
      style={{ width: '100%' }}
    />
  </Space>
</ProConfigProvider>`,
      },
    },
  },
};
