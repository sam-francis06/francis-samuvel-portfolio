import { IMAGES } from '../config/images';

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  domain: string;
  description: string;
  verificationUrl?: string;
  previewImage: string;
  previewAlt: string;
  isOwnerProvided: boolean;
}

/**
 * Selected verified credentials and relevant hands-on training certificates.
 */
export const initialCertificates: CertificateEntry[] = [
  {
    id: 'iso-27001-securium',
    title: 'ISO 27001:2022 Information Security Management System (ISMS)',
    issuer: 'Securium Academy',
    completionDate: '16 Dec 2024',
    domain: 'ISMS & Compliance',
    description:
      'Certified in ISO 27001:2022 Information Security Management System (ISMS) by Securium Academy.',
    previewImage: IMAGES.certificates.iso27001,
    previewAlt: 'Securium Academy ISO 27001:2022 ISMS certificate issued to Francis Samuvel on 16 December 2024',
    isOwnerProvided: true,
  },
  {
    id: 'ibm-cybersecurity-fundamentals',
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM',
    completionDate: '20 Jun 2025',
    domain: 'Cybersecurity',
    description: 'Earned the IBM SkillsBuild Cybersecurity Fundamentals credential.',
    previewImage: IMAGES.certificates.ibmCyberFundamentals,
    previewAlt: 'IBM SkillsBuild Cybersecurity Fundamentals badge and certificate issued 20 June 2025',
    verificationUrl: 'https://www.credly.com/badges/2f2adffe-c485-4c80-8190-7d2ba1c74cf4',
    isOwnerProvided: true,
  },
  {
    id: 'deloitte-cyber-simulation',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte · Forage',
    completionDate: '3 Jun 2025',
    domain: 'Cybersecurity',
    description: 'Completed Deloitte cyber security practical tasks through the Forage job simulation.',
    previewImage: IMAGES.certificates.deloitteSimulation,
    previewAlt: 'Deloitte Cyber Job Simulation certificate of completion issued 3 June 2025',
    isOwnerProvided: true,
  },
  {
    id: 'cisco-ethical-hacker',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    completionDate: '19 Dec 2024',
    domain: 'Ethical Hacking',
    description: 'Earned Ethical Hacker certification from Cisco Networking Academy.',
    previewImage: IMAGES.certificates.ciscoEthicalHacker,
    previewAlt: 'Cisco Networking Academy verified Ethical Hacker course completion certificate dated 19 December 2024',
    isOwnerProvided: true,
  },
  {
    id: 'xm-cyber-exposure-management',
    title: 'Exposure Management Expert',
    issuer: 'XM Cyber',
    completionDate: '27 Dec 2024',
    domain: 'Exposure Management',
    description: 'Earned the XM Cyber Exposure Management Expert credential.',
    previewImage: IMAGES.certificates.xmCyberExpert,
    previewAlt: 'XM Cyber Exposure Management Expert badge issued to Francis Samuvel on 27 December 2024',
    verificationUrl: 'https://www.credly.com/go/NICVRtbe',
    isOwnerProvided: true,
  },
  {
    id: 'tryhackme-advent-of-cyber-2025',
    title: 'Advent of Cyber 2025',
    issuer: 'TryHackMe',
    completionDate: '24 Dec 2025',
    domain: 'Hands-on Labs',
    description: 'Completed 24 cybersecurity challenges in TryHackMe Advent of Cyber 2025.',
    previewImage: IMAGES.certificates.tryHackMeAdvent2025,
    previewAlt: 'TryHackMe Advent of Cyber 2025 certificate recognizing completion of 24 cybersecurity challenges',
    isOwnerProvided: true,
  },
];
