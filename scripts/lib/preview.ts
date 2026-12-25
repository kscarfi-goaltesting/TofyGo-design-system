import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { root } from './components.ts';
import { serve } from './serve.ts';

/**
 * Önizlemenin adresi. Sırayla: verilen adres, açık duran Storybook, ikisi de yoksa yalnızca bu koşu için derlenen önizleme.
 * Derlenen önizleme betikle birlikte biter: arkada sunucu da dosya da kalmaz.
 */
export async function previewOf(native: boolean, given?: string): Promise<string> {
  if (given) return given;
  const open = `http://127.0.0.1:${native ? 6007 : 6006}`;
  const answers = await fetch(open).then(
    ({ ok }) => ok,
    () => false,
  );
  if (answers) return open;
  const folder = mkdtempSync(join(tmpdir(), 'ds-onizleme-'));
  process.on('exit', () => rmSync(folder, { recursive: true, force: true }));
  console.error(`${open} kapalı. Önizleme bu koşu için derleniyor, yaklaşık yarım dakika.`);
  await promisify(execFile)('npx', ['storybook', 'build', '--quiet', '-o', folder], { cwd: `${root}apps/${native ? 'docs-native' : 'docs'}`, maxBuffer: 1e8 });
  const { url, unref } = await serve(folder);
  unref();
  return url;
}
