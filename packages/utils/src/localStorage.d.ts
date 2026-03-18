export declare function setLocalStorageItem(key: string, value: any, namespace?: string): boolean;
export declare function getLocalStorageItem(key: string, namespace?: string): any;
export declare function removeLocalStorageItem(key: string, namespace?: string): boolean;
export declare function clearLocalStorage(): boolean;
export declare function setLocalStorageItems(items: Record<string, any>, namespace?: string): boolean;
export declare function getAllLocalStorageItems(namespace?: string): Record<string, any>;
export declare function clearLocalStorageByNamespace(namespace: string): boolean;
