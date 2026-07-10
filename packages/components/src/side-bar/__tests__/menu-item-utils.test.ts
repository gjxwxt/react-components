import type { MenuProps } from 'antd';
import { describe, expect, it } from 'vitest';

import { mapPopupMenuItems } from '../menu-item-utils';

const popupClassName = 'sidebar-popup-theme-test';
const popupOffset: [number, number] = [8, 0];

describe('mapPopupMenuItems', () => {
  it('attaches popup class and popup offset to submenu items recursively', () => {
    const items: NonNullable<MenuProps['items']> = [
      {
        key: 'workflow',
        label: '流程引擎',
        children: [
          { key: 'workflow-approval', label: '审批流程' },
          {
            key: 'workflow-setting',
            label: '流程配置',
            children: [{ key: 'workflow-setting-state', label: '状态机配置' }],
          },
        ],
      },
      { key: 'dashboard', label: '总览工作台' },
    ];

    const mapped = mapPopupMenuItems(items, popupClassName, popupOffset);
    const workflow = mapped[0] as Extract<
      NonNullable<MenuProps['items']>[number],
      { key: string; children?: NonNullable<MenuProps['items']> }
    >;
    const workflowSetting = workflow.children?.[1] as Extract<
      NonNullable<MenuProps['items']>[number],
      { key: string; children?: NonNullable<MenuProps['items']> }
    >;

    expect(workflow.popupClassName).toBe(popupClassName);
    expect(workflow.popupOffset).toEqual(popupOffset);
    expect(workflowSetting.popupClassName).toBe(popupClassName);
    expect(workflowSetting.popupOffset).toEqual(popupOffset);
  });

  it('keeps existing popupOffset on submenu items', () => {
    const items: NonNullable<MenuProps['items']> = [
      {
        key: 'workflow',
        label: '流程引擎',
        popupOffset: [12, 0],
        children: [{ key: 'workflow-approval', label: '审批流程' }],
      },
    ];

    const mapped = mapPopupMenuItems(items, popupClassName, popupOffset);
    const workflow = mapped[0] as Extract<
      NonNullable<MenuProps['items']>[number],
      { key: string; children?: NonNullable<MenuProps['items']> }
    >;

    expect(workflow.popupOffset).toEqual([12, 0]);
  });

  it('does not mutate the original menu items', () => {
    const items: NonNullable<MenuProps['items']> = [
      {
        key: 'workflow',
        label: '流程引擎',
        children: [{ key: 'workflow-approval', label: '审批流程' }],
      },
    ];

    mapPopupMenuItems(items, popupClassName, popupOffset);
    const workflow = items[0] as Extract<
      NonNullable<MenuProps['items']>[number],
      { key: string; children?: NonNullable<MenuProps['items']> }
    >;

    expect(workflow.popupClassName).toBeUndefined();
    expect(workflow.popupOffset).toBeUndefined();
  });
});
