import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildResumeText,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_PATH,
} from './resumeExport';

test('buildResumeText includes verified profile, CGPA, experience, and achievements', () => {
  const text = buildResumeText();
  assert.match(text, /FRANCIS SAMUVEL/);
  assert.match(text, /CGPA: 8\.54/);
  assert.match(text, /Unilever/);
  assert.match(text, /Edunet Foundation/);
  assert.match(text, /Protocol Zero CTF/);
  assert.match(text, /TryHackMe/);
});

test('resume download points to an existing PDF asset in public/', () => {
  assert.ok(RESUME_DOWNLOAD_FILENAME.endsWith('.pdf'));
  const assetPath = path.resolve(process.cwd(), 'public', RESUME_PDF_PATH.replace(/^\/+/, ''));
  assert.ok(fs.existsSync(assetPath), `Missing resume PDF at ${assetPath}`);
});
