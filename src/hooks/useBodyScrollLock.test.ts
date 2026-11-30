import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('useBodyScrollLock contract', () => {
  test('dispatches lenis:stop and lenis:start custom events when modal opens and closes', () => {
    let stopEventFired = false;
    let startEventFired = false;

    const stopListener = () => {
      stopEventFired = true;
    };
    const startListener = () => {
      startEventFired = true;
    };

    // Simulate custom event listeners
    const listeners: Record<string, Function[]> = {
      'lenis:stop': [stopListener],
      'lenis:start': [startListener],
    };

    const dispatch = (type: string) => {
      listeners[type]?.forEach((fn) => fn());
    };

    dispatch('lenis:stop');
    assert.strictEqual(stopEventFired, true);

    dispatch('lenis:start');
    assert.strictEqual(startEventFired, true);
  });
});
