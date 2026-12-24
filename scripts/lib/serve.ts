import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, resolve, sep } from 'node:path';

const types: Record<string, string> = {
  '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.lottie': 'application/zip', '.md': 'text/markdown; charset=utf-8',
  '.mjs': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.wav': 'audio/wav', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
};

/** Bir klasörü boş bir kapıdan sunar. Kapı her seferinde yenidir: eski bir derleme yanlışlıkla denetlenmez. */
export function serve(folder: string, port = 0): Promise<{ url: string; close: () => void }> {
  const dir = resolve(folder);
  const server = createServer((request, response) => {
    const asked = resolve(join(dir, decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname)));
    const file = existsSync(asked) && statSync(asked).isDirectory() ? join(asked, 'index.html') : asked;
    if ((file !== dir && !file.startsWith(dir + sep)) || !existsSync(file)) return void response.writeHead(404, { 'content-type': 'text/plain' }).end('404');
    response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(file).pipe(response);
  });
  return new Promise((done) => server.listen(port, '127.0.0.1', () => done({ url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, close: () => { server.closeAllConnections(); server.close(); } })));
}

if (import.meta.main) {
  const [folder = '.', port] = process.argv.slice(2);
  console.log((await serve(folder, Number(port ?? 0))).url);
}
