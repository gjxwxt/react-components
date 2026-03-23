import { ProCard } from '../src/pro-card';

const meta = {
  title: '数据展示/ProCard-卡片',
  component: ProCard,
  tags: ['autodocs'],
};

export default meta;

export const Default = {
  name: '基础用法',
  args: {
    header: 'Card Header',
    children: 'Card Body',
  },
};

export const WithActions = {
  name: '带操作菜单',
  args: {
    header: 'Action Card',
    children: 'Click action menu',
    showActions: true,
    actions: [
      { label: 'Edit', command: 'edit' },
      { label: 'Delete', command: 'delete' },
    ],
  },
};



