import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { tokensDir } from '../build/load.ts';

test('her renkte `hex` ile `components` aynı rengi söyler', () => {
  let n = 0;
  interface Node { $value?: { hex?: string; components: number[] } }
  const walk = (node: Node | null, path: string) => {
    if (node?.$value?.hex) {
      const hex = `#${node.$value.components.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}`;
      assert.equal(hex, node.$value.hex, path);
      n += 1;
      return;
    }
    for (const [key, child] of Object.entries(node ?? {})) if (typeof child === 'object') walk(child as Node, `${path}.${key}`);
  };
  for (const dir of ['ref/', 'semantic/', 'component/']) for (const f of readdirSync(new URL(dir, tokensDir))) walk(JSON.parse(readFileSync(new URL(dir + f, tokensDir), 'utf8')) as Node, f);
  assert.ok(n >= 37, `${n} renk`);
});
