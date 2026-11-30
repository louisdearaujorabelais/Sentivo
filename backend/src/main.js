// Racine de composition : assemble les modules et démarre l'API (un seul processus).
const http = require('http');
const { json, buildRouter } = require('./shared/http');

const modules = [require('./modules/catalog'), require('./modules/home'), require('./modules/search')];
const find = buildRouter(modules);
const PORT = process.env.PORT || 3000;
const FRONT_ORIGIN = process.env.FRONT_ORIGIN || 'http://localhost:5173'; // origine autorisée (CORS)

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', FRONT_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const url = new URL(req.url, 'http://localhost');
  const handler = find(req.method, url.pathname);
  if (handler) return handler(req, res, url);
  json(res, { error: 'Not found' }, 404);
}).listen(PORT, () => console.log(`Sentivo API : http://localhost:${PORT}`));
