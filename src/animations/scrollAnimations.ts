import { ensureGsapRegistered, gsap } from './gsapConfig';

/**
 * Attaches subtle compositor-only GSAP ScrollTrigger reveals to elements with
 * [data-reveal="section"] inside a given container, cleaning up on unmount.
 */
export function initScrollReveals(
  container: HTMLElement | null,
  reducedMotion: boolean,
): () => void {
  if (!container || reducedMotion) return () => {};
  ensureGsapRegistered();

  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal="section"]');
    for (const el of targets) {
      gsap.fromTo(
        el,
        { opacity: 0.25, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      );
    }

    const line = container.querySelector<HTMLElement>('[data-timeline-progress]');
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: line.parentElement ?? line,
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: 0.4,
          },
        },
      );
    }
  }, container);

  return () => ctx.revert();
}
