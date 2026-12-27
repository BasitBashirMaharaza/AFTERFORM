import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)), process.env.AFTERFORM_ROOT || '.');
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
export const server = http.createServer((request, response) => {
  let file;
  try { file = path.resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname)); }
  catch { response.writeHead(400).end(); return; }
  if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
  fs.stat(file, (error, stat) => {
    if (error) { response.writeHead(404).end(); return; }
    if (stat.isDirectory()) file = path.join(file, 'index.html');
    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) { response.writeHead(404).end(); return; }
      let start = 0, end = stat.size - 1;
      const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || '');
      if (range) {
        start = Number(range[1]);
        end = range[2] ? Math.min(end, Number(range[2])) : end;
        if (start > end) { response.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end(); return; }
      }
      response.writeHead(range ? 206 : 200, {
        'Content-Type': types[path.extname(file)] || 'application/octet-stream',
        'Content-Length': Math.max(0, end - start + 1),
        'Accept-Ranges': 'bytes',
        ...(range ? { 'Content-Range': `bytes ${start}-${end}/${stat.size}` } : {}),
      });
      if (request.method === 'HEAD' || !stat.size) { response.end(); return; }
      const stream = fs.createReadStream(file, { start, end });
      response.on('close', () => stream.destroy());
      stream.on('error', () => response.destroy()).pipe(response);
    });
  });
});
server.listen(port, host, () => console.log(`AFTERFORM: http://localhost:${port}`));
// Let test runners and terminal sessions shut the preview down cleanly.
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
  server.closeAllConnections();
  server.close(() => process.exit(0));
});
