export declare const SCROLL_TYPES: {
    INTERVAL: string;
    REQUEST_ANIMATION_FRAME: string;
};
export declare function customScrollControl(scrollElement: HTMLElement, options?: {
    type?: string;
    scrollStep?: number;
    intervalDuration?: number;
    scrollSpeed?: number;
    isScrollPaused?: {
        value: boolean;
    };
    scrollPosition?: {
        value: number;
    };
}): {
    stopScrolling: () => void;
};
