import { useEffect, useRef, useState } from 'react';

const HAND = ['.', ':', '-', '=', '+', '*', '%', '$', '#', '@'];
const CODE = ['/', '\\', '|', '<', '>', '{', '}', '(', ')', '[', ']', ';', '*', '_', '=', '+', '0', '1', '$'];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const saida = (p) => 1 - Math.pow(1 - p, 2.2);
const meio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

export default function CreationIntro() {
  const canvasRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    img.src = '/images/adam-hands.jpg';

    let rafId = 0;
    let cancelled = false;

    img.onload = () => {
      if (cancelled) return;

      // 1. prepHands() — exact half-res brightness & fingertip detection
      const k0 = 0.5;
      const pw = Math.round(img.naturalWidth * k0);
      const ph = Math.round(img.naturalHeight * k0);
      const pcv = document.createElement('canvas');
      pcv.width = pw;
      pcv.height = ph;
      const pctx = pcv.getContext('2d', { willReadFrequently: true });
      pctx.drawImage(img, 0, 0, pw, ph);
      const raw = pctx.getImageData(0, 0, pw, ph).data;

      // Find horizontal splitX (gap between left & right hands)
      const colSum = new Float32Array(pw);
      for (let x = 0; x < pw; x++) {
        let s = 0;
        for (let y = 0; y < ph; y++) {
          const i = (y * pw + x) * 4;
          s += (raw[i] + raw[i + 1] + raw[i + 2]) / 3;
        }
        colSum[x] = s / ph;
      }
      let splitX = Math.floor(pw * 0.5);
      let minVal = Infinity;
      for (let x = Math.floor(pw * 0.35); x < Math.floor(pw * 0.65); x++) {
        if (colSum[x] < minVal) {
          minVal = colSum[x];
          splitX = x;
        }
      }

      // Find fingertips tipL (rightmost bright pixel < splitX) and tipR (leftmost bright pixel > splitX)
      let tipL = [splitX - 10, ph * 0.5];
      let tipR = [splitX + 10, ph * 0.5];
      for (let x = splitX - 1; x >= 0; x--) {
        let found = false;
        for (let y = 0; y < ph; y++) {
          const i = (y * pw + x) * 4;
          if (raw[i] > 42) {
            tipL = [x, y];
            found = true;
            break;
          }
        }
        if (found) break;
      }
      for (let x = splitX + 1; x < pw; x++) {
        let found = false;
        for (let y = 0; y < ph; y++) {
          const i = (y * pw + x) * 4;
          if (raw[i] > 42) {
            tipR = [x, y];
            found = true;
            break;
          }
        }
        if (found) break;
      }

      const handH = ph * 0.72;
      const hc = document.createElement('canvas');
      const hctx = hc.getContext('2d', { willReadFrequently: true });

      const DUR = 1.9;
      const TOQUE = 0.28;
      const ABRE = 0.9;

      let W = window.innerWidth;
      let H = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let cells = [];
      let midYScreen = H * 0.45;

      const buildGrid = () => {
        W = window.innerWidth;
        H = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);

        hc.width = Math.ceil(W);
        hc.height = Math.ceil(H);
        hctx.fillStyle = '#000';
        hctx.fillRect(0, 0, hc.width, hc.height);

        const px = W / 2;
        const py = Math.round(H * 0.45);
        midYScreen = py;
        const avail = px;
        const grow = 1 + 0.9 * (1 - smooth(420, 900, W));
        const s = Math.min((avail * 1.04 * grow) / tipL[0], (H * 0.46) / handH, 1.35);
        const midY = (tipL[1] + tipR[1]) / 2;
        const L = { x: px, y: py + (tipL[1] - midY) * s };
        const R = { x: px, y: py + (tipR[1] - midY) * s };

        hctx.imageSmoothingQuality = 'high';
        hctx.save();
        hctx.translate(L.x, L.y);
        hctx.scale(s, s);
        hctx.translate(-tipL[0], -tipL[1]);
        hctx.drawImage(pcv, 0, 0, splitX, ph, 0, 0, splitX, ph);
        hctx.restore();

        hctx.save();
        hctx.translate(R.x, R.y);
        hctx.scale(s, s);
        hctx.translate(-tipR[0], -tipR[1]);
        hctx.drawImage(pcv, splitX, 0, pw - splitX, ph, splitX, 0, pw - splitX, ph);
        hctx.restore();

        const data = hctx.getImageData(0, 0, hc.width, hc.height).data;
        const stepX = 7;
        const stepY = 12;
        cells = [];

        for (let y = 0; y < hc.height; y += stepY) {
          for (let x = 0; x < hc.width; x += stepX) {
            const idx = (y * hc.width + x) * 4;
            const lum = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
            if (lum > 16) {
              const norm = lum / 255;
              const ch =
                norm < 0.22 && (x + y) % 5 === 0
                  ? CODE[(x * 7 + y * 13) % CODE.length]
                  : HAND[Math.min(HAND.length - 1, Math.floor(norm * (HAND.length - 1)))];
              cells.push({
                x,
                y,
                side: x < px ? 'L' : 'R',
                ch,
                alpha: 0.18 + norm * 0.8,
              });
            }
          }
        }
      };

      buildGrid();
      window.addEventListener('resize', buildGrid);

      const D0 = W * 0.3;
      const start = performance.now();

      const tick = (now) => {
        if (cancelled) return;
        const elapsed = (now - start) / 1000;
        const MX = W / 2;

        let D = 0;
        let X = 0;
        let faisca = 0;
        let q = 0;
        let p = 1;

        if (elapsed < DUR) {
          p = clamp(elapsed / DUR, 0, 1);
          setPercent(Math.round(p * 100));
          D = D0 * (1 - saida(p));
        } else if (elapsed < DUR + TOQUE) {
          setPercent(100);
          const t2 = (elapsed - DUR) / TOQUE;
          faisca = Math.sin(Math.PI * 0.5 * clamp(t2, 0, 1));
        } else if (elapsed < DUR + TOQUE + ABRE) {
          q = clamp((elapsed - DUR - TOQUE) / ABRE, 0, 1);
          X = (MX + 80) * meio(q);
          faisca = Math.max(0, 1 - (elapsed - DUR - TOQUE) / 0.3);
        } else {
          window.removeEventListener('resize', buildGrid);
          setDone(true);
          return;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        // Two black curtains parting from the center
        ctx.fillStyle = '#000';
        if (X <= 0) {
          ctx.fillRect(0, 0, W, H);
        } else {
          ctx.fillRect(-X, 0, MX, H);
          ctx.fillRect(MX + X, 0, W - MX, H);
        }

        // Radial spark at fingertip meeting point
        const perto = smooth(0.45, 1, p) * (q > 0 ? 1 - q : 1);
        if (perto > 0.01) {
          const R = 70 + 50 * faisca;
          const gr = ctx.createRadialGradient(MX, midYScreen, 0, MX, midYScreen, R);
          gr.addColorStop(0, `rgba(255,255,255,${(0.06 * perto + 0.9 * faisca).toFixed(3)})`);
          gr.addColorStop(0.08, `rgba(255,255,255,${(0.04 * perto + 0.3 * faisca).toFixed(3)})`);
          gr.addColorStop(0.35, `rgba(255,255,255,${(0.015 * perto + 0.06 * faisca).toFixed(3)})`);
          gr.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = gr;
          ctx.fillRect(MX - R, midYScreen - R, R * 2, R * 2);
        }

        // Draw ASCII hand cells shifted by D + X
        const shift = D + X;
        ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.textBaseline = 'top';
        for (let i = 0; i < cells.length; i++) {
          const c = cells[i];
          const drawX = c.side === 'L' ? c.x - shift : c.x + shift;
          if (drawX < -12 || drawX > W + 12) continue;
          ctx.fillStyle = `rgba(236, 236, 236, ${c.alpha.toFixed(2)})`;
          ctx.fillText(c.ch, drawX, c.y);
        }

        // 1px white light slit on the opening curtain edges
        if (X > 0) {
          const luz = 1 - q;
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 * luz).toFixed(3)})`;
          ctx.fillRect(MX - X - 1, 0, 1, H);
          ctx.fillRect(MX + X, 0, 1, H);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [done]);

  if (done) return null;

  return (
    <div className="creation-intro" aria-hidden="true">
      <canvas ref={canvasRef} className="creation-canvas" />
      {percent < 100 && <div className="creation-counter">{percent} %</div>}
    </div>
  );
}
