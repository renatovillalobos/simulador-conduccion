// para probar en tu ordenador: npm install && npm run dev → http://localhost:3000
import fs from 'node:fs'; import path from 'node:path'; import server from './api/ws.js';
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', json: 'application/json', webp: 'image/webp', wasm: 'application/wasm', mp3: 'audio/mpeg' }, R = path.resolve(process.env.RAIZ || 'public');
server.removeAllListeners('request');
server.on('request', (q, r) => { const p = path.join(R, decodeURIComponent(new URL(q.url, 'http://x').pathname)), f = p.endsWith('/') || p === R ? path.join(p, 'index.html') : p; if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end('no'); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream', 'content-length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r); });
server.listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
