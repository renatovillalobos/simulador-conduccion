// Sala en directo: reenvía lo que manda cada jugador a los demás de su misma sala. No guarda nada.
import http from 'node:http';
import { WebSocketServer } from 'ws';

const SALAS = new Map(), MAX = 10, RX = /^[a-z0-9-]{3,40}$/;
const server = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/plain' }); r.end('ok'); });
const wss = new WebSocketServer({ server, maxPayload: 24576 });

wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x'), sala = String(u.searchParams.get('s') || ''), id = String(u.searchParams.get('i') || '');
  if (!RX.test(sala) || !/^[a-z0-9]{8,24}$/.test(id)) return ws.close(1008, 'sala');
  let S = SALAS.get(sala); if (!S) SALAS.set(sala, S = new Map());
  const vieja = S.get(id); if (vieja) { S.delete(id); try { vieja.close(1000); } catch {} }
  if (S.size >= MAX) return ws.close(1013, 'llena');
  S.set(id, ws);
  const a = (t, para) => { for (const [k, w] of S) if (k !== id && (!para || k === para) && w.readyState === 1 && w.bufferedAmount < 262144) w.send(t); };
  let n = 0, t0 = Date.now();
  ws.on('message', (d) => {
    const h = Date.now(); if (h - t0 > 1000) { t0 = h; n = 0; } if (++n > 70) return;
    let m; try { m = JSON.parse(d.toString()); } catch { return; }
    if (!m || typeof m !== 'object') return;
    // el identificador lo pone el servidor, para que nadie se haga pasar por otro
    if (m.x) a(JSON.stringify({ i: id, x: 2 }));
    else if (m.d) a(JSON.stringify({ i: id, d: m.d }), String(m.a || ''));
    else if (m.p) a(JSON.stringify({ i: id, n: +m.n || 0, p: m.p }), m.a ? String(m.a) : '');
  });
  const fuera = () => { if (S.get(id) === ws) { S.delete(id); a(JSON.stringify({ i: id, x: 1 })); if (!S.size) SALAS.delete(sala); } };
  ws.on('close', fuera); ws.on('error', fuera);
});
export default server;
