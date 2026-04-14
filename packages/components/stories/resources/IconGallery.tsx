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

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const hashString = (value: string) => {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return (hash >>> 0).toString(36);
};

let svgScopeCounter = 0;

const useSvgScope = () => {
  const scopeRef = React.useRef<string | null>(null);
  if (!scopeRef.current) {
    svgScopeCounter += 1;
    scopeRef.current = `scope-${svgScopeCounter}`;
  }
  return scopeRef.current;
};

const scopeSvgIds = (rawSvg: string, scope: string) => {
  const idPattern = /\bid=(['"])([^'"]+)\1/g;
  const sourceIds = new Set<string>();
  let match: RegExpExecArray | null = idPattern.exec(rawSvg);

  while (match) {
    sourceIds.add(match[2]);
    match = idPattern.exec(rawSvg);
  }

  if (sourceIds.size === 0) {
    return rawSvg;
  }

  let nextSvg = rawSvg;
  const idMap = new Map<string, string>();
  const prefix = `svg-${hashString(scope)}`;
  let idIndex = 0;

  sourceIds.forEach((sourceId) => {
    idMap.set(sourceId, `${prefix}-${idIndex}`);
    idIndex += 1;
  });

  idMap.forEach((targetId, sourceId) => {
    const escapedSourceId = escapeRegExp(sourceId);
    const idAttrPattern = new RegExp(`\\bid=(["'])${escapedSourceId}\\1`, 'g');
    const urlRefPattern = new RegExp(`url\\(\\s*(["'])?#${escapedSourceId}\\1\\s*\\)`, 'g');
    const hrefPattern = new RegExp(`\\b(xlink:href|href)=(["'])#${escapedSourceId}\\2`, 'g');

    nextSvg = nextSvg.replace(idAttrPattern, `id="${targetId}"`);
    nextSvg = nextSvg.replace(urlRefPattern, `url(#${targetId})`);
    nextSvg = nextSvg.replace(hrefPattern, `$1="${`#${targetId}`}"`);
  });

  return nextSvg;
};

const LazyPreview: React.FC<{ item: IconItem }> = ({ item }) => {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);
  const instanceId = useSvgScope();
  const scopedRawSvg = React.useMemo(
    () =>
      item.rawSvg ? scopeSvgIds(item.rawSvg, `${instanceId}-${item.name}-${item.src}`) : undefined,
    [instanceId, item.name, item.rawSvg, item.src],
  );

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
        ) : scopedRawSvg ? (
          <div
            className="icon-gallery-inline-svg"
            dangerouslySetInnerHTML={{ __html: scopedRawSvg }}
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
  const instanceId = useSvgScope();
  const scopedRawSvg = React.useMemo(
    () =>
      item.rawSvg ? scopeSvgIds(item.rawSvg, `${instanceId}-${item.name}-${item.src}`) : undefined,
    [instanceId, item.name, item.rawSvg, item.src],
  );

  return (
    <div className="icon-gallery-panel">
      <div className="icon-gallery-panel-preview">
        {item.fontClass ? (
          <i className={`c-iconfont ${item.fontClass}`} />
        ) : scopedRawSvg ? (
          <div
            className="icon-gallery-panel-inline-svg"
            dangerouslySetInnerHTML={{ __html: scopedRawSvg }}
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
