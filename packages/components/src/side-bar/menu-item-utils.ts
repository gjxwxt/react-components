import type { MenuProps } from 'antd';

export const DEFAULT_SUBMENU_POPUP_OFFSET: [number, number] = [8, 0];

export const mapPopupMenuItems = (
  items: NonNullable<MenuProps['items']>,
  popupClassName: string,
  popupOffset: [number, number],
): NonNullable<MenuProps['items']> =>
  items.map((item) => {
    if (
      !item ||
      item.type === 'divider' ||
      item.type === 'group' ||
      !('children' in item) ||
      !item.children
    ) {
      return item;
    }

    return {
      ...item,
      popupClassName: item.popupClassName ?? popupClassName,
      popupOffset: item.popupOffset ?? popupOffset,
      children: mapPopupMenuItems(item.children, popupClassName, popupOffset),
    };
  });
