import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProSelect } from '../src/pro-select';

const meta = {
  title: 'Components/ProSelect/basic',
  component: ProSelect,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['multiple', 'tags', undefined],
      description: 'The mode of the select',
    },
    allowClear: {
      control: 'boolean',
      description: 'Show clear button',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder of select',
    },
  },
} satisfies Meta<typeof ProSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
];

export const Basic: Story = {
  args: {
    options,
    placeholder: 'Please select a value',
    style: { width: 200 },
  },
};

export const Multiple: Story = {
  args: {
    mode: 'multiple',
    options,
    placeholder: 'Please select multiple values',
    style: { width: '100%' },
  },
};

export const Clearable: Story = {
  args: {
    allowClear: true,
    options,
    placeholder: 'Select a value to clear',
    style: { width: 200 },
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState<string | undefined>('jack');
    return (
      <ProSelect
        value={value}
        onChange={(next) => setValue(String(next))}
        options={options}
        style={{ width: 240 }}
      />
    );
  },
};

export const EdgeCases: Story = {
  args: {
    allowClear: true,
    options: [
      ...options,
      { value: 'very-long-option', label: 'This is a very long option label for layout stress test' },
      { value: 'disabled-option', label: 'Disabled Option', disabled: true },
    ],
    placeholder: 'Stress test option rendering',
    style: { width: 320 },
  },
};
