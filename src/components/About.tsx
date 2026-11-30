// From Uiverse.io by wilsondesouza - https://uiverse.io/wilsondesouza/brave-earwig-75
// MIT License, Copyright (c) PriyanshuGupta28 (Priyanshu Gupta), wilsondesouza (Wilson Souza)
import { useState } from 'react';
import { ArrowUpRight, Check, FileText, MapPin } from 'lucide-react';
import { siTryhackme } from 'simple-icons';
import { profile } from '../data/profile';
import { socialChannels } from '../data/socials';
import { triggerResumeDownload } from '../utils/resumeExport';
import SectionSignpost from './SectionSignpost';
import { LiquidMetalButton } from './ui/liquid-metal-button';

const RIGHT_PROFILE_IDS = [
  { id: 'linkedin', displayLabel: 'LinkedIn' },
  { id: 'github', displayLabel: 'GitHub' },
  { id: 'instagram', displayLabel: 'Instagram' },
  { id: 'tryhackme', displayLabel: 'TryHackMe' },
] as const;
type SocialIconId = (typeof RIGHT_PROFILE_IDS)[number]['id'];
type RightProfileLink = { id: SocialIconId; label: string; href: string };

function CardSocialIcon({ id }: { id: SocialIconId }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.588 2 12.253C2 16.784 4.865 20.625 8.838 21.981C9.338 22.075 9.521 21.758 9.521 21.488C9.521 21.245 9.512 20.602 9.508 19.749C6.726 20.369 6.139 18.374 6.139 18.374C5.684 17.189 5.028 16.874 5.028 16.874C4.121 16.238 5.097 16.251 5.097 16.251C6.101 16.323 6.629 17.308 6.629 17.308C7.521 18.875 8.97 18.422 9.541 18.159C9.631 17.497 9.889 17.046 10.175 16.79C7.954 16.531 5.62 15.652 5.62 11.724C5.62 10.605 6.009 9.69 6.649 8.974C6.546 8.715 6.203 7.673 6.747 6.262C6.747 6.262 7.586 5.987 9.497 7.313C10.295 7.086 11.15 6.972 12 6.968C12.85 6.972 13.705 7.086 14.505 7.313C16.414 5.987 17.251 6.262 17.251 6.262C17.797 7.673 17.454 8.715 17.351 8.974C17.993 9.69 18.38 10.605 18.38 11.724C18.38 15.662 16.042 16.528 13.813 16.781C14.172 17.099 14.492 17.724 14.492 18.681C14.492 20.052 14.48 21.158 14.48 21.488C14.48 21.761 14.66 22.081 15.168 21.98C19.138 20.621 22 16.783 22 12.253C22 6.588 17.523 2 12 2Z"
          />
        </svg>
      );
    case 'tryhackme':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path d={siTryhackme.path} />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}


function SculpturalGlassEmblem() {
  return (
    <div className="relative flex h-[clamp(136px,min(17.5vw,23vh),230px)] w-[clamp(150px,min(19.5vw,25.5vh),252px)] items-center justify-center">
      {/* Subtle Ambient Silver Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 rounded-full opacity-50 blur-[40px]"
        style={{
          background:
            'radial-gradient(circle at 56% 48%, rgba(214,209,206,0.22) 0%, rgba(118,111,105,0.12) 48%, transparent 76%)',
        }}
      />

      {/* Sculptural 3D Smoked-Silver Glass Geometric Monogram */}
      <svg
        viewBox="0 0 260 250"
        fill="none"
        className="relative z-10 h-full w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.88)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="glass-arc-fill" x1="65" y1="24" x2="215" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECE8E5" stopOpacity="0.46" />
            <stop offset="28%" stopColor="#A09B99" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#232323" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#D6D1CE" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="glass-arc-stroke" x1="78" y1="22" x2="210" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#A09B99" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#E4E0DD" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="glass-bar-fill" x1="44" y1="88" x2="178" y2="226" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6D1CE" stopOpacity="0.34" />
            <stop offset="42%" stopColor="#1A1919" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#766F69" stopOpacity="0.44" />
          </linearGradient>
          <linearGradient id="glass-tri-fill" x1="42" y1="168" x2="104" y2="228" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E0DD" stopOpacity="0.36" />
            <stop offset="55%" stopColor="#161515" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A09B99" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="glass-highlight" x1="88" y1="36" x2="196" y2="144" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Upper Curved Glass Shield Arc */}
        <path
          d="M78 48C107 24 156 26 189 58C222 90 227 142 200 179C194 187 183 188 176 181L146 151C140 145 140 135 145 128C155 114 153 95 140 83C128 71 109 70 96 79C89 84 79 83 73 77L69 73C62 66 66 55 78 48Z"
          fill="url(#glass-arc-fill)"
          stroke="url(#glass-arc-stroke)"
          strokeWidth="2.4"
        />
        {/* Specular Inner Rim on Curved Arc */}
        <path
          d="M84 54C110 33 153 35 182 64C208 89 214 130 194 164"
          stroke="url(#glass-highlight)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Diagonal Beveled Glass Bar */}
        <path
          d="M46 98C46 89 57 85 63 91L177 205C183 211 179 222 170 222H134C129 222 125 220 121 217L49 145C47 142 46 139 46 135V98Z"
          fill="url(#glass-bar-fill)"
          stroke="url(#glass-arc-stroke)"
          strokeWidth="2.2"
        />
        <path
          d="M55 103L164 212"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Lower-Left Corner Prism */}
        <path
          d="M46 174C46 165 57 161 63 167L103 207C109 213 105 222 96 222H56C50 222 46 218 46 212V174Z"
          fill="url(#glass-tri-fill)"
          stroke="url(#glass-arc-stroke)"
          strokeWidth="2.2"
        />
      </svg>

      {/* Overlapping Circular Rotating Typographic Seal */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 z-20 flex h-[clamp(64px,min(8.4vw,11vh),108px)] w-[clamp(64px,min(8.4vw,11vh),108px)] items-center justify-center rounded-full border border-[#A09B99]/28 bg-[#090909]/95 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(234,230,227,0.18)]"
      >
        <svg viewBox="0 0 120 120" className="about-seal-spin h-full w-full p-1">
          <defs>
            <path
              id="about-seal-circle"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="#D6D1CE"
            fontSize="7.8"
            fontFamily="var(--font-mono)"
            letterSpacing="2.1"
          >
            <textPath href="#about-seal-circle" startOffset="0%">
              THINK · BUILD · SECURE · PORTFOLIO ·
            </textPath>
          </text>
        </svg>

        {/* Center Concentric Orbital Rings */}
        <svg
          viewBox="0 0 44 44"
          fill="none"
          className="pointer-events-none absolute h-[34%] w-[34%] text-[#EAE6E3]"
        >
          <ellipse cx="17" cy="22" rx="7" ry="12" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
          <ellipse cx="21" cy="22" rx="7" ry="12" stroke="currentColor" strokeWidth="1.25" opacity="0.82" />
          <ellipse cx="25" cy="22" rx="7" ry="12" stroke="currentColor" strokeWidth="1.25" opacity="0.95" />
          <ellipse cx="29" cy="22" rx="7" ry="12" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
        </svg>
      </div>
    </div>
  );
}

export default function About() {
  const [cvDownloaded, setCvDownloaded] = useState(false);

  const rightProfileLinks: RightProfileLink[] = RIGHT_PROFILE_IDS.flatMap((item): RightProfileLink[] => {
    if (item.id === 'instagram') {
      return [{ id: item.id as SocialIconId, label: item.displayLabel, href: 'https://www.instagram.com/sam.enfr/' }];
    }

    const channel = socialChannels.find((entry) => entry.id === item.id);
    if (!channel?.href) return [];
    return [{ id: item.id as SocialIconId, label: item.displayLabel, href: channel.href }];
  });

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadCv = () => {
    triggerResumeDownload();
    setCvDownloaded(true);
    window.setTimeout(() => setCvDownloaded(false), 2600);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-section relative flex h-[100svh] max-h-[100svh] min-h-0 w-full flex-col overflow-hidden bg-[#000000] px-2.5 pb-2 pt-[clamp(4.5rem,10svh,5.25rem)] sm:px-4 sm:pt-[clamp(4.75rem,10svh,5.5rem)] min-[960px]:min-h-[100svh] min-[960px]:justify-center min-[960px]:px-4 min-[960px]:pb-5 min-[960px]:pt-[76px]"
    >
      <SectionSignpost
        label="ABOUT"
        className="mx-auto mb-2 w-full max-w-[1220px] min-[960px]:mb-3.5"
      />

      {/* Main Rounded Dark Editorial Stage (Contained Single-Page Viewport Fit on Desktop, Fluid Stack on Mobile/Tablet) */}
      <div className="about-stage mx-auto flex min-h-0 w-full max-w-[1220px] flex-1 flex-col rounded-[24px] border border-[#232323] bg-[#0D0C0C] p-3.5 shadow-[inset_0_1px_0_rgba(214,209,206,0.08),0_32px_84px_-28px_rgba(0,0,0,0.96)] sm:p-5 min-[960px]:h-[min(620px,calc(100svh-132px))] min-[960px]:min-h-[450px] min-[960px]:flex-none min-[960px]:p-4 lg:rounded-[30px] lg:p-5">
        <div className="about-stage-content flex min-h-0 flex-1 flex-col items-stretch gap-6 min-[960px]:flex-row min-[960px]:gap-6 lg:gap-7 xl:gap-9">
          {/* LEFT COLUMN: Floating Full-Bleed Portrait Showcase Card with Soft Translucent Bottom Fade */}
          <article className="about-profile-float group relative mx-auto flex min-h-0 h-[min(24svh,190px)] w-full max-w-[360px] shrink-0 flex-col justify-end overflow-hidden rounded-[20px] border border-[#232323] bg-[#080808] shadow-[inset_0_1px_0_rgba(214,209,206,0.12),0_18px_38px_-16px_rgba(0,0,0,0.82)] min-[960px]:mx-0 min-[960px]:h-full min-[960px]:min-h-0 min-[960px]:w-[292px] min-[960px]:max-w-none lg:w-[318px] lg:rounded-[24px] xl:w-[355px]">
            {/* Full-Bleed Profile Image Layer: Fills Card Edge-to-Edge with Top-Anchored Framing */}
            <div className="about-portrait-image-layer pointer-events-none absolute inset-x-0 top-0 h-[88%] overflow-hidden bg-[#FFFFFF]">
              <img
                src={profile.portraitImage}
                alt={profile.portraitImageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              {/* Soft Translucent Lower Feather So Portrait Remains Clearly Visible Behind Intro Copy */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(8,8,8,0) 58%, rgba(8,8,8,0.22) 74%, rgba(8,8,8,0.68) 89%, #080808 100%)',
                }}
              />
            </div>

            {/* Left-Edge Docked Vertical Availability Tab */}
            <div
              aria-label="Availability status: Open to Cybersecurity Roles"
              className="about-availability-tab absolute left-0 top-[34%] z-20 flex -translate-y-1/2 items-center rounded-r-xl border-y border-r border-[#22FF66]/35 bg-[#0D0C0C]/94 px-1.5 py-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.34)] backdrop-blur-md"
            >
              <span
                className="flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-[0.14em] text-[#22FF66]"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#22FF66] shadow-[0_0_8px_rgba(34,255,102,0.85)]"
                />
                Available for Work
              </span>
            </div>

            {/* Bottom Intro & Action Dock Over Gentle Translucent Dark Fade */}
            <div
              className="about-profile-intro relative z-20 mt-auto px-4 pb-3.5 pt-10 lg:px-4.5 lg:pb-4 lg:pt-11"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(8,8,8,0.34) 32%, rgba(8,8,8,0.82) 64%, rgba(8,8,8,0.98) 100%)',
              }}
            >
              <div
                className="about-availability-mobile hidden"
                role="status"
                aria-label="Available for work"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#22FF66] shadow-[0_0_8px_rgba(34,255,102,0.75)]" />
                <span>Available for Work</span>
              </div>
              <h3 className="font-display text-[21px] font-medium leading-tight tracking-[-0.025em] text-[#F0ECE9] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] lg:text-[23px]">
                Hey, I&apos;m Francis
              </h3>
              <p className="about-profile-bio mt-1 text-[11.5px] leading-[1.46] text-[#C8C3C0] drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)] lg:text-[12px]">
                <span className="about-bio-wide">
                  Security tooling, SOC investigations, and web app testing in {profile.location}.
                </span>
                <span className="about-bio-mobile">
                  Security tools, SOC investigations, and web security in {profile.location}.
                </span>
              </p>

              <div className="about-profile-cta mt-3 flex flex-nowrap items-center justify-start gap-2.5 border-t border-[#EAE6E3]/14 pt-3 min-[960px]:mt-2.5 min-[960px]:gap-2 min-[960px]:pt-2.5 lg:mt-3 lg:pt-3">
                {/* Paired Circular Arrow + Primary White Pill CTA */}
                <div className="inline-flex shrink-0 items-center gap-2 min-[960px]:gap-1.5">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    aria-label="Go to contact section"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-[#FFFFFF] text-[#000000] shadow-[0_4px_14px_rgba(255,255,255,0.18)] transition-all duration-200 hover:scale-105 hover:bg-[#F4F4F5] active:scale-95 min-[960px]:h-8 min-[960px]:w-8 lg:h-9 lg:w-9"
                  >
                    <ArrowUpRight className="h-4 w-4 min-[960px]:h-3.5 min-[960px]:w-3.5 lg:h-4 lg:w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex h-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center whitespace-nowrap rounded-full bg-[#FFFFFF] px-5 text-[13px] font-semibold tracking-[-0.01em] text-[#000000] shadow-[0_4px_14px_rgba(255,255,255,0.18)] transition-all duration-200 hover:bg-[#F4F4F5] active:scale-[0.98] min-[960px]:h-8 min-[960px]:px-3.5 min-[960px]:text-[12px] lg:h-9 lg:px-4 lg:text-[12.5px]"
                  >
                    Let&apos;s talk
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* RIGHT COLUMN: Author Byline, Editorial Headline, Metrics + Sculptural Emblem */}
          <div className="about-details-column @container flex min-h-0 min-w-0 flex-1 flex-col justify-between px-1.5 py-1.5 sm:px-2 min-[960px]:py-2 min-[960px]:pr-2 lg:py-3 lg:pr-4">
            {/* Top Author Byline & Quick Context Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3 min-[960px]:pb-2.5 lg:pb-3.5">
              <div className="min-w-0">
                <p className="about-byline-name font-display text-[clamp(1.35rem,2vw,1.85rem)] font-bold leading-tight tracking-[-0.025em] text-[#FFFFFF]">
                  {profile.fullName}
                </p>
                <p className="mt-0.5 text-[13px] font-medium text-white/75 lg:text-[14px]">
                  {profile.professionalTitle} · B.Tech IT
                </p>
              </div>

              <div className="hidden flex-wrap items-center justify-end gap-2 @min-[500px]:flex">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium text-white/85">
                  <MapPin className="h-3 w-3 text-white/70" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11.5px] font-medium text-white/85">
                  {profile.languages.join(' · ')}
                </span>
                <span className="hidden items-center rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 text-[11.5px] font-semibold text-[#FFFFFF] xl:inline-flex">
                  VAPT · SOC · Web
                </span>
              </div>
            </div>

            {/* Oversized Editorial Tagline & Bio */}
            <div className="mt-4 min-[960px]:mt-2">
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.65rem,min(3vw,4.8vh),2.95rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#FFFFFF]"
              >
                Learning security. Testing systems.
                <br className="hidden sm:inline" /> Sharing what I build.
              </h2>
              <p className="mt-2.5 hidden max-w-[640px] text-[13px] leading-[1.55] text-white/75 min-[960px]:line-clamp-2 lg:text-[13.5px]">
                {profile.professionalBio}
              </p>
            </div>

            {/* Middle Split: Container-Aware Responsive CGPA & Achievements Block Left + 3D Glass Emblem Right */}
            <div className="mt-5 flex flex-col gap-5 min-[960px]:mt-2 @min-[540px]:flex-row @min-[540px]:items-center @min-[540px]:justify-between @min-[540px]:gap-5 xl:gap-6">
              {/* Open-Canvas Reference Layout (No Separate Card) */}
              <div className="min-w-0 flex-1">
                <div className="w-full max-w-[500px]">
                  {/* Upper Row: Stacked 8.54 / CGPA | Vertical Hairline | Period + Degree + Institution */}
                  <div className="flex items-center gap-3.5 sm:gap-5 @min-[680px]:gap-6 xl:gap-7">
                    {/* Left Stacked CGPA Lockup */}
                    <div className="shrink-0">
                      <p className="font-display text-[clamp(2.15rem,min(3.85vw,6.2vh),3.65rem)] font-medium leading-[0.88] tracking-[-0.03em] text-[#EAE6E3] tabular-nums">
                        {profile.education.cgpa}
                      </p>
                      <p className="mt-2 pl-[0.06em] font-sans text-[11px] font-medium tracking-[0.38em] text-[#A09B99] uppercase @min-[680px]:text-[12.5px] @min-[680px]:tracking-[0.42em]">
                        CGPA
                      </p>
                    </div>

                    {/* Vertical Hairline Divider */}
                    <div
                      aria-hidden="true"
                      className="h-[58px] w-px shrink-0 bg-[#333130] @min-[680px]:h-[74px]"
                    />

                    {/* Right Academic Metadata */}
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-normal leading-tight text-[#A09B99] tabular-nums @min-[680px]:text-[13px]">
                        {profile.education.period}
                      </p>
                      <p className="mt-1.5 text-[13.5px] font-semibold leading-snug tracking-[-0.015em] text-[#F0ECE9] @min-[680px]:mt-2 @min-[680px]:text-[15.5px]">
                        {profile.education.degree}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#9E9996] @min-[680px]:mt-1 @min-[680px]:text-[12px]">
                        {profile.education.institution}
                      </p>
                    </div>
                  </div>

                  {/* Full-Width Horizontal Hairline Divider */}
                  <div
                    aria-hidden="true"
                    className="my-3.5 h-px w-full bg-[#2E2D2C] @min-[680px]:my-4.5"
                  />

                  {/* Bottom Row: Inline Trophy & Medal Achievements Strip (Wraps Cleanly Below 700px Column Width) */}
                  <div className="about-achievements flex flex-wrap items-center gap-x-3.5 gap-y-2 @min-[700px]:flex-nowrap @min-[700px]:gap-x-4">
                    {/* TryHackMe Top 1% */}
                    <div className="about-achievement flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5 shrink-0 text-[#EAE6E3] @min-[680px]:h-4 @min-[680px]:w-4"
                        aria-hidden="true"
                      >
                        <path d="M18 4H16V3H8V4H6C4.9 4 4 4.9 4 6V7.5C4 9.7 5.6 11.5 7.7 11.9C8.3 13.3 9.5 14.3 11 14.7V18H8V20H16V18H13V14.7C14.5 14.3 15.7 13.3 16.3 11.9C18.4 11.5 20 9.7 20 7.5V6C20 4.9 19.1 4 18 4ZM6 7.5V6H8V9.8C6.8 9.4 6 8.5 6 7.5ZM18 7.5C18 8.5 17.2 9.4 16 9.8V6H18V7.5Z" />
                      </svg>
                      <span className="text-[11.5px] font-semibold tracking-[-0.01em] text-[#F0ECE9] tabular-nums @min-[680px]:text-[12.5px]">
                        Top 1%
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-[#444240]" />
                      <span className="text-[10.5px] text-[#9E9996] @min-[680px]:text-[11.5px]">
                        TryHackMe · Global Ranking
                      </span>
                    </div>

                    {/* Center Vertical Divider (Only Shown When Inline on One Row) */}
                    <span
                      aria-hidden="true"
                      className="hidden h-5 w-px shrink-0 bg-[#333130] @min-[700px]:inline-block"
                    />

                    {/* 2nd Place Protocol Zero CTF */}
                    <div className="about-achievement flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-3.5 w-3.5 shrink-0 text-[#EAE6E3] @min-[680px]:h-4 @min-[680px]:w-4"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="9"
                          r="5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                        />
                        <circle cx="12" cy="9" r="2" fill="currentColor" />
                        <path
                          d="M9.2 13.4L7.8 20.5L12 18.4L16.2 20.5L14.8 13.4"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[11.5px] font-semibold tracking-[-0.01em] text-[#F0ECE9] tabular-nums @min-[680px]:text-[12.5px]">
                        2nd Place
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-[#444240]" />
                      <span className="text-[10.5px] text-[#9E9996] @min-[680px]:text-[11.5px]">
                        Protocol Zero CTF
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 3D Smoked-Silver Glass Sculptural Emblem + Rotating Stamp Seal */}
              <div className="about-emblem flex shrink-0 justify-center @min-[540px]:justify-end">
                <SculpturalGlassEmblem />
              </div>
            </div>

            {/* Bottom Profile Links & Download CV Bar */}
            <div className="mt-5 border-t border-[#232323]/80 pt-4 md:mt-3 lg:pt-4">
              <div className="about-footer-actions flex flex-row flex-nowrap items-center justify-between gap-2 sm:gap-3">
                <ul className="about-social-list shrink-0">
                  {rightProfileLinks.map((item) => (
                    <li key={item.id} className="about-social-item" data-social={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.label} profile`}
                        data-social={item.id}
                        className="about-social-link"
                      >
                        <span className="about-social-fill" aria-hidden="true" />
                        <CardSocialIcon id={item.id} />
                      </a>
                      <span className="about-social-tooltip" aria-hidden="true">{item.label}</span>
                    </li>
                  ))}
                </ul>

                <LiquidMetalButton
                  onClick={handleDownloadCv}
                  rim={2.5}
                  className="about-download-cv-btn h-9 w-auto shrink-0 sm:h-10 min-[960px]:h-9 lg:h-10"
                  innerClassName="about-download-cv-inner px-3 text-[11.5px] font-semibold tracking-[-0.01em] sm:px-5 sm:text-[13px] min-[960px]:px-4 min-[960px]:text-[12px] lg:px-5 lg:text-[12.5px]"
                >
                  {cvDownloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FFFFFF] sm:h-4 sm:w-4 min-[960px]:h-3.5 min-[960px]:w-3.5" aria-hidden="true" />
                      <span>CV Saved</span>
                    </>
                  ) : (
                    <>
                      <FileText className="h-3.5 w-3.5 text-[#FFFFFF] sm:h-4 sm:w-4 min-[960px]:h-3.5 min-[960px]:w-3.5" aria-hidden="true" />
                      <span>Download CV</span>
                    </>
                  )}
                </LiquidMetalButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
