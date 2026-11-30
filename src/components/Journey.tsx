import { Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { journeyEntries } from '../data/experience';
import { MOTION_EASE } from '../animations/motionConfig';
import SectionSignpost from './SectionSignpost';

export default function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-section-gradient relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-32 lg:pt-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionSignpost label="JOURNEY" className="mb-6 sm:mb-8 lg:mb-12" />

        {/* Compact Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#766F69]">
              05 / Experience
            </p>
            <h2
              id="journey-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#D6D1CE] sm:text-4xl lg:text-5xl"
            >
              Internships &amp; education
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#766F69]">
            Hands-on roles across enterprise IT, cybersecurity tooling, and IoT systems.
          </p>
        </div>

        {/* Floating Cards along Animated Timeline Spine */}
        <div className="relative pl-6 sm:pl-10">
          {/* Base rail + GSAP scroll-scrubbed progress rail */}
          <div
            className="pointer-events-none absolute bottom-4 left-2 top-4 w-px bg-[#232323] sm:left-3"
            aria-hidden="true"
          >
            <div
              data-timeline-progress
              className="h-full w-full origin-top bg-gradient-to-b from-[#A09B99] via-[#766F69] to-[#232323]"
              style={{ transform: 'scaleY(1)' }}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {journeyEntries.map((entry, idx) => {
              const isEducation = entry.id === 'btech-it';
              return (
                <motion.article
                  key={entry.id}
                  initial={false}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: MOTION_EASE }}
                  className="floating-card floating-card-hover relative flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isEducation
                            ? 'border-[#232323] bg-[#000000] text-[#A09B99]'
                            : 'border-[#766F69]/40 bg-[#232323]/75 text-[#D6D1CE]'
                        }`}
                      >
                        {isEducation ? (
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Briefcase className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <span className="rounded-full border border-[#232323] bg-[#000000]/80 px-3 py-1 font-mono text-[10px] text-[#766F69]">
                        {entry.timeframe}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#D6D1CE]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A09B99]">
                      {entry.organization}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[#766F69]">
                      {entry.highlights[0]}
                    </p>
                  </div>

                  {entry.domain && (
                    <div className="mt-5 flex items-center justify-between border-t border-[#232323] pt-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#766F69]">
                        {entry.index}
                      </span>
                      <span className="rounded-full border border-[#232323] bg-[#000000]/75 px-2.5 py-0.5 font-mono text-[10px] text-[#A09B99]">
                        {entry.domain}
                      </span>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
