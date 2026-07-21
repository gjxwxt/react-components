import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { SearchForm, type SearchFormRef } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('SearchForm', () => {
  afterEach(cleanup);

  it('renders fields from schema', () => {
    render(
      <SearchForm
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText('关键字')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('输入关键字')).toBeInTheDocument();
    expect(screen.getByText('请选择状态')).toBeInTheDocument();
    expect(screen.getByTestId('search-form-fields')).toHaveAttribute('data-layout-mode', 'flex');
  });

  it('keeps select placeholder from componentProps when field placeholder is absent', () => {
    render(
      <SearchForm
        fields={[
          {
            type: 'select',
            name: 'status',
            label: '状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
            componentProps: {
              placeholder: '请选择状态',
            },
          },
        ]}
      />,
    );

    expect(screen.getByText('请选择状态')).toBeInTheDocument();
  });

  it('submits values on search', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        onSearch={onSearch}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: '任务' } });
    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('已完成'));
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({
          keyword: '任务',
          status: 'done',
        }),
        expect.objectContaining({ resetPage: true, page: 1, trigger: 'search' }),
      );
    });
  });

  it('uses local style class and keeps external className', () => {
    render(
      <SearchForm
        className="custom-search-form"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    const root = screen.getByTestId('search-form');
    expect(root.className).toContain('custom-search-form');
    expect(root.className).toContain('cvicse-search-form');
  });

  it('supports explicit data-testid', () => {
    render(
      <SearchForm
        data-testid="search-form-explicit"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-explicit')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(
      <SearchForm
        data-testid="search-form-explicit"
        dataTestid="search-form-legacy"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-explicit')).toBeInTheDocument();
    expect(screen.queryByTestId('search-form-legacy')).not.toBeInTheDocument();
  });

  it('resets fields to initial values and emits reset payload with reset values', async () => {
    const onReset = vi.fn();
    render(
      <SearchForm
        initialValues={{ keyword: '默认关键字' }}
        onReset={onReset}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), {
      target: { value: '已修改关键字' },
    });
    expect(screen.getByPlaceholderText('输入关键字')).toHaveValue('已修改关键字');

    fireEvent.click(screen.getByText('重置'));

    await waitFor(() => {
      expect(screen.getByPlaceholderText('输入关键字')).toHaveValue('默认关键字');
      expect(onReset).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '默认关键字' }),
        expect.objectContaining({ resetPage: true, page: 1, trigger: 'reset' }),
      );
    });
  });

  it('supports collapsible fields with toggle', async () => {
    render(
      <SearchForm
        collapsible
        defaultCollapsed
        collapseRenderCount={2}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
          { type: 'text', name: 'module', label: '模块', placeholder: '输入模块' },
        ]}
      />,
    );

    expect(screen.queryByText('模块')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /展\s*开/ }));

    await waitFor(() => {
      expect(screen.getByText('模块')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /收\s*起/ })).toBeInTheDocument();
    });
  });

  it('supports submitOnEnter=false', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        submitOnEnter={false}
        onSearch={onSearch}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: '任务' } });
    fireEvent.keyDown(screen.getByPlaceholderText('输入关键字'), { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(onSearch).not.toHaveBeenCalled();
    });
  });

  it('supports value normalization and search meta', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        onSearch={onSearch}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: ' 任务A ' } });
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '任务A' }),
        expect.objectContaining({ resetPage: true, page: 1 }),
      );
    });
  });

  it('respects resetPage flags for search and reset flows', async () => {
    const onSearch = vi.fn();
    const onReset = vi.fn();

    render(
      <SearchForm
        initialValues={{ keyword: '默认关键字', status: 'running' }}
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        resetPageOnSearch={false}
        resetPageOnReset={false}
        onSearch={onSearch}
        onReset={onReset}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: ' 任务B ' } });
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '任务B', status: 'running' }),
        expect.objectContaining({ resetPage: false, page: 1, trigger: 'search' }),
      );
    });

    fireEvent.click(screen.getByText('重置'));

    await waitFor(() => {
      expect(onReset).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '默认关键字', status: 'running' }),
        expect.objectContaining({ resetPage: false, page: 1, trigger: 'reset' }),
      );
    });
  });

  it('supports date and dateRange fields', () => {
    const { container } = render(
      <SearchForm
        fields={[
          { type: 'date', name: 'startDate', label: '开始日期' },
          { type: 'dateRange', name: 'activeRange', label: '生效区间' },
        ]}
      />,
    );

    expect(container.querySelectorAll('.ant-picker').length).toBe(2);
  });

  it('merges scoped picker popup class for built-in picker fields', () => {
    render(
      <SearchForm
        fields={[
          {
            type: 'date',
            name: 'startDate',
            label: '开始日期',
            componentProps: {
              open: true,
              popupClassName: 'custom-search-form-picker-popup',
            },
          },
        ]}
      />,
    );

    const popup = document.querySelector('.cvicse-search-form-picker-popup');
    expect(popup).toBeInTheDocument();
    expect(popup).toHaveClass('custom-search-form-picker-popup');
  });

  it('supports custom registry component and render escape hatch', () => {
    const CustomInput: React.FC<{
      value?: string;
      onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    }> = ({ value, onChange }) => (
      <input data-testid="registry-input" value={value ?? ''} onChange={onChange} />
    );

    render(
      <SearchForm
        componentRegistry={{ userPicker: CustomInput }}
        fields={[
          { type: 'userPicker', name: 'owner', label: '负责人' },
          {
            type: 'text',
            name: 'custom',
            label: '自定义',
            render: () => <button type="button">自定义渲染</button>,
          },
        ]}
      />,
    );

    expect(screen.getByTestId('registry-input')).toBeInTheDocument();
    expect(screen.getByText('自定义渲染')).toBeInTheDocument();
  });

  it('supports hidden fields in schema without rendering them', () => {
    render(
      <SearchForm
        fields={[
          { type: 'text', name: 'keyword', label: '关键词', placeholder: '输入关键词' },
          {
            type: 'text',
            name: 'advanced',
            label: '高级条件',
            placeholder: '输入高级条件',
            hidden: true,
          },
        ]}
      />,
    );

    expect(screen.getByText('关键词')).toBeInTheDocument();
    expect(screen.queryByText('高级条件')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText('输入高级条件')).not.toBeInTheDocument();
  });

  it('keeps hidden field values in form state and submit payload', async () => {
    const onSearch = vi.fn();
    const ref = React.createRef<SearchFormRef>();

    render(
      <SearchForm
        ref={ref}
        initialValues={{ sceneId: 'A-01' }}
        onSearch={onSearch}
        fields={[
          { type: 'text', name: 'keyword', label: '关键词', placeholder: '输入关键词' },
          { type: 'text', name: 'sceneId', label: '场景ID', hidden: true },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键词'), { target: { value: '资源域' } });
    ref.current?.submit();

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({
          keyword: '资源域',
          sceneId: 'A-01',
        }),
        expect.objectContaining({ trigger: 'search' }),
      );
    });
  });

  it('runs the full reset protocol when ref.reset is called', async () => {
    const onReset = vi.fn();
    const ref = React.createRef<SearchFormRef>();

    render(
      <SearchForm
        ref={ref}
        initialValues={{ keyword: '默认值' }}
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        onReset={onReset}
        fields={[{ type: 'text', name: 'keyword', label: '关键词', placeholder: '输入关键词' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键词'), { target: { value: ' 变更后 ' } });
    ref.current?.reset();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('输入关键词')).toHaveValue('默认值');
      expect(onReset).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '默认值' }),
        expect.objectContaining({ trigger: 'reset', resetPage: true, page: 1 }),
      );
    });
  });

  it('splits fields and actions into independent layout regions', () => {
    render(
      <SearchForm
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    expect(screen.getByTestId('search-form-fields')).toBeInTheDocument();
    expect(screen.getByTestId('search-form-actions-wrap')).toBeInTheDocument();
  });

  it('uses flexible layout by default', () => {
    render(
      <SearchForm
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-fields')).toHaveAttribute('data-layout-mode', 'flex');
  });

  it('renders actions inside a dedicated grid cell', () => {
    render(
      <SearchForm
        collapsible
        defaultCollapsed
        collapseRenderCount={1}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    expect(screen.getByTestId('search-form-actions-wrap')).toHaveAttribute(
      'data-layout-role',
      'actions',
    );
    expect(screen.getByTestId('search-form-actions')).toContainElement(
      screen.getByTestId('search-form-collapse-toggle--button'),
    );
  });

  it('supports custom label width', () => {
    render(
      <SearchForm
        labelWidth={120}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-form')).toHaveStyle({
      '--cvicse-search-form-label-width': '120px',
    });
  });

  it('aligns labels to the widest rendered label when labelWidth is auto', async () => {
    const originalGetBoundingClientRect = HTMLElement.prototype.getBoundingClientRect;
    const mockGetBoundingClientRect = vi.fn(function (this: HTMLElement) {
      const text = this.textContent ?? '';
      if (text.includes('负责人')) {
        return {
          width: 90,
          height: 22,
          top: 0,
          left: 0,
          right: 90,
          bottom: 22,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      }
      if (text.includes('状态')) {
        return {
          width: 46,
          height: 22,
          top: 0,
          left: 0,
          right: 46,
          bottom: 22,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      }

      return {
        width: 40,
        height: 22,
        top: 0,
        left: 0,
        right: 40,
        bottom: 22,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      };
    });

    HTMLElement.prototype.getBoundingClientRect = mockGetBoundingClientRect;

    render(
      <SearchForm
        labelWidth="auto"
        fields={[
          { type: 'text', name: 'status', label: '状态', placeholder: '请选择状态' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入负责人' },
        ]}
      />,
    );

    await waitFor(() => {
      expect(screen.getByTestId('search-form-form')).toHaveStyle({
        '--cvicse-search-form-label-width': '102px',
      });
    });

    HTMLElement.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  it('supports custom label alignment', () => {
    render(
      <SearchForm
        labelAlign="left"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-form')).toHaveStyle({
      '--cvicse-search-form-label-align': 'left',
    });
  });

  it('uses fixed columns mode when columns is provided', () => {
    render(
      <SearchForm
        columns={4}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    expect(screen.getByTestId('search-form-fields')).toHaveAttribute('data-layout-mode', 'columns');
    expect(screen.getByTestId('search-form-fields')).toHaveStyle({
      '--cvicse-search-form-columns': '4',
    });
  });

  it('keeps the actions area as the last grid item in columns mode', () => {
    render(
      <SearchForm
        columns={3}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
          { type: 'text', name: 'module', label: '模块', placeholder: '输入模块' },
        ]}
      />,
    );

    const fieldsWrap = screen.getByTestId('search-form-fields');
    const lastChild = fieldsWrap.lastElementChild as HTMLElement | null;

    expect(fieldsWrap).toHaveAttribute('data-layout-mode', 'columns');
    expect(lastChild).toBe(screen.getByTestId('search-form-actions-wrap'));
    expect(screen.getByTestId('search-form-actions-wrap')).toHaveAttribute(
      'data-layout-role',
      'actions',
    );
  });

  it('renders collapse toggle inside the actions area', () => {
    render(
      <SearchForm
        collapsible
        defaultCollapsed
        collapseRenderCount={1}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    expect(screen.getByTestId('search-form-actions')).toContainElement(
      screen.getByTestId('search-form-collapse-toggle--button'),
    );
  });

  it('supports ref methods', async () => {
    const ref = React.createRef<SearchFormRef>();
    const onSearch = vi.fn();
    const onReset = vi.fn();

    render(
      <SearchForm
        ref={ref}
        onSearch={onSearch}
        onReset={onReset}
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    ref.current?.setValues({ keyword: ' 流程 ' });
    expect(ref.current?.getValues().keyword).toBe('流程');

    ref.current?.submit();

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '流程' }),
        expect.objectContaining({ trigger: 'search' }),
      );
    });

    ref.current?.reset();
    await waitFor(() => {
      expect(ref.current?.getValues().keyword).toBeUndefined();
      expect(onReset).toHaveBeenCalledWith(
        expect.objectContaining({}),
        expect.objectContaining({ trigger: 'reset' }),
      );
    });
  });

  it('shows loading state on search button when loading prop is true', () => {
    render(<SearchForm loading fields={[{ type: 'text', name: 'keyword', label: '关键字' }]} />);

    const submitButton = screen.getByRole('button', { name: /查\s*询/ });
    // Ant Design 5.x button shows loading icon via a specific class.
    // It might not have the 'disabled' attribute in all environments (like jsdom),
    // but the presence of the loading class confirms prop propagation.
    expect(submitButton).toHaveClass('ant-btn-loading');
  });

  describe('Dimension props', () => {
    it('does not inject inline CSS variables when dimension props are omitted (uses fallback)', () => {
      render(
        <SearchForm
          fields={[{ type: 'text', name: 'keyword', label: '关键字' }]}
          dataTestid="test-form"
        />,
      );

      const formRoot = screen.getByTestId('test-form');
      const rootStyle = formRoot.querySelector('form')?.style;
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-min-width')).toBe('');
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-max-width')).toBe('');
      // labelWidth 内部会计算实际像素，默认不会是空的。如果是 undefined 传入但其实内部 labelWidth 默认为 auto，
      // 测试环境计算宽度后会写入 12px 这样的值。所以这里只验证 min/max-width 没有注入。
    });

    it('injects inline px variables when numeric dimension props are provided', () => {
      render(
        <SearchForm
          fieldMinWidth={200}
          fieldMaxWidth={400}
          labelWidth={100}
          fields={[{ type: 'text', name: 'keyword', label: '关键字' }]}
          dataTestid="test-form"
        />,
      );

      const formRoot = screen.getByTestId('test-form');
      const rootStyle = formRoot.querySelector('form')?.style;
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-min-width')).toBe('200px');
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-max-width')).toBe('400px');
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-label-width')).toBe('100px');
    });

    it('injects inline variables directly when string dimension props are provided', () => {
      render(
        <SearchForm
          fieldMinWidth="20rem"
          fieldMaxWidth="100%"
          labelWidth="8em"
          fields={[{ type: 'text', name: 'keyword', label: '关键字' }]}
          dataTestid="test-form"
        />,
      );

      const formRoot = screen.getByTestId('test-form');
      const rootStyle = formRoot.querySelector('form')?.style;
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-min-width')).toBe('20rem');
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-field-max-width')).toBe('100%');
      expect(rootStyle?.getPropertyValue('--cvicse-search-form-label-width')).toBe('8em');
    });
  });

  describe('Adaptive REM & Multi-instance Isolation', () => {
    it('applies preset css variables via ProConfigProvider and isolates instances', () => {
      const CustomPreset = {
        '--cvicse-search-form-field-min-width': '20rem',
        '--cvicse-search-form-row-gap': '3rem',
      };

      const { container } = render(
        <ProConfigProvider cssVariables={CustomPreset}>
          <SearchForm
            dataTestid="preset-form"
            fields={[{ type: 'text', name: 'presetField', label: 'Preset Field' }]}
          />
          <SearchForm
            dataTestid="inline-form"
            fieldMinWidth="400px"
            fields={[{ type: 'text', name: 'inlineField', label: 'Inline Field' }]}
          />
        </ProConfigProvider>,
      );

      // 验证 Provider 预设变量通过全局 style 标签注入。
      const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
      expect(themeStyle?.textContent).toContain('--cvicse-search-form-field-min-width: 20rem;');
      expect(themeStyle?.textContent).toContain('--cvicse-search-form-row-gap: 3rem;');

      // 验证内联的实例配置可以在自身范围内覆盖，不受 preset 或者其他实例影响
      const inlineForm = screen.getByTestId('inline-form');
      const inlineStyle = inlineForm.querySelector('form')?.style;
      expect(inlineStyle?.getPropertyValue('--cvicse-search-form-field-min-width')).toBe('400px');

      const presetForm = screen.getByTestId('preset-form');
      const presetStyle = presetForm.querySelector('form')?.style;
      expect(presetStyle?.getPropertyValue('--cvicse-search-form-field-min-width')).toBe('');
    });

    it('uses CSS variables for SearchForm-owned layout and scoped native controls', () => {
      render(
        <SearchForm
          fields={[
            { type: 'text', name: 'keyword', label: '关键字' },
            {
              type: 'date',
              name: 'createdAt',
              label: '创建时间',
            },
          ]}
        />,
      );

      const styleText = Array.from(document.querySelectorAll('style'))
        .map((styleElement) => styleElement.textContent ?? '')
        .join('\n');

      expect(styleText).toContain('var(--cvicse-search-form-row-gap');
      expect(styleText).toContain('var(--cvicse-search-form-column-gap');
      expect(styleText).toContain('var(--cvicse-pro-select-height-md');
      expect(styleText).toContain('var(--cvicse-pro-select-padding-inline');
      expect(styleText).toContain('var(--cvicse-picker-panel-font-size');
    });
  });

  it('respects field.disabled without dependencies', () => {
    render(
      <SearchForm
        fields={[
          { type: 'text', name: 'enabledField', label: 'Enabled Field' },
          { type: 'text', name: 'disabledField', label: 'Disabled Field', disabled: true },
        ]}
      />,
    );
    expect(screen.getByLabelText('Enabled Field')).not.toBeDisabled();
    expect(screen.getByLabelText('Disabled Field')).toBeDisabled();
  });

  describe('dependencies', () => {
    it('updates optionsMap based on source value', async () => {
      render(
        <SearchForm
          dependencies={[
            {
              source: 'category',
              target: 'item',
              optionsMap: {
                fruit: [{ label: 'Apple', value: 'apple' }],
                meat: [{ label: 'Beef', value: 'beef' }],
              },
            },
          ]}
          fields={[
            {
              type: 'select',
              name: 'category',
              label: 'Category',
              options: [
                { label: 'Fruit', value: 'fruit' },
                { label: 'Meat', value: 'meat' },
              ],
            },
            {
              type: 'select',
              name: 'item',
              label: 'Item',
            },
          ]}
        />,
      );

      // Select 'fruit'
      fireEvent.mouseDown(
        screen.getByTestId('search-form-category-select').querySelector('.ant-select-selector')!,
      );
      fireEvent.click(screen.getByText('Fruit'));

      // Open 'item' dropdown
      fireEvent.mouseDown(
        screen.getByTestId('search-form-item-select').querySelector('.ant-select-selector')!,
      );
      await waitFor(() => {
        expect(screen.getByText('Apple')).toBeInTheDocument();
        expect(screen.queryByText('Beef')).not.toBeInTheDocument();
      });

      // Select 'meat'
      fireEvent.mouseDown(
        screen.getByTestId('search-form-category-select').querySelector('.ant-select-selector')!,
      );
      fireEvent.click(screen.getByText('Meat'));

      // Open 'item' dropdown again
      fireEvent.mouseDown(
        screen.getByTestId('search-form-item-select').querySelector('.ant-select-selector')!,
      );
      await waitFor(() => {
        expect(screen.queryByText('Apple')).not.toBeInTheDocument();
        expect(screen.getByText('Beef')).toBeInTheDocument();
      });
    });

    it('retains value of dynamically hidden field in submit payload using HiddenFieldCarrier', async () => {
      const onSearch = vi.fn();
      render(
        <SearchForm
          onSearch={onSearch}
          initialValues={{ advancedMode: 'false', secretToken: '12345' }}
          dependencies={[
            {
              source: 'advancedMode',
              target: 'secretToken',
              hidden: {
                false: true,
                true: false,
              },
            },
          ]}
          fields={[
            {
              type: 'select',
              name: 'advancedMode',
              label: 'Mode',
              options: [
                { label: 'Normal', value: 'false' },
                { label: 'Advanced', value: 'true' },
              ],
            },
            {
              type: 'text',
              name: 'secretToken',
              label: 'Token',
            },
          ]}
        />,
      );

      // Initially false, so 'secretToken' is visually hidden
      expect(screen.queryByTestId('search-form-secretToken-input')).not.toBeInTheDocument();

      fireEvent.click(screen.getByTestId('search-form-submit--button'));
      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith(
          expect.objectContaining({ advancedMode: 'false', secretToken: '12345' }),
          expect.anything(),
        );
      });

      // Switch to true
      fireEvent.mouseDown(
        screen
          .getByTestId('search-form-advancedMode-select')
          .querySelector('.ant-select-selector')!,
      );
      fireEvent.click(screen.getByText('Advanced'));

      await waitFor(() => {
        expect(screen.getByTestId('search-form-secretToken-input')).toBeInTheDocument();
        expect(screen.getByTestId('search-form-secretToken-input')).toHaveValue('12345');
      });
    });

    it('resets target field when resetOnSourceChange is true and source changes', async () => {
      render(
        <SearchForm
          initialValues={{ category: 'fruit', item: 'apple' }}
          dependencies={[
            {
              source: 'category',
              target: 'item',
              resetOnSourceChange: true,
            },
          ]}
          fields={[
            {
              type: 'select',
              name: 'category',
              label: 'Category',
              options: [
                { label: 'Fruit', value: 'fruit' },
                { label: 'Meat', value: 'meat' },
              ],
            },
            {
              type: 'text',
              name: 'item',
              label: 'Item',
            },
          ]}
        />,
      );

      expect(screen.getByTestId('search-form-item-input')).toHaveValue('apple');

      // Change category
      fireEvent.mouseDown(
        screen.getByTestId('search-form-category-select').querySelector('.ant-select-selector')!,
      );
      fireEvent.click(screen.getByText('Meat'));

      // Target should be reset
      await waitFor(() => {
        expect(screen.getByTestId('search-form-item-input')).toHaveValue('');
      });
    });

    it('does not reset target if both source and target are imperatively updated simultaneously', async () => {
      const ref = React.createRef<SearchFormRef>();
      render(
        <SearchForm
          ref={ref}
          initialValues={{ category: 'fruit', item: 'apple' }}
          dependencies={[
            {
              source: 'category',
              target: 'item',
              resetOnSourceChange: true,
            },
          ]}
          fields={[
            { type: 'text', name: 'category', label: 'Category' },
            { type: 'text', name: 'item', label: 'Item' },
          ]}
        />,
      );

      expect(screen.getByTestId('search-form-item-input')).toHaveValue('apple');

      // Imperative simultaneous update
      ref.current?.form.setFieldsValue({
        category: 'meat',
        item: 'beef',
      });

      // Target should hold the new value, NOT get wiped out by the dependency interceptor
      await waitFor(() => {
        expect(screen.getByTestId('search-form-category-input')).toHaveValue('meat');
        expect(screen.getByTestId('search-form-item-input')).toHaveValue('beef');
      });
    });

    it('clears dependency target when source is imperatively updated via ref.setValues', async () => {
      const ref = React.createRef<SearchFormRef>();
      render(
        <SearchForm
          ref={ref}
          initialValues={{ category: 'fruit', item: 'apple' }}
          dependencies={[
            {
              source: 'category',
              target: 'item',
              resetOnSourceChange: true,
            },
          ]}
          fields={[
            { type: 'text', name: 'category', label: 'Category' },
            { type: 'text', name: 'item', label: 'Item' },
          ]}
        />,
      );

      expect(screen.getByTestId('search-form-item-input')).toHaveValue('apple');

      // Imperative single source update
      ref.current?.setValues({
        category: 'meat',
      });

      // Target should be wiped out by the dependency interceptor
      await waitFor(() => {
        expect(screen.getByTestId('search-form-category-input')).toHaveValue('meat');
        expect(screen.getByTestId('search-form-item-input')).toHaveValue('');
      });
    });
  });
});
