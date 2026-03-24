import React from 'react';
import { message } from 'antd';
import * as IconAssets from '@cvicse/icons';

import './icon-gallery.css';

interface AntdIconItem {
  name: string;
  component: React.ElementType;
}

const iconItems: AntdIconItem[] = Object.entries(IconAssets)
  .filter(([name, value]) => /(Outlined|Filled|TwoTone)$/.test(name) && typeof value !== 'string')
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([name, value]) => ({ name, component: value as React.ElementType }));

const copySnippet = async (name: string) => {
  const code = `<${name} />`;
  try {
    await navigator.clipboard.writeText(code);
    message.success('代码已复制');
  } catch {
    message.error('复制失败，请手动复制');
  }
};

export const AntdBuiltInIconGallery: React.FC = () => {
  const [keyword, setKeyword] = React.useState('');
  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredItems = React.useMemo(
    () =>
      normalizedKeyword
        ? iconItems.filter((item) => item.name.toLowerCase().includes(normalizedKeyword))
        : iconItems,
    [normalizedKeyword],
  );

  return (
    <div className="icon-gallery-wrap">
      <input
        className="icon-gallery-search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="搜索 Ant Design 图标名称（如：Home、User）"
        aria-label="搜索 Ant Design 图标名称"
      />
      <div className="icon-gallery-tip">已收录 {iconItems.length} 个图标，点击卡片复制 {'<IconName />'} 示例代码</div>
      <div className="icon-gallery-grid">
        {filteredItems.map((item) => {
          const IconComponent = item.component;
          return (
            <div
              key={item.name}
              className="icon-gallery-card"
              role="button"
              tabIndex={0}
              onClick={() => {
                void copySnippet(item.name);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  void copySnippet(item.name);
                }
              }}
            >
              <div className="icon-gallery-preview">
                <IconComponent style={{ fontSize: 24 }} />
              </div>
              <div className="icon-gallery-name">{item.name}</div>
            </div>
          );
        })}
      </div>
      {filteredItems.length === 0 ? <div className="icon-gallery-empty">未找到匹配图标</div> : null}
    </div>
  );
};
