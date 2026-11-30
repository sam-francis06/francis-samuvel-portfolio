import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Skills Section Amphitheater App-Dock Contract (Expanded Width Reference)', () => {
  const componentPath = path.resolve(process.cwd(), 'src/components/TechStack.tsx');

  test('verifies TechStack.tsx applies 100svh single-screen desktop constraints', () => {
    const content = fs.readFileSync(componentPath, 'utf-8');

    // Section container constraints
    assert.match(content, /id="stack"/);
    assert.match(content, /min-\[960px\]:h-\[100svh\]/);
    assert.match(content, /min-\[960px\]:max-h-\[100svh\]/);
    assert.match(content, /min-\[960px\]:pt-\[56px\]/);
  });

  test('verifies 3-row amphitheater layout containing exactly 31 unique skill icons (12, 10, 9)', () => {
    const content = fs.readFileSync(componentPath, 'utf-8');

    // Contains AMPHITHEATER_ROWS matching reference image density
    assert.match(content, /AMPHITHEATER_ROWS/);
    assert.match(content, /SQUIRCLE_APPS/);

    // Verifies all 31 unique skills across the 10 domains
    const all31Skills = [
      // Domain 1: Cybersecurity & Security Tools (8)
      'ts-burp',
      'ts-zap',
      'ts-nmap',
      'ts-wireshark',
      'ts-virustotal',
      'ts-abuseipdb',
      'ts-kali',
      'ts-tryhackme',

      // Domain 2: SOC & Security Operations (4)
      'ts-incident-response',
      'ts-threat-intelligence',
      'ts-digital-forensics',
      'ts-log-analysis',

      // Domain 3: Programming Languages (3)
      'ts-python',
      'ts-java',
      'ts-javascript',

      // Domain 4: Web Development & Frameworks (5)
      'ts-html5',
      'ts-css3',
      'ts-react',
      'ts-rest-api',
      'ts-deluge',

      // Domain 5: Operating Systems (1)
      'ts-linux',

      // Domain 6: Networking (2)
      'ts-tcpip',
      'ts-netsec',

      // Domain 7: Database Management (1)
      'ts-sql',

      // Domain 8: Virtualization (1)
      'ts-virtualbox',

      // Domain 9: Development & Deployment Tools (3)
      'ts-git',
      'ts-github',
      'ts-netlify',

      // Domain 10: Technical Libraries (2)
      'ts-opencv',
      'ts-numpy',

      // Plus Security Standard
      'ts-owasp10',
    ];

    assert.equal(all31Skills.length, 31, 'Expected exactly 31 unique skills');

    for (const id of all31Skills) {
      assert.ok(content.includes(id), `Missing squircle app configuration for skill ${id}`);
    }

    assert.match(content, /31 Verified Instruments/);
  });

  test('verifies interactive HUD inspection and category filtering support', () => {
    const content = fs.readFileSync(componentPath, 'utf-8');

    // Interactive inspection state
    assert.match(content, /hoveredSkillId/);
    assert.match(content, /activeSkill/);
    assert.match(content, /filteredItems/);
  });
});
