import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import * as components from '..';

describe('public exports', () => {
  it('exposes ProTreeSelect and no longer exposes TreeFilter', () => {
    expect(components).toHaveProperty('ProTreeSelect');
    expect(components).not.toHaveProperty('TreeFilter');
  });
});
