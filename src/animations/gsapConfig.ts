import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapRegistered(): void {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      ease: 'power3.out',
      duration: 0.75,
    });
    registered = true;
  }
}

export { gsap, ScrollTrigger };
