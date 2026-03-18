import type { Meta, StoryObj } from '@storybook/react';

import { SearchForm } from '../src/search-form';

const meta = {
  title: 'Components/SearchForm/basic',
  component: SearchForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SearchForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'running', label: 'Running' },
  { value: 'done', label: 'Done' },
  { value: 'failed', label: 'Failed' },
];

export const Basic: Story = {
  args: {
    fields: [
      { type: 'text', name: 'keyword', label: 'Keyword', placeholder: 'Enter keyword' },
      { type: 'select', name: 'status', label: 'Status', placeholder: 'Select status', options, style: { width: 120 } },
    ],
    onSearch: (values) => console.log('Search:', values),
    onReset: (values) => console.log('Reset:', values),
  },
};

export const InitialValues: Story = {
  args: {
    initialValues: {
      keyword: 'test task',
      status: 'running',
    },
    fields: [
      { type: 'text', name: 'keyword', label: 'Keyword', placeholder: 'Enter keyword' },
      { type: 'select', name: 'status', label: 'Status', placeholder: 'Select status', options, style: { width: 120 } },
    ],
    onSearch: (values) => console.log('Search:', values),
    onReset: (values) => console.log('Reset:', values),
  },
};
