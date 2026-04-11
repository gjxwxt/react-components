import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Button, Form, Input } from 'antd';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProForm } from '../../pro-form/index.js';
import { ProFormList } from '../index.js';

describe('ProFormList', () => {
  afterEach(cleanup);

  it('submits list values through the current ProForm context with the native Form.List signature', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm onSubmit={onSubmit} fields={[]}>
        <ProFormList name="hosts" initialValue={['']}>
          {(fields) =>
            fields.map((field) => (
              <div key={field.key}>
                <Form.Item
                  {...field}
                  noStyle
                  rules={[{ required: true, message: 'Please enter a host' }]}
                >
                  <Input placeholder="Host" />
                </Form.Item>
              </div>
            ))
          }
        </ProFormList>
      </ProForm>,
    );

    fireEvent.change(screen.getByPlaceholderText('Host'), {
      target: { value: 'api.example.com' },
    });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          hosts: ['api.example.com'],
        }),
        expect.any(Object),
      );
    });
  });

  it('supports native add and remove operations in a plain Form context', async () => {
    render(
      <Form>
        <ProFormList name="hosts" initialValue={['first.example.com']}>
          {(fields, { add, remove }) => (
            <>
              {fields.map((field, index) => (
                <div key={field.key}>
                  <Form.Item {...field} noStyle>
                    <Input aria-label={`host-${index}`} />
                  </Form.Item>
                  <Button onClick={() => remove(field.name)} type="text">
                    Remove {index}
                  </Button>
                </div>
              ))}
              <Button onClick={() => add('')}>Add</Button>
            </>
          )}
        </ProFormList>
      </Form>,
    );

    expect(screen.getAllByRole('textbox')).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getAllByRole('textbox')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Remove 0' }));

    await waitFor(() => {
      expect(screen.getAllByRole('textbox')).toHaveLength(1);
    });
  });
});
