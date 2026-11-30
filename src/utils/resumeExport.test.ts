import test from 'node:test';
import assert from 'node:assert/strict';
import { buildResumeText } from './resumeExport';

test('buildResumeText includes verified profile, CGPA, experience, and achievements', () => {
  const text = buildResumeText();
  assert.match(text, /FRANCIS SAMUVEL/);
  assert.match(text, /CGPA: 8\.54/);
  assert.match(text, /Unilever/);
  assert.match(text, /Edunet Foundation/);
  assert.match(text, /Protocol Zero CTF/);
  assert.match(text, /TryHackMe/);
});
