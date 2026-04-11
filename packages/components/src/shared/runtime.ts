type StorageLike = {
  getItem?: (key: string) => string | null;
  setItem?: (key: string, value: string) => void;
};

type TimeoutHandle = number | ReturnType<typeof globalThis.setTimeout>;
type SetTimeoutLike = (callback: FrameRequestCallback, delay?: number) => TimeoutHandle;
type ClearTimeoutLike = (handle: TimeoutHandle) => void;

type WindowLike = {
  requestAnimationFrame?: (callback: FrameRequestCallback) => number;
  cancelAnimationFrame?: (handle: number) => void;
  setTimeout?: SetTimeoutLike;
  clearTimeout?: ClearTimeoutLike;
  getComputedStyle?: (element: Element) => CSSStyleDeclaration;
  localStorage?: StorageLike;
  ResizeObserver?: typeof ResizeObserver;
};

type DocumentElementLike = {
  requestFullscreen?: () => Promise<unknown> | void;
};

type DocumentLike = {
  body?: HTMLElement | null;
  documentElement?: DocumentElementLike | null;
  fullscreenElement?: Element | null;
  exitFullscreen?: () => Promise<unknown> | void;
  querySelector?: <T extends Element = Element>(selector: string) => T | null;
  addEventListener?: Document['addEventListener'];
  removeEventListener?: Document['removeEventListener'];
};

export type RuntimeEnvironment = {
  window?: WindowLike;
  document?: DocumentLike;
};

export type ScheduledFrameHandle = {
  id: number | TimeoutHandle;
  strategy: 'animation-frame' | 'timeout';
};

function resolveRuntimeEnvironment(env?: RuntimeEnvironment): RuntimeEnvironment {
  if (env) {
    return env;
  }

  return {
    window: typeof window !== 'undefined' ? (window as unknown as WindowLike) : undefined,
    document: typeof document !== 'undefined' ? document : undefined,
  };
}

export function safeGetStorageItem(key: string, env?: RuntimeEnvironment): string | null {
  const runtime = resolveRuntimeEnvironment(env);

  try {
    return runtime.window?.localStorage?.getItem?.(key) ?? null;
  } catch {
    return null;
  }
}

export function safeSetStorageItem(key: string, value: string, env?: RuntimeEnvironment): boolean {
  const runtime = resolveRuntimeEnvironment(env);

  try {
    runtime.window?.localStorage?.setItem?.(key, value);
    return Boolean(runtime.window?.localStorage?.setItem);
  } catch {
    return false;
  }
}

export function scheduleFrame(
  callback: FrameRequestCallback,
  env?: RuntimeEnvironment,
): ScheduledFrameHandle {
  const runtime = resolveRuntimeEnvironment(env);

  if (typeof runtime.window?.requestAnimationFrame === 'function') {
    return {
      id: runtime.window.requestAnimationFrame(callback),
      strategy: 'animation-frame',
    };
  }

  const setTimeoutFn = runtime.window?.setTimeout ?? globalThis.setTimeout;
  return {
    id: setTimeoutFn(callback, 16),
    strategy: 'timeout',
  };
}

export function cancelScheduledFrame(
  handle: ScheduledFrameHandle | null | undefined,
  env?: RuntimeEnvironment,
): void {
  if (!handle) {
    return;
  }

  const runtime = resolveRuntimeEnvironment(env);

  if (
    handle.strategy === 'animation-frame' &&
    typeof handle.id === 'number' &&
    typeof runtime.window?.cancelAnimationFrame === 'function'
  ) {
    runtime.window.cancelAnimationFrame(handle.id);
    return;
  }

  const clearTimeoutFn = (runtime.window?.clearTimeout ??
    globalThis.clearTimeout) as ClearTimeoutLike;
  clearTimeoutFn(handle.id as TimeoutHandle);
}

export function getComputedStyleSafe(
  element: Element,
  env?: RuntimeEnvironment,
): CSSStyleDeclaration | null {
  const runtime = resolveRuntimeEnvironment(env);
  const view = element.ownerDocument?.defaultView ?? runtime.window;

  if (typeof view?.getComputedStyle !== 'function') {
    return null;
  }

  try {
    return view.getComputedStyle(element);
  } catch {
    return null;
  }
}

export function getResizeObserverConstructor(
  env?: RuntimeEnvironment,
): typeof ResizeObserver | null {
  const runtime = resolveRuntimeEnvironment(env);
  return runtime.window?.ResizeObserver ?? null;
}

export function getRuntimeDocument(env?: RuntimeEnvironment): DocumentLike | undefined {
  return resolveRuntimeEnvironment(env).document;
}

export async function toggleFullscreenSafe(env?: RuntimeEnvironment): Promise<boolean> {
  const runtime = resolveRuntimeEnvironment(env);
  const runtimeDocument = runtime.document;
  const documentElement = runtimeDocument?.documentElement;

  if (!runtimeDocument || !documentElement) {
    return false;
  }

  try {
    if (!runtimeDocument.fullscreenElement) {
      if (typeof documentElement.requestFullscreen !== 'function') {
        return false;
      }

      await documentElement.requestFullscreen();
      return true;
    }

    if (typeof runtimeDocument.exitFullscreen === 'function') {
      await runtimeDocument.exitFullscreen();
      return true;
    }
  } catch {
    return false;
  }

  return false;
}
