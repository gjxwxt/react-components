import { describe, expect, it } from 'vitest';

import { createTestId, testIdGenerator, addRoutePrefix, useTestIdWithRoutePrefix } from '../src';

describe('test-id helpers', () => {
  it('createTestId joins normalized scope and name with double dash', () => {
    expect(createTestId('Pro Form', 'Submit Button')).toBe('pro-form--submit-button');
  });

  it('testIdGenerator returns prefix-suffix pair', () => {
    const gen = testIdGenerator('order-list');
    expect(gen('submit')).toBe('order-list-submit');
  });

  it('addRoutePrefix adds normalized route identity before id prefix', () => {
    expect(addRoutePrefix('/system/user/list', 'submit')).toBe('system-user-list-submit');
  });

  it('useTestIdWithRoutePrefix returns a route-scoped generator', () => {
    const gen = useTestIdWithRoutePrefix('/asset/detail', 'toolbar');
    expect(gen('refresh')).toBe('asset-detail-toolbar-refresh');
  });
});
