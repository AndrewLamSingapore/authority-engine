import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const path = 'AndrewLamSingapore/authority-engine.git';
function invoke(provider, input, token = 'synthetic-test-token', operation = 'get') {
  return spawnSync('sh', ['scripts/mirror-push.sh', '--credential', operation], {
    input, encoding: 'utf8', env: { ...process.env, MIRROR_PROVIDER: provider, MIRROR_TOKEN: token },
  });
}
for (const [provider, host, username] of [['gitee','gitee.com','AndrewLamSingapore'], ['atomgit','atomgit.com','oauth2']]) {
  test('mirror credentials scoped to exact destination: ' + provider, () => {
    const request = (protocol, hostname, repo) => 'protocol=' + protocol + '\nhost=' + hostname + '\npath=' + repo + '\n\n';
    const valid = request('https', host, path);
    const result = invoke(provider, valid);
    assert.equal(result.status, 0);
    assert.equal(result.stdout, 'username=' + username + '\npassword=synthetic-test-token\n');
    for (const input of [request('http',host,path), request('https','example.invalid',path), request('https',host,'other/repo.git'), request('https',host,'')]) {
      const denied = invoke(provider,input);
      assert.equal(denied.status,0);
      assert.equal(denied.stdout,'');
    }
    assert.equal(invoke(provider,valid,'').stdout,'');
    assert.equal(invoke(provider,valid,'synthetic-test-token','store').stdout,'');
    assert.equal(invoke(provider,valid,'synthetic-test-token','erase').stdout,'');
  });
}
test('unsupported mirror provider fails closed', () => {
  const result = invoke('unknown','');
  assert.equal(result.status,1);
  assert.equal(result.stdout,'');
});

test('mirror push uses scoped helper without credentials in arguments or persistent config', () => {
  const dir = mkdtempSync(join(tmpdir(), 'mirror-transport-'));
  try {
    const stub = join(dir, 'git');
    writeFileSync(stub, '#!/bin/sh\nprintf "%s\\n" "$GIT_TERMINAL_PROMPT" "$@"\n', { mode: 0o700 });
    for (const [provider, host] of [['gitee','gitee.com'], ['atomgit','atomgit.com']]) {
      const env = { ...process.env, PATH: dir + ':' + process.env.PATH, MIRROR_PROVIDER: provider, MIRROR_TOKEN: 'synthetic-test-token' };
      const result = spawnSync('sh', ['scripts/mirror-push.sh'], { encoding: 'utf8', env });
      assert.equal(result.status, 0, result.stderr);
      assert.deepEqual(result.stdout.trimEnd().split('\n'), [
        '0', '-c', 'credential.helper=', '-c', 'credential.useHttpPath=true',
        '-c', 'credential.helper=!sh scripts/mirror-push.sh --credential',
        'push', 'https://' + host + '/' + path, 'HEAD:refs/heads/main',
      ]);
      assert.ok(!result.stdout.includes(env.MIRROR_TOKEN));
      const skipped = spawnSync('sh', ['scripts/mirror-push.sh'], { encoding: 'utf8', env: { ...env, MIRROR_TOKEN: '' } });
      assert.equal(skipped.status, 0);
      assert.equal(skipped.stdout.trim(), provider + ' token not set; skipping mirror sync');
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
