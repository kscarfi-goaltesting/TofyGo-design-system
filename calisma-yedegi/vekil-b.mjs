// 6007'nin önünde durur; izleyicinin kaçırdığı dosyaları taze ister. Yalnızca GET, yalnızca 127.0.0.1.
import http from 'node:http';
import net from 'node:net';
const stale = /\/(?:screens\/Answer\/Answer|components\/LessonProgress\/LessonProgress\.(?:stories|example|rules|doc))\.tsx?(?:\?|$)/;
const mark = `v=b${Date.now()}`;
const agent = new http.Agent({ keepAlive: true, maxSockets: 64 });
const server = http.createServer((request, response) => {
  const url = stale.test(request.url) && !request.url.includes(mark) ? request.url + (request.url.includes('?') ? '&' : '?') + mark : request.url;
  const up = http.request({ host: '127.0.0.1', port: 6007, agent, path: url, method: request.method, headers: { ...request.headers, host: '127.0.0.1:6007' } }, (answer) => { response.writeHead(answer.statusCode, answer.headers); answer.pipe(response); });
  up.on('error', () => response.writeHead(502).end());
  request.pipe(up);
});
server.on('upgrade', (request, socket, head) => {
  const up = net.connect(6007, '127.0.0.1', () => {
    up.write(`${request.method} ${request.url} HTTP/1.1\r\n${Object.entries({ ...request.headers, host: '127.0.0.1:6007', ...(request.headers.origin && { origin: 'http://127.0.0.1:6007' }) }).map(([name, value]) => `${name}: ${value}`).join('\r\n')}\r\n\r\n`);
    if (head.length) up.write(head);
    up.pipe(socket).pipe(up);
  });
  up.on('error', () => socket.destroy());
  socket.on('error', () => up.destroy());
});
server.listen(6107, '127.0.0.1', () => console.log('hazır 6107'));
