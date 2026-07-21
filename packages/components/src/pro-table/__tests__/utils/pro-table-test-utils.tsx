/**
 * pro-table 测试工具函数
 * 统一封装列设置面板的打开/关闭/交互，消除全局 findAllByRole('checkbox') 和 getByText('列设置') 模式。
 */
import { fireEvent, screen, waitFor, within } from '@testing-library/react';

/**
 * 打开列设置面板，返回面板 HTMLElement。
 * 改用 testId 而非文本，locale 变动不影响测试。
 */
export async function openColumnSetting(): Promise<HTMLElement> {
  fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
  return screen.findByRole('group', { name: '列设置面板' });
}

/**
 * 关闭列设置面板（等待 panel 从 DOM 消失）。
 * 在每条打开过列设置的测试结尾调用，防止 overlay 的 pending state update 泄漏到下一条。
 * - 如果 panel 不在 DOM 中，直接 return。
 * - 点击 trigger 切换关闭，waitFor 等面板消失（不依赖 vitest globals）。
 */
export async function closeColumnSetting(): Promise<void> {
  // 如果面板已不在 DOM 中，直接返回
  if (!screen.queryByRole('group', { name: '列设置面板' })) return;

  // 点击 trigger 按钮切换关闭
  const trigger = screen.queryByTestId('pro-table-column-setting-trigger--button');
  if (trigger) {
    fireEvent.click(trigger);
  }

  // 等面板消失（最多 2 秒），不依赖 expect / vitest globals
  await waitFor(
    () => {
      if (screen.queryByRole('group', { name: '列设置面板' })) {
        throw new Error('列设置面板尚未关闭');
      }
    },
    { timeout: 2000 },
  );
}

/**
 * 在列设置面板内按列名找到对应的 checkbox。
 * 用 within(panel) 精确限定查找范围，不匹配行选择 checkbox。
 */
export async function getColumnCheckboxInPanel(
  panel: HTMLElement,
  name: string,
): Promise<HTMLElement> {
  return within(panel).findByRole('checkbox', { name });
}

/**
 * 打开列设置面板后，切换指定列名对应 checkbox 的状态，返回面板 HTMLElement。
 */
export async function toggleColumnByName(name: string): Promise<HTMLElement> {
  const panel = await openColumnSetting();
  fireEvent.click(within(panel).getByRole('checkbox', { name }));
  return panel;
}

/**
 * 获取列设置面板内所有 checkbox（仅列设置面板内部，不含行选择 checkbox）。
 */
export async function getColumnCheckboxesInPanel(panel: HTMLElement): Promise<HTMLElement[]> {
  return within(panel).findAllByRole('checkbox');
}

/**
 * 等待列设置面板内的某列 checkbox 变为指定 checked 状态。
 */
export async function waitForColumnChecked(
  panel: HTMLElement,
  name: string,
  checked: boolean,
): Promise<void> {
  await waitFor(() => {
    const checkbox = within(panel).getByRole('checkbox', { name }) as HTMLInputElement;
    if (checkbox.checked !== checked) {
      throw new Error(`Checkbox "${name}" expected to be ${checked ? 'checked' : 'unchecked'}`);
    }
  });
}
