// Serves dist the way Vercel will: clean addresses, the headers from vercel.json, and a real 404.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const { headers } = JSON.parse(await readFile('vercel.json', 'utf8'));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = path === '/' ? '/index.html' : extname(path) ? path : `${path}.html`;
  for (const { source, headers: list } of headers) if (new RegExp(`^${source}$`).test(path)) for (const h of list) res.setHeader(h.key, h.value);
  const body = await readFile(`dist${file}`).catch(() => null);
  res.writeHead(body ? 200 : 404, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(body ?? (await readFile('dist/404.html')));
}).listen(4180);
