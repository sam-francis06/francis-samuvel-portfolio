import { Code2, Linkedin } from 'lucide-react';
import { siCredly, siGithub, siHackthebox, siTryhackme } from 'simple-icons';
import type { CSSProperties, ReactNode } from 'react';
import { labProfiles } from '../data/labProfiles';
import { socialChannels } from '../data/socials';
import SectionSignpost from './SectionSignpost';
import CardStack, { type DeckCard } from './kokonutui/card-stack';

const tryHackMe = labProfiles.find(({ id }) => id === 'tryhackme')!;
const cyLab = labProfiles.find(({ id }) => id === 'cylab')!;
const github = socialChannels.find(({ id }) => id === 'github')!;

const getMetric = (profile: typeof tryHackMe, label: string, fallback: string) =>
  profile.metrics.find((metric) => metric.label === label)?.value ?? fallback;

const githubHandle = `@${github.handle.split('/').pop() ?? 'sam_francis06'}`;

function ProfileArtwork({
  id,
  index,
  value,
  label,
  mark,
}: {
  id: string;
  index: string;
  value: string;
  label: string;
  mark: ReactNode;
}) {
  return (
    <div className={`profiles-art profiles-art--${id}`} aria-hidden="true">
      <span className="profiles-art-index">PROFILE / {index}</span>
      <span className="profiles-art-mark">{mark}</span>
      <span className="profiles-art-metric">
        <span className="profiles-art-value">{value}</span>
        <span className="profiles-art-label">{label}</span>
      </span>
      <span className="profiles-art-orbit profiles-art-orbit--one" />
      <span className="profiles-art-orbit profiles-art-orbit--two" />
    </div>
  );
}

const profileCards: DeckCard[] = [
  {
    id: 'tryhackme',
    title: 'TryHackMe',
    subtitle: 'Top 1% global · FrancisSamuvel',
    art: (
      <ProfileArtwork
        id="tryhackme"
        index="01"
        value={getMetric(tryHackMe, 'Global ranking', 'Top 1%')}
        label="GLOBAL RANKING"
        mark={
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={siTryhackme.path} />
          </svg>
        }
      />
    ),
    description: 'Top 1% global ranking, Gold league, and hands-on security labs.',
    specs: [
      { label: 'Rank', value: getMetric(tryHackMe, 'Global ranking', 'Top 1%') },
      { label: 'League', value: getMetric(tryHackMe, 'Highest league', 'Gold') },
      { label: 'Streak', value: getMetric(tryHackMe, 'Highest streak', '100 days') },
    ],
  },
  {
    id: 'cylab',
    title: 'CyLab Academy',
    subtitle: '272 solved · @Samenfr',
    art: (
      <ProfileArtwork
        id="cylab"
        index="02"
        value={getMetric(cyLab, 'Challenges solved', '272')}
        label="CHALLENGES SOLVED"
        mark={<Code2 aria-hidden="true" />}
      />
    ),
    description: '272 solved challenges across web, binary, and forensics.',
    specs: [
      { label: 'Solved', value: getMetric(cyLab, 'Challenges solved', '272') },
      { label: 'Medium', value: getMetric(cyLab, 'Medium solved', '157') },
      { label: 'Hard', value: getMetric(cyLab, 'Hard solved', '2') },
    ],
  },
  {
    id: 'github',
    title: 'GitHub',
    subtitle: `${githubHandle} · Security & open source`,
    art: (
      <ProfileArtwork
        id="github"
        index="03"
        value="Open source"
        label="SECURITY & CODE"
        mark={
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={siGithub.path} />
          </svg>
        }
      />
    ),
    description: github.note,
    specs: [
      { label: 'User', value: githubHandle },
      { label: 'Focus', value: 'Security' },
      { label: 'Work', value: 'Projects' },
    ],
  },
  {
    id: 'credly',
    title: 'Credly',
    subtitle: 'Verified badges · Certifications',
    art: (
      <ProfileArtwork
        id="credly"
        index="04"
        value="Badges"
        label="CREDENTIAL PORTFOLIO"
        mark={
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={siCredly.path} />
          </svg>
        }
      />
    ),
    description: 'Verified credentials and certifications.',
    specs: [
      { label: 'Profile', value: 'Credly' },
      { label: 'Focus', value: 'Certs' },
      { label: 'Type', value: 'Badges' },
    ],
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    subtitle: 'Professional profile · Francis Samuvel',
    art: (
      <ProfileArtwork
        id="linkedin"
        index="05"
        value="Profile"
        label="PROFESSIONAL NETWORK"
        mark={<Linkedin aria-hidden="true" />}
      />
    ),
    description: 'Education, experience, and cybersecurity work.',
    specs: [
      { label: 'Name', value: 'Francis' },
      { label: 'Focus', value: 'Security' },
      { label: 'Site', value: 'LinkedIn' },
    ],
  },
  {
    id: 'hackthebox',
    title: 'Hack The Box',
    subtitle: 'Hands-on security labs',
    art: (
      <ProfileArtwork
        id="hackthebox"
        index="06"
        value="HTB"
        label="HANDS-ON SECURITY"
        mark={
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={siHackthebox.path} />
          </svg>
        }
      />
    ),
    description: 'Hands-on security labs and cybersecurity challenges.',
    specs: [
      { label: 'Platform', value: 'HTB' },
      { label: 'Focus', value: 'Labs' },
      { label: 'Profile', value: 'Public' },
    ],
  },
];

const profileUrls: Record<string, string> = {
  tryhackme: tryHackMe.profileUrl,
  cylab: cyLab.profileUrl,
  github: github.href!,
  credly: 'https://www.credly.com/users/francis-samuvel',
  linkedin: 'https://www.linkedin.com/in/francis-samuvel/',
  hackthebox: 'https://profile.hackthebox.com/profile/019cdbff-e2a3-714c-8485-f579cf56ef13?utm_medium=copy_url',
};

function openProfile(card: DeckCard) {
  const href = profileUrls[card.id];
  if (href) {
    window.open(href, '_blank', 'noopener,noreferrer');
  }
}

function DesktopProfileSpread() {
  const center = (profileCards.length - 1) / 2;

  return (
    <nav className="profiles-desktop-spread" aria-label="Public profile links">
      {profileCards.map((card, index) => {
        const offset = index - center;
        const distance = Math.abs(offset);
        const spreadX =
          offset < 0
            ? `max(${-distance * 12}vw, ${-distance * 11.1}rem)`
            : `min(${distance * 12}vw, ${distance * 11.1}rem)`;
        const spreadStyle = {
          '--spread-x': spreadX,
          '--spread-angle': `${offset * 3.8}deg`,
          zIndex: 10 - Math.abs(offset),
        } as CSSProperties;

        return (
          <a
            aria-label={`Open ${card.title} profile in a new tab`}
            className={`profiles-print-card profiles-print-card--${card.id}`}
            href={profileUrls[card.id]}
            key={card.id}
            rel="noreferrer"
            style={spreadStyle}
            target="_blank"
          >
            <span className="profiles-print-card-art">{card.art}</span>
            <span className="profiles-print-card-footer">
              <span className="profiles-print-card-title">{card.title}</span>
              <span className="profiles-print-card-subtitle">{card.subtitle}</span>
            </span>
            <span className="profiles-print-card-arrow" aria-hidden="true">↗</span>
          </a>
        );
      })}
    </nav>
  );
}

export default function Profiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="profiles-section relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#000000] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="profiles-ambient-glow pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(72vw,620px)] w-[min(72vw,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <div className="profiles-content relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center">
        <SectionSignpost label="PROFILES" className="profiles-signpost" />

        <header className="profiles-header text-center">
          <h2
            id="profiles-heading"
            className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.045em] text-[#EAE6E3]"
          >
            Security Practice &amp; Code
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#A09B99] sm:text-base">
            Hands-on security practice, challenge solving, and open-source work.
          </p>
        </header>

        <div className="profiles-mobile-stack">
          <CardStack
            cards={profileCards}
            accent="#FFFFFF"
            actionLabel="Open public profile ↗"
            onAction={openProfile}
            className="profiles-card-stack"
          />

          <p className="profiles-stack-hint">
            Drag to browse · select a card to view its profile
          </p>
        </div>

        <DesktopProfileSpread />
        <p className="profiles-stack-hint profiles-desktop-hint">
          Select a card to visit its public profile ↗
        </p>
      </div>
    </section>
  );
}
