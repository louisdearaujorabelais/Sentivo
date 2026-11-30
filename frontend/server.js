// Serveur statique minimal pour le front : `node server.js` puis http://localhost:5173
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 5173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };
http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(__dirname, rel === '/' ? 'index.html' : rel);
  if (rel !== '/' && !rel.startsWith('/assets/') || rel.includes('..')) { res.writeHead(404); return res.end('Not found'); } // seuls index.html et assets/ sont servis
  fs.readFile(file, (e, buf) => {
    if (e) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(buf);
  });
}).listen(PORT, () => console.log(`Sentivo front : http://localhost:${PORT}`));
