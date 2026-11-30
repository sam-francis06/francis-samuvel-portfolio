import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceTypewriter,
  createInitialTypewriterState,
  DEFAULT_TYPEWRITER_CONFIG,
  getNextStepDelay,
  getVisibleText,
  type TypewriterState,
} from './typewriter';

const ROLES = ['Security Researcher', 'Full-Stack Developer', 'Ethical Hacker'] as const;

test('types through a role character by character then pauses', () => {
  let state = createInitialTypewriterState();
  assert.equal(getVisibleText(ROLES, state), '');
  assert.equal(state.phase, 'typing');

  for (let i = 1; i <= ROLES[0].length; i++) {
    state = advanceTypewriter(ROLES, state);
    assert.equal(getVisibleText(ROLES, state), ROLES[0].slice(0, i));
  }

  assert.equal(state.phase, 'pausing');
  assert.equal(getNextStepDelay(state, DEFAULT_TYPEWRITER_CONFIG), DEFAULT_TYPEWRITER_CONFIG.pauseMs);
});

test('pauses, deletes back to empty, advances, and wraps around roles', () => {
  let state: TypewriterState = {
    phraseIndex: 0,
    charIndex: ROLES[0].length,
    phase: 'pausing',
  };

  state = advanceTypewriter(ROLES, state);
  assert.equal(state.phase, 'deleting');

  for (let i = ROLES[0].length - 1; i >= 0; i--) {
    state = advanceTypewriter(ROLES, state);
    assert.equal(getVisibleText(ROLES, state), ROLES[0].slice(0, i));
  }

  assert.equal(state.phase, 'advancing');
  assert.equal(
    getNextStepDelay(state, DEFAULT_TYPEWRITER_CONFIG),
    DEFAULT_TYPEWRITER_CONFIG.nextWordDelayMs,
  );

  state = advanceTypewriter(ROLES, state);
  assert.equal(state.phraseIndex, 1);
  assert.equal(state.charIndex, 0);
  assert.equal(state.phase, 'typing');

  // Wrap around from last role back to index 0
  const wrapped = advanceTypewriter(ROLES, {
    phraseIndex: ROLES.length - 1,
    charIndex: 0,
    phase: 'advancing',
  });
  assert.equal(wrapped.phraseIndex, 0);
  assert.equal(wrapped.phase, 'typing');
});

test('handles empty phrase arrays gracefully', () => {
  const initial = createInitialTypewriterState();
  assert.equal(getVisibleText([], initial), '');
  assert.deepEqual(advanceTypewriter([], initial), initial);
});
