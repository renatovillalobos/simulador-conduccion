// De las manos al volante. Sin DOM: recibe puntos de MediaPipe Hands y devuelve ángulo y pedales.
// Coordenadas de vista: en espejo y en altos de imagen (x de 0 a aspecto, y de 0 a 1 hacia abajo).
// Cada mano se sigue por separado: se recorta donde estaba, se pone derecha, se leen sus 21 puntos y se deshace el giro.
const Control = (() => {
  const DEF = { index: 0.8, drop: 1.1, neutral: 0, L: { rest: -0.1, max: 0.85 }, R: { rest: -0.1, max: 0.85 } };
  // Modo libro: el pedal es el índice. dir dice en qué dirección cambia al levantarlo; se aprende en la práctica.
  const DEFBOOK = { ...DEF, L: { rest: 0.05, max: 0.6, dir: [1, 0, 0] }, R: { rest: 0.05, max: 0.6, dir: [1, 0, 0] } };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // Filtro One Euro: quieto cuando no te mueves, rápido cuando sí.
  function euro(minCut, beta, dCut = 1) {
    let x = null, dx = 0, t0 = 0;
    const k = (fc, dt) => 1 / (1 + 1 / (2 * Math.PI * fc * dt));
    return {
      reset() { x = null; dx = 0; },
      next(v, t) {
        if (x === null) { x = v; t0 = t; return v; }
        const dt = Math.max(0.004, t - t0); t0 = t;
        dx += k(dCut, dt) * ((v - x) / dt - dx);
        x += k(minCut + beta * Math.abs(dx), dt) * (v - x);
        return x;
      }
    };
  }

  // Cuánto asoma el pulgar por encima del nudillo del índice, medido en anchos de palma
  // y a lo largo del eje meñique→índice. Al ser relativo a la mano, no cambia al girar el volante.
  function thumb(p) {
    const w = dist(p[5], p[17]) || 1e-6, ux = (p[5].x - p[17].x) / w, uy = (p[5].y - p[17].y) / w;
    const size = Math.max(w, 0.75 * dist(p[0], p[9]));
    return ((p[4].x - p[5].x) * ux + (p[4].y - p[5].y) * uy) / size;
  }
  // El índice comparado con el corazón: cuánto sube, cuánto se estira y cuánto se acerca a la cámara.
  function lift(p) {
    const w = dist(p[5], p[17]) || 1e-6, ux = (p[5].x - p[17].x) / w, uy = (p[5].y - p[17].y) / w, s = Math.max(w, 0.75 * dist(p[0], p[9]));
    const up = (a, b) => ((p[a].x - p[b].x) * ux + (p[a].y - p[b].y) * uy) / s;
    return [up(8, 5) - up(12, 9), (dist(p[5], p[8]) - dist(p[9], p[12])) / s, 0.5 * ((p[12].z || 0) - (p[8].z || 0)) / s];
  }
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function hand(p) {
    const c = [0, 5, 9, 13, 17].reduce((s, i) => ({ x: s.x + p[i].x / 5, y: s.y + p[i].y / 5 }), { x: 0, y: 0 });
    return { p, x: c.x, y: c.y, size: Math.max(dist(p[5], p[17]), 0.75 * dist(p[0], p[9])), thumb: thumb(p), feat: lift(p), ...fingers(p) };
  }
  // Dedos: ~0,4 doblado y ~1 estirado, en tamaños de mano.
  function fingers(p) {
    const size = Math.max(dist(p[5], p[17]), 0.75 * dist(p[0], p[9])), e = [5, 9, 13, 17].map(i => dist(p[i], p[i + 3]) / size);
    return { index: e[0], others: (e[1] + e[2] + e[3]) / 3, open: Math.min(e[0], e[1], e[2]) > 0.8 };
  }
  // Recuadro para el siguiente fotograma, sacado de los puntos de este: derecho, con los dedos hacia arriba y algo de aire alrededor.
  function roi(p) {
    const mx = ((p[6].x + p[14].x) / 2 + p[10].x) / 2, my = ((p[6].y + p[14].y) / 2 + p[10].y) / 2, a = Math.atan2(my - p[0].y, mx - p[0].x) + Math.PI / 2, c = Math.cos(a), n = Math.sin(a);
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const i of [0, 1, 2, 3, 5, 6, 9, 10, 13, 14, 17, 18]) { const u = p[i].x * c + p[i].y * n, v = -p[i].x * n + p[i].y * c; x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); }
    const u = (x0 + x1) / 2, v = (y0 + y1) / 2 - 0.1 * (y1 - y0);
    return { x: u * c - v * n, y: u * n + v * c, side: clamp(Math.max((x1 - x0) * 2, (y1 - y0) * 2, 3.5 * Math.max(dist(p[5], p[17]), 0.75 * dist(p[0], p[9]))), 0.12, 1.4), rot: a }; // nunca más justo que esto: si no, el dedo levantado se sale del recorte
  }
  // Dibuja en un lienzo de n×n el recuadro r de la cámara, en espejo. La mano derecha se voltea para que el modelo vea siempre una izquierda.
  function drawRoi(g, src, aspect, r, n, flip) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#777'; g.fillRect(0, 0, n, n);
    g.translate(n / 2, n / 2); g.scale((flip ? -1 : 1) * n / r.side, n / r.side); g.rotate(-r.rot); g.translate(-r.x, -r.y);
    g.translate(aspect, 0); g.scale(-1, 1); g.drawImage(src, 0, 0, aspect, 1);
  }
  // Puntos del recuadro (−½…½) a coordenadas de vista.
  function undo(P, r, flip) {
    const c = Math.cos(r.rot), s = Math.sin(r.rot), o = [];
    for (let i = 0; i < 21; i++) { const a = (flip ? -1 : 1) * P[i * 3] * r.side, b = P[i * 3 + 1] * r.side; o.push({ x: r.x + a * c - b * s, y: r.y + a * s + b * c, z: P[i * 3 + 2] * r.side }); }
    return o;
  }

  function create() {
    const fa = euro(1.6, 3, 3), fg = { L: euro(2, 1.6, 3), R: euro(2, 1.6, 3) };
    let vel = 0, va = null, vt = 0; // velocidad de giro, para adelantarse al retraso de la cámara
    const st = { cal: structuredClone(DEF), lock: 60, L: null, R: null, seen: { L: -9, R: -9, both: -9 },
      raw: { angle: 0, L: 0, R: 0 }, angle: 0, steer: 0, gas: 0, brake: 0, horn: false, hb: null, events: [], gestures: true, book: false };
    st.freshPedals = () => { fg.L.reset(); fg.R.reset(); };
    const newG = () => ({ on: 0, held: false, spoiled: false, openAt: 0, base: 0, blinkAt: -9 });
    let G = { L: newG(), R: newG() }, hist = [], pend = null;
    st.base = k => G[k].base;
    st.resetGestures = () => { G = { L: newG(), R: newG() }; hist = []; st.hb = null; st.hornT = -9; st.near = 0; st.push = false; st.horn = false; st.events = []; };

    // Índice: al sacarlo cambia el intermitente (interruptor). En cambio manual, toque corto = marcha y mantenido = intermitente. Los dos índices a la vez = claxon.
    function gesture(k, h, t) {
      let g = G[k]; if (t - (g.at ?? t) > 0.3) { G[k] = g = { ...newG(), base: g.base }; } // tras perder la mano se empieza de cero: nada de gestos a medias
      g.at = t; const ix = g.ix = g.ix === undefined ? h.index : g.ix + (h.index - g.ix) * 0.65;
      const z = k === 'L' ? 'R' : 'L', two = G[z].on && !G[z].off && t - st.seen[z] < 0.3;
      if (h.open) { if (!g.openAt) g.openAt = t; g.spoiled = true; }
      else if (ix < 0.7) { g.openAt = 0; g.base = g.base ? g.base + (h.size - g.base) * 0.08 : h.size; }
      const on = !h.open && ix > st.cal.index - (g.on ? 0.15 : 0) && h.others < 0.7;
      if (on) { g.off = 0; if (!g.on) g.on = t; if (two) { // los dos fuera: es el claxon, y se deshace un intermitente recién puesto
        for (const q of [g, G[z]]) { if (t - q.blinkAt < 0.6) st.events.push(['undo']); q.blinkAt = -9; q.spoiled = true; }
        st.hornT = t;
      } else if (!g.held && !g.spoiled && t - g.on > (st.manual ? 0.45 : 0.18)) { g.held = true; g.blinkAt = t; st.events.push(['blink', k]); } }
      else if (ix < st.cal.index - 0.15) { g.off ||= t; if ((g.held || g.spoiled) && t - g.off < 0.12) return; if (g.on && !g.held && !g.spoiled && t - g.on > 0.05) { st.events.push([st.manual ? 'tap' : 'blink', k]); if (!st.manual) g.blinkAt = t; } g.on = 0; g.held = g.spoiled = false; }
    }
    // Freno de mano: una mano cae de golpe y la otra casi no se mueve. Al girar, en cambio, una baja y la otra sube.
    function handbrake(L, R, t) {
      if (!st.hb) {
        if (!L || !R) { if (t - st.seen.both > 0.3) hist = []; return; }
        hist.push({ t, L: L.y, R: R.y, a: st.raw.angle }); hist = hist.filter(q => t - q.t < 0.32);
        // Se compara con cada instante reciente, para que valga también si acabas de girar.
        let sure = false;
        const calm = (t0, j) => { const v = hist.filter(q => q.t >= t0).map(q => q[j]); return Math.max(...v) - Math.min(...v); }; // cuánto se ha movido la otra mano
        for (const o of hist) if (t - o.t > 0.05) for (const [k, j, h] of [['L', 'R', L], ['R', 'L', R]]) {
          const drop = h.y - o[k];
          if ((st.book || !h.open) && drop > st.cal.drop * h.size && calm(o.t, j) < 0.4 * drop) {
            sure = true; if (pend !== k) { pend = k; return; } // un salto suelto del detector no cuenta: hacen falta dos imágenes seguidas
            pend = null; const z = k === 'L' ? R : L, half = (st.span0 || st.span) / 2, a = st.raw.angle = o.a, // el ángulo de antes de soltar la mano
               s = j === 'R' ? 1 : -1;
            st.hb = { k, j, y: o[k], c: { x: z.x - s * half * Math.cos(a), y: z.y - s * half * Math.sin(a) }, a0: a, s, t };
            fa.reset(); vel = 0; hist = []; return;
          }
        }
        if (!sure) pend = null;
      } else {
        const b = st.hb, h = b.k === 'L' ? L : R;
        if (h ? h.y < b.y + 0.5 * h.size : t - st.seen[b.k] > 1.5) { st.hb = null; hist = []; }
        else if (t - st.seen[b.j] > 0.6) st.hb = null;
      }
    }

    st.pisa = { L: false, R: false };
    const pedal = (k, v) => {
      const c = st.cal[k], n = (v - c.rest) / Math.max(0.2, c.max - c.rest), z = (c.dz ?? 0.12) - (st.pisa[k] ? 0.04 : 0); // zona muerta: lo que se mueve el dedo solo al girar; al soltar, algo menos, para que no parpadee
      st.pisa[k] = n > z; return clamp((n - z) / (0.9 - z), 0, 1); // tope un poco antes del máximo
    };

    st.roi = { L: null, R: null }; st.miss = { L: 9, R: 9 }; st.vista = { L: 0, R: 0 };
    // Qué hay que mirar para cada mano en esta imagen: seguirla donde estaba, o buscarla.
    st.pide = (k, aspect, t) => {
      if (st.roi[k]) return { tipo: 'sigue', r: st.roi[k] };
      const z = k === 'L' ? 'R' : 'L', sg = k === 'L' ? 1 : -1, n = st.miss[k], h = st[k], o = st[z];
      let r = null;
      // recién perdida: donde estaba. Si la otra sigue en el volante: enfrente de ella. Si no: en su lado de la imagen.
      if (h && n < 6 && t - st.seen[k] < 0.5 && n % 2 === 0) r = { x: h.x, y: h.y, side: Math.max(0.45, h.size * 5) };
      else if (o && st.miss[z] < 2 && st.span0 && n % 3 !== 2) { const a = st.raw.angle; r = { x: o.x - sg * st.span0 * Math.cos(a), y: o.y - sg * st.span0 * Math.sin(a), side: Math.max(0.6, o.size * 5.5) }; }
      else { const s = n % 2 ? 1 : 0.8; r = { x: aspect / 2 - sg * Math.min(0.42, aspect * 0.24), y: n % 4 > 1 ? 0.5 : 0.62, side: s }; }
      const T = [[0, 0.9], [1.57, -0.6], [0.45, 2.3]][n % 3]; // inclinaciones: dos por imagen, para no retrasar la otra mano
      return { tipo: 'busca', r: { ...r, rot: 0 }, giros: T };
    };
    // res: por cada mano, { p: seguridad, h: parecido a izquierda (1) o derecha (0), P: puntos en su recuadro, r: recuadro }
    st.update = (res, t) => {
      const found = { L: null, R: null };
      for (const k of ['L', 'R']) {
        const q = res[k]; st.roi[k] = null; if (!q || !q.P) continue;
        const old = st[k], sigue = q.tipo === 'sigue', lado = q.h; st.vista[k] = q.p;
        if (q.p < (sigue ? 0.45 : 0.6) || !sigue && lado < 0.35) continue;
        // si durante un rato parece la mano contraria, es que se ha colado la otra
        const g = st.duda ??= { L: 0, R: 0 }; g[k] = lado < 0.25 ? g[k] + 1 : 0; if (g[k] > 5) { g[k] = 0; continue; }
        const h = hand(undo(q.P, q.r, k === 'R')); if (!(h.size > 0.03 && h.size < 0.6)) continue;
        // un salto imposible de una imagen a otra es un error del detector, no la mano
        if (sigue && old && t - st.seen[k] < 0.12 && (Math.hypot(h.x - old.x, h.y - old.y) > 2.2 * old.size || h.size > 1.7 * old.size || h.size < 0.55 * old.size)) continue;
        h.p0 = q.p; if (q.v5) { h.v = q.v5; h.pedal = q.v5[st.book ? 2 : 0]; h.index = st.book ? 0.4 : 0.35 + 0.6 * clamp(q.v5[1], 0, 1.1); h.open = false; h.others = 0.5; } // (de frente, un puño parece una mano abierta: manda el lector de dedos)
        found[k] = h; st.roi[k] = roi(h.p);
      }
      let { L, R } = found; const fresh = t - st.seen.both < 0.6;
      if (L && R && dist(L, R) < 0.8 * Math.max(L.size, R.size)) { // la misma mano en los dos recortes
        const keepL = res.L.h >= res.R.h; if (keepL) { R = null; st.roi.R = null; } else { L = null; st.roi.L = null; }
      }
      
      for (const [k, h] of [['L', L], ['R', R]]) if (h) {
        if (t - st.seen[k] > 0.6) fg[k].reset();
        st.seen[k] = t; st[k] = h; if (st.gestures && !st.book) gesture(k, h, t);
        // Con la mano abierta, el pedal se queda como estaba un momento.
        if (h.v && (st.book || !st.gestures || !G[k].openAt || t - G[k].openAt > 1)) st.raw[k] = fg[k].next(h.pedal, t);
        else if (h.v) ;
        else if (st.book) st.raw[k] = fg[k].next(dot(h.feat, st.cal[k].dir || [1, 0, 0]), t);
        else if (!st.gestures || !G[k].openAt || t - G[k].openAt > 1) st.raw[k] = fg[k].next(h.thumb, t);
      }
      if (st.gestures) handbrake(L, R, t);
      st.horn = st.gestures && t - (st.hornT ?? -9) < 0.12 + st.slack;
      if (st.hb) { // se sigue girando con la mano que queda en el volante
        const b = st.hb, h = b.j === 'L' ? L : R;
        if (h) { const a = Math.atan2((h.y - b.c.y) * b.s, (h.x - b.c.x) * b.s); st.raw.angle = fa.next(st.raw.angle + wrap(a - st.raw.angle), t); st.seen.both = t; }
      }      else if (L && R) {
        // Con un libro la distancia entre manos solo crece si lo acercas a la cámara: eso es el claxon.
        const sp = dist(L, R); if (st.book && st.gestures && fresh) {
          st.near = st.near && t - st.nearT < 1 ? st.near + (sp - st.near) * (st.push ? 0.004 : 0.03) : sp; st.nearT = t;
          const q = sp / st.near; st.push = q > 1 + (st.cal.push ?? 0.14) * (st.push ? 0.5 : 1); if (st.push) st.hornT = t;
        }
        st.span = sp; st.span0 = st.span0 ? st.span0 + (st.span - st.span0) * 0.05 : st.span;
        let a = Math.atan2(R.y - L.y, R.x - L.x);
        if (!fresh) { fa.reset(); st.back = t; } else a = st.raw.angle + wrap(a - st.raw.angle);
        st.raw.angle = fa.next(a, t); st.seen.both = t;
        const dt = t - vt; if (fresh && va !== null && dt > 0.004) vel += (1 - Math.exp(-dt * 32)) * ((a - va) / dt - vel); else vel = 0;
        va = a; vt = t;
      }
      for (const [k, h] of [['L', L], ['R', R]]) st.miss[k] = h ? 0 : st.miss[k] + 1;
      if (st.book) st.horn = st.gestures && t - (st.hornT ?? -9) < 0.12 + st.slack;
      st.now = { L: !!L, R: !!R };
    };

    // Se llama en cada fotograma del juego: si se pierde una mano, se aguanta un momento y luego se suelta.
    st.slack = 0; // en equipos lentos las imágenes llegan más tarde: se da ese margen antes de soltar volante y pedales
    st.read = (t, dt) => {
      if (t - st.seen.both < 0.5 + st.slack) {
        // Predicción: lo que has girado desde que se tomó la imagen. Quieto no predice, para no temblar.
        const s = clamp((Math.abs(vel) - 0.35) / 0.8, 0, 1), lead = st.hb ? 0 : clamp(vel * s * clamp(t - vt, 0, 0.11), -0.35, 0.35);
        st.angle = wrap(st.raw.angle + lead - st.cal.neutral);
        const d = st.angle * 180 / Math.PI, m = Math.max(0, Math.abs(d) - 3);
        const to = Math.sign(d) * Math.min(1, m / (st.lock - 3));
        st.steer = t - (st.back ?? -9) < 0.5 + st.slack ? st.steer + (to - st.steer) * (1 - Math.exp(-7 * dt)) : to; // al volver a coger el volante, sin tirón
      } else { const k = Math.exp(-3 * dt); st.steer *= k; st.angle *= k; }
      // si se pierde la mano, el gas se suelta enseguida y el freno se aguanta un segundo: es lo seguro
      st.gas = t - st.seen.R < 0.35 + st.slack && st.hb?.k !== 'R' ? pedal('R', st.raw.R) : 0;
      st.brake = t - st.seen.L < 1 + st.slack && st.hb?.k !== 'L' ? pedal('L', st.raw.L) : 0;
      return st;
    };
    // Ajuste continuo mientras conduces: reposo y tope de los pulgares, y centro del volante, en pasos muy pequeños.
    st.adapt = (straight) => {
      if (!st.now?.L || !st.now?.R || st.hb || st.horn) return;
      for (const k of ['L', 'R']) { const c = st.cal[k], v = st.raw[k], n = (v - c.rest) / Math.max(0.2, c.max - c.rest); c.max0 ??= c.max;
        if (n < 0) c.rest += (v - c.rest) * 0.02; else if (n < 0.12) c.rest += (v - c.rest) * 0.004; else if (n > 1) c.max = Math.min(c.max0 + 0.25, c.max + (v - c.max) * 0.03); }
      st.cal.neutral0 ??= st.cal.neutral;
      if (straight && Math.abs(st.angle) < 0.07 && Math.abs(vel) < 0.2) st.cal.neutral = clamp(st.cal.neutral + st.angle * 0.004, st.cal.neutral0 - 0.1, st.cal.neutral0 + 0.1);
    };
    return st;
  }
  return { create, thumb, DEF, DEFBOOK, dot, drawRoi, roi, undo };
})();
