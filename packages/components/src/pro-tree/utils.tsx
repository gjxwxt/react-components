import React from 'react';
import type { DataNode } from 'antd/es/tree';

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * 本地搜索：递归过滤树节点并提取匹配的祖先 Key
 */
export function searchTree(
  treeData: DataNode[],
  keyword: string,
): { filteredData: DataNode[]; expandedKeys: React.Key[] } {
  if (!keyword) return { filteredData: treeData, expandedKeys: [] };

  const lowerKeyword = keyword.toLowerCase();
  const expandedKeySet = new Set<React.Key>();

  function traverse(nodes: DataNode[]): DataNode[] {
    const result: DataNode[] = [];

    for (const node of nodes) {
      const isStringTitle = typeof node.title === 'string' || typeof node.title === 'number';
      const nodeTitle = isStringTitle ? String(node.title).toLowerCase() : '';
      const isMatch = isStringTitle && nodeTitle.includes(lowerKeyword);

      if (isMatch) {
        result.push(node);
        getAllParentKeys([node]).forEach((key) => expandedKeySet.add(key));
        continue;
      }

      // 递归搜索子节点
      const filteredChildren = node.children ? traverse(node.children) : [];
      const hasMatchingChild = filteredChildren.length > 0;

      if (hasMatchingChild) {
        // 如果当前节点命中，或者是命中的子节点的祖先，则保留
        result.push({
          ...node,
          children: filteredChildren.length > 0 ? filteredChildren : undefined,
        });

        // 如果是因为子节点命中被保留，说明当前节点是祖先，应当展开
        if (hasMatchingChild) {
          expandedKeySet.add(node.key);
        }
      }
    }

    return result;
  }

  const filteredData = traverse(treeData);
  return { filteredData, expandedKeys: Array.from(expandedKeySet) };
}

/**
 * 获取树中的所有非叶子节点 Key（用于全展开）
 */
export function getAllParentKeys(treeData: DataNode[]): React.Key[] {
  const keys: React.Key[] = [];
  function traverse(nodes: DataNode[]) {
    for (const node of nodes) {
      if (node.children && node.children.length > 0) {
        keys.push(node.key);
        traverse(node.children);
      }
    }
  }
  traverse(treeData);
  return keys;
}

export function getExpandKeysByLevel(treeData: DataNode[], level: number): React.Key[] {
  const normalizedLevel = Math.max(0, Math.floor(level));
  if (normalizedLevel <= 0) {
    return [];
  }

  const keys: React.Key[] = [];

  function traverse(nodes: DataNode[], currentLevel: number) {
    for (const node of nodes) {
      if (node.children && node.children.length > 0 && currentLevel <= normalizedLevel) {
        keys.push(node.key);
        if (currentLevel < normalizedLevel) {
          traverse(node.children, currentLevel + 1);
        }
      }
    }
  }

  traverse(treeData, 1);
  return keys;
}

/**
 * 安全高亮字符串中的关键字片段
 * 返回 ReactNode 数组，供直接渲染，避免 dangerouslySetInnerHTML
 */
export function highlightKeyword(
  text: string,
  keyword: string,
  highlightClassName: string,
): React.ReactNode[] {
  if (!keyword) return [text];

  const escapedKeyword = escapeRegExp(keyword);
  const regex = new RegExp(`(${escapedKeyword})`, 'gi');
  const parts = text.split(regex);

  // parts 形如：['Hello ', 'WORLD', ' foo']，其中命中部分大小写可能与 keyword 不一致，但内容匹配
  return parts.map((part, index) => {
    if (part.toLowerCase() === keyword.toLowerCase()) {
      return (
        <mark key={index} className={highlightClassName}>
          {part}
        </mark>
      );
    }
    return part; // 空白片段或未命中片段原样返回
  });
}
