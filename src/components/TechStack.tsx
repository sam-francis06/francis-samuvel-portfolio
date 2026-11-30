import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  siBurpsuite,
  siCss,
  siDeluge,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKalilinux,
  siLinux,
  siNetlify,
  siNumpy,
  siOwasp,
  siOpenjdk,
  siOpencv,
  siPython,
  siReact,
  siTryhackme,
  siVirustotal,
  siVirtualbox,
  siWireshark,
  type SimpleIcon,
} from 'simple-icons';
import {
  techStackItems,
  type TechCategoryId,
  type TechStackItem,
} from '../data/skills';
import { filterTechStack } from '../utils/portfolioFilters';
import SectionSignpost from './SectionSignpost';
import SkillDetailCard from './SkillDetailCard';

const FILTER_TABS: { id: TechCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security & SOC' },
  { id: 'web', label: 'Web & Cloud' },
  { id: 'languages', label: 'Languages & AI' },
];

interface SquircleAppConfig {
  id: string;
  name: string;
  bgGradient: string;
  glowColor: string;
  renderIcon: (className: string) => React.ReactNode;
}

const BRAND_ICONS: Partial<Record<string, SimpleIcon>> = {
  'ts-burp': siBurpsuite,
  'ts-wireshark': siWireshark,
  'ts-virustotal': siVirustotal,
  'ts-kali': siKalilinux,
  'ts-tryhackme': siTryhackme,
  'ts-python': siPython,
  'ts-javascript': siJavascript,
  'ts-java': siOpenjdk,
  'ts-html5': siHtml5,
  'ts-css3': siCss,
  'ts-react': siReact,
  'ts-deluge': siDeluge,
  'ts-linux': siLinux,
  'ts-virtualbox': siVirtualbox,
  'ts-owasp10': siOwasp,
  'ts-git': siGit,
  'ts-github': siGithub,
  'ts-netlify': siNetlify,
  'ts-opencv': siOpencv,
  'ts-numpy': siNumpy,
};

function renderSkillIcon(app: SquircleAppConfig, className: string) {
  const brandIcon = BRAND_ICONS[app.id];
  if (!brandIcon) return app.renderIcon(className);

  return (
    <svg viewBox="0 0 24 24" fill="#FFFFFF" className={className} aria-hidden="true">
      <path d={brandIcon.path} />
    </svg>
  );
}

/** Official Simple Icons marks with custom fallbacks for tools without a brand icon. */
const SQUIRCLE_APPS: Record<string, SquircleAppConfig> = {
  // === DOMAIN 1: CYBERSECURITY & SECURITY TOOLS (8) ===
  'ts-burp': {
    id: 'ts-burp',
    name: 'Burp Suite',
    bgGradient: 'bg-gradient-to-br from-[#FF6633] via-[#E65522] to-[#B8380D]',
    glowColor: 'rgba(255, 102, 51, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M7 16l9-10 9 10-9 10-9-10Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M12 16h8M16 12v8" stroke="#FF6633" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-zap': {
    id: 'ts-zap',
    name: 'OWASP ZAP',
    bgGradient: 'bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#075985]',
    glowColor: 'rgba(2, 132, 199, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 5L7 18h8l-2 9 12-13h-8l3-9Z"
          fill="#FDE047"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'ts-nmap': {
    id: 'ts-nmap',
    name: 'Nmap',
    bgGradient: 'bg-gradient-to-br from-[#064E3B] via-[#022C22] to-[#011B14]',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 3" />
        <circle cx="16" cy="16" r="6.5" stroke="#34D399" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="2.2" fill="#10B981" />
        <path d="M16 5v6M16 21v6M5 16h6M21 16h6" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-wireshark': {
    id: 'ts-wireshark',
    name: 'Wireshark',
    bgGradient: 'bg-gradient-to-br from-[#16528E] via-[#103D6D] to-[#092647]',
    glowColor: 'rgba(22, 82, 142, 0.5)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 24h20M9 24c.6-8 6-14 12-15-1.8 5-1.2 10 1 15"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'ts-virustotal': {
    id: 'ts-virustotal',
    name: 'VirusTotal',
    bgGradient: 'bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A]',
    glowColor: 'rgba(37, 99, 235, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M7 8h18l-8 8 8 8H7l8-8-8-8Z" fill="#FFFFFF" fillOpacity="0.9" />
        <circle cx="23.5" cy="16" r="2.5" fill="#60A5FA" />
      </svg>
    ),
  },
  'ts-abuseipdb': {
    id: 'ts-abuseipdb',
    name: 'AbuseIPDB',
    bgGradient: 'bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#9A3412]',
    glowColor: 'rgba(234, 88, 12, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M16 5l10 4v7c0 7-6 10-10 12-4-2-10-5-10-12V9l10-4Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
        <path d="M16 11v6M16 20v1.5" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-kali': {
    id: 'ts-kali',
    name: 'Kali Linux',
    bgGradient: 'bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#075985]',
    glowColor: 'rgba(2, 132, 199, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M7 23c2-5 5-9 11-11-2 3-2 6-1 8 3-2 6-5 8-10-1 6-4 11-9 13-3 1-6 1-9 0Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <circle cx="21" cy="9" r="1.5" fill="#38BDF8" />
      </svg>
    ),
  },
  'ts-tryhackme': {
    id: 'ts-tryhackme',
    name: 'TryHackMe',
    bgGradient: 'bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#881337]',
    glowColor: 'rgba(220, 38, 38, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M16 5c2 4 6 7 6 12 0 4-3 8-6 10-3-2-6-6-6-10 0-5 4-8 6-12Z" fill="#FFFFFF" />
        <circle cx="16" cy="18" r="3" fill="#DC2626" />
      </svg>
    ),
  },

  // === DOMAIN 2: SOC & SECURITY OPERATIONS (4) ===
  'ts-incident-response': {
    id: 'ts-incident-response',
    name: 'Incident Response',
    bgGradient: 'bg-gradient-to-br from-[#E11D48] via-[#BE123C] to-[#881337]',
    glowColor: 'rgba(225, 29, 72, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M16 5L6 9v7c0 6.5 4.5 11 10 12 5.5-1 10-5.5 10-12V9L16 5Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M16 11v6M16 20.5v1" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-threat-intelligence': {
    id: 'ts-threat-intelligence',
    name: 'Threat Intelligence',
    bgGradient: 'bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    glowColor: 'rgba(124, 58, 237, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="5" stroke="#C4B5FD" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
        <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-digital-forensics': {
    id: 'ts-digital-forensics',
    name: 'Digital Forensics',
    bgGradient: 'bg-gradient-to-br from-[#0891B2] via-[#0E7490] to-[#155E75]',
    glowColor: 'rgba(8, 145, 178, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="14" cy="14" r="6.5" stroke="#FFFFFF" strokeWidth="2.2" />
        <path d="M19 19l6.5 6.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M11 14h6M14 11v6" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-log-analysis': {
    id: 'ts-log-analysis',
    name: 'Log Analysis',
    bgGradient: 'bg-gradient-to-br from-[#3B82F6] via-[#1D4ED8] to-[#1E3A8A]',
    glowColor: 'rgba(59, 130, 246, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="7" y="6" width="18" height="20" rx="3" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M11 11h10M11 15h7M11 19h9" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="21" cy="19" r="1.5" fill="#EF4444" />
      </svg>
    ),
  },

  // === DOMAIN 3: PROGRAMMING LANGUAGES (3) ===
  'ts-python': {
    id: 'ts-python',
    name: 'Python',
    bgGradient: 'bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#0A0F1D]',
    glowColor: 'rgba(56, 126, 184, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M15.8 5C11.2 5 11.5 7 11.5 7v2.8h4.5v.9H9.5S6 10.3 6 15.3c0 5 3 4.8 3 4.8h1.8v-2.4s-.1-3 3-3h5.1s2.8 0 2.8-2.8V7.8S22.1 5 15.8 5Zm-2.4 1.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
          fill="#387EB8"
        />
        <path
          d="M16.2 27c4.6 0 4.3-2 4.3-2v-2.8H16v-.9h6.5s3.5.4 3.5-4.6c0-5-3-4.8-3-4.8h-1.8v2.4s.1 3-3 3h-5.1s-2.8 0-2.8 2.8v4.1S9.9 27 16.2 27Zm2.4-1.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
          fill="#FFC331"
        />
      </svg>
    ),
  },
  'ts-java': {
    id: 'ts-java',
    name: 'Java',
    bgGradient: 'bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#9A3412]',
    glowColor: 'rgba(234, 88, 12, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M10 23c6 1.4 12 .2 13-1-2.5.7-7 .9-10 .4-1.2-.2-2-.6-3 .6Z" fill="#FFFFFF" />
        <path d="M18 5c2 2.5-3 4.2-4 6.5-.6 1.7.8 3 2 4.1-2.5-1.1-4.5-2.7-4-5 .6-2.7 5.2-3.5 6-5.6Z" fill="#FED7AA" />
        <path d="M21 8.5c1 1.8-1.6 3-2 4.7-.3 1.1.5 2 1.3 2.7-1.6-.8-2.8-1.9-2.5-3.5.4-1.9 3-2.5 3.2-3.9Z" fill="#FED7AA" />
      </svg>
    ),
  },
  'ts-javascript': {
    id: 'ts-javascript',
    name: 'JavaScript',
    bgGradient: 'bg-gradient-to-br from-[#F7DF1E] via-[#ECCE15] to-[#D4B50A]',
    glowColor: 'rgba(247, 223, 30, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 23.5c0 2.2-1.3 3.3-3.3 3.3-1.8 0-2.8-.9-3.3-2l1.8-1.1c.3.7.7 1.1 1.5 1.1.8 0 1.2-.4 1.2-1.4v-7.8h2.1v7.9Zm6.5 3.3c-2.2 0-3.7-1-4.3-2.4l1.8-1.1c.4.8 1.1 1.4 2.3 1.4 1 0 1.7-.4 1.7-1.2 0-.8-.7-1.1-1.8-1.5l-.7-.3c-1.8-.8-3-1.8-3-3.8 0-1.9 1.5-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-1.8 1.1c-.4-.7-.9-1-1.7-1-.8 0-1.2.4-1.2 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.3-4.2 3.3Z"
          fill="#000000"
        />
      </svg>
    ),
  },

  // === DOMAIN 4: WEB DEVELOPMENT & FRAMEWORKS (5) ===
  'ts-html5': {
    id: 'ts-html5',
    name: 'HTML5',
    bgGradient: 'bg-gradient-to-br from-[#E44D26] via-[#D33D17] to-[#A52709]',
    glowColor: 'rgba(228, 77, 38, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M7 6h18l-1.6 18-7.4 3-7.4-3L7 6Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M16 8v19l5.8-2.4 1.3-14.6H16Z" fill="#E44D26" />
        <path d="M16 11h-4.5l.3 3.5h4.2v3H12l.3 3.5 3.7 1v-3.2l-1.5-.4-.1-1.4h4.6V11Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  'ts-css3': {
    id: 'ts-css3',
    name: 'CSS3',
    bgGradient: 'bg-gradient-to-br from-[#1572B6] via-[#0F5A91] to-[#0A3D62]',
    glowColor: 'rgba(21, 114, 182, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M7 6h18l-1.6 18-7.4 3-7.4-3L7 6Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M16 8v19l5.8-2.4 1.3-14.6H16Z" fill="#1572B6" />
        <path d="M16 11h4.5l-.3 3.5H16v3h3.8l-.4 4.5-3.4 1v-3.2l1.4-.4.2-1.9H16V11Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  'ts-react': {
    id: 'ts-react',
    name: 'React.js',
    bgGradient: 'bg-gradient-to-br from-[#20232A] via-[#16181D] to-[#0B0C0E]',
    glowColor: 'rgba(97, 218, 251, 0.5)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
      </svg>
    ),
  },
  'ts-rest-api': {
    id: 'ts-rest-api',
    name: 'REST APIs',
    bgGradient: 'bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#5B21B6]',
    glowColor: 'rgba(139, 92, 246, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="8" cy="16" r="3" fill="#FFFFFF" />
        <circle cx="24" cy="16" r="3" fill="#FFFFFF" />
        <path d="M11 13h10M21 19H11" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M18 10l3 3-3 3M14 22l-3-3 3-3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  'ts-deluge': {
    id: 'ts-deluge',
    name: 'Deluge',
    bgGradient: 'bg-gradient-to-br from-[#059669] via-[#047857] to-[#064E3B]',
    glowColor: 'rgba(5, 150, 105, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="9" cy="9" r="3" fill="#FFFFFF" />
        <circle cx="23" cy="9" r="3" fill="#FFFFFF" />
        <circle cx="16" cy="23" r="3" fill="#FFFFFF" />
        <path d="M9 12v3l7 5M23 12v3l-7 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 11l2 2-2 2" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },

  // === DOMAIN 5: OPERATING SYSTEMS (1) ===
  'ts-linux': {
    id: 'ts-linux',
    name: 'Linux',
    bgGradient: 'bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#09090B]',
    glowColor: 'rgba(244, 244, 245, 0.35)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="8" width="20" height="16" rx="3" fill="#18181B" stroke="#52525B" strokeWidth="1.8" />
        <path d="M10 13l3 3-3 3M15 19h5" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },

  // === DOMAIN 6: NETWORKING (2) ===
  'ts-tcpip': {
    id: 'ts-tcpip',
    name: 'TCP/IP',
    bgGradient: 'bg-gradient-to-br from-[#0D9488] via-[#0F766E] to-[#115E59]',
    glowColor: 'rgba(13, 148, 136, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="7" width="8" height="6" rx="1.5" stroke="#FFFFFF" strokeWidth="1.8" />
        <rect x="18" y="7" width="8" height="6" rx="1.5" stroke="#FFFFFF" strokeWidth="1.8" />
        <rect x="12" y="19" width="8" height="6" rx="1.5" fill="#2DD4BF" />
        <path d="M10 13v3h12v-3M16 16v3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-netsec': {
    id: 'ts-netsec',
    name: 'Network Security',
    bgGradient: 'bg-gradient-to-br from-[#4338CA] via-[#3730A3] to-[#1E1B4B]',
    glowColor: 'rgba(67, 56, 202, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M16 5l10 4.5v6.5c0 6-4.5 10.5-10 12-5.5-1.5-10-6-10-12V9.5L16 5Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M11 13h10M11 17h10M11 21h10M14 13v4M18 17v4" stroke="#4338CA" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },

  // === DOMAIN 7: DATABASE MANAGEMENT (1) ===
  'ts-sql': {
    id: 'ts-sql',
    name: 'SQL',
    bgGradient: 'bg-gradient-to-br from-[#336791] via-[#245277] to-[#163650]',
    glowColor: 'rgba(51, 103, 145, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <ellipse cx="16" cy="9" rx="9" ry="3.2" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M7 9v6c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2V9" stroke="#FFFFFF" strokeWidth="2.2" />
        <path d="M7 16v6c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2v-6" stroke="#FFFFFF" strokeWidth="2.2" />
      </svg>
    ),
  },

  // === DOMAIN 8: VIRTUALIZATION (1) ===
  'ts-virtualbox': {
    id: 'ts-virtualbox',
    name: 'VirtualBox',
    bgGradient: 'bg-gradient-to-br from-[#1E40AF] via-[#1D357A] to-[#122353]',
    glowColor: 'rgba(30, 64, 175, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M16 4l11 6.5v11L16 28 5 21.5v-11L16 4Z"
          fill="#3B82F6"
          fillOpacity="0.4"
          stroke="#93C5FD"
          strokeWidth="2"
        />
        <path
          d="M9 16h3.5l2 5 3-10 2.5 5H23"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  // === DOMAIN 9: DEVELOPMENT & DEPLOYMENT TOOLS (3) ===
  'ts-git': {
    id: 'ts-git',
    name: 'Git',
    bgGradient: 'bg-gradient-to-br from-[#F05032] via-[#DC3818] to-[#B3270C]',
    glowColor: 'rgba(240, 80, 50, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="8.5" r="2.8" fill="#FFFFFF" />
        <circle cx="10" cy="23.5" r="2.8" fill="#FFFFFF" />
        <circle cx="22" cy="14.5" r="2.8" fill="#FFFFFF" />
        <path d="M10 11.5v9M10 11.5c0 3 2.5 3 9 3" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  'ts-github': {
    id: 'ts-github',
    name: 'GitHub',
    bgGradient: 'bg-gradient-to-br from-[#24292F] via-[#1B1F24] to-[#0A0D12]',
    glowColor: 'rgba(255, 255, 255, 0.35)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M16 6a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a10 10 0 0 1 5.2 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10 10 0 0 0 16 6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  'ts-netlify': {
    id: 'ts-netlify',
    name: 'Netlify',
    bgGradient: 'bg-gradient-to-br from-[#00C7B7] via-[#009E91] to-[#01685F]',
    glowColor: 'rgba(0, 199, 183, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path d="M16 5l8 6-4 13-8 3-7-8 3-11 8-3Z" fill="#FFFFFF" fillOpacity="0.9" />
        <path d="M16 5v22M8 19l16-6" stroke="#009E91" strokeWidth="1.8" />
      </svg>
    ),
  },

  // === DOMAIN 10: TECHNICAL LIBRARIES (2) ===
  'ts-opencv': {
    id: 'ts-opencv',
    name: 'OpenCV',
    bgGradient: 'bg-gradient-to-br from-[#4F46E5] via-[#4338CA] to-[#312E81]',
    glowColor: 'rgba(79, 70, 229, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="10" r="4" stroke="#EF4444" strokeWidth="2" />
        <circle cx="10" cy="20" r="4" stroke="#22C55E" strokeWidth="2" />
        <circle cx="22" cy="20" r="4" stroke="#3B82F6" strokeWidth="2" />
        <circle cx="16" cy="16.5" r="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  'ts-numpy': {
    id: 'ts-numpy',
    name: 'NumPy',
    bgGradient: 'bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#1E3A8A]',
    glowColor: 'rgba(2, 132, 199, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="7" y="7" width="18" height="18" rx="3.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M11 20V12l10 8V12" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },

  // === PLUS APPLICATION SECURITY STANDARD ===
  'ts-owasp10': {
    id: 'ts-owasp10',
    name: 'OWASP Top 10',
    bgGradient: 'bg-gradient-to-br from-[#D97706] via-[#B45309] to-[#78350F]',
    glowColor: 'rgba(217, 119, 6, 0.45)',
    renderIcon: (className) => (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M16 5l10 4v8c0 6-5 9.5-10 11.5-5-2-10-5.5-10-11.5V9l10-4Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path d="M12 12l8 8M20 12l-8 8" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
};

/** Keep the icon order stable as filters change the orbit. */
const SKILL_GROUPS: string[][] = [
  [
    'ts-kali',
    'ts-burp',
    'ts-zap',
    'ts-nmap',
    'ts-wireshark',
    'ts-python',
    'ts-javascript',
    'ts-java',
    'ts-virustotal',
    'ts-abuseipdb',
    'ts-tryhackme',
    'ts-owasp10',
  ],
  [
    'ts-incident-response',
    'ts-threat-intelligence',
    'ts-digital-forensics',
    'ts-log-analysis',
    'ts-netsec',
    'ts-tcpip',
    'ts-linux',
    'ts-sql',
    'ts-virtualbox',
    'ts-deluge',
  ],
  [
    'ts-html5',
    'ts-css3',
    'ts-react',
    'ts-rest-api',
    'ts-git',
    'ts-github',
    'ts-netlify',
    'ts-opencv',
    'ts-numpy',
  ],
];

const SKILL_IDS = SKILL_GROUPS.flat();

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>('all');
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('ts-burp');

  const filteredItems = useMemo(
    () => filterTechStack(techStackItems, activeCategory),
    [activeCategory],
  );

  const filteredItemIds = useMemo(
    () => new Set(filteredItems.map((item) => item.id)),
    [filteredItems],
  );

  const orbitSlots = useMemo(() => {
    const ids = SKILL_IDS.filter((id) => filteredItemIds.has(id));
    const rings = ids.length <= 8
      ? [ids]
      : ids.length <= 18
        ? [ids.slice(0, 8), ids.slice(8)]
        : [ids.slice(0, 8), ids.slice(8, 18), ids.slice(18)];

    return rings.flatMap((ring, ringIndex) =>
      ring.map((id, index) => ({
        id,
        ring: ringIndex + 1,
        angle: (360 * index) / ring.length + (ringIndex % 2 ? 180 / ring.length : 0),
      })),
    );
  }, [filteredItemIds]);
  const orbitRingCount = Math.max(1, ...orbitSlots.map((slot) => slot.ring));

  const activeSkillId = hoveredSkillId ?? selectedSkillId;
  const activeSkill = useMemo(
    () => techStackItems.find((item) => item.id === activeSkillId) ?? techStackItems[7],
    [activeSkillId],
  );

  const activeSquircle = SQUIRCLE_APPS[activeSkill.id] ?? SQUIRCLE_APPS['ts-burp'];

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative flex flex-col justify-between overflow-x-clip bg-[#000000] px-4 pt-16 pb-8 sm:px-6 sm:py-16 min-[960px]:min-h-[100svh] min-[960px]:pt-[72px] min-[960px]:pb-3 lg:px-8"
    >
      {/* Cinematic Dark Ambient Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(20, 24, 32, 0.45) 0%, rgba(0, 0, 0, 0.98) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1360px] flex-1 flex-col justify-between">
        {/* Top Header Block: Signpost + Section Title & Filter Pills */}
        <div className="shrink-0">
          <SectionSignpost label="SKILLS & TECHNOLOGIES" className="skills-section-signpost mb-2 min-[960px]:mb-1.5 lg:mb-2" />

          <div className="mb-2.5 min-[960px]:mb-1.5 flex flex-col gap-2 sm:gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="stack-heading"
                className="font-display text-2xl font-bold tracking-[-0.03em] text-[#FFFFFF] sm:text-3xl min-[960px]:text-[clamp(1.5rem,2.4vh,2.2rem)] leading-tight"
              >
                Technical Arsenal
              </h2>
            </div>

            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="skills-filter-scroll flex w-full max-w-full flex-nowrap gap-1 overflow-x-auto rounded-full border border-white/20 bg-[#0A0A0A]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:w-fit sm:max-w-full sm:self-end sm:overflow-visible sm:p-1.5 lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      const nextItems = filterTechStack(techStackItems, tab.id);
                      setActiveCategory(tab.id);
                      setHoveredSkillId(null);
                      if (nextItems[0]) setSelectedSkillId(nextItems[0].id);
                    }}
                    className={`relative flex min-h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] transition-colors sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-xs ${
                      active
                        ? 'font-semibold text-[#000000]'
                        : 'font-medium text-white/75 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-skill-filter"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FFFFFF] shadow-[0_2px_12px_rgba(255,255,255,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="skills-main-layout">
          {/* Orbit view: keep each skill's position steady while the active skill moves to the core. */}
          <div className="skills-orbit-stage">
            <div className="skills-orbit-scene" role="group" aria-label="Interactive orbit of skills">
              {Array.from({ length: orbitRingCount }, (_, index) => (
                <div
                  key={`orbit-ring-${index + 1}`}
                  className="skills-orbit-ring"
                  data-ring={index + 1}
                  aria-hidden="true"
                />
              ))}

              {orbitSlots.map(({ id: appId, ring, angle }) => {
                const appConfig = SQUIRCLE_APPS[appId];
                const skillItem = techStackItems.find((item) => item.id === appId);
                if (!appConfig || !skillItem) return null;

                const isInspected = activeSkillId === appId;
                const isSelected = selectedSkillId === appId;

                return (
                  <button
                    key={appId}
                    type="button"
                    onMouseEnter={() => setHoveredSkillId(appId)}
                    onFocus={() => setHoveredSkillId(appId)}
                    onBlur={() => setHoveredSkillId(null)}
                    onClick={() => setSelectedSkillId(appId)}
                    style={{
                      '--orbit-angle': `${angle}deg`,
                      '--orbit-counter-angle': `${-angle}deg`,
                    } as React.CSSProperties}
                    data-ring={ring}
                    className={`skills-orbit-node group relative flex items-center justify-center overflow-hidden rounded-[14px] border border-white/20 bg-clip-padding shadow-[0_12px_28px_-8px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.24)] ${appConfig.bgGradient} ${
                      isInspected ? 'is-active' : ''
                    } ${isSelected ? 'is-selected ring-2 ring-white/80' : 'hover:ring-1 hover:ring-white/50'}`}
                    aria-label={`${skillItem.name} (${skillItem.categoryLabel})`}
                    aria-pressed={isSelected}
                    title={`${skillItem.name} — ${skillItem.role}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[inherit] bg-gradient-to-b from-white/25 to-transparent"
                    />
                    <span
                      className="relative z-10 flex items-center justify-center"
                      style={{
                        filter: isInspected ? 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.28))' : undefined,
                      }}
                      aria-hidden="true"
                    >
                      {renderSkillIcon(appConfig, 'h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uiverse skill detail card; its compact strip layout remains on mobile. */}
          <SkillDetailCard
            name={activeSkill.name}
            category={activeSkill.categoryLabel}
            role={activeSkill.role}
            description={activeSkill.description}
            skillCount={filteredItems.length}
            icon={
              <div className={`skill-detail-icon-surface ${activeSquircle.bgGradient}`}>
                {renderSkillIcon(activeSquircle, 'h-5 w-5 sm:h-5.5 sm:w-5.5')}
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
