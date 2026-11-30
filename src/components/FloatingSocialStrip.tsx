import { motion } from 'motion/react';
import { socialChannels } from '../data/socials';
import { MOTION_EASE } from '../animations/motionConfig';

interface FloatingSocialStripProps {
  reducedMotion: boolean;
}

const RAIL_IDS = ['linkedin', 'github', 'instagram'] as const;
type RailSocialId = (typeof RAIL_IDS)[number];
type RailChannel = { id: RailSocialId; label: string; href: string };

function SocialBrandIcon({ id }: { id: RailSocialId }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-[17px] w-[17px]"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );

    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-[18px] w-[18px]"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.588 2 12.253C2 16.784 4.865 20.625 8.838 21.981C9.338 22.075 9.521 21.758 9.521 21.488C9.521 21.245 9.512 20.602 9.508 19.749C6.726 20.369 6.139 18.374 6.139 18.374C5.684 17.189 5.028 16.874 5.028 16.874C4.121 16.238 5.097 16.251 5.097 16.251C6.101 16.323 6.629 17.308 6.629 17.308C7.521 18.875 8.97 18.422 9.541 18.159C9.631 17.497 9.889 17.046 10.175 16.79C7.954 16.531 5.62 15.652 5.62 11.724C5.62 10.605 6.009 9.69 6.649 8.974C6.546 8.715 6.203 7.673 6.747 6.262C6.747 6.262 7.586 5.987 9.497 7.313C10.295 7.086 11.15 6.972 12 6.968C12.85 6.972 13.705 7.086 14.505 7.313C16.414 5.987 17.251 6.262 17.251 6.262C17.797 7.673 17.454 8.715 17.351 8.974C17.993 9.69 18.38 10.605 18.38 11.724C18.38 15.662 16.042 16.528 13.813 16.781C14.172 17.099 14.492 17.724 14.492 18.681C14.492 20.052 14.48 21.158 14.48 21.488C14.48 21.761 14.66 22.081 15.168 21.98C19.138 20.621 22 16.783 22 12.253C22 6.588 17.523 2 12 2Z"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px]"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}

export default function FloatingSocialStrip({
  reducedMotion,
}: FloatingSocialStripProps) {
  const railChannels: RailChannel[] = RAIL_IDS.map((id): RailChannel | undefined => {
    if (id === 'instagram') {
      return {
        id,
        label: 'Instagram',
        href: 'https://www.instagram.com/sam.enfr/',
      };
    }

    const channel = socialChannels.find((entry) => entry.id === id);
    return channel?.href
      ? { id, label: channel.label, href: channel.href }
      : undefined;
  }).filter((channel): channel is RailChannel => Boolean(channel));

  return (
    <motion.aside
      data-testid="floating-social-strip"
      aria-label="Social media profiles"
      initial={reducedMotion ? false : { opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: MOTION_EASE }}
      className="pointer-events-none absolute right-3.5 top-[74px] z-20 flex flex-col items-center sm:right-5 sm:top-1/2 sm:-translate-y-1/2 lg:right-6"
    >
      {/* Top Architectural Silver Hairline */}
      <span
        aria-hidden="true"
        className="mb-2.5 hidden h-8 w-px bg-gradient-to-b from-transparent via-[#A09B99]/55 to-[#A09B99]/25 sm:block"
      />

      {/* Frosted Smoked-Obsidian Glass Vertical Rail */}
      <nav
        aria-label="Floating social links"
        className="hero-glass-surface hero-glass-interactive pointer-events-auto flex flex-col items-center gap-1 rounded-full p-1.5"
      >
        {railChannels.map((channel, index) => (
          <div key={channel.id} className="flex flex-col items-center">
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${channel.label} profile`}
              className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-transparent text-[#D6D1CE]/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6D1CE]/48 hover:bg-[#D6D1CE]/[0.15] hover:text-[#FFFFFF] focus-visible:border-[#D6D1CE]/65 focus-visible:bg-[#D6D1CE]/[0.18] focus-visible:text-[#FFFFFF] focus-visible:outline-none sm:h-10 sm:w-10"
            >
              <span className="transition-transform duration-200 group-hover:scale-110">
                <SocialBrandIcon id={channel.id} />
              </span>

              {/* Slide-Out Frosted Glass Silver Tooltip */}
              <span
                aria-hidden="true"
                className="hero-glass-surface pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#ECE8E5] opacity-0 transition-all duration-200 translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex"
              >
                {channel.label}
              </span>
            </a>

            {index < railChannels.length - 1 && (
              <span
                aria-hidden="true"
                className="my-0.5 h-px w-4 bg-[#A09B99]/22"
              />
            )}
          </div>
        ))}
      </nav>

      {/* Bottom Architectural Silver Hairline */}
      <span
        aria-hidden="true"
        className="mt-2.5 hidden h-8 w-px bg-gradient-to-t from-transparent via-[#A09B99]/55 to-[#A09B99]/25 sm:block"
      />
    </motion.aside>
  );
}
