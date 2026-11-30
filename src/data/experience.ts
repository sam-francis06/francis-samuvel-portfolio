export interface JourneyEntry {
  id: string;
  index: string;
  title: string;
  organization: string;
  timeframe: string;
  domain?: string;
  description: string;
  highlights: string[];
}

/**
 * Strictly resume-verified work experience and education milestones.
 */
export const journeyEntries: JourneyEntry[] = [
  {
    id: 'unilever-it-intern',
    index: '01',
    title: 'Information Technology Intern',
    organization: 'Unilever',
    timeframe: 'Jun 2025',
    domain: 'IT Operations',
    description: 'Assisted IT operations and gained exposure to enterprise technology environments.',
    highlights: [
      'Assisted IT operations and gained exposure to enterprise technology environments.',
      'Supported internal processes involving data handling and basic system troubleshooting.',
    ],
  },
  {
    id: 'edunet-cyber-intern',
    index: '02',
    title: 'Cyber Security Intern',
    organization: 'Edunet Foundation',
    timeframe: 'May 2025 – Jun 2025',
    domain: 'Cybersecurity',
    description: 'Assisted in cybersecurity projects focused on secure data handling and privacy protection.',
    highlights: [
      'Developed a Python-based steganography tool using LSB encoding, OpenCV, and NumPy.',
      'Documented security concepts and findings for cybersecurity education use.',
    ],
  },
  {
    id: 'vei-iot-intern',
    index: '03',
    title: 'Internet of Things Intern',
    organization: 'VEI Technologies Inc.',
    timeframe: 'Nov 2024',
    domain: 'IoT & Embedded Systems',
    description: 'Completed a 21-day internship focused on IoT system development and sensor integration.',
    highlights: [
      'Completed a 21-day internship focused on IoT system development and sensor integration.',
      'Worked on real-time data collection, embedded systems, and basic automation.',
    ],
  },
  {
    id: 'btech-it',
    index: '04',
    title: 'B.Tech – Information Technology',
    organization: 'Manakula Vinayagar Institute of Technology, Puducherry',
    timeframe: '2023 – Present',
    domain: 'CGPA 8.54',
    description: 'Undergraduate degree in Information Technology.',
    highlights: [
      'Studying computer networks (TCP/IP, OSI), operating systems (Linux, Windows), SQL/DBMS, virtualization, and software engineering.',
      'Prior schooling: Petit Seminaire Higher Secondary School (HSC, 67%) and The Roy International School (SSLC, 80%).',
    ],
  },
];
