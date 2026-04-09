import React from 'react';
import { message, Popover } from 'antd';

import './icon-gallery.css';

export interface IconItem {
  name: string;
  src: string;
  snippet: string;
  fontClass?: string;
  rawSvg?: string;
}

export interface IconGalleryProps {
  items: IconItem[];
}

const LazyPreview: React.FC<{ item: IconItem }> = ({ item }) => {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = hostRef.current;
    if (!node || visible) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={hostRef} className="icon-gallery-preview">
      {visible ? (
        item.fontClass ? (
          <i className={`c-iconfont ${item.fontClass}`} />
        ) : item.rawSvg ? (
          <div
            className="icon-gallery-inline-svg"
            dangerouslySetInnerHTML={{ __html: item.rawSvg }}
          />
        ) : (
          <img src={item.src} alt={item.name} loading="lazy" decoding="async" />
        )
      ) : (
        <div className="icon-gallery-preview-skeleton" aria-hidden="true" />
      )}
    </div>
  );
};

const IconPreviewPanel: React.FC<{ item: IconItem }> = ({ item }) => {
  return (
    <div className="icon-gallery-panel">
      <div className="icon-gallery-panel-preview">
        {item.fontClass ? (
          <i className={`c-iconfont ${item.fontClass}`} />
        ) : item.rawSvg ? (
          <div
            className="icon-gallery-panel-inline-svg"
            dangerouslySetInnerHTML={{ __html: item.rawSvg }}
          />
        ) : (
          <img src={item.src} alt={item.name} />
        )}
      </div>
      <div className="icon-gallery-panel-name">{item.name}</div>
    </div>
  );
};

export const IconGallery: React.FC<IconGalleryProps> = ({ items }) => {
  const [keyword, setKeyword] = React.useState('');
  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredItems = React.useMemo(
    () =>
      normalizedKeyword
        ? items.filter((item) => item.name.toLowerCase().includes(normalizedKeyword))
        : items,
    [items, normalizedKeyword],
  );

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
      <input
        className="icon-gallery-search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="搜索图标名称（如：ump、cloud、security）"
        aria-label="搜索图标名称"
      />
      <div className="icon-gallery-tip">点击卡片可复制示例代码</div>
      <div className="icon-gallery-grid">
        {filteredItems.map((item) => (
          <Popover
            key={`${item.name}-${item.src}-${item.fontClass ?? ''}`}
            content={<IconPreviewPanel item={item} />}
            placement="top"
            overlayClassName="icon-gallery-popover"
            trigger="hover"
            mouseLeaveDelay={0}
          >
            <div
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
              <LazyPreview item={item} />
              <div className="icon-gallery-name">{item.name}</div>
            </div>
          </Popover>
        ))}
      </div>
      {filteredItems.length === 0 ? <div className="icon-gallery-empty">未找到匹配图标</div> : null}
    </div>
  );
};
