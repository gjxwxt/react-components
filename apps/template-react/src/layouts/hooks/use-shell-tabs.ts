import React from 'react';
import { readVisitedTabs, writeVisitedTabs } from '../../app/session';
import type { AppRouteDefinition } from '../../app/router';

const arePathsEqual = (left: string[], right: string[]) => {
  if (left.length !== right.length) {
    return false;
  }

  return left.every((value, index) => value === right[index]);
};

export const useShellTabs = (
  accessibleRoutes: AppRouteDefinition[],
  defaultTabPath: string,
  currentRoutePath?: string,
) => {
  const [visitedPaths, setVisitedPaths] = React.useState<string[]>(() => readVisitedTabs());

  const accessiblePathSet = React.useMemo(
    () => new Set(accessibleRoutes.map((route) => route.path)),
    [accessibleRoutes],
  );

  React.useEffect(() => {
    setVisitedPaths((currentPaths) => {
      const filteredPaths = currentPaths.filter((path) => accessiblePathSet.has(path));
      const normalizedPaths = defaultTabPath
        ? [defaultTabPath, ...filteredPaths.filter((path) => path !== defaultTabPath)]
        : filteredPaths;

      return arePathsEqual(currentPaths, normalizedPaths) ? currentPaths : normalizedPaths;
    });
  }, [accessiblePathSet, defaultTabPath]);

  React.useEffect(() => {
    if (!currentRoutePath) {
      return;
    }

    setVisitedPaths((currentPaths) => {
      const normalizedPaths = defaultTabPath
        ? [defaultTabPath, ...currentPaths.filter((path) => path !== defaultTabPath)]
        : currentPaths;

      if (normalizedPaths.includes(currentRoutePath)) {
        return normalizedPaths;
      }

      return [...normalizedPaths, currentRoutePath];
    });
  }, [currentRoutePath, defaultTabPath]);

  React.useEffect(() => {
    writeVisitedTabs(visitedPaths);
  }, [visitedPaths]);

  return {
    visitedPaths,
    setVisitedPaths,
  };
};
