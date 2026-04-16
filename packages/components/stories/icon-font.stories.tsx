import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, message } from 'antd';

import { IconFont } from '../src/icon-font';

const meta: Meta<typeof IconFont> = {
  title: '通用/IconFont-图标组件',
  component: IconFont,
  tags: ['autodocs'],
  args: {
    fontClassName: 'c-iconfont',
  },
  argTypes: {
    name: {
      control: 'text',
      description:
        '图标名称，对应 iconfont 资源的 name。例如 class 为 \`c-iconfont icon-sousuo\` 时，可传 \`name="sousuo"\`；也可直接通过 \`className\` 传完整 icon 类名。',
    },
    fontClassName: {
      control: 'text',
      description:
        '字体基类，默认值为 \`c-iconfont\`。本页示例统一使用 \`@cvicse/react-style-base\` 提供的 \`c-iconfont\`。',
    },
    prefix: {
      control: 'text',
      description: '图标前缀，默认为icon',
    },
    size: {
      control: 'number',
      description: '快捷设置图标尺寸（会映射为 fontSize）',
    },
    color: {
      control: 'color',
      description: '快捷设置图标颜色',
    },
    spin: {
      control: 'boolean',
      description: '是否启用旋转动画',
    },
    rotate: {
      control: 'number',
      description: '静态旋转角度（度），与 iconStyle.transform 同时存在时会合并 transform',
    },
    onClick: {
      action: 'clicked',
      description: '点击事件，设置后会自动加上指针效果（cursor: pointer）',
    },
    iconStyle: {
      control: 'object',
      description: '组件自定义样式',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
### 组件介绍
\`IconFont\` 是一个基于 **Iconfont (Font-class)** 模式封装的图标中心化渲染组件。它通过类名映射来渲染图标，具有极高的渲染性能和极小的 HTML 体积。

### 核心依赖
本组件依赖于图标库生成的 **CSS 样式文件**（通常包含 \`.iconfont\` / \`.c-iconfont\` 与 \`.icon-xxx\` 定义）以及对应字体文件（如 \`.ttf\`、\`.woff2\`）。

### 使用指南
1. **安装并引入样式基线**：若想直接使用通用业务图标库的自带图标时即「设计资源-中间件业务图标库」图标时，可以通过\`pnpm add @cvicse/react-style-base\`，并在应用入口引入 \`import '@cvicse/react-style-base'\`。或者访问 [iconfont.cn](https://www.iconfont.cn/)，创建/加入项目并下载代码到本地。将下载包中的图标样式文件引入到你的项目中（如 \`import './path/to/iconfont.css'\`）。使用图标时在IconFont组件中配置对应的 \`name\` 或 \`className\` 即可使用图标。
2. **配置与匹配逻辑**：
    - **方式 A：使用 \`name\` 自动匹配（推荐）**
      - 组件会自动拼装类名：\`{fontClassName} {prefix}-{name}\`。
      - 例如：\`<IconFont fontClassName="c-iconfont" name="sousuo" />\` => \`class="c-iconfont icon-sousuo"\`。
    - **方式 B：使用 \`className\` 手动匹配**
      - 如果你已经有完整 icon 类名字符串，可直接通过 \`className\` 传入。
      - 组件仍会自动附加 \`fontClassName\` 基类，确保字体生效。
3. **本 Storybook 说明**：本页示例已在 \`meta.args\` 中默认设置 \`fontClassName: 'c-iconfont'\`，所有图标均来自 \`@cvicse/react-style-base\`。
4. **动画与 transform 说明**：
    - 当 \`spin\` 开启且系统为“减少动态效果”（\`prefers-reduced-motion: reduce\`）时，组件会静态降级为不播放旋转动画。
    - 当 \`rotate\` 与 \`iconStyle.transform\` 同时设置时，最终 transform 会合并为：\`rotate(...) + iconStyle.transform\`。
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof IconFont>;

export const 基础示例: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<IconFont name="sousuo" />
<IconFont name="shanchu" />
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont name="sousuo" />
      <IconFont name="shanchu" />
    </Space>
  ),
};

export const 使用方式对比: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '组件支持通过 `name` 属性自动拼接类名，也支持直接通过 `className` 传入完整类名。无论哪种方式，组件都会自动应用基础字体类名和功能性样式。',
      },
      source: {
        code: `
{/* 方式 1：推荐方式，通过 name 自动拼接 (生成 c-iconfont icon-jiantou) */}
<IconFont name="jiantou" size={24} color="#1890ff" />

{/* 方式 2：灵活方式，直接传入 className (保留 c-iconfont 并追加自定义类名) */}
<IconFont className="icon-jiantou" size={24} color="#52c41a" />
`,
      },
    },
  },
  render: () => (
    <Space size={40}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>方式 1：name 属性</div>
        <IconFont name="jiantou" size={32} color="#1890ff" />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>方式 2：className 属性</div>
        <IconFont className="icon-jiantou" size={32} color="#52c41a" />
      </div>
    </Space>
  ),
};

export const 尺寸控制: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <IconFont name="daochu" size={16} />
  <IconFont name="daochu" size={24} />
  <IconFont name="daochu" size={32} />
  <IconFont name="daochu" size="3em" />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont name="daochu" size={16} />
      <IconFont name="daochu" size={24} />
      <IconFont name="daochu" size={32} />
      <IconFont name="daochu" size="3em" />
    </Space>
  ),
};

export const 颜色定制: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <IconFont name="gaojing-mianxing" size={24} color="#1890ff" />
  <IconFont name="huanfu-mianxing" size={24} color="#52c41a" />
  <IconFont name="tuichu-mianxing" size={24} color="#f5222d" />
  <IconFont name="quanping-mianxing" size={24} color="#faad14" />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont name="gaojing-mianxing" size={24} color="#1890ff" />
      <IconFont name="huanfu-mianxing" size={24} color="#52c41a" />
      <IconFont name="tuichu-mianxing" size={24} color="#f5222d" />
      <IconFont name="quanping-mianxing" size={24} color="#faad14" />
    </Space>
  ),
};

export const 旋转动画: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <IconFont name="shuaxin" size={24} spin />
  <IconFont name="sousuo-mianxing" size={24} spin />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont name="shuaxin" size={24} spin />
      <IconFont name="sousuo-mianxing" size={24} spin />
    </Space>
  ),
};

export const 静态角度旋转: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <IconFont name="jiantou" size={24} />
  <IconFont name="jiantou" size={24} rotate={90} />
  <IconFont name="jiantou" size={24} rotate={180} />
  <IconFont name="jiantou" size={24} rotate={270} />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont name="jiantou" size={24} />
      <IconFont name="jiantou" size={24} rotate={90} />
      <IconFont name="jiantou" size={24} rotate={180} />
      <IconFont name="jiantou" size={24} rotate={270} />
    </Space>
  ),
};

export const 交互式图标: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <IconFont 
    name="bianji" 
    size={24} 
    color="#1890ff" 
    onClick={() => alert('点击了编辑图标')} 
    title="点击编辑"
  />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont
        name="bianji"
        size={24}
        color="#1890ff"
        onClick={() => message.info('点击了编辑图标')}
        title="点击编辑"
      />
    </Space>
  ),
};

export const 自定义属性和样式: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '组件支持通过 `iconStyle` (行内样式) 或 `className` (外部类名) 进行自定义样式扩展，同时也支持透传任意 HTML 属性（如 `data-*`, `title` 等）。',
      },
      source: {
        code: `
<Space size={20}>
  {/* 使用 iconStyle 扩展样式 */}
  <IconFont 
    name="shuaxin" 
    iconStyle={{ padding: 8, background: '#f0f2f5', borderRadius: 4, fontSize: 32 }} 
  />

  {/* 使用 className 扩展样式 (假设外部定义了 .custom-style) */}
  <IconFont name="jiaoseguanli" className="custom-style" size={32} />
  
  {/* 透传自定义 HTML 属性 */}
  <IconFont name="sousuo" data-test-id="search-icon" title="搜索" />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <IconFont
        name="shuaxin"
        iconStyle={{ padding: 8, background: '#f0f2f5', borderRadius: 4, fontSize: 32 }}
      />
      <IconFont
        name="jiaoseguanli"
        className="custom-style"
        size={32}
        iconStyle={{ border: '1px solid #d9d9d9', borderRadius: 4 }}
      />
      <IconFont name="sousuo" data-test-id="search-icon" title="搜索" size={32} />
    </Space>
  ),
};

export const 无障碍访问: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20} direction="vertical">
  <div>
    <strong>作为独立按钮的图标：</strong>
    <IconFont name="shanchu" size={24} aria-label="删除该行" onClick={() => {}} />
  </div>
  <div>
    <strong>纯装饰图标（默认）：</strong>
    <IconFont name="xinxi" size={24} /> 自动变为 aria-hidden="true"
  </div>
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20} direction="vertical">
      <div>
        <strong>作为独立动作的图标：</strong>
        <br />
        当为 IconFont 提供 \`aria-label\` 属性时，内部会设置对应属性及
        \`role="img"\`，这样对于屏幕阅读器此组件是有意义的。
        <br />
        <br />
        <IconFont
          name="shanchu"
          size={24}
          aria-label="删除该行"
          onClick={() => message.warning('删除')}
        />
      </div>
      <div>
        <strong>纯装饰图标（默认）：</strong>
        <br />
        如果不提供 \`aria-label\`，默认它仅仅是一个没有语义的装饰品，会设置 \`aria-hidden="true"\`
        隐藏屏幕阅读器朗读该元素。
        <br />
        <br />
        <IconFont name="xinxi" size={24} />
      </div>
    </Space>
  ),
};
