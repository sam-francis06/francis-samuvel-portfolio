import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MOTION_EASE } from '../animations/motionConfig';
import {
  advanceTypewriter,
  createInitialTypewriterState,
  DEFAULT_TYPEWRITER_CONFIG,
  getNextStepDelay,
  getVisibleText,
  type TypewriterState,
} from '../utils/typewriter';
import FloatingSocialStrip from './FloatingSocialStrip';
import { IMAGES } from '../config/images';

interface HeroProps {
  reducedMotion: boolean;
}

const HERO_BACKGROUND_IMAGE = IMAGES.hero.background;

const PROFESSIONAL_ROLES = [
  'Security Researcher',
  'Full-Stack Developer',
  'Ethical Hacker',
  'SOC Analyst',
] as const;

export default function Hero({ reducedMotion }: HeroProps) {
  const [typewriter, setTypewriter] = useState<TypewriterState>(() =>
    createInitialTypewriterState(),
  );

  useEffect(() => {
    if (reducedMotion) return;

    const delay = getNextStepDelay(typewriter, DEFAULT_TYPEWRITER_CONFIG);
    const timer = window.setTimeout(() => {
      setTypewriter((prev) => advanceTypewriter(PROFESSIONAL_ROLES, prev));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typewriter, reducedMotion]);

  const activeRoleText = reducedMotion
    ? PROFESSIONAL_ROLES[0]
    : getVisibleText(PROFESSIONAL_ROLES, typewriter);
  const isCaretBlinking = reducedMotion || typewriter.phase === 'pausing' || typewriter.phase === 'advancing';

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col bg-[#000000] p-2.5 sm:p-3.5 lg:p-4"
    >
      {/* Rounded Full-Bleed Cinematic Viewport Frame with Subtle Silver Glass Bezel */}
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-[22px] bg-[#0D0C0C] ring-1 ring-[#A09B99]/26 shadow-[inset_0_1px_0_rgba(214,209,206,0.24),0_32px_84px_-24px_rgba(0,0,0,0.96)] sm:rounded-[28px] lg:rounded-[34px]">
        {/* Full-Bleed Cinematic Background Image */}
        <motion.img
          src={HERO_BACKGROUND_IMAGE}
          alt="Cinematic floating cliff island above sunlit clouds with a developer working on a laptop at golden hour"
          initial={reducedMotion ? false : { scale: 1.045, opacity: 0.92 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.15, ease: MOTION_EASE }}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_40%] select-none sm:object-[50%_42%]"
        />

        {/* Very Subtle Analog Cinema Film Grain */}
        <div
          aria-hidden="true"
          className="hero-film-grain pointer-events-none absolute inset-0 z-10 opacity-[0.065] mix-blend-overlay"
        />

        {/* Multi-Layered Cinema Vignette: Soft Peripheral Framing + Gentle Lower Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `
              radial-gradient(ellipse 84% 76% at 50% 44%, transparent 52%, rgba(0, 0, 0, 0.56) 100%),
              radial-gradient(ellipse 46% 38% at 86% 86%, rgba(0, 0, 0, 0.38) 0%, rgba(13, 12, 12, 0.16) 58%, transparent 100%),
              linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0) 26%, rgba(13,12,12,0.16) 62%, rgba(0,0,0,0.88) 100%)
            `,
          }}
        />

        {/* Subtle Inner Architectural Sterling Silver Glass Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] border border-[#D6D1CE]/[0.09] shadow-[inset_0_1px_0_rgba(236,232,229,0.22)]"
        />

        {/* Hero-Only Frosted Smoked-Glass Floating Vertical Social Strip */}
        <FloatingSocialStrip reducedMotion={reducedMotion} />

        {/* Bottom Editorial Composition: Oversized Silver Wordmark Left + Introduction & CTA Right */}
        <div className="pointer-events-none relative z-20 flex w-full flex-col justify-end gap-5 px-4 pb-5 pt-28 sm:gap-7 sm:px-8 sm:pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-12 lg:pb-11">
          {/* Bottom-Left Oversized Monumental Editorial Wordmark */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: MOTION_EASE }}
            className="pointer-events-auto relative flex items-start select-none"
          >
            <h1 className="bg-gradient-to-b from-[#F0ECE9]/96 via-[#C4BFBC]/92 to-[#A09B99]/82 bg-clip-text font-display text-[clamp(3.75rem,15.2vw,13.6rem)] font-bold leading-[0.80] tracking-[-0.052em] text-transparent drop-shadow-[0_16px_40px_rgba(0,0,0,0.72)]">
              Francis
            </h1>
            <motion.span
              aria-hidden="true"
              whileHover={reducedMotion ? undefined : { rotate: 90, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="ml-1 mt-[0.04em] inline-flex cursor-default text-[#BEB8B5]/90 transition-colors duration-300 hover:text-[#F0ECE9] sm:ml-2"
            >
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="h-[clamp(1.45rem,3.3vw,2.9rem)] w-[clamp(1.45rem,3.3vw,2.9rem)]"
              >
                <path
                  d="M18 3V33M5.01 10.5L30.99 25.5M30.99 10.5L5.01 25.5"
                  stroke="currentColor"
                  strokeWidth="3.1"
                  strokeLinecap="square"
                />
              </svg>
            </motion.span>
          </motion.div>

          {/* Bottom-Right Introduction & CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: MOTION_EASE }}
            data-testid="hero-intro-panel"
            className="pointer-events-auto relative flex w-full max-w-[360px] flex-col items-start lg:mb-2 lg:max-w-[385px]"
          >
            {/* Cycling Typewriter Professional Title Sub-Headline */}
            <div
              data-testid="hero-role-typewriter"
              aria-label={`Professional roles: ${PROFESSIONAL_ROLES.join(', ')}`}
              className="mb-2.5 flex min-h-[1.65rem] items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="h-px w-5 shrink-0 bg-gradient-to-r from-[#766F69] to-[#D6D1CE]"
              />
              <span className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#F0ECE9] drop-shadow-[0_2px_10px_rgba(0,0,0,0.92)] sm:text-[13px]">
                <span aria-hidden="true">{activeRoleText}</span>
                <span
                  aria-hidden="true"
                  className={`ml-0.5 inline-block h-[1.05em] w-[2px] align-[-0.14em] bg-[#D6D1CE] ${isCaretBlinking ? 'typewriter-caret' : 'opacity-100'
                    }`}
                />
              </span>
              <span className="sr-only">
                {PROFESSIONAL_ROLES.join(' / ')}
              </span>
            </div>

            <p className="text-[13.5px] font-normal leading-[1.62] tracking-[-0.006em] text-[#EAE6E3] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-[14.5px]">
              Francis Samuvel is a B.Tech IT cybersecurity practitioner building security tools,
              investigating SOC alerts, and testing web apps — driven not by noise, but by
              curiosity and secure engineering.
            </p>

            <motion.button
              type="button"
              onClick={scrollToProjects}
              whileHover={reducedMotion ? undefined : { y: -1.5 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="group relative mt-5 inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#F0ECE9]/40 bg-gradient-to-r from-[#D6D1CE] via-[#BCB6B3] to-[#A09B99] py-1.5 pl-6 pr-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-[#000000] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.86),inset_0_1px_0_rgba(255,255,255,0.5)] transition-[border-color,box-shadow,background] duration-300 hover:border-[#FFFFFF]/65 hover:from-[#EAE6E3] hover:via-[#D2CDCA] hover:to-[#B8B2AF] hover:shadow-[0_18px_42px_-10px_rgba(160,155,153,0.48)] sm:mt-6"
            >
              {/* Subtle Silver Sheen Sweep on Hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]"
              />
              <span className="relative z-10">Explore work</span>
              <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A09B99]/30 bg-[#000000] text-[#D6D1CE] transition-all duration-300 group-hover:scale-105 group-hover:border-[#D6D1CE]/50 group-hover:text-[#FFFFFF]">
                <ArrowRight
                  className="h-4 w-4 origin-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:rotate-45 group-active:rotate-45 group-focus-visible:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
