import { profile } from '../data/profile';
import { journeyEntries } from '../data/experience';
import { socialChannels } from '../data/socials';

export function buildResumeText(): string {
  const lines: string[] = [
    profile.fullName.toUpperCase(),
    profile.professionalTitle,
    `${profile.location} | Languages: ${profile.languages.join(', ')}`,
    '',
    'SUMMARY',
    profile.professionalBio,
    '',
    'EDUCATION',
    `${profile.education.degree} — ${profile.education.institution} (${profile.education.period}) | CGPA: ${profile.education.cgpa}`,
    '',
    'EXPERIENCE',
    ...journeyEntries
      .filter((entry) => entry.id !== 'btech-it')
      .map((entry) => `- ${entry.title} at ${entry.organization} (${entry.timeframe}): ${entry.description}`),
    '',
    'KEY ACHIEVEMENTS',
    ...profile.achievements.map((item) => `- ${item}`),
    '',
    'PROFILES',
    ...socialChannels.map((ch) => `- ${ch.label}: ${ch.href ?? ch.handle}`),
  ];

  return lines.join('\n');
}

export const RESUME_PDF_PATH = '/assets/aistudio/Francis_Samuvel_resume_77c603c7.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Francis_Samuvel_Resume.pdf';

export function triggerResumeDownload(): void {
  const link = document.createElement('a');
  link.href = RESUME_PDF_PATH;
  link.download = RESUME_DOWNLOAD_FILENAME;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
