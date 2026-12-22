// Servidor estático mínimo para validação visual do front sem Worker/D1.
// Serve p4-staging/app/ em http://localhost:8080
import http from 'node:http';
import fs   from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'p4-staging', 'app');
const PORT = 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.ico':  'image/x-icon',
  '.woff2':'font/woff2',
  '.woff': 'font/woff',
};

http.createServer((req, res) => {
  let url = req.url.split('?')[0];
  if (url === '/') url = '/index.html';

  const file = path.join(ROOT, url);

  // Fallback SPA: qualquer caminho sem extensão serve index.html
  const ext = path.extname(file);
  const target = ext ? file : path.join(ROOT, 'index.html');

  fs.readFile(target, (err, data) => {
    if (err) {
      res.writeHead(404); res.end('Not found');
      return;
    }
    const mime = MIME[path.extname(target)] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log(`Servidor local pronto: http://127.0.0.1:${PORT}`);
});
