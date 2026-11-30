import { useEffect } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, ScrollTrigger } from '../animations/gsapConfig';

interface SmoothScrollProps {
  disabled: boolean;
}

export default function SmoothScroll({ disabled }: SmoothScrollProps) {
  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;

    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const onStop = () => lenis.stop();
    const onStart = () => lenis.start();

    window.addEventListener('lenis:stop', onStop);
    window.addEventListener('lenis:start', onStart);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('lenis:stop', onStop);
      window.removeEventListener('lenis:start', onStart);
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [disabled]);

  return null;
}
