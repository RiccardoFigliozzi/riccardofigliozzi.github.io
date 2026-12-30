const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405); return res.end(); }
  let requested;
  try { requested = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end('Richiesta non valida'); }
  let target = path.resolve(root, '.' + requested);
  if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Accesso negato'); }
  try {
    if (fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!fs.statSync(target).isFile()) throw new Error('not a file');
    res.writeHead(200, { 'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(target).on('error', () => res.destroy()).pipe(res);
  } catch { res.writeHead(404); res.end('Pagina non trovata'); }
});
server.on('error', error => { console.error('Impossibile avviare l’anteprima:', error.message); process.exitCode = 1; });
server.listen(8765, '127.0.0.1', () => {
  const url = 'http://127.0.0.1:8765/blog/';
  console.log('Anteprima disponibile su ' + url + '\nLascia aperta questa finestra; chiudila per terminare.');
  if (process.platform === 'win32' && !process.env.BLOG_PREVIEW_NO_OPEN) execFile('rundll32.exe', ['url.dll,FileProtocolHandler', url], error => { if (error) console.log('Apri l’indirizzo nel browser.'); });
});
