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
  const contentList = useMemo(() => Array.from({ length: 30 }).map((_, index) => `这里是模拟内容 ${index + 1}`), []);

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
};

export const 超过最大高度滚动 = {
  render: () => <DialogTrigger longContent />,
};


