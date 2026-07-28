export interface CoverageSlice {
  name: string;
  testTargets: string[];
  coverageIncludes: string[];
}

export declare function buildCoverageSlices(rootDir?: string): CoverageSlice[];

export declare function mergeLcovReports(reportPaths: string[]): string;
