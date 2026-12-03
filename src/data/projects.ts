import { IMAGES } from '../config/images';

export interface SecurityToolDetail {
  name: string;
  role: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  timeframe?: string;
  description: string;
  overview: string;
  contribution: string;
  features: string[];
  technologies: string[];
  securityTools: SecurityToolDetail[];
  website?: string;
  sourceCode?: string;
  image: string;
  imageAlt: string;
}

/**
 * Verified featured projects for Francis Samuvel:
 * Cyber Council, SecOps Desk, and LogAnalyzer.
 */
export const initialProjects: ProjectItem[] = [
  {
    id: 'cybercouncil',
    index: '01',
    name: 'Cyber Council',
    category: 'Integrated Cybercrime Reporting, Investigation & Safety Web Portal',
    timeframe: 'Jan 2025 – Present',
    description:
      'A dual-portal full-stack web platform uniting citizen cybersecurity tools, incident reporting, preliminary digital forensics, and geospatial crime analytics for law enforcement.',
    overview:
      'Cybercrime reporting portals, threat-checking tools, legal references, and police investigation dashboards typically operate in isolated silos. CyberCouncil integrates citizen-facing cyber-defense tools and law enforcement investigation workflows into a single, role-separated web application backed by Supabase and PostgreSQL.',
    contribution:
      'Co-developed the dual-portal platform (Citizen & Police workflows), client-side security diagnostics (phishing, password entropy, privacy & metadata checks), and Netlify deployment.',
    features: [
      '7 Citizen Security Analysis Tools (Phishing, Password, Network, Payload, Metadata)',
      '5-Step Guided Incident Reporting & Unique Reference ID Tracking',
      'Police Digital Forensics & OSINT Console (MD5/SHA Hashing, EXIF, MIME Validation)',
      'Case Lifecycle Management & Legal Reference (IT Act 2000, BNS, BSA, BNSS 2023)',
      'Geospatial Crime Hotspot Mapping (Leaflet) & Analytics Dashboards (Chart.js)',
      'Supabase Auth RBAC & PostgreSQL Row-Level Security (RLS)',
    ],
    technologies: [
      'React.js',
      'Vite',
      'JavaScript',
      'Node.js',
      'Supabase',
      'PostgreSQL',
      'Leaflet',
      'Chart.js',
      'VirusTotal API',
      'WhoisXML API',
    ],
    securityTools: [
      {
        name: 'VirusTotal & WhoisXML APIs',
        role: 'Server-side threat intelligence',
        detail:
          'Node.js integration powering URL, domain, and SHA-256 payload reputation checks across citizen and investigator tools.',
      },
      {
        name: 'Client-Side Security & EXIF Suite',
        role: '7 prevention & forensics utilities',
        detail:
          'Browser-executed password entropy & leak auditor, WebRTC/DoH network checker, EXIF analyzer, magic-number MIME validator, and MD5–SHA-512 hashing.',
      },
      {
        name: 'Supabase Auth & PostgreSQL RLS',
        role: 'Role-separated portal security',
        detail:
          'Enforces officer approval workflows and strict Row-Level Security policies separating Citizen reporting from Police case data.',
      },
    ],
    website: 'https://cybercouncil.netlify.app/',
    image: IMAGES.projects.cyberCouncil,
    imageAlt:
      'Cyber Council web platform homepage featuring Your Guide to Cyber Laws with pathways for individuals and police departments',
  },
  {
    id: 'secops-desk',
    index: '02',
    name: 'SecOps Desk',
    category: 'Zoho Cliq SOC Assistant & Threat Intelligence',
    timeframe: 'Nov 2025',
    description:
      'A full-featured Security Operations Center (SOC) assistant built for Zoho Cliq, bringing multi-source threat intelligence, CVE lookups, incident reporting, and real-time SOC analytics directly into team chat.',
    overview:
      'Developed for the Zoho Cliqtrix competition (co-developed with Lohitha), SecOps Desk eliminates context-switching for security analysts and IT teams by embedding a complete SOC workflow inside Zoho Cliq—combining indicator scanning, MITRE CVE lookups, cybersecurity news, incident tracking, and live severity dashboards from one chat workspace.',
    contribution:
      'Co-developed with Lohitha for Zoho Cliqtrix; built Deluge bot handlers, slash commands (/scan, /cve, /cybernews, /incident), Zoho Cliq database forms, analytics widgets, and automated 4-API health checks.',
    features: [
      'Multi-Source Threat Scanning (/scan for URLs, IPs & domains)',
      'Live MITRE CVE Intelligence (/cve <id> with CVSS & severity ratings)',
      'Curated Cybersecurity News Feed (/cybernews via GNews API)',
      'Interactive Incident Reporting & Lookup (/incident <id> + Cliq DB)',
      'Real-Time SOC Analytics Widget (Overview & All Reports tabs)',
      'Automated 4-API Health Check & SecOps Community Channel Provisioning',
    ],
    technologies: [
      'Zoho Deluge',
      'Zoho Cliq',
      'VirusTotal API',
      'AbuseIPDB API',
      'WhoisXML API',
      'MITRE CVE',
      'GNews API',
    ],
    securityTools: [
      {
        name: 'VirusTotal, AbuseIPDB & WhoisXML',
        role: 'Multi-source indicator triage (/scan)',
        detail:
          'Aggregates multi-engine malware analysis, AbuseIPDB threat scores, and Whois/geolocation data directly inside Zoho Cliq.',
      },
      {
        name: 'MITRE CVE & GNews APIs',
        role: 'Vulnerability & threat feeds (/cve, /cybernews)',
        detail:
          'Queries live CVE descriptions with CVSS severity ratings and curated real-time cybersecurity headlines on demand.',
      },
      {
        name: 'Zoho Cliq DB & Analytics Widget',
        role: 'Incident tracking & API health check',
        detail:
          'Stores structured reports in secopsdeskincidents.dg, visualizes severity trends, and live-tests all four external API integrations.',
      },
    ],
    website: 'https://cliq.zoho.com/installapp.do?id=7592',
    image: IMAGES.projects.secOpsDesk,
    imageAlt:
      'SecOps Desk Zoho Cliq SOC assistant chat interface with welcome guidance, prompt message, and incident reporting actions',
  },
  {
    id: 'log-analyzer',
    index: '03',
    name: 'LogAnalyzer',
    category: 'Client-Side Cybersecurity Log Inspection Tool',
    timeframe: 'May 2025 – Jun 2025',
    description:
      'A 100% client-side web utility for inspecting system .log files, classifying internal vs. external IP access, and detecting automated bot or API-abuse behavior directly in the browser.',
    overview:
      'Quickly triaging raw system logs for unauthorized access or automated scraping should not require uploading sensitive log files to third-party servers. LogAnalyzer is a privacy-first web GUI that parses .log and .txt files locally via the FileReader API, classifies internal vs. external IPv4 traffic, flags bot-like request cadences, and delivers an instant System Safe or Breach Detected verdict.',
    contribution:
      'Built the modular LogAnalyzer ES6 class handling FileReader ingestion, regex log-block splitting, multi-format timestamp normalization, sub-15s bot interval analysis, and severity-coded verdict dashboard.',
    features: [
      '100% Privacy-First Local Parsing via Browser FileReader API',
      'IPv4 Extraction & Internal (10.x.x.x) vs. External Classification',
      'Behavioral Bot Detection (sub-15s repetitive user_id intervals)',
      '5-Indicator Real-Time Metrics Dashboard & Safe/Breach Verdict',
      'Multi-Format Timestamp Support (YYYY-MM-DD, DD/MM/YYYY, HH:MM:SS)',
      'Built-In safe.log & breach.log Validation Suite',
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'FileReader API',
      'Regular Expressions',
    ],
    securityTools: [
      {
        name: 'FileReader API & Regex Parser',
        role: 'Zero-upload local ingestion',
        detail:
          'Parses .log and .txt files completely in-browser with regex block splitting and multi-format timestamp normalization.',
      },
      {
        name: 'IPv4 Network Classifier',
        role: 'Internal vs. external exposure',
        detail:
          'Extracts unique IPv4 addresses and separates authorized internal 10.x.x.x network traffic from external endpoints.',
      },
      {
        name: 'Interval Anomaly Engine',
        role: 'Automated bot & breach verdict',
        detail:
          'Computes per-user request intervals under 15 seconds to flag repetitive API abuse and assign System Safe or Breach Detected status.',
      },
    ],
    sourceCode: 'https://github.com/sam-francis06/LogAnalyzer',
    image: IMAGES.projects.logAnalyzer,
    imageAlt:
      'LogAnalyzer web interface titled Detect Suspicious User Behavior from System Logs with Choose Log File and Analyze Logs actions',
  },
];
