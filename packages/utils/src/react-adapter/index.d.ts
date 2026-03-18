export interface ReactRouteLike {
    pathname?: string;
    routeName?: string;
}
export declare function resolveRouteIdentity(route: ReactRouteLike): string;
export declare function routeToPrefix(route: ReactRouteLike, idPrefix?: string): string;
export declare function createRouteScopedTestIdGenerator(route: ReactRouteLike, idPrefix?: string): (suffix?: string) => string;
