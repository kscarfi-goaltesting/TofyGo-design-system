import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, resolve, sep } from 'node:path';

const types: Record<string, string> = {
  '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.lottie': 'application/zip', '.md': 'text/markdown; charset=utf-8',
  '.mjs': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.wav': 'audio/wav', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
};

/**
 * Bir klasörü boş bir kapıdan, GitHub Pages gibi sunar. Kapı her seferinde yenidir: eski bir derleme yanlışlıkla denetlenmez.
 * `base` ("/TofyGo-design-system"): site yayında alt klasörde durur; kökten başlayan bir adres burada da kırılır.
 * `unref` çağrılırsa sunucu betiği açık tutmaz, onunla birlikte biter.
 * `slow` çağrılınca her yanıt o kadar milisaniye geç gelir. Yayındaki ağ da gecikir: hızlı makinede görünmeyen yarış orada çıkar.
 */
export interface Served { url: string; close: () => void; unref: () => void; slow: (delay: number) => void }
export function serve(folder: string, port = 0, base = ''): Promise<Served> {
  const dir = resolve(folder);
  let wait = 0;
  const server = createServer(async (request, response) => {
    if (wait) await new Promise((next) => setTimeout(next, wait));
    const { pathname, search } = new URL(request.url ?? '/', 'http://x');
    const asked = pathname.startsWith(`${base}/`) ? resolve(join(dir, decodeURIComponent(pathname.slice(base.length)))) : '';
    const inside = asked === dir || asked.startsWith(dir + sep);
    const isFolder = inside && existsSync(asked) && statSync(asked).isDirectory();
    if (isFolder && !pathname.endsWith('/')) return void response.writeHead(301, { location: `${pathname}/${search}` }).end();
    const file = isFolder ? join(asked, 'index.html') : asked;
    const found = inside && existsSync(file);
    const lost = join(dir, '404.html');
    if (!found && !existsSync(lost)) return void response.writeHead(404, { 'content-type': 'text/plain' }).end('404');
    const sent = found ? file : lost;
    response.writeHead(found ? 200 : 404, { 'content-type': types[extname(sent)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(sent).pipe(response);
  });
  return new Promise((done) => server.listen(port, '127.0.0.1', () => done({
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}${base}`,
    close: () => { server.closeAllConnections(); server.close(); },
    unref: () => server.unref(),
    slow: (delay) => { wait = delay; },
  })));
}

if (import.meta.main) {
  const [folder = '.', port, base, delay] = process.argv.slice(2);
  const served = await serve(folder, Number(port ?? 0), base);
  if (delay) served.slow(Number(delay));
  console.log(served.url);
}
