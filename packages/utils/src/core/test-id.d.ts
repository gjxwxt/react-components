export declare function createTestId(scope: string, name: string): string;
export declare function testIdGenerator(idPrefix?: string): (suffix?: string) => string;
export declare function addRoutePrefix(routeIdentity: string, idPrefix?: string): string;
export declare function useTestIdWithRoutePrefix(routeIdentity: string, idPrefix?: string): (suffix?: string) => string;
