// `pnpm marka <ad>` adı gerçekten markayı derleyen adıma ulaştırır mı? pnpm eklenen sözü betiğin sonuna yazar.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { root } from '../build/read.ts';

const { scripts } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { scripts: Record<string, string> };

test('olmayan marka adıyla durur ve olanları söyler; hiçbir marka derlenmez', () => {
  const { status, stderr } = spawnSync('sh', ['-c', `${scripts['marka']} boyle-bir-marka-yok`], { cwd: root, encoding: 'utf8' });
  assert.notEqual(status, 0);
  assert.match(stderr, /"boyle-bir-marka-yok" diye bir marka yok\. Olanlar: /);
});

for (const name of Object.keys(scripts).filter((each) => /^marka(:|$)/.test(each)))
  test(`${name} tek bir komuttur: zincirin sonuna eklenen ad ilk adıma gitmez`, () => assert.doesNotMatch(scripts[name]!, /&&|;/));
