export interface SocialChannel {
  id: 'email' | 'linkedin' | 'github' | 'tryhackme' | 'cylab';
  label: string;
  handle: string;
  href?: string;
  note: string;
}

/**
 * Contact and verified profile channels from Francis Samuvel's resume and lab profiles.
 */
export const socialChannels: SocialChannel[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'francissamuvel06@gmail.com',
    href: 'mailto:francissamuvel06@gmail.com',
    note: 'Direct inbox for internships, collaborations, and security roles',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/francis-samuvel',
    href: 'https://www.linkedin.com/in/francis-samuvel',
    note: 'Professional profile and cybersecurity updates',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/sam_francis06',
    href: 'https://github.com/sam_francis06',
    note: 'Code repositories and security projects',
  },
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    handle: 'tryhackme.com/p/FrancisSamuvel',
    href: 'https://tryhackme.com/p/FrancisSamuvel',
    note: 'Top 1% global ranking, Gold league, 100-day streak',
  },
  {
    id: 'cylab',
    label: 'CyLab Academy',
    handle: 'learn.cylabacademy.org/users/Samenfr',
    href: 'https://learn.cylabacademy.org/users/Samenfr',
    note: '272 security challenges completed across web, binary, and forensics',
  },
];

export const primaryEmail = 'francissamuvel06@gmail.com';
