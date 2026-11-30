import test from 'node:test';
import assert from 'node:assert/strict';
import { autocompleteCommand, executeTerminalCommand } from './terminalEngine';

test('help command lists all supported portfolio commands', () => {
  const result = executeTerminalCommand('help');
  assert.equal(result.action, 'output');
  const joined = result.lines.map((l) => l.text).join('\n');
  assert.match(joined, /about/);
  assert.match(joined, /skills/);
  assert.match(joined, /projects/);
  assert.match(joined, /contact/);
  assert.match(joined, /clear/);
});

test('about command outputs authentic Francis Samuvel details', () => {
  const result = executeTerminalCommand('ABOUT');
  const joined = result.lines.map((l) => l.text).join('\n');
  assert.match(joined, /FRANCIS SAMUVEL/);
  assert.match(joined, /B\.Tech – Information Technology/);
  assert.match(joined, /8\.54/);
  assert.match(joined, /English, French, Tamil/);
});

test('projects command includes Cyber Council verified URL, SecOps Desk, and LogAnalyzer', () => {
  const result = executeTerminalCommand('projects');
  const joined = result.lines.map((l) => l.text).join('\n');
  assert.match(joined, /Cyber Council/);
  assert.match(joined, /https:\/\/cybercouncil\.netlify\.app\//);
  assert.match(joined, /SecOps Desk/);
  assert.match(joined, /LogAnalyzer/);
});

test('clear command triggers clear action with empty output', () => {
  const result = executeTerminalCommand('  clear  ');
  assert.equal(result.action, 'clear');
  assert.equal(result.lines.length, 0);
});

test('security guard blocks shell metacharacters and restricted commands', () => {
  const injection = executeTerminalCommand('about; rm -rf /');
  assert.equal(injection.action, 'output');
  assert.equal(injection.lines[0].type, 'error');
  assert.match(injection.lines[0].text, /disabled/i);

  const sudoAttempt = executeTerminalCommand('sudo cat /etc/passwd');
  assert.equal(sudoAttempt.lines[0].type, 'error');
});

test('unknown commands return helpful error guidance', () => {
  const unknown = executeTerminalCommand('foobar');
  assert.equal(unknown.lines[0].type, 'error');
  assert.match(unknown.lines[0].text, /Command not found/);
});

test('autocomplete matches unambiguous prefixes', () => {
  assert.equal(autocompleteCommand('pro'), 'projects');
  assert.equal(autocompleteCommand('sk'), 'skills');
  assert.equal(autocompleteCommand('xyz'), null);
});
