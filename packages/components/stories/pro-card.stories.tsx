import { ProCard } from '../src/pro-card';

const meta = {
  title: '数据展示/ProCard-卡片',
  component: ProCard,
  tags: ['autodocs'],
};

export default meta;

export const Default = {
  args: {
    header: 'Card Header',
    children: 'Card Body',
  },
};

export const WithActions = {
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



