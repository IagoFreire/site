/**
 * Servidor de produção do site: entrega o build do Vite (dist/) para o Cloudflare Tunnel.
 * Sem dependências. Rotas do React Router caem no index.html (SPA).
 *
 * Uso: node scripts/serve.mjs   (porta: variável SITE_PORT, padrão 4173)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = Number(process.env.SITE_PORT) || 4173;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
};

/** Mesmas regras do public/_headers: HTML e service worker sem cache, assets com hash eternos. */
function cacheControl(urlPath, ext) {
  if (urlPath.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (ext === '.html' || urlPath === '/sw.js' || urlPath === '/registerSW.js') return 'no-store';
  return 'public, max-age=3600';
}

/** Caminho dentro de dist/ ou null se tentar sair da pasta. */
function resolveInRoot(urlPath) {
  const target = path.resolve(ROOT, '.' + urlPath);
  return target === ROOT || target.startsWith(ROOT + path.sep) ? target : null;
}

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function send(res, status, filePath, urlPath, method) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': cacheControl(urlPath, ext),
  });
  if (method === 'HEAD') return res.end();
  fs.createReadStream(filePath)
    .on('error', () => res.destroy())
    .pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  const target = resolveInRoot(urlPath);
  if (!target) {
    res.writeHead(403).end();
    return;
  }
  if (isFile(target)) return send(res, 200, target, urlPath, req.method);

  // Arquivo com extensão que não existe (ex.: /assets/velho.js) → 404 de verdade.
  if (path.extname(urlPath)) {
    res.writeHead(404, SECURITY_HEADERS).end('Not found');
    return;
  }
  // Rota do React Router → index.html.
  send(res, 200, path.join(ROOT, 'index.html'), '/index.html', req.method);
});

if (!isFile(path.join(ROOT, 'index.html'))) {
  console.error('[ERRO] dist/index.html não existe. Rode "npm run build" antes.');
  process.exit(1);
}

server.listen(PORT, () => {
  console.log(`Site no ar em http://localhost:${PORT} (servindo ${ROOT})`);
});
