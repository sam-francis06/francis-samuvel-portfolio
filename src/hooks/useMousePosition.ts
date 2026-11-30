import { useEffect, useState } from 'react';

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMousePosition(enabled = true): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;
    let pending = false;

    const flush = () => {
      pending = false;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      setPosition({
        x: latestX,
        y: latestY,
        normalizedX: (latestX / w) * 2 - 1,
        normalizedY: -((latestY / h) * 2 - 1),
      });
    };

    const handleMove = (event: PointerEvent) => {
      latestX = event.clientX;
      latestY = event.clientY;
      if (!pending) {
        pending = true;
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  return position;
}
