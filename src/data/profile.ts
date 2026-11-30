export interface AboutSubsection {
  id: string;
  index: string;
  title: string;
  summary: string;
  body: string;
}

export interface ProfileData {
  fullName: string;
  brandName: string;
  professionalTitle: string;
  brandMessage: string;
  heroDescription: string;
  professionalBio: string;
  aboutHeading: string;
  aboutIntro: string;
  location: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    cgpa: string;
  };
  languages: string[];
  portraitImage: string;
  portraitImageAlt: string;
  profileImage: string;
  profileImageAlt: string;
  interests: string[];
  achievements: string[];
  aboutSubsections: AboutSubsection[];
}

/**
 * Authentic personal profile grounded strictly in Francis Samuvel's resume.
 */
export const profile: ProfileData = {
  fullName: 'Francis Samuvel C',
  brandName: 'FRANCIS.',
  professionalTitle: 'Cybersecurity Student',
  brandMessage: 'Think. Build. Secure.',
  heroDescription:
    'Cybersecurity undergraduate with hands-on experience in vulnerability assessment, incident response fundamentals, and security tooling.',
  professionalBio:
    'B.Tech Information Technology undergraduate (CGPA 8.54) with practical experience in Linux and Windows environments, computer networking, Python scripting, virtualization, SQL/DBMS fundamentals, and security operations.',
  aboutHeading: 'Curious by nature. Secure by design.',
  aboutIntro:
    'Cybersecurity undergraduate with hands-on experience in vulnerability assessment, incident response fundamentals, frontend development, and security tooling.',
  location: 'Puducherry, India',
  education: {
    degree: 'B.Tech – Information Technology',
    institution: 'Manakula Vinayagar Institute of Technology',
    period: '2023 – Present',
    cgpa: '8.54',
  },
  languages: ['English', 'French', 'Tamil'],
  portraitImage: '/assets/aistudio/Francis_Samuvel_c28dd113.jpeg',
  portraitImageAlt: 'Portrait of Francis Samuvel',
  profileImage: '/src/assets/images/about_profile_editorial_1795668432607.jpg',
  profileImageAlt:
    'Minimalist dark cybersecurity research workstation representing Francis Samuvel’s digital workspace',
  interests: [
    'Vulnerability Assessment (OWASP Top 10)',
    'Incident Response & SOC Fundamentals',
    'Log Analysis & Threat Detection',
    'Web Application Security Testing (VAPT)',
    'Threat Intelligence & Incident Triage',
    'Digital Forensics (Basic)',
    'Computer Networking (TCP/IP, OSI)',
    'Frontend Web Development',
  ],
  achievements: [
    'Secured 2nd Place in Protocol Zero CTF by solving 14 challenges and earning 2,800 points.',
    'Identified and responsibly disclosed a Business Logic Vulnerability involving payment parameter tampering.',
    'Ranked among the Top 1% globally on TryHackMe.',
  ],
  aboutSubsections: [
    {
      id: 'profile',
      index: '01',
      title: 'Profile',
      summary: 'Cybersecurity undergraduate focused on enterprise operations, risk management, and practical security tooling.',
      body: 'Pursuing B.Tech in Information Technology at Manakula Vinayagar Institute of Technology, Puducherry (2023 – Present, CGPA 8.54). I combine hands-on vulnerability assessment, incident triage, and responsive web development with strong analytical troubleshooting.',
    },
    {
      id: 'security',
      index: '02',
      title: 'Security Operations',
      summary: 'Hands-on alert triage, threat intelligence correlation, and structured SOC workflows.',
      body: 'Experienced in Linux and Windows environments, computer networking (TCP/IP, OSI), log parsing, and threat intelligence enrichment using VirusTotal, AbuseIPDB, and WHOIS alongside web testing tools including Burp Suite, OWASP ZAP, Nmap, and Wireshark.',
    },
    {
      id: 'engineering',
      index: '03',
      title: 'Engineering & Internships',
      summary: 'Practical experience across enterprise IT, cybersecurity tooling, and embedded IoT systems.',
      body: 'Completed internships at Unilever (Information Technology Intern), Edunet Foundation (Cyber Security Intern, building a Python LSB steganography tool using OpenCV and NumPy), and VEI Technologies Inc. (Internet of Things Intern).',
    },
    {
      id: 'education',
      index: '04',
      title: 'Education & Languages',
      summary: 'Strong academic foundation in Information Technology with multilingual communication.',
      body: 'Currently pursuing B.Tech Information Technology (CGPA 8.54) following schooling at Petit Seminaire Higher Secondary School (HSC) and The Roy International School (SSLC). Fluent in English, French, and Tamil.',
    },
  ],
};
