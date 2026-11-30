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

export function triggerResumeDownload(): void {
  const content = buildResumeText();
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Francis_Samuvel_CV.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
