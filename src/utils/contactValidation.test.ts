import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateContactForm } from './contactValidation';

test('rejects empty contact form with field-specific errors', () => {
  const res = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(res.valid, false);
  assert.equal(res.isSpam, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.subject);
  assert.ok(res.errors.message);
});

test('rejects malformed email and too-short message', () => {
  const res = validateContactForm({
    name: 'Alex',
    email: 'invalid-email',
    subject: 'Security audit',
    message: 'Hi',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.email);
  assert.ok(res.errors.message);
  assert.equal(res.errors.name, undefined);
});

test('blocks automated spam when honeypot is filled', () => {
  const res = validateContactForm({
    name: 'Bot',
    email: 'bot@example.com',
    subject: 'Promo',
    message: 'This is a long enough spam message to pass length checks.',
    honeypot: 'http://spam.example',
  });
  assert.equal(res.valid, false);
  assert.equal(res.isSpam, true);
  assert.ok(res.errors.form);
});

test('accepts valid sanitized contact submission and generates mailto URI', () => {
  const res = validateContactForm({
    name: '  Maya Chen  ',
    email: ' maya@example.org ',
    subject: 'Web security collaboration',
    message: 'Would love to collaborate on a web application security workshop.',
  });
  assert.equal(res.valid, true);
  assert.equal(res.sanitized.name, 'Maya Chen');
  assert.equal(res.sanitized.email, 'maya@example.org');

  const href = buildMailtoHref('samfrancissam06@gmail.com', res.sanitized);
  assert.ok(href.startsWith('mailto:samfrancissam06@gmail.com?subject='));
  assert.match(href, /Maya%20Chen/);
});
