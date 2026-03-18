export function getWindowHeight(): number {
  if (typeof window !== 'undefined' && window.innerHeight) {
    return window.innerHeight;
  }

  if (typeof document !== 'undefined' && document.body) {
    return document.body.offsetHeight;
  }

  return 0;
}

export function getWindowWidth(): number {
  let width = 0;
  if (typeof window !== 'undefined' && window.innerWidth) {
    width = window.innerWidth;
  } else if (typeof document !== 'undefined' && document.body) {
    width = document.body.offsetWidth;
  }
  return Math.min(width || 0, 768);
}

export function getOffsetTop(div: HTMLElement, container: HTMLElement = document.body): number {
  if (!div) return 0;

  let offset = 0;
  let element: HTMLElement | null = div;
  while (element && element !== container) {
    offset += element.offsetTop;
    element = element.offsetParent as HTMLElement;
  }

  return offset;
}

export function getOffsetLeft(div: HTMLElement, container: HTMLElement = document.body): number {
  if (!div) return 0;

  let offset = 0;
  let element: HTMLElement | null = div;
  while (element && element !== container) {
    offset += element.offsetLeft;
    element = element.offsetParent as HTMLElement;
  }

  return offset;
}

export function getScrollTop(node: HTMLElement = document.body): number {
  if (!node) return 0;
  if (node !== document.body) {
    return node.scrollTop;
  }
  return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
}

export function setScrollTop(value: number, node: HTMLElement = document.body): void {
  if (!node) return;

  const finalValue = node !== document.body ? value + (node.offsetTop || 0) : value;
  window.scrollTo({ top: finalValue, behavior: 'auto' });
}
