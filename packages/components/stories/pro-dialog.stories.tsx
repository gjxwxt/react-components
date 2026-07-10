import type { Meta, StoryObj } from '@storybook/react';
import React, { useMemo, useState } from 'react';

import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProDialog } from '../src/pro-dialog';
import { createObjectTypeDetail } from './story-type-detail';

const proDialogPropsDetail = createObjectTypeDetail({
  name: 'onSubmit',
  fields: [
    {
      name: 'onSubmit',
      type: '(e) => void | Promise<any>',
      optional: true,
      description: '确认按钮回调，返回 Promise 会自动开启 Loading',
    },
  ],
  notes: [
    'onSubmit 支持返回 Promise。如果返回 Promise，确认按钮会自动进入 loading 状态，直到 Promise resolve 或 reject。',
    'maxHeight 控制内容区的滚动，不仅限于数字也支持 "50vh" 等 CSS 单位。',
  ],
  example: [
    '<ProDialog',
    '  open={visible}',
    "  title='新建表单'",
    '  onSubmit={async () => {',
    '    await saveData(); // 按钮会自动显示 loading',
    '    setVisible(false);',
    '  }}',
    '/>',
  ],
});

const meta = {
  title: '反馈/ProDialog-对话框',
  component: ProDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: '对话框是否显示。',
    },
    onSubmit: {
      control: false,
      description:
        '确认按钮点击回调。返回 Promise 会自动显示 loading。支持返回 Promise。如果返回 Promise，确认按钮会自动进入 loading 状态，直到 Promise resolve 或 reject。',
      table: {
        type: {
          summary: 'function',
          detail: proDialogPropsDetail,
        },
      },
    },
    onClose: { control: false },
    operation: { control: false },
  },
} satisfies Meta<typeof ProDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const DialogTrigger = ({ longContent = false }: { longContent?: boolean }) => {
  const [open, setOpen] = useState(false);
  const contentList = useMemo(
    () => Array.from({ length: 30 }).map((_, index) => `这里是模拟内容 ${index + 1}`),
    [],
  );

  return (
    <div style={{ padding: 24 }}>
      <ProButton type="primary" onClick={() => setOpen(true)}>
        点击打开弹窗
      </ProButton>
      <ProDialog
        open={open}
        title="修改字典信息"
        width={500}
        maxHeight={300}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onSubmit={() => setOpen(false)}
        appendToBody
      >
        {longContent ? (
          <div>
            {contentList.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
        ) : (
          <span>这里是对话框内容</span>
        )}
      </ProDialog>
    </div>
  );
};

export const 点击打开: Story = {
  render: () => <DialogTrigger />,
  parameters: {
    docs: {
      source: {
        code: `
const [open, setOpen] = useState(false);

return (
  <>
    <ProButton onClick={() => setOpen(true)}>打开弹窗</ProButton>
    <ProDialog
      open={open}
      title="修改字典信息"
      onClose={() => setOpen(false)}
      onSubmit={() => setOpen(false)}
    >
      <span>这里是对话框内容</span>
    </ProDialog>
  </>
);`,
      },
    },
  },
};

export const 超过最大高度滚动: Story = {
  render: () => <DialogTrigger longContent />,
  parameters: {
    docs: {
      source: {
        code: `
<ProDialog
  open={open}
  title="长内容弹窗"
  maxHeight={300} // 超过 300px 后内部自动滚动
  onClose={() => setOpen(false)}
>
  <div>大量内容...</div>
</ProDialog>`,
      },
    },
  },
};

export const 自定义页脚: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          自定义页脚
        </ProButton>
        <ProDialog
          open={open}
          title="自定义页脚展示"
          operation={
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%', gap: 12 }}>
              <ProButton onClick={() => setOpen(false)}>不再提示</ProButton>
              <ProButton type="primary" onClick={() => setOpen(false)} style={{ flex: 1 }}>
                立即处理
              </ProButton>
            </div>
          }
          onClose={() => setOpen(false)}
        >
          <p>通过 `operation` 属性，你可以随心所欲地控制底部动作区的渲染和排版。</p>
        </ProDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDialog
  operation={
    <div style={{ display: 'flex', gap: 12 }}>
      <ProButton onClick={() => setOpen(false)}>不再提示</ProButton>
      <ProButton type="primary" onClick={() => setOpen(false)} style={{ flex: 1 }}>立即处理</ProButton>
    </div>
  }
>
  内容...
</ProDialog>`,
      },
    },
  },
};

export const 异步关闭与Loading: Story = {
  name: '异步关闭与Loading',
  render: () => {
    const [open, setOpen] = useState(false);

    const handleAsyncSubmit = async () => {
      // 模拟 2 秒的接口请求
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setOpen(false);
    };

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开异步防抖对话框
        </ProButton>
        <ProDialog
          open={open}
          title="异步处理表单"
          onClose={() => setOpen(false)}
          onSubmit={handleAsyncSubmit}
        >
          <p>点击「确定」按钮！</p>
          <p>
            因为 `onSubmit` 能够自动感知并处理返回的 `Promise` 对象，按钮会自带转圈 Loading
            的防抖功能，2秒后自动关闭！
          </p>
        </ProDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDialog
  onSubmit={async () => {
    await saveApi(); // 返回 Promise 即可自动触发确认按钮 loading
  }}
>
  内容...
</ProDialog>`,
      },
    },
  },
};

export const 静态方法快捷调用: Story = {
  render: () => {
    const triggerConfirm = () => {
      ProDialog.confirm({
        title: '你即将永久删除选中的记录',
        content: '这是一个使用快捷静态方法触发的确认框，一旦执行无法撤销。',
        okText: '好的',
        cancelText: '算了',
        onOk: async () => {
          // 这里的原生 Modal.confirm 也会自动监听 Promise 触发 Loading！
          await new Promise((resolve) => setTimeout(resolve, 2000));
        },
        icon: <span style={{ color: 'red', fontWeight: 'bold' }}>!!! </span>,
      });
    };

    return (
      <div style={{ padding: 24 }}>
        <ProButton danger type="primary" onClick={triggerConfirm}>
          调用 ProDialog.confirm()
        </ProButton>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const triggerConfirm = () => {
  ProDialog.confirm({
    title: '确认删除',
    content: '操作不可撤销',
    onOk: async () => {
      await deleteApi();
    }
  });
};`,
      },
    },
  },
};

export const 自定义属性配置: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          自定义文案与图标
        </ProButton>
        <ProDialog
          open={open}
          title="警告提示"
          okText="我已阅知"
          cancelText="暂不处理"
          closeIcon={<span style={{ color: '#ff4d4f', fontSize: 18, fontWeight: 700 }}>X</span>}
          onClose={() => setOpen(false)}
          afterClose={() => {
            // 仅用于演示 afterClose 生命周期
            console.log('dialog closed');
          }}
        >
          <p>这个弹窗演示了自定义按钮文案、关闭图标和 `afterClose` 生命周期回调。</p>
        </ProDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDialog
  open={open}
  title="警告提示"
  okText="我已阅知"
  cancelText="暂不处理"
  closeIcon={<span style={{ color: '#ff4d4f' }}>X</span>}
  afterClose={() => console.log('dialog closed')}
  onClose={() => setOpen(false)}
>
  内容...
</ProDialog>`,
      },
    },
  },
};

export const 尺寸预设: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider sizePreset="adaptive-rem">
      <div style={{ minHeight: 420, padding: 24 }}>
        <ProDialog
          open
          appendToBody={false}
          mask={false}
          title="adaptive-rem 弹窗"
          showFootButton={false}
        >
          <p>关闭按钮、弹窗顶部偏移、内容区 padding、footer 间距、默认宽度、内容最大高度都来自 ProDialog 尺寸变量。</p>
          <p>缩放时重点观察右上角关闭按钮、footer 上边距和内容区左右留白。</p>
        </ProDialog>
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProDialog 的 top、close button、content padding、footer spacing、width、max-width 与 body max-height 都走 CSS 变量。',
      },
      source: {
        code: `
<ProConfigProvider sizePreset="adaptive-rem">
  <ProDialog open title="adaptive-rem 弹窗">
    内容...
  </ProDialog>
</ProConfigProvider>`,
      },
    },
  },
};

export const 嵌套弹窗: Story = {
  render: () => {
    const [openMain, setOpenMain] = useState(false);
    const [openSub, setOpenSub] = useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpenMain(true)}>
          打开主弹窗
        </ProButton>

        <ProDialog
          open={openMain}
          title="外层主弹窗 (Layer 1)"
          width={700}
          onClose={() => setOpenMain(false)}
        >
          <p>这层是主弹窗的内容区域，你可以在这里操作主表单数据。</p>
          <ProButton type="primary" onClick={() => setOpenSub(true)}>
            在弹窗内打开新弹窗
          </ProButton>

          <ProDialog
            open={openSub}
            title="内层子弹窗 (Layer 2)"
            width={400}
            onClose={() => setOpenSub(false)}
          >
            <p>
              这是嵌套子弹窗。底层基于 Ant Design 的原生 z-index
              层叠管理机制，无论嵌套多少层都能保持正确的先后次序。
            </p>
          </ProDialog>
        </ProDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDialog open={open1} title="Layer 1">
  <ProButton onClick={() => setOpen2(true)}>打开嵌套</ProButton>
  <ProDialog open={open2} title="Layer 2">
    内容...
  </ProDialog>
</ProDialog>`,
      },
    },
  },
};
