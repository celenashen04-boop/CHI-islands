import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

test('hosted workbench protects pages and APIs and seeds its own garden', {timeout:15_000}, async t => {
  const volume = await mkdtemp(join(tmpdir(), 'chi-workbench-test-'));
  const password = 'railway-test-password-only'.repeat(2);
  const origin = 'https://workbench-test.up.railway.app';
  const server = spawn(process.execPath, ['server.mjs'], {
    env: {...process.env, VERCEL:'0', PORT:'0', HOST:'127.0.0.1', RAILWAY_SERVICE_ID:'workbench-test',
      RAILWAY_VOLUME_MOUNT_PATH:volume, TED_ORIGIN:origin, TED_HOSTED_WORKBENCH:'1',
      TED_WORKBENCH_PASSWORD:password},
    stdio:['ignore','pipe','pipe'],
  });
  t.after(async () => {
    if (server.exitCode === null) {
      const exited = once(server, 'exit');
      server.kill();
      await exited;
    }
    await rm(volume, {recursive:true, force:true});
  });
  const base = await new Promise((resolve, reject) => {
    let errors = '';
    server.stderr.setEncoding('utf8').on('data', data => errors += data);
    server.once('exit', code => reject(new Error('Test server exited with ' + code + ' ' + errors)));
    server.stdout.setEncoding('utf8').on('data', data => {
      const address = data.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (address) resolve(address[0]);
    });
  });
  const authorization = 'Basic ' + Buffer.from('workbench:' + password).toString('base64');
  const route = path => base + path + '?workbench=1';
  const postHeaders = {Origin:origin, 'X-TED-Island':'garden', 'Content-Type':'application/json'};
  assert.equal((await fetch(base + '/api/health')).status, 200);
  assert.equal((await fetch(base + '/workbench')).status, 401);
  assert.equal((await fetch(route('/api/workbench/enter'), {method:'POST', headers:postHeaders})).status, 401);
  assert.equal((await fetch(base + '/workbench', {headers:{authorization}})).status, 200);

  const entry = await fetch(route('/api/workbench/enter'), {
    method:'POST', headers:{...postHeaders, authorization}, body:'{}',
  });
  assert.equal(entry.status, 200);
  const session = entry.headers.get('Set-Cookie');
  assert.match(session, /; HttpOnly; SameSite=Strict; Secure/);
  const cookie = session.split(';')[0];
  assert.equal((await fetch(route('/api/garden'), {headers:{cookie}})).status, 401);
  const {plants} = await (await fetch(route('/api/garden'), {headers:{authorization, cookie}})).json();
  assert.equal(plants.length, 24);
  assert.ok(plants.every(plant => plant.island !== plant.originalIsland));
  assert.ok((await stat(join(volume, 'resident-workbench', 'garden.sqlite'))).isFile());
});
