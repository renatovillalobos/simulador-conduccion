// Proceso aparte para un detector (manos o cara). Así el juego no se para mientras se analiza la cámara.
// MediaPipe espera una página. Se le da lo justo: cargar guiones y crear lienzos fuera de pantalla.
self.window = self;
const nada = () => {};
self.document = {
  addEventListener: nada, removeEventListener: nada, getElementById: () => null, querySelector: () => null,
  body: { appendChild: nada }, head: { appendChild: nada },
  createElement(tag) {
    if (tag === 'canvas') { const c = new OffscreenCanvas(1, 1); c.style = {}; c.parentNode = null; c.addEventListener ??= nada; return c; }
    const on = {}, at = {}; return { style: {}, setAttribute(k, v) { at[k] = v; }, addEventListener(k, f) { on[k] = f; }, load() { try { importScripts(at.src); on.load?.({}); } catch (e) { on.error?.(e); } } };
  }
};
self.document.body.appendChild = self.document.head.appendChild = e => { if (e?.load) setTimeout(() => e.load()); return e; };
let det = null, res = null, cv = null, g = null;
onmessage = async ({ data: m }) => {
  try {
    if (m.init) {
      const { kind, base, cdn, own, options } = m.init, file = f => (own.includes(f) ? base : cdn) + f;
      importScripts(file(kind === 'hands' ? 'hands.js' : 'face_detection.js'));
      det = new (kind === 'hands' ? self.Hands : self.FaceDetection)({ locateFile: file });
      det.setOptions(options); det.onResults(r => res = r); await det.initialize(); postMessage({ ready: true });
    } else {
      const b = m.image; if (!cv || cv.width !== b.width || cv.height !== b.height) { cv = new OffscreenCanvas(b.width, b.height); g = cv.getContext('2d'); }
      g.drawImage(b, 0, 0); b.close(); res = null; await det.send({ image: cv });
      postMessage({ id: m.id, out: { multiHandLandmarks: res?.multiHandLandmarks, mundo: res?.multiHandWorldLandmarks, lado: res?.multiHandedness, detections: res?.detections } });
    }
  } catch (e) { postMessage({ id: m.id, error: String(e?.message || e) }); }
};
