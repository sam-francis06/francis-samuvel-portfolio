import { useEffect } from 'react';

/**
 * Locks document.body scroll and temporarily pauses Lenis smooth scroll while a modal or overlay is active.
 * Restores original body styling and resumes Lenis when the modal unmounts or closes.
 */
export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked || typeof window === 'undefined') return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Stop Lenis smooth scroll if active
    window.dispatchEvent(new CustomEvent('lenis:stop'));
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;

      // Resume Lenis smooth scroll
      window.dispatchEvent(new CustomEvent('lenis:start'));
      lenis?.start();
    };
  }, [isLocked]);
}
