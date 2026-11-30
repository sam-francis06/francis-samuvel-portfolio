import { ArrowUp, ArrowUpRight, BadgeCheck, Box, Code2, Github, Linkedin } from 'lucide-react';
import { siTryhackme } from 'simple-icons';
import type { SVGProps } from 'react';
import { profile } from '../data/profile';
import { primaryEmail, socialChannels } from '../data/socials';

function TryHackMeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d={siTryhackme.path} />
    </svg>
  );
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Skills' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const profileLinks = [
  {
    label: 'LinkedIn',
    href: socialChannels.find((channel) => channel.id === 'linkedin')?.href ?? '#contact',
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: socialChannels.find((channel) => channel.id === 'github')?.href ?? '#contact',
    Icon: Github,
  },
  {
    label: 'TryHackMe',
    href: socialChannels.find((channel) => channel.id === 'tryhackme')?.href ?? '#contact',
    Icon: TryHackMeIcon,
  },
  {
    label: 'CyLab Academy',
    href: socialChannels.find((channel) => channel.id === 'cylab')?.href ?? '#contact',
    Icon: Code2,
  },
  {
    label: 'Credly',
    href: 'https://www.credly.com/users/francis-samuvel',
    Icon: BadgeCheck,
  },
  {
    label: 'Hack The Box',
    href: 'https://profile.hackthebox.com/profile/019cdbff-e2a3-714c-8485-f579cf56ef13?utm_medium=copy_url',
    Icon: Box,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="reference-footer relative overflow-hidden rounded-b-[2rem] bg-[#000000]">
      <div className="reference-footer-content mx-auto max-w-[1440px] px-5 pb-7 pt-10 sm:px-8 sm:pt-12 lg:px-11 lg:pt-14">
        <div className="reference-footer-grid">
          <section className="reference-footer-brand" aria-label="About Francis Samuvel">
            <div className="reference-footer-column-heading">
              <span>© {new Date().getFullYear()} {profile.fullName}</span>
            </div>

            <a href="#home" className="reference-footer-wordmark" aria-label="Francis Samuvel, home">
              <span className="reference-footer-monogram" aria-hidden="true">F.</span>
              <span>{profile.brandName}</span>
            </a>
            <p className="reference-footer-description">{profile.heroDescription}</p>

            <nav className="reference-footer-socials" aria-label="Social profiles">
              {profileLinks.slice(0, 3).map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="reference-footer-contact">
              <a href={`mailto:${primaryEmail}`}>
                <span>Write to</span> {primaryEmail}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <p>{profile.location}</p>
            </div>
          </section>

          <nav className="reference-footer-column" aria-label="Explore the portfolio">
            <h2 className="reference-footer-column-heading">Explore</h2>
            <ul>
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="reference-footer-column" aria-label="Public profiles">
            <h2 className="reference-footer-column-heading">Profiles</h2>
            <ul>
              {profileLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}<ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="reference-footer-wordmark-row">
          <span className="reference-footer-large-word" aria-hidden="true">
            {profile.brandName.replace(/\.$/, '')}
          </span>
          <button type="button" onClick={scrollToTop} aria-label="Scroll back to top" className="reference-footer-top">
            <ArrowUp aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
