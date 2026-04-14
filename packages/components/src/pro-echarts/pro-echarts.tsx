import React from 'react';
import ReactECharts from 'echarts-for-react';
import type EChartsReact from 'echarts-for-react';
import type { EChartsOption, EChartsType } from 'echarts';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale.js';
import { ProEmpty } from '../pro-empty/index.js';
import { useStyles } from './style/index.js';

type BaseProps = React.ComponentProps<typeof ReactECharts>;

export interface ProEChartsRef {
  getInstance: () => EChartsType | null;
  resize: () => void;
}

export interface ProEChartsProps extends Omit<BaseProps, 'option' | 'data-testid'> {
  /** ECharts 图表配置项核心数据 */
  option: EChartsOption;
  /** 当 option 没有 series 数据时显示的自定义空状态节点 */
  empty?: React.ReactNode;
  /** 是否监听容器尺寸变化自动 resize（默认 true） */
  watchResize?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const hasDatasetSource = (option: EChartsOption): boolean => {
  const dataset = option?.dataset;
  if (!dataset) return false;

  const datasets = Array.isArray(dataset) ? dataset : [dataset];
  return datasets.some((item) => {
    const source = item?.source;
    if (Array.isArray(source)) {
      return source.length > 0;
    }
    return source !== undefined && source !== null;
  });
};

const hasConcreteSeriesData = (seriesItem: unknown): boolean => {
  if (!seriesItem || typeof seriesItem !== 'object') {
    return false;
  }

  const data = (seriesItem as { data?: unknown }).data;
  if (Array.isArray(data)) {
    return data.some((item) => {
      if (Array.isArray(item)) {
        return item.some((value) => value !== null && value !== undefined);
      }
      return item !== null && item !== undefined;
    });
  }

  return data !== undefined && data !== null;
};

const hasSeriesData = (option: EChartsOption): boolean => {
  const series = option?.series;
  if (!series) return hasDatasetSource(option);
  if (Array.isArray(series)) {
    return series.some(hasConcreteSeriesData) || hasDatasetSource(option);
  }
  return hasConcreteSeriesData(series) || hasDatasetSource(option);
};

const ProEChartsInner: React.ForwardRefRenderFunction<ProEChartsRef, ProEChartsProps> = (
  {
    option,
    className,
    style,
    empty,
    watchResize = true,
    dataTestid,
    ['data-testid']: explicitDataTestid,
    ...restProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('ProECharts');
  const echartsRef = React.useRef<EChartsReact | null>(null);
  const resizeTimerRef = React.useRef<number | null>(null);
  const scope = dataTestid ?? 'pro-echarts';
  const testId = explicitDataTestid ?? createTestId(scope, 'chart');
  const isEmpty = !hasSeriesData(option);
  const emptyImageStyle = React.useMemo<React.CSSProperties>(
    () => ({
      width: style?.width ?? 240,
      height: style?.height ?? 240,
    }),
    [style?.height, style?.width],
  );

  const resize = React.useCallback(() => {
    echartsRef.current?.getEchartsInstance()?.resize();
  }, []);

  React.useImperativeHandle(
    ref,
    () => ({
      getInstance: () => echartsRef.current?.getEchartsInstance() ?? null,
      resize,
    }),
    [resize],
  );

  React.useEffect(() => {
    if (!watchResize || isEmpty) return;

    // 依赖 isEmpty 的目的是在“空态 -> 有数据”切换后自动接管窗口 resize。
    // 该 effect 会随状态切换做一次解绑/重绑，属于预期行为：
    // React 在同一轮更新中会先执行 cleanup，再执行新的 effect，避免重复监听残留。
    const handleResize = () => {
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
      resizeTimerRef.current = window.setTimeout(() => {
        resize();
        resizeTimerRef.current = null;
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
    };
  }, [isEmpty, resize, watchResize]);

  if (isEmpty) {
    return (
      <div
        className={cx(styles.root, styles.emptyWrap, className)}
        data-testid={testId}
        style={{ height: 240, width: '100%', ...style }}
      >
        {empty ?? (
          <ProEmpty
            description={<span className={styles.emptyText}>{locale.emptyText}</span>}
            dataTestid={createTestId(scope, 'empty')}
            styles={{
              image: emptyImageStyle,
            }}
          />
        )}
      </div>
    );
  }

  return (
    <ReactECharts
      ref={echartsRef}
      className={cx(styles.root, className)}
      data-testid={testId}
      option={option}
      style={{ height: 240, width: '100%', ...style }}
      {...restProps}
    />
  );
};

export const ProECharts = React.forwardRef<ProEChartsRef, ProEChartsProps>(ProEChartsInner);

ProECharts.displayName = 'ProECharts';
