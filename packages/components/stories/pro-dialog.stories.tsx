import React, { useMemo, useState } from 'react';

import { ProButton } from '../src/pro-button';
import { ProDialog } from '../src/pro-dialog';

const meta = {
  title: '数据展示/ProDialog-对话框',
  component: ProDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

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
        dialogVisible={open}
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

export const 点击打开 = {
  render: () => <DialogTrigger />,
  parameters: {
    docs: {
      source: {
        code: `
const DialogTrigger = ({ longContent = false }: { longContent?: boolean }) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: 24 }}>
      <ProButton type="primary" onClick={() => setOpen(true)}>
        点击打开弹窗
      </ProButton>
      <ProDialog
        dialogVisible={open}
        title="修改字典信息"
        width={500}
        maxHeight={300}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onSubmit={() => setOpen(false)}
        appendToBody
      >
        {longContent ? <div>...</div> : <span>这里是对话框内容</span>}
      </ProDialog>
    </div>
  );
};

render: () => <DialogTrigger />`,
      },
    },
  },
};

export const 超过最大高度滚动 = {
  render: () => <DialogTrigger longContent />,
  parameters: {
    docs: {
      source: {
        code: `
const DialogTrigger = ({ longContent = true }: { longContent?: boolean }) => {
  const [open, setOpen] = useState(false);
  const contentList = useMemo(
    () => Array.from({ length: 30 }).map((_, index) => \`这里是模拟内容 \${index + 1}\`),
    [],
  );

  return (
    <div style={{ padding: 24 }}>
      <ProButton type="primary" onClick={() => setOpen(true)}>
        点击打开弹窗
      </ProButton>
      <ProDialog
        dialogVisible={open}
        title="修改字典信息"
        width={500}
        maxHeight={300}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onSubmit={() => setOpen(false)}
        appendToBody
      >
        <div>
          {contentList.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      </ProDialog>
    </div>
  );
};

render: () => <DialogTrigger longContent />`,
      },
    },
  },
};

export const 自定义页脚 = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          自定义页脚
        </ProButton>
        <ProDialog
          dialogVisible={open}
          title="自定义页脚展示"
          operation={
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <ProButton type="primary" onClick={() => setOpen(false)} style={{ width: '100%' }}>
                我是一个占据 100% 宽度的自定义确认按钮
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
};

export const 异步关闭与Loading = {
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
          dialogVisible={open}
          title="异步处理表单"
          onClose={() => setOpen(false)}
          onSubmit={handleAsyncSubmit}
        >
          <p>点击「确定」按钮！</p>
          <p>
            因为 `onSubmit` 如今能够自动感知并拦截返回的 `Promise` 对象，按钮会自带转圈 Loading
            的防抖功能，2秒后自动关闭！
          </p>
        </ProDialog>
      </div>
    );
  },
};

export const 静态方法快捷调用 = {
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
};

export const 自定义属性配置 = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          自定义文案与图标
        </ProButton>
        <ProDialog
          dialogVisible={open}
          title="警告提示"
          okText="我已阅知"
          cancelText="暂不处理"
          closeIcon={<span style={{ color: 'red', fontSize: '18px', fontWeight: 'bold' }}>X</span>}
          onClose={() => setOpen(false)}
          afterClose={() => console.log('弹窗彻底关闭的动画已结束')}
        >
          <p>这个弹窗使用了自定义的：</p>
          <ul>
            <li>确认按钮文字: `okText="我已阅知"`</li>
            <li>取消按钮文字: `cancelText="暂不处理"`</li>
            <li>特殊的右上角关闭图标: `icon`</li>
            <li>并且配置了 `afterClose` 控制台调试（检查控制台打印）</li>
          </ul>
        </ProDialog>
      </div>
    );
  },
};

export const 嵌套弹窗 = {
  render: () => {
    const [openMain, setOpenMain] = useState(false);
    const [openSub, setOpenSub] = useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpenMain(true)}>
          打开主弹窗
        </ProButton>

        <ProDialog
          dialogVisible={openMain}
          title="外层主弹窗 (Layer 1)"
          width={700}
          onClose={() => setOpenMain(false)}
        >
          <p>这层是主弹窗的内容区域，你可以在这里操作主表单数据。</p>
          <ProButton type="primary" onClick={() => setOpenSub(true)}>
            在弹窗内打开新弹窗
          </ProButton>

          <ProDialog
            dialogVisible={openSub}
            title="内层子弹窗 (Layer 2)"
            width={400}
            onClose={() => setOpenSub(false)}
          >
            <p>
              这是嵌套子弹窗。底层基于 Ant Design 的原生 z-index
              层叠上下文管理机制，无论嵌套多少层，遮罩和焦点管理都能保持严格的先后次序，这也是企业级后台最常见的交互之一。
            </p>
          </ProDialog>
        </ProDialog>
      </div>
    );
  },
};
