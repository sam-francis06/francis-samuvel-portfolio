/**
 * Centralized image configuration for the portfolio.
 *
 * All image assets live under `public/assets/images/` organized by section.
 * To replace any image, swap the file in `public/assets/images/<category>/`
 * (keeping the same filename) or update its path here — no component edits needed.
 */
export const IMAGES = {
  hero: {
    background: '/assets/images/hero/hero-bg.png',
  },
  profile: {
    portrait: '/assets/images/profile/francis-portrait.jpeg',
  },
  projects: {
    cyberCouncil: '/assets/images/projects/cybercouncil.png',
    secOpsDesk: '/assets/images/projects/secops-desk.jpg',
    logAnalyzer: '/assets/images/projects/log-analyzer.png',
  },
  certificates: {
    iso27001: '/assets/images/certificates/iso27001-securium.png',
    ibmCyberFundamentals:
      '/assets/images/certificates/ibm-cybersecurity-fundamentals-verified.png',
    deloitteSimulation:
      '/assets/images/certificates/deloitte-cyber-job-simulation.png',
    ciscoEthicalHacker: '/assets/images/certificates/cisco-ethical-hacker.png',
    xmCyberExpert:
      '/assets/images/certificates/xm-cyber-exposure-management-expert.png',
    tryHackMeAdvent2025:
      '/assets/images/certificates/tryhackme-advent-of-cyber-2025.jpg',
  },
} as const;
