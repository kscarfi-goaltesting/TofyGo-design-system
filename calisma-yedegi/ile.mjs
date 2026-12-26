// Önizlemeyi yalnızca bir komut sürerken sunar: güncel kodu derler, boş bir kapıda açar, komut bitince kapatıp siler.
//   node ile.mjs [--web] [--native] [--marka kerte] -- <komut>      Komuttaki {web} ve {native} adresle değişir.
//   Örnek: node ile.mjs --web -- node scripts/audit.ts --base {web} button
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = process.env.DS_ROOT ?? '/home/user/tofygo-design-system';
const cut = process.argv.indexOf('--');
const flags = process.argv.slice(2, cut);
const command = process.argv.slice(cut + 1);
if (cut < 0 || command.length === 0) throw new Error('Kullanım: node ile.mjs [--web] [--native] [--marka ad] -- <komut>');
const brand = flags.includes('--marka') ? flags[flags.indexOf('--marka') + 1] : undefined;
const text = command.join(' ');
const wanted = ['web', 'native'].filter((name) => flags.includes(`--${name}`) || text.includes(`{${name}}`));
const env = { ...process.env, ...(brand && { BRAND: brand }), STORYBOOK_DISABLE_TELEMETRY: '1' };
const run = (file, args, options) =>
  new Promise((done) => spawn(file, args, { env, ...options }).on('exit', (code, signal) => done(signal ? 1 : code)));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.m4a': 'audio/mp4', '.wasm': 'application/wasm' };

const home = mkdtempSync('/tmp/claude-0/s/845220281294/scratchpad/onizleme-');
const servers = [];
const close = () => {
  servers.forEach((server) => (server.closeAllConnections(), server.close()));
  rmSync(home, { recursive: true, force: true });
};
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => (close(), process.exit(1)));

const bases = {};
const built = await Promise.all(
  wanted.map(async (name) => {
    const folder = join(home, name);
    const code = await run('bash', ['scripts/slot.sh', 'bash', '-c', `cd apps/${name === 'web' ? 'docs' : 'docs-native'} && npx storybook build --quiet -o ${folder}`], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
    if (code !== 0) return false;
    const server = createServer((request, response) => {
      let path = normalize(join(folder, decodeURIComponent(new URL(request.url, 'http://x').pathname)));
      if (!path.startsWith(folder)) return response.writeHead(403).end();
      if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
      if (!existsSync(path)) return response.writeHead(404).end();
      response.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
      createReadStream(path).pipe(response);
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    servers.push(server);
    bases[name] = `http://127.0.0.1:${server.address().port}`;
    return true;
  }),
);
if (built.includes(false)) {
  close();
  console.error('Önizleme derlenmedi.');
  process.exit(1);
}
const fill = (part) => part.replaceAll('{web}', bases.web ?? '{web}').replaceAll('{native}', bases.native ?? '{native}');
const code = await run(fill(command[0]), command.slice(1).map(fill), { cwd: root, stdio: 'inherit' });
close();
process.exit(code ?? 1);
