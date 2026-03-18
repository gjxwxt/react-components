import React from 'react';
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

export const ControlledLike: Story = {
  args: {
    fields: [],
  },
  render: () => {
    const [keyword, setKeyword] = React.useState('important task');
    const [status, setStatus] = React.useState('running');

    return (
      <SearchForm
        key={`${keyword}-${status}`}
        initialValues={{ keyword, status }}
        fields={[
          { type: 'text', name: 'keyword', label: 'Keyword', placeholder: 'Enter keyword' },
          {
            type: 'select',
            name: 'status',
            label: 'Status',
            placeholder: 'Select status',
            options,
            style: { width: 160 },
          },
        ]}
        onSearch={(values) => {
          console.log('Search:', values);
          setKeyword(String(values.keyword ?? keyword));
          setStatus(String(values.status ?? status));
        }}
        onReset={(values) => {
          console.log('Reset:', values);
          setKeyword(String(values.keyword ?? ''));
          setStatus(String(values.status ?? 'running'));
        }}
      />
    );
  },
};

export const EdgeCases: Story = {
  args: {
    initialValues: {
      keyword: 'this is a very long keyword to verify layout and wrapping behavior',
      status: 'failed',
    },
    fields: [
      { type: 'text', name: 'keyword', label: 'Keyword', placeholder: 'Enter keyword', style: { width: 280 } },
      {
        type: 'select',
        name: 'status',
        label: 'Status',
        placeholder: 'Select status',
        options,
        style: { width: 180 },
      },
      { type: 'text', name: 'owner', label: 'Owner', placeholder: 'Input owner', style: { width: 220 } },
    ],
    onSearch: (values) => console.log('Search:', values),
    onReset: (values) => console.log('Reset:', values),
  },
};
