export type TypewriterPhase = 'typing' | 'pausing' | 'deleting' | 'advancing';

export interface TypewriterState {
  phraseIndex: number;
  charIndex: number;
  phase: TypewriterPhase;
}

export interface TypewriterConfig {
  typingMs: number;
  deletingMs: number;
  pauseMs: number;
  nextWordDelayMs: number;
}

export const DEFAULT_TYPEWRITER_CONFIG: TypewriterConfig = {
  typingMs: 68,
  deletingMs: 36,
  pauseMs: 1850,
  nextWordDelayMs: 320,
};

export function createInitialTypewriterState(): TypewriterState {
  return {
    phraseIndex: 0,
    charIndex: 0,
    phase: 'typing',
  };
}

export function getVisibleText(
  phrases: readonly string[],
  state: TypewriterState,
): string {
  if (phrases.length === 0) return '';
  const safeIndex = ((state.phraseIndex % phrases.length) + phrases.length) % phrases.length;
  const currentPhrase = phrases[safeIndex];
  const clampedChars = Math.max(0, Math.min(state.charIndex, currentPhrase.length));
  return currentPhrase.slice(0, clampedChars);
}

export function getNextStepDelay(
  state: TypewriterState,
  config: TypewriterConfig = DEFAULT_TYPEWRITER_CONFIG,
): number {
  switch (state.phase) {
    case 'typing':
      return config.typingMs;
    case 'pausing':
      return config.pauseMs;
    case 'deleting':
      return config.deletingMs;
    case 'advancing':
      return config.nextWordDelayMs;
  }
}

export function advanceTypewriter(
  phrases: readonly string[],
  state: TypewriterState,
): TypewriterState {
  if (phrases.length === 0) {
    return createInitialTypewriterState();
  }

  const safeIndex = ((state.phraseIndex % phrases.length) + phrases.length) % phrases.length;
  const currentPhrase = phrases[safeIndex];

  switch (state.phase) {
    case 'typing': {
      const nextChar = state.charIndex + 1;
      if (nextChar >= currentPhrase.length) {
        return {
          phraseIndex: safeIndex,
          charIndex: currentPhrase.length,
          phase: 'pausing',
        };
      }
      return {
        phraseIndex: safeIndex,
        charIndex: nextChar,
        phase: 'typing',
      };
    }

    case 'pausing':
      return {
        phraseIndex: safeIndex,
        charIndex: currentPhrase.length,
        phase: 'deleting',
      };

    case 'deleting': {
      const nextChar = state.charIndex - 1;
      if (nextChar <= 0) {
        return {
          phraseIndex: safeIndex,
          charIndex: 0,
          phase: 'advancing',
        };
      }
      return {
        phraseIndex: safeIndex,
        charIndex: nextChar,
        phase: 'deleting',
      };
    }

    case 'advancing':
      return {
        phraseIndex: (safeIndex + 1) % phrases.length,
        charIndex: 0,
        phase: 'typing',
      };
  }
}
