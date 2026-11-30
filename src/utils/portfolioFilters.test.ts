import test from 'node:test';
import assert from 'node:assert/strict';
import { techStackItems } from '../data/skills';
import {
  createCertificateFromDraft,
  createProjectFromDraft,
  filterTechStack,
  isSafeExternalUrl,
} from './portfolioFilters';

test('isSafeExternalUrl accepts only http/https URLs and blocks unsafe schemes', () => {
  assert.equal(isSafeExternalUrl('https://cybercouncil.netlify.app/'), true);
  assert.equal(isSafeExternalUrl('http://example.com'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,hi'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
  assert.equal(isSafeExternalUrl(''), false);
});

test('filterTechStack returns matching items by category', () => {
  assert.equal(filterTechStack(techStackItems, 'all').length, techStackItems.length);
  const securityTools = filterTechStack(techStackItems, 'security');
  assert.ok(securityTools.length >= 4);
  assert.ok(securityTools.every((item) => item.category === 'security'));
});

test('createProjectFromDraft validates URLs and assigns sequential index', () => {
  const bad = createProjectFromDraft(
    {
      name: 'Scanner',
      category: 'Security Tool',
      description: 'An internal HTTP header verification tool.',
      contribution: 'Sole author',
      technologiesText: 'Python, HTTP',
      featuresText: 'Header checks',
      website: 'javascript:void(0)',
    },
    2,
  );
  assert.ok(bad.error);
  assert.equal(bad.project, undefined);

  const ok = createProjectFromDraft(
    {
      name: 'HeaderGuard',
      category: 'Security Utility',
      description: 'Inspects web application HTTP security headers in real time.',
      contribution: 'Architecture & implementation',
      technologiesText: 'Python, Node.js',
      featuresText: 'CSP verification, HSTS check',
      website: 'https://example.org/headerguard',
    },
    2,
  );
  assert.equal(ok.error, undefined);
  assert.equal(ok.project?.index, '03');
  assert.deepEqual(ok.project?.technologies, ['Python', 'Node.js']);
  assert.equal(ok.project?.securityTools.length, 2);
  assert.equal(ok.project?.securityTools[0]?.name, 'Python');
});

test('createCertificateFromDraft validates verification URL and required fields', () => {
  const invalid = createCertificateFromDraft({
    title: 'A',
    issuer: 'IBM',
    completionDate: 'May 2025',
    domain: 'Cybersecurity',
    description: '',
  });
  assert.ok(invalid.error);

  const valid = createCertificateFromDraft({
    title: 'Web Application Security Fundamentals',
    issuer: 'PortSwigger Academy',
    completionDate: 'March 2026',
    domain: 'Web Security',
    description: 'Completed practical web vulnerability labs.',
    verificationUrl: 'https://portswigger.net/web-security',
  });
  assert.equal(valid.error, undefined);
  assert.equal(valid.certificate?.issuer, 'PortSwigger Academy');
});
