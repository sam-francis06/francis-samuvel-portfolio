export type ExpertiseCategoryId = 'cybersecurity' | 'development' | 'tools';

export interface SkillNode {
  id: string;
  name: string;
  category: ExpertiseCategoryId;
  focus: string;
  x: number; // Normalized SVG coordinate (0-100)
  y: number; // Normalized SVG coordinate (0-100)
  connections: string[];
}

export interface ExpertiseCategory {
  id: ExpertiseCategoryId;
  label: string;
  summary: string;
  accent: 'lime' | 'cyan';
  items: SkillNode[];
}

export type TechCategoryId = 'all' | 'languages' | 'web' | 'security';

export interface TechStackItem {
  id: string;
  name: string;
  category: Exclude<TechCategoryId, 'all'>;
  categoryLabel: string;
  role: string;
  description: string;
  monogram: string;
}

/**
 * Strictly resume-verified skills and tools (no fabricated tools or percentages).
 */
export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity & SOC',
    summary:
      'Hands-on foundation in vulnerability assessment, incident response fundamentals, log analysis, threat intelligence, and digital forensics.',
    accent: 'lime',
    items: [
      {
        id: 'vuln-assessment',
        name: 'Vulnerability Assessment',
        category: 'cybersecurity',
        focus: 'Evaluating web applications against OWASP Top 10 risks, business logic flaws, and configuration weaknesses.',
        x: 50,
        y: 24,
        connections: ['web-app-sec', 'incident-response', 'threat-intel'],
      },
      {
        id: 'web-app-sec',
        name: 'Web App Security (VAPT)',
        category: 'cybersecurity',
        focus: 'Conducting web application security testing, parameter inspection, and responsible vulnerability disclosure.',
        x: 22,
        y: 44,
        connections: ['vuln-assessment', 'log-analysis', 'digital-forensics'],
      },
      {
        id: 'incident-response',
        name: 'Incident Response & SOC',
        category: 'cybersecurity',
        focus: 'Supporting L1 alert triage, alert validation, false-positive identification, and SOC SOP documentation.',
        x: 78,
        y: 42,
        connections: ['vuln-assessment', 'log-analysis', 'threat-intel'],
      },
      {
        id: 'log-analysis',
        name: 'Log Analysis & Detection',
        category: 'cybersecurity',
        focus: 'Parsing .log files, detecting anomalies, and performing entry-level SOC log review and security monitoring.',
        x: 50,
        y: 56,
        connections: ['web-app-sec', 'incident-response', 'threat-intel', 'digital-forensics'],
      },
      {
        id: 'threat-intel',
        name: 'Threat Intelligence',
        category: 'cybersecurity',
        focus: 'Correlating suspicious URLs, IP addresses, and domains across VirusTotal, AbuseIPDB, and WHOIS.',
        x: 78,
        y: 74,
        connections: ['vuln-assessment', 'incident-response', 'log-analysis'],
      },
      {
        id: 'digital-forensics',
        name: 'Digital Forensics (Basic)',
        category: 'cybersecurity',
        focus: 'Foundational digital forensics concepts, evidence awareness, and steganography data handling principles.',
        x: 24,
        y: 76,
        connections: ['web-app-sec', 'log-analysis'],
      },
    ],
  },
  {
    id: 'development',
    label: 'Development & Data',
    summary:
      'Building responsive web interfaces, REST API integrations, Python utilities, and SQL/DBMS fundamentals.',
    accent: 'cyan',
    items: [
      {
        id: 'html-css',
        name: 'HTML5 & CSS3',
        category: 'development',
        focus: 'Building responsive, accessible web interfaces and clean frontend layouts.',
        x: 24,
        y: 30,
        connections: ['javascript', 'react'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'development',
        focus: 'Client-side interactivity, security utilities, log parsing, and modern browser workflows.',
        x: 54,
        y: 26,
        connections: ['html-css', 'react', 'rest-apis'],
      },
      {
        id: 'react',
        name: 'React.js',
        category: 'development',
        focus: 'Component-driven frontend architecture and stateful web user interfaces.',
        x: 80,
        y: 38,
        connections: ['html-css', 'javascript', 'rest-apis'],
      },
      {
        id: 'python',
        name: 'Python',
        category: 'development',
        focus: 'Security scripting, LSB steganography tooling with OpenCV and NumPy, and practical automation.',
        x: 24,
        y: 68,
        connections: ['java', 'sql-dbms', 'rest-apis'],
      },
      {
        id: 'java',
        name: 'Java',
        category: 'development',
        focus: 'Core object-oriented programming and structured software engineering foundations.',
        x: 52,
        y: 80,
        connections: ['python', 'sql-dbms'],
      },
      {
        id: 'sql-dbms',
        name: 'SQL & DBMS',
        category: 'development',
        focus: 'Relational database fundamentals, structured queries, and data management.',
        x: 78,
        y: 72,
        connections: ['python', 'java', 'rest-apis'],
      },
      {
        id: 'rest-apis',
        name: 'REST APIs & Deluge',
        category: 'development',
        focus: 'Integrating external threat intelligence APIs and Zoho Cliq incident workflows.',
        x: 52,
        y: 52,
        connections: ['javascript', 'react', 'python', 'sql-dbms'],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Security & Systems Tools',
    summary:
      'Security testing, packet inspection, operating systems, virtualization, and version control tools used in labs and projects.',
    accent: 'lime',
    items: [
      {
        id: 'burp-suite',
        name: 'Burp Suite',
        category: 'tools',
        focus: 'Intercepting HTTP requests and testing web application security controls.',
        x: 24,
        y: 34,
        connections: ['owasp-zap', 'nmap', 'linux-win'],
      },
      {
        id: 'owasp-zap',
        name: 'OWASP ZAP',
        category: 'tools',
        focus: 'Automated web application vulnerability assessment and OWASP Top 10 testing.',
        x: 52,
        y: 24,
        connections: ['burp-suite', 'virustotal-abuseipdb'],
      },
      {
        id: 'nmap',
        name: 'Nmap',
        category: 'tools',
        focus: 'Network discovery, host enumeration, and TCP/IP port inspection.',
        x: 78,
        y: 38,
        connections: ['burp-suite', 'wireshark', 'linux-win'],
      },
      {
        id: 'wireshark',
        name: 'Wireshark',
        category: 'tools',
        focus: 'Packet capture analysis and TCP/IP, OSI networking inspection.',
        x: 76,
        y: 74,
        connections: ['nmap', 'linux-win', 'virtualbox'],
      },
      {
        id: 'virustotal-abuseipdb',
        name: 'VirusTotal & AbuseIPDB',
        category: 'tools',
        focus: 'Threat intelligence correlation for URLs, IPs, and domains during SOC alert triage.',
        x: 24,
        y: 72,
        connections: ['owasp-zap', 'linux-win'],
      },
      {
        id: 'linux-win',
        name: 'Linux & Windows',
        category: 'tools',
        focus: 'Operating system administration, command-line workflows, and system troubleshooting.',
        x: 50,
        y: 54,
        connections: ['burp-suite', 'nmap', 'wireshark', 'virustotal-abuseipdb', 'virtualbox'],
      },
      {
        id: 'virtualbox',
        name: 'VirtualBox & Git',
        category: 'tools',
        focus: 'Virtual machine lab environments, Git/GitHub version control, and documentation.',
        x: 50,
        y: 82,
        connections: ['wireshark', 'linux-win'],
      },
    ],
  },
];

export const techStackItems: TechStackItem[] = [
  // --- 31 VERIFIED TECHNICAL INSTRUMENTS (Categorized across 10 Focus Domains) ---
  // Domain 1: Cybersecurity & Security Tools (8)
  {
    id: 'ts-burp',
    name: 'Burp Suite',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Web Application Security Testing',
    description: 'Intercepting HTTP requests, inspecting parameters, and auditing web application controls.',
    monogram: 'BS',
  },
  {
    id: 'ts-zap',
    name: 'OWASP ZAP',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Vulnerability Assessment',
    description: 'Conducting web application dynamic scans and vulnerability assessment workflows.',
    monogram: 'ZP',
  },
  {
    id: 'ts-nmap',
    name: 'Nmap',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Network Scanning & Reconnaissance',
    description: 'Mapping hosts, open ports, and network services across TCP/IP environments.',
    monogram: 'NM',
  },
  {
    id: 'ts-wireshark',
    name: 'Wireshark',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Deep Packet Inspection',
    description: 'Inspecting network captures and protocol behavior across TCP/IP and OSI layers.',
    monogram: 'WS',
  },
  {
    id: 'ts-virustotal',
    name: 'VirusTotal',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Threat Intelligence & Hash Enrichment',
    description: 'Scanning suspect artifacts and cross-referencing global threat feeds for L1 SOC alert triage.',
    monogram: 'VT',
  },
  {
    id: 'ts-abuseipdb',
    name: 'AbuseIPDB',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'IP Reputation & Abuse Tracking',
    description: 'Verifying malicious IP reports and domain confidence scores during automated triage workflows.',
    monogram: 'IP',
  },
  {
    id: 'ts-kali',
    name: 'Kali Linux',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Penetration Testing OS',
    description: 'Debian-derived distribution tailored for offensive security audits, wireless analysis, and forensics.',
    monogram: 'KL',
  },
  {
    id: 'ts-tryhackme',
    name: 'TryHackMe',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Hands-on Security Labs & CTF',
    description: 'Top 6% ranked practitioner completing offensive and defensive SOC training rooms and capture-the-flag exercises.',
    monogram: 'TH',
  },

  // Domain 2: SOC & Security Operations (4)
  {
    id: 'ts-incident-response',
    name: 'Incident Response',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'SOC Threat Containment & Mitigation',
    description: 'Executing incident triage, containment procedures, eradication steps, and post-incident documentation.',
    monogram: 'IR',
  },
  {
    id: 'ts-threat-intelligence',
    name: 'Threat Intelligence',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Adversary Tactics & IOC Enrichment',
    description: 'Tracking cyber threat campaigns, analyzing IOC indicators, and enriching telemetry for defensive posture.',
    monogram: 'TI',
  },
  {
    id: 'ts-digital-forensics',
    name: 'Digital Forensics',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Evidence Collection & Artifact Analysis',
    description: 'Investigating file integrity, memory dumps, disk artifacts, and timeline reconstruction in incident inquiries.',
    monogram: 'DF',
  },
  {
    id: 'ts-log-analysis',
    name: 'Log Analysis',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'SIEM Triage & Event Correlation',
    description: 'Parsing Windows Event Logs, Syslog, firewall traces, and web server logs for anomalous behavior.',
    monogram: 'LA',
  },

  // Domain 3: Programming Languages (3)
  {
    id: 'ts-python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Languages & Libraries',
    role: 'Security Scripting & Tooling',
    description: 'Developing security automation scripts, log parsers, socket utilities, and image steganography tools.',
    monogram: 'PY',
  },
  {
    id: 'ts-java',
    name: 'Java',
    category: 'languages',
    categoryLabel: 'Languages & Libraries',
    role: 'Programming Foundations & OOP',
    description: 'Object-oriented programming, data structures, and core Information Technology systems architecture.',
    monogram: 'JV',
  },
  {
    id: 'ts-javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Languages & Libraries',
    role: 'Interactive Web & Security Utilities',
    description: 'Building client-side validation, threat simulation interfaces, and web-based log analysis utilities.',
    monogram: 'JS',
  },

  // Domain 4: Web Development & Frameworks (5)
  {
    id: 'ts-html5',
    name: 'HTML5',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Semantic Structure & Web Standards',
    description: 'Crafting accessible, semantic markup optimized for modern web standards and responsive interfaces.',
    monogram: 'H5',
  },
  {
    id: 'ts-css3',
    name: 'CSS3',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Responsive Styling & Micro-Animations',
    description: 'Developing responsive UI styling, flexbox/grid layouts, custom keyframes, and CSS design systems.',
    monogram: 'C3',
  },
  {
    id: 'ts-react',
    name: 'React.js',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Frontend Framework & State Management',
    description: 'Designing modular, component-based user interfaces and interactive dashboards with React hooks.',
    monogram: 'RC',
  },
  {
    id: 'ts-rest-api',
    name: 'REST APIs',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Endpoint Architecture & Integration',
    description: 'Securing and consuming stateless HTTP endpoints, webhook integrations, and structured JSON payloads.',
    monogram: 'RA',
  },
  {
    id: 'ts-deluge',
    name: 'Deluge',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Cloud Automation Scripting',
    description: 'Automating business logic, webhook listeners, and bot workflows in Zoho Cliq and cloud environments.',
    monogram: 'DL',
  },

  // Domain 5: Operating Systems (1)
  {
    id: 'ts-linux',
    name: 'Linux',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Systems Administration & CLI Automation',
    description: 'Command-line fluency, shell scripting, permission models, systemd services, and OS security hardening.',
    monogram: 'LX',
  },

  // Domain 6: Networking (2)
  {
    id: 'ts-tcpip',
    name: 'TCP/IP',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Protocol Stack & Handshake Analysis',
    description: 'Inspecting routing protocols, TCP 3-way handshakes, UDP datagrams, subnetting, and port behaviors.',
    monogram: 'TC',
  },
  {
    id: 'ts-netsec',
    name: 'Network Security',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Perimeter Defense & Firewall Rules',
    description: 'Configuring network segmentation, firewall filtering, intrusion detection (IDS/IPS), and defense in depth.',
    monogram: 'NS',
  },

  // Domain 7: Database Management (1)
  {
    id: 'ts-sql',
    name: 'SQL',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Relational Database Queries & Schema',
    description: 'Writing structured relational queries, schema normalization, index optimization, and injection defense.',
    monogram: 'SQ',
  },

  // Domain 8: Virtualization (1)
  {
    id: 'ts-virtualbox',
    name: 'VirtualBox',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Isolated Virtual Machine Lab',
    description: 'Deploying sandboxed VMs for safe malware detonation, pen-testing exercises, and network testbeds.',
    monogram: 'VB',
  },

  // Domain 9: Development & Deployment Tools (3)
  {
    id: 'ts-git',
    name: 'Git',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Distributed Version Control',
    description: 'Managing repository branches, staging commits, and collaborating through structured git workflows.',
    monogram: 'GT',
  },
  {
    id: 'ts-github',
    name: 'GitHub',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Code Collaboration & CI/CD Actions',
    description: 'Repository hosting, collaborative pull requests, release tagging, and automated continuous workflows.',
    monogram: 'GH',
  },
  {
    id: 'ts-netlify',
    name: 'Netlify',
    category: 'web',
    categoryLabel: 'Web & Cloud',
    role: 'Edge Deployment & Cloud Hosting',
    description: 'Automated CI/CD git-push deployments, edge CDN distribution, and production web application delivery.',
    monogram: 'NL',
  },

  // Domain 10: Technical Libraries (2)
  {
    id: 'ts-opencv',
    name: 'OpenCV',
    category: 'languages',
    categoryLabel: 'Languages & Libraries',
    role: 'Computer Vision & Image Processing',
    description: 'Real-time pixel array manipulation, spatial transformations, and image steganography encoding.',
    monogram: 'CV',
  },
  {
    id: 'ts-numpy',
    name: 'NumPy',
    category: 'languages',
    categoryLabel: 'Languages & Libraries',
    role: 'Numerical Matrix Computation',
    description: 'High-performance n-dimensional array math, numerical algorithms, and vector operations.',
    monogram: 'NP',
  },

  // Plus Application Security Standard
  {
    id: 'ts-owasp10',
    name: 'OWASP Top 10',
    category: 'security',
    categoryLabel: 'Security & Systems',
    role: 'Application Security Standards',
    description: 'Defending against injection, broken access control, SSRF, and cryptographic failures across web architectures.',
    monogram: 'O10',
  },
];
