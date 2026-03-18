import '@testing-library/jest-dom/vitest';
import { afterAll } from 'vitest';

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
window.getComputedStyle = ((elt: Element) => nativeGetComputedStyle(elt)) as typeof window.getComputedStyle;

const originalConsoleError = console.error;

console.error = (...args: unknown[]) => {
  const message = args.map((item) => String(item)).join(' ');
  if (message.includes('state update on an unmounted component')) {
    return;
  }
  originalConsoleError(...args);
};

afterAll(() => {
  console.error = originalConsoleError;
});
