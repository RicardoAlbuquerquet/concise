import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const hook = 'skills/concise/hooks/verify-response.mjs';
const home = mkdtempSync(join(tmpdir(), 'concise-verify-'));
process.on('exit', () => rmSync(home, { recursive: true, force: true }));
function run(input) {
  const result = spawnSync(process.execPath, [hook], { input, encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home } });
  assert.equal(result.status, 0);
  return result.stdout;
}
test('every final response gets a verification pass', () => {
  for (const input of [{stop_hook_active:false}, {}]) {
    const out = JSON.parse(run(JSON.stringify(input)));
    assert.equal(out.decision, 'block');
    assert.match(out.reason, /evidence/);
    assert.match(out.reason, /unverified/);
  }
});
test('resumed stop and malformed input do not block', () => {
  assert.equal(run('{"stop_hook_active":true}'), '');
  assert.equal(run('not json'), '');
});
test('plugin registers the verification hook for Stop', () => {
  const config = JSON.parse(readFileSync('skills/concise/hooks/hooks.json', 'utf8'));
  assert.match(config.hooks.Stop[0].hooks[0].command, /verify-response\.mjs/);
});

test('opt-out disables the stop hook', () => {
  const dir = join(home, '.claude');
  mkdirSync(dir, { recursive: true });
  const marker = join(dir, '.concise-no-verify-stop');
  writeFileSync(marker, '');
  try { assert.equal(run('{\"stop_hook_active\":false}'), ''); }
  finally { rmSync(marker); }
});
