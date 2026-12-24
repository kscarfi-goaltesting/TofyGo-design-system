// Bir klasörü boş bir kapıdan sunar ve komutu `--base <adres>` ile koşar: node scripts/serve-and.ts <klasör> <komut…>
import { spawn } from 'node:child_process';
import { serve } from './lib/serve.ts';

const [folder, command, ...rest] = process.argv.slice(2);
const { url, close } = await serve(folder!);
const child = spawn(command!, [...rest, '--base', url], { stdio: 'inherit' });
child.on('exit', (code) => {
  close();
  process.exit(code ?? 1);
});
