export const SCROLL_TYPES = {
  INTERVAL: 'interval',
  REQUEST_ANIMATION_FRAME: 'requestAnimationFrame',
};

export function customScrollControl(
  scrollElement: HTMLElement,
  options?: {
    type?: string;
    scrollStep?: number;
    intervalDuration?: number;
    scrollSpeed?: number;
    isScrollPaused?: { value: boolean };
    scrollPosition?: { value: number };
  },
) {
  if (!scrollElement) {
    throw new Error('scrollElement is required');
  }

  const {
    type = SCROLL_TYPES.INTERVAL,
    scrollStep = 1,
    intervalDuration = 50,
    scrollSpeed = 1,
    isScrollPaused = { value: false },
    scrollPosition,
  } = options || {};

  let scrollTimer: number | ReturnType<typeof setTimeout> | null = null;

  const doScroll = () => {
    if (!isScrollPaused.value) {
      if (scrollPosition !== undefined) {
        if (scrollElement.scrollHeight > scrollElement.clientHeight) {
          scrollPosition.value -= scrollSpeed;
          if (Math.abs(scrollPosition.value) >= scrollElement.scrollHeight) {
            scrollPosition.value = 0;
          }
        }
      } else if (scrollElement.scrollHeight > scrollElement.clientHeight) {
        if (scrollElement.scrollTop >= scrollElement.scrollHeight - scrollElement.clientHeight) {
          scrollElement.scrollTop = 0;
        } else {
          scrollElement.scrollTop += scrollStep;
        }
      }
    }

    scrollTimer =
      type === SCROLL_TYPES.REQUEST_ANIMATION_FRAME
        ? requestAnimationFrame(doScroll)
        : setTimeout(doScroll, intervalDuration);
  };

  const startScrolling = () => {
    scrollTimer =
      type === SCROLL_TYPES.REQUEST_ANIMATION_FRAME
        ? requestAnimationFrame(doScroll)
        : setTimeout(doScroll, intervalDuration);
  };

  startScrolling();

  const stopScrolling = () => {
    if (scrollTimer) {
      if (type === SCROLL_TYPES.REQUEST_ANIMATION_FRAME) {
        cancelAnimationFrame(scrollTimer as number);
      } else {
        clearTimeout(scrollTimer as ReturnType<typeof setTimeout>);
      }
      scrollTimer = null;
    }
  };

  scrollElement.addEventListener('mouseenter', () => {
    isScrollPaused.value = true;
  });

  scrollElement.addEventListener('mouseleave', () => {
    isScrollPaused.value = false;
  });

  return { stopScrolling };
}
