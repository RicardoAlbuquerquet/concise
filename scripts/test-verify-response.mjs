import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const hook = 'skills/concise/hooks/verify-response.mjs';
function run(input) {
  const result = spawnSync(process.execPath, [hook], { input, encoding: 'utf8' });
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
