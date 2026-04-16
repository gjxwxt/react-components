import {
  illustrationItems,
  middlewareBusinessItems,
  projectInnerItems,
} from './icon-resource-data';
import type { IconItem } from './IconGallery';

export interface ResourceGroup {
  id: string;
  title: string;
  description: string;
  items: IconItem[];
}

const toIconItems = (
  items: Array<{ name: string; src: string; snippet: string; fontClass?: string; rawSvg?: string }>,
): IconItem[] =>
  items.map((item) => ({
    name: item.name,
    src: item.src,
    snippet: item.snippet,
    fontClass: item.fontClass,
    rawSvg: item.rawSvg,
  }));

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'illustrations',
    title: '插画库',
    description: '插画资源复制 SVG 源码字符串，展示与复制均对齐 Vue 规则。',
    items: toIconItems(illustrationItems),
  },
  {
    id: 'middleware-business',
    title: '中间件业务图标库',
    description:
      '图标来源于 @cvicse/react-style-base 字体图标，复制 <i class="c-iconfont icon-xxx"></i> 用法。',
    items: toIconItems(middlewareBusinessItems),
  },
  {
    id: 'project-inner',
    title: '项目内图标',
    description: '项目内资源统一复制地址，业务方直接使用 img URL。',
    items: toIconItems(projectInnerItems),
  },
];
