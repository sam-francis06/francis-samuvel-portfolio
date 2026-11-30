import type { TechCategoryId, TechStackItem } from '../data/skills';
import type { ProjectItem } from '../data/projects';
import type { CertificateEntry } from '../data/certifications';

/**
 * Validates that an external link uses safe http/https protocols and rejects
 * javascript:, data:, or broken placeholder paths.
 */
export function isSafeExternalUrl(raw?: string): boolean {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function filterTechStack(
  items: TechStackItem[],
  category: TechCategoryId,
): TechStackItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export interface NewProjectDraft {
  name: string;
  category: string;
  description: string;
  contribution: string;
  technologiesText: string;
  featuresText: string;
  website?: string;
  sourceCode?: string;
}

export function createProjectFromDraft(
  draft: NewProjectDraft,
  existingCount: number,
): { project?: ProjectItem; error?: string } {
  const name = draft.name.trim();
  const category = draft.category.trim();
  const description = draft.description.trim();
  const contribution = draft.contribution.trim();

  if (name.length < 2) {
    return { error: 'Project name must be at least 2 characters.' };
  }
  if (category.length < 2) {
    return { error: 'Please specify a project category.' };
  }
  if (description.length < 12) {
    return { error: 'Please enter a concise project description (at least 12 characters).' };
  }

  const website = draft.website?.trim();
  if (website && !isSafeExternalUrl(website)) {
    return { error: 'Live demo link must be a valid https:// or http:// URL.' };
  }

  const sourceCode = draft.sourceCode?.trim();
  if (sourceCode && !isSafeExternalUrl(sourceCode)) {
    return { error: 'Source code link must be a valid https:// or http:// URL.' };
  }

  const technologies = draft.technologiesText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const features = draft.featuresText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const normalizedTechnologies = technologies.length > 0 ? technologies : ['Web Engineering'];
  const securityTools = normalizedTechnologies.slice(0, 3).map((tool) => ({
    name: tool,
    role: 'Project security & build stack',
    detail: `Applied ${tool} during implementation, inspection, and verification of ${name}.`,
  }));

  const nextIndex = String(existingCount + 1).padStart(2, '0');
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return {
    project: {
      id: `${slug || 'project'}-${Date.now()}`,
      index: nextIndex,
      name,
      category,
      description,
      overview: description,
      contribution: contribution || 'Design, implementation, and security verification.',
      features: features.length > 0 ? features : ['Custom engineering build'],
      technologies: normalizedTechnologies,
      securityTools,
      website: website || undefined,
      sourceCode: sourceCode || undefined,
      image: '/src/assets/images/project_cybercouncil_1795668434884.jpg',
      imageAlt: `${name} architectural project preview`,
    },
  };
}

export interface NewCertificateDraft {
  title: string;
  issuer: string;
  completionDate: string;
  domain: string;
  description: string;
  verificationUrl?: string;
}

export function createCertificateFromDraft(
  draft: NewCertificateDraft,
): { certificate?: CertificateEntry; error?: string } {
  const title = draft.title.trim();
  const issuer = draft.issuer.trim();
  const completionDate = draft.completionDate.trim();
  const domain = draft.domain.trim() || 'Cybersecurity';
  const description = draft.description.trim();
  const verificationUrl = draft.verificationUrl?.trim();

  if (title.length < 3) {
    return { error: 'Certificate title must be at least 3 characters.' };
  }
  if (issuer.length < 2) {
    return { error: 'Please specify the issuing organization.' };
  }
  if (!completionDate) {
    return { error: 'Please provide a completion date.' };
  }
  if (verificationUrl && !isSafeExternalUrl(verificationUrl)) {
    return { error: 'Verification link must start with https:// or http://.' };
  }

  return {
    certificate: {
      id: `cert-${Date.now()}`,
      title,
      issuer,
      completionDate,
      domain,
      description:
        description || `Owner-provided credential issued by ${issuer} (${completionDate}).`,
      verificationUrl: verificationUrl || undefined,
      previewImage: '/src/assets/images/cert_ibm_preview_1795668437073.jpg',
      previewAlt: `${title} credential preview emblem`,
      isOwnerProvided: true,
    },
  };
}
