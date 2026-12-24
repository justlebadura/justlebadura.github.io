import { useEffect, useRef, useState } from 'react';

const BASE = ['.', '·', ':', '+'];
const CODE = ['/', '\\', '|', '<', '>', '{', '}', '(', ')', '[', ']', ';', '*', '_', '=', '+', '0', '1', '$'];
const HAND = ['.', ':', '-', '=', '+', '*', '%', '$', '#', '@'];

const grad3 = new Float32Array([
  1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0,
  1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1,
  0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
]);
const perm = new Uint8Array(512);
const pm12 = new Uint8Array(512);
(() => {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  let s = 20261022;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = p[i];
    p[i] = p[j];
    p[j] = t;
  }
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    pm12[i] = perm[i] % 12;
  }
})();

const F3 = 1 / 3;
const G3 = 1 / 6;

function noise3(x, y, z) {
  const s = (x + y + z) * F3;
  const i = Math.floor(x + s);
  const j = Math.floor(y + s);
  const k = Math.floor(z + s);
  const t = (i + j + k) * G3;
  const x0 = x - (i - t);
  const y0 = y - (j - t);
  const z0 = z - (k - t);
  let i1, j1, k1, i2, j2, k2;
  if (x0 >= y0) {
    if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
    else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
  } else {
    if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
    else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
    else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
  }
  const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
  const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
  const x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
  const ii = i & 255, jj = j & 255, kk = k & 255;
  let n = 0, tt, g;
  tt = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
  if (tt > 0) { g = pm12[ii + perm[jj + perm[kk]]] * 3; tt *= tt; n += tt * tt * (grad3[g] * x0 + grad3[g + 1] * y0 + grad3[g + 2] * z0); }
  tt = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
  if (tt > 0) { g = pm12[ii + i1 + perm[jj + j1 + perm[kk + k1]]] * 3; tt *= tt; n += tt * tt * (grad3[g] * x1 + grad3[g + 1] * y1 + grad3[g + 2] * z1); }
  tt = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
  if (tt > 0) { g = pm12[ii + i2 + perm[jj + j2 + perm[kk + k2]]] * 3; tt *= tt; n += tt * tt * (grad3[g] * x2 + grad3[g + 1] * y2 + grad3[g + 2] * z2); }
  tt = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
  if (tt > 0) { g = pm12[ii + 1 + perm[jj + 1 + perm[kk + 1]]] * 3; tt *= tt; n += tt * tt * (grad3[g] * x3 + grad3[g + 1] * y3 + grad3[g + 2] * z3); }
  return 32 * n;
}

function drawAdamHand(ctx, side, w, h, progress) {
  ctx.save();
  const travel = (1 - progress) * w * 0.16;
  if (side === 'left') {
    ctx.translate(-travel, 0);
  } else {
    ctx.translate(w + travel, 0);
    ctx.scale(-1, 1);
  }

  const cy = h * 0.46;
  const s = Math.min(w / 1280, h / 736);
  ctx.translate(0, cy);
  ctx.scale(s, s);

  const grad = ctx.createLinearGradient(0, -130, 560, 120);
  grad.addColorStop(0, '#181818');
  grad.addColorStop(0.32, '#4a4a4a');
  grad.addColorStop(0.65, '#a8a8a8');
  grad.addColorStop(0.9, '#e8e8e8');
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(-40, -58);
  ctx.bezierCurveTo(110, -64, 210, -58, 285, -42);
  ctx.bezierCurveTo(330, -34, 365, -24, 398, -18);
  ctx.bezierCurveTo(455, -18, 515, -12, 558, -4);
  ctx.bezierCurveTo(570, -1, 570, 8, 555, 11);
  ctx.bezierCurveTo(508, 15, 452, 16, 405, 18);
  ctx.bezierCurveTo(445, 22, 482, 30, 495, 38);
  ctx.bezierCurveTo(502, 44, 496, 51, 482, 50);
  ctx.bezierCurveTo(448, 46, 412, 42, 382, 42);
  ctx.bezierCurveTo(415, 50, 442, 60, 448, 70);
  ctx.bezierCurveTo(452, 77, 442, 83, 426, 80);
  ctx.bezierCurveTo(396, 74, 366, 68, 342, 68);
  ctx.bezierCurveTo(368, 78, 386, 88, 388, 98);
  ctx.bezierCurveTo(389, 105, 377, 108, 362, 103);
  ctx.bezierCurveTo(334, 94, 302, 88, 272, 92);
  ctx.bezierCurveTo(210, 98, 120, 74, -40, 68);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(285, -38);
  ctx.bezierCurveTo(335, -66, 392, -62, 420, -48);
  ctx.bezierCurveTo(432, -41, 426, -30, 408, -28);
  ctx.bezierCurveTo(372, -26, 336, -22, 305, -14);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export default function CreationIntro() {
  const leftCanvasRef = useRef(null);
  const rightCanvasRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio-intro-done') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (done) return undefined;

    const leftCanvas = leftCanvasRef.current;
    const rightCanvas = rightCanvasRef.current;
    if (!leftCanvas || !rightCanvas) return undefined;

    const leftCtx = leftCanvas.getContext('2d');
    const rightCtx = rightCanvas.getContext('2d');
    const master = document.createElement('canvas');
    const mCtx = master.getContext('2d');
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });

    let rafId = 0;
    const startTime = performance.now();
    const duration = 1750;

    const renderFrame = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const timeSec = elapsed * 0.001;
      setPercent(Math.round(eased * 100));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (master.width !== w * dpr || master.height !== h * dpr) {
        master.width = w * dpr;
        master.height = h * dpr;
        leftCanvas.width = w * dpr;
        leftCanvas.height = h * dpr;
        rightCanvas.width = w * dpr;
        rightCanvas.height = h * dpr;
        offscreen.width = w;
        offscreen.height = h;
      }

      offCtx.clearRect(0, 0, w, h);
      drawAdamHand(offCtx, 'left', w, h, eased);
      drawAdamHand(offCtx, 'right', w, h, eased);

      const imgData = offCtx.getImageData(0, 0, w, h).data;

      mCtx.save();
      mCtx.scale(dpr, dpr);
      mCtx.fillStyle = '#000000';
      mCtx.fillRect(0, 0, w, h);

      const glow = mCtx.createRadialGradient(w / 2, h * 0.46, 2, w / 2, h * 0.46, 125);
      glow.addColorStop(0, `rgba(255, 255, 255, ${0.16 * eased})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      mCtx.fillStyle = glow;
      mCtx.fillRect(0, 0, w, h);

      const cellW = 8;
      const cellH = 13;
      mCtx.font = '11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      mCtx.textBaseline = 'top';

      let row = 0;
      for (let y = 0; y < h; y += cellH) {
        let col = 0;
        for (let x = 0; x < w; x += cellW) {
          const idx = (y * w + x) * 4;
          const lum = imgData[idx];
          const n = noise3(col * 0.08, row * 0.08, timeSec * 1.15);

          if (lum > 14) {
            const norm = lum / 255;
            if (norm < 0.25 && n > 0.35) {
              const codeIdx = Math.abs(Math.floor((n + 1) * 9.5)) % CODE.length;
              mCtx.fillStyle = `rgba(236, 236, 236, ${(0.18 + norm * 0.5).toFixed(2)})`;
              mCtx.fillText(CODE[codeIdx], x, y);
            } else {
              const jitter = n * 0.14;
              const charIdx = Math.max(
                0,
                Math.min(HAND.length - 1, Math.floor((norm + jitter) * (HAND.length - 1)))
              );
              const alpha = 0.22 + norm * 0.76;
              mCtx.fillStyle = `rgba(236, 236, 236, ${alpha.toFixed(2)})`;
              mCtx.fillText(HAND[charIdx], x, y);
            }
          } else {
            const b = n * 0.5 + 0.5;
            if (b > 0.42 && (row + col) % 2 === 0) {
              const dot = BASE[Math.floor(b * BASE.length) % BASE.length];
              mCtx.fillStyle = `rgba(255, 255, 255, ${(0.03 + b * 0.05).toFixed(3)})`;
              mCtx.fillText(dot, x, y);
            }
          }
          col++;
        }
        row++;
      }

      mCtx.restore();

      leftCtx.clearRect(0, 0, leftCanvas.width, leftCanvas.height);
      leftCtx.drawImage(master, 0, 0);
      rightCtx.clearRect(0, 0, rightCanvas.width, rightCanvas.height);
      rightCtx.drawImage(master, 0, 0);

      if (t < 1) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        setTimeout(() => {
          setOpening(true);
          setTimeout(() => {
            try {
              sessionStorage.setItem('portfolio-intro-done', '1');
            } catch {
              // ignore storage errors
            }
            setDone(true);
          }, 850);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [done]);

  if (done) return null;

  return (
    <div className={`creation-intro${opening ? ' is-open' : ''}`} aria-hidden="true">
      <div className="creation-curtain creation-curtain-left">
        <canvas ref={leftCanvasRef} className="creation-canvas" />
      </div>
      <div className="creation-curtain creation-curtain-right">
        <canvas ref={rightCanvasRef} className="creation-canvas" />
      </div>
      <div className="creation-counter">{percent} %</div>
    </div>
  );
}
