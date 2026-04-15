import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

const nativeGetComputedStyle = window.getComputedStyle.bind(window);
window.getComputedStyle = ((elt: Element) =>
  nativeGetComputedStyle(elt)) as typeof window.getComputedStyle;

const originalConsoleError = console.error;

console.error = (...args: unknown[]) => {
  const message = args.map((item) => String(item)).join(' ');
  // React16 + antd Menu/Dropdown in jsdom can emit known async unmount noise.
  // Keep this filter enabled for the entire test process to avoid post-afterAll leakage.
  if (message.includes('state update on an unmounted component')) {
    return;
  }
  originalConsoleError(...args);
};

afterEach(() => {
  // Ensure fake timers from one test never leak into the next test.
  vi.useRealTimers();
});
