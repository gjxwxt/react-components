interface CookieAttributes {
    path?: string;
    domain?: string;
    maxAge?: number;
    expires?: string | Date;
    secure?: boolean;
    [key: string]: string | number | boolean | Date | undefined;
}
export declare function getCookie(key?: string): string | Record<string, string>;
export declare function setCookie(key: string, value: string, attributes?: CookieAttributes): string;
export declare function removeCookie(key: string): void;
export {};
