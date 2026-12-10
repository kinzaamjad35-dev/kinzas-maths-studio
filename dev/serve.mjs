// Local dev/test server: the static app + the /api handler, laid out like the Vercel deployment.
// /data/* is NOT served (paid content only comes through /api). /cdn/data/* stands in for the file storage.
// Usage: PORT=8095 node dev/serve.mjs
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 8095);
process.env.CODES_FILE ||= path.join(root, 'codes.json');
process.env.CONTENT_DIR ||= path.join(root, 'data');
process.env.CONTENT_BASE_URL ||= `http://127.0.0.1:${port}/cdn`;
process.env.AI_ALLOW_MOCK ||= '1';
if (!process.env.DEV_REAL_AI) process.env.AI_PROVIDER = 'mock'; // never spend real AI credits in local tests
const { default: handler } = await import('../server/app.mjs');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
const PUBLIC_DATA = new Set(['/data/edition.json', '/data/spec_student.json', '/data/videos.json']);
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/api/')) return handler(req, res);
  let p = decodeURIComponent(u.pathname);
  if (p.startsWith('/cdn/data/')) p = p.slice(4);
  else if (p.startsWith('/data/') && !PUBLIC_DATA.has(p)) { res.statusCode = 404; return res.end('not found'); }
  if (p === '/') p = '/index.html';
  if (/(^|\/)\.|\/server\/|\/node_modules\/|\/dev\/|\/test\//.test(p)) { res.statusCode = 404; return res.end('not found'); }
  const f = path.join(root, p);
  if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory()) { res.statusCode = 404; return res.end('not found'); }
  res.setHeader('Content-Type', TYPES[path.extname(f)] || 'application/octet-stream');
  createReadStream(f).pipe(res);
}).listen(port, '127.0.0.1', () => console.log('dev server on http://127.0.0.1:' + port));
