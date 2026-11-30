export interface LabMetric {
  label: string;
  value: string;
  accent?: 'lime' | 'cyan' | 'default';
}

export interface LearningPathProgress {
  name: string;
  completed: number;
  total: number;
}

export interface DifficultyBreakdown {
  easy: number;
  medium: number;
  hard: number;
}

export interface LabProfileRecord {
  id: 'tryhackme' | 'cylab';
  platform: string;
  handle: string;
  joined: string;
  profileUrl: string;
  summary: string;
  metrics: LabMetric[];
  tools?: string[];
  domains: string[];
  difficulty?: DifficultyBreakdown;
  learningPaths?: LearningPathProgress[];
  snapshotImage: string;
  snapshotAlt: string;
}

/**
 * Verified hands-on cybersecurity platform records from live profiles and snapshots.
 */
export const labProfiles: LabProfileRecord[] = [
  {
    id: 'tryhackme',
    platform: 'TryHackMe',
    handle: 'FrancisSamuvel',
    joined: 'Joined Dec 2024',
    profileUrl: 'https://tryhackme.com/p/FrancisSamuvel',
    summary:
      'Consistent offensive and defensive lab practice spanning web exploitation, Linux privilege escalation, network enumeration, and SOC fundamentals.',
    metrics: [
      { label: 'Global ranking', value: 'Top 1%', accent: 'lime' },
      { label: 'Highest league', value: 'Gold', accent: 'default' },
      { label: 'Highest streak', value: '100 days', accent: 'cyan' },
      { label: 'Yearly lab events', value: '2,733', accent: 'default' },
    ],
    tools: [
      'Web',
      'Linux',
      'Hydra',
      'Gobuster',
      'Burp Suite',
      'Dirbuster',
      'Nmap',
      'Splunk',
      'Wireshark',
    ],
    domains: [
      'Penetration Testing',
      'Red Teaming',
      'Exploitation',
      'Security Operations',
      'Incident Response',
      'Malware Analysis',
    ],
    snapshotImage: '/assets/aistudio/image_d849d07b.png',
    snapshotAlt:
      'Verified TryHackMe dashboard for FrancisSamuvel showing Top 1% ranking, Gold league, 100-day streak, 2,733 yearly events, and top security tools',
  },
  {
    id: 'cylab',
    platform: 'CyLab Academy',
    handle: '@Samenfr',
    joined: 'Joined Jun 2026',
    profileUrl: 'https://learn.cylabacademy.org/users/Samenfr',
    summary:
      'Deep challenge-driven mastery across binary exploitation, web exploitation, cryptography, forensics, and reverse engineering.',
    metrics: [
      { label: 'Challenges solved', value: '272', accent: 'lime' },
      { label: 'Easy solved', value: '113', accent: 'default' },
      { label: 'Medium solved', value: '157', accent: 'cyan' },
      { label: 'Hard solved', value: '2', accent: 'default' },
    ],
    difficulty: {
      easy: 113,
      medium: 157,
      hard: 2,
    },
    learningPaths: [
      { name: 'Low Level Systems', completed: 15, total: 46 },
      { name: 'Forensics', completed: 7, total: 17 },
      { name: 'Cryptography', completed: 3, total: 15 },
    ],
    domains: [
      'Web Exploitation',
      'Binary Exploitation',
      'Cryptography',
      'Forensics',
      'Reverse Engineering',
      'General Skills',
    ],
    snapshotImage: '/assets/aistudio/image_4c8be5ea.png',
    snapshotAlt:
      'Verified CyLab Academy dashboard for @Samenfr showing 272 completed challenges across Easy, Medium, and Hard tiers plus active learning paths',
  },
];
