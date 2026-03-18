import React from 'react';
import { message } from 'antd';

import './icon-gallery.css';

export interface IconItem {
  name: string;
  src: string;
  snippet: string;
}

export interface IconGalleryProps {
  items: IconItem[];
}

export const IconGallery: React.FC<IconGalleryProps> = ({ items }) => {
  const copySnippet = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      message.success('代码已复制');
    } catch {
      message.error('复制失败，请手动复制');
    }
  };

  return (
    <div className="icon-gallery-wrap">
      <div className="icon-gallery-tip">点击卡片可复制示例代码</div>
      <div className="icon-gallery-grid">
        {items.map((item) => (
          <div
            key={item.name}
            className="icon-gallery-card"
            role="button"
            tabIndex={0}
            onClick={() => {
              void copySnippet(item.snippet);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                void copySnippet(item.snippet);
              }
            }}
          >
            <div className="icon-gallery-preview">
              <img src={item.src} alt={item.name} />
            </div>
            <div className="icon-gallery-name">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
