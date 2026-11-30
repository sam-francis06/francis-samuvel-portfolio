import { profile } from '../data/profile';
import { expertiseCategories, techStackItems } from '../data/skills';
import { initialProjects, type ProjectItem } from '../data/projects';
import { primaryEmail } from '../data/socials';

export interface TerminalLine {
  type: 'command' | 'heading' | 'text' | 'accent' | 'muted' | 'error';
  text: string;
}

export interface TerminalExecutionResult {
  action: 'output' | 'clear';
  lines: TerminalLine[];
}

export const SUPPORTED_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'contact',
  'clear',
] as const;

const RESTRICTED_TOKENS = [
  'sudo',
  'rm',
  'chmod',
  'chown',
  'cat /etc',
  'passwd',
  'nmap',
  'hydra',
  'sqlmap',
  'ssh',
  'curl',
  'wget',
  'nc',
  'bash',
  'sh',
  'eval',
  'exec',
];

const SHELL_METACHAR_REGEX = /[;&|`$<>\\]/;

/**
 * Pure, read-only command parser for the portfolio interactive terminal.
 * Never executes arbitrary shell commands, exposes server data, or simulates unauthorized access.
 */
export function executeTerminalCommand(
  rawInput: string,
  projects: ProjectItem[] = initialProjects,
): TerminalExecutionResult {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return { action: 'output', lines: [] };
  }

  const normalized = trimmed.toLowerCase();

  // Safety boundary: reject shell operators or restricted system commands
  if (
    SHELL_METACHAR_REGEX.test(trimmed) ||
    RESTRICTED_TOKENS.some(
      (token) => normalized === token || normalized.startsWith(`${token} `),
    )
  ) {
    return {
      action: 'output',
      lines: [
        {
          type: 'error',
          text: 'Read-only portfolio workspace: system execution and shell operators are disabled.',
        },
        {
          type: 'muted',
          text: 'Type "help" to view supported read-only portfolio commands.',
        },
      ],
    };
  }

  switch (normalized) {
    case 'clear':
      return { action: 'clear', lines: [] };

    case 'help':
      return {
        action: 'output',
        lines: [
          { type: 'heading', text: 'AVAILABLE COMMANDS' },
          { type: 'accent', text: '  help      — Display available commands' },
          { type: 'text', text: '  about     — Display personal identity, education, and mission' },
          { type: 'text', text: '  skills    — Display cybersecurity, development, and tool domains' },
          { type: 'text', text: '  projects  — Display featured projects and initiatives' },
          { type: 'text', text: '  contact   — Display direct contact channels' },
          { type: 'text', text: '  clear     — Clear terminal output' },
          { type: 'muted', text: 'Tip: Use ArrowUp / ArrowDown for command history and Tab to autocomplete.' },
        ],
      };

    case 'about':
      return {
        action: 'output',
        lines: [
          { type: 'heading', text: `${profile.fullName.toUpperCase()} — ${profile.brandMessage}` },
          { type: 'text', text: `Role:         ${profile.professionalTitle}` },
          {
            type: 'text',
            text: `Education:    ${profile.education.degree} (${profile.education.period}, CGPA ${profile.education.cgpa})`,
          },
          { type: 'text', text: `Institution:  ${profile.education.institution}` },
          {
            type: 'text',
            text: `Languages:    ${profile.languages.join(', ')}`,
          },
          { type: 'muted', text: profile.professionalBio },
        ],
      };

    case 'skills': {
      const lines: TerminalLine[] = [{ type: 'heading', text: 'AREAS OF EXPLORATION' }];
      for (const category of expertiseCategories) {
        lines.push({
          type: 'accent',
          text: `  ${category.label}:`,
        });
        lines.push({
          type: 'text',
          text: `    ${category.items.map((item) => item.name).join(' · ')}`,
        });
      }
      lines.push({
        type: 'muted',
        text: `Core stack (${techStackItems.length} tools): ${techStackItems.map((t) => t.name).join(', ')}`,
      });
      return { action: 'output', lines };
    }

    case 'projects': {
      const lines: TerminalLine[] = [{ type: 'heading', text: 'SELECTED WORK' }];
      for (const project of projects) {
        lines.push({
          type: 'accent',
          text: `  [${project.index}] ${project.name} — ${project.category}`,
        });
        lines.push({
          type: 'text',
          text: `      ${project.description}`,
        });
        if (project.website) {
          lines.push({
            type: 'muted',
            text: `      Live URL: ${project.website}`,
          });
        }
      }
      return { action: 'output', lines };
    }

    case 'contact':
      return {
        action: 'output',
        lines: [
          { type: 'heading', text: 'DIRECT CHANNELS' },
          { type: 'accent', text: `  Email:          ${primaryEmail}` },
          { type: 'text', text: '  TryHackMe:      https://tryhackme.com/p/FrancisSamuvel (Top 1%)' },
          { type: 'text', text: '  CyLab Academy:  https://learn.cylabacademy.org/users/Samenfr (272 challenges)' },
          { type: 'text', text: `  Location:       ${profile.location}` },
          {
            type: 'muted',
            text: 'Use the Contact section below to send a validated message directly.',
          },
        ],
      };

    default:
      return {
        action: 'output',
        lines: [
          {
            type: 'error',
            text: `Command not found: "${trimmed}".`,
          },
          {
            type: 'muted',
            text: 'Type "help" to list valid commands (help, about, skills, projects, contact, clear).',
          },
        ],
      };
  }
}

export function autocompleteCommand(partial: string): string | null {
  const clean = partial.trim().toLowerCase();
  if (!clean) return null;
  const match = SUPPORTED_COMMANDS.find((cmd) => cmd.startsWith(clean));
  return match ?? null;
}
