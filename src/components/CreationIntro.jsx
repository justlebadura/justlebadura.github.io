import { useEffect, useRef, useState } from 'react';
import { useVisitor, VISITOR_PROFILES } from '../context/VisitorContext';

const HAND_RAMP = ['.', ':', '-', '=', '+', '*', '%', '$', '#', '@'];
const BG_DOTS = ['.', '·', ':', '+'];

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

  // Volumetric shading gradient from wrist (dim) to fingertips (bright)
  const grad = ctx.createLinearGradient(0, -130, 560, 120);
  grad.addColorStop(0, '#181818');
  grad.addColorStop(0.32, '#4a4a4a');
  grad.addColorStop(0.65, '#a8a8a8');
  grad.addColorStop(0.9, '#e8e8e8');
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;

  // Forearm & wrist
  ctx.beginPath();
  ctx.moveTo(-40, -58);
  ctx.bezierCurveTo(110, -64, 210, -58, 285, -42);
  ctx.bezierCurveTo(330, -34, 365, -24, 398, -18);
  // Extended index finger
  ctx.bezierCurveTo(455, -18, 515, -12, 558, -4);
  ctx.bezierCurveTo(570, -1, 570, 8, 555, 11);
  ctx.bezierCurveTo(508, 15, 452, 16, 405, 18);
  // Middle finger slightly curled
  ctx.bezierCurveTo(445, 22, 482, 30, 495, 38);
  ctx.bezierCurveTo(502, 44, 496, 51, 482, 50);
  ctx.bezierCurveTo(448, 46, 412, 42, 382, 42);
  // Ring finger curled
  ctx.bezierCurveTo(415, 50, 442, 60, 448, 70);
  ctx.bezierCurveTo(452, 77, 442, 83, 426, 80);
  ctx.bezierCurveTo(396, 74, 366, 68, 342, 68);
  // Pinky curled
  ctx.bezierCurveTo(368, 78, 386, 88, 388, 98);
  ctx.bezierCurveTo(389, 105, 377, 108, 362, 103);
  ctx.bezierCurveTo(334, 94, 302, 88, 272, 92);
  // Lower palm & wrist
  ctx.bezierCurveTo(210, 98, 120, 74, -40, 68);
  ctx.closePath();
  ctx.fill();

  // Thumb reaching slightly downward/forward
  ctx.beginPath();
  ctx.moveTo(285, -38);
  ctx.bezierCurveTo(335, -66, 392, -62, 420, -48);
  ctx.bezierCurveTo(432, -41, 426, -30, 408, -28);
  ctx.bezierCurveTo(372, -26, 336, -22, 305, -14);
  ctx.closePath();
  ctx.fill();

  // Subtle knuckle/tendon highlights
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.ellipse(355, -8, 42, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export default function CreationIntro() {
  const { hasChosen, setVisitorType } = useVisitor();
  const canvasRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (hasChosen) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });

    let rafId = 0;
    const startTime = performance.now();
    const duration = 1650;

    const renderFrame = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        offscreen.width = w;
        offscreen.height = h;
      }

      offCtx.clearRect(0, 0, w, h);
      drawAdamHand(offCtx, 'left', w, h, eased);
      drawAdamHand(offCtx, 'right', w, h, eased);

      const imgData = offCtx.getImageData(0, 0, w, h).data;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      // Soft radial spark between fingertips
      const glow = ctx.createRadialGradient(w / 2, h * 0.46, 2, w / 2, h * 0.46, 120);
      glow.addColorStop(0, `rgba(255, 255, 255, ${0.15 * eased})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const cellW = 8;
      const cellH = 13;
      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textBaseline = 'top';

      let row = 0;
      for (let y = 0; y < h; y += cellH) {
        let col = 0;
        for (let x = 0; x < w; x += cellW) {
          const idx = (y * w + x) * 4;
          const lum = imgData[idx];
          if (lum > 14) {
            const charIdx = Math.min(
              HAND_RAMP.length - 1,
              Math.floor((lum / 255) * (HAND_RAMP.length - 1))
            );
            const ch = HAND_RAMP[charIdx];
            const alpha = 0.22 + (lum / 255) * 0.76;
            ctx.fillStyle = `rgba(236, 236, 236, ${alpha.toFixed(2)})`;
            ctx.fillText(ch, x, y);
          } else if ((row + col) % 3 === 0) {
            // Subtle dim background dot matrix like lisandro-bio.pages.dev
            const dot = BG_DOTS[(row * 7 + col * 13) % BG_DOTS.length];
            ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.fillText(dot, x, y);
          }
          col++;
        }
        row++;
      }

      ctx.restore();

      if (t < 1) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        setTimeout(() => setOpened(true), 180);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [hasChosen]);

  if (hasChosen) return null;

  return (
    <div
      className={`creation-intro${opened ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome — select your profile"
    >
      <canvas ref={canvasRef} className="creation-canvas" aria-hidden="true" />

      <div className="creation-counter" aria-hidden="true">
        {percent} %
      </div>

      <div className="creation-prompt">
        <span className="creation-kicker">Libardo Argumedo · Portfolio</span>
        <h2 className="creation-title">Before we begin — who are you?</h2>
        <p className="creation-subtitle">
          I&apos;ll tailor the highlights, projects, and focus to what you&apos;re looking for.
        </p>

        <div className="creation-choices">
          {Object.values(VISITOR_PROFILES).map((profile) => (
            <button
              key={profile.id}
              type="button"
              className="bento-card creation-choice-btn"
              onClick={() => setVisitorType(profile.id)}
            >
              <span className="creation-choice-title">{profile.label}</span>
              <span className="creation-choice-desc">{profile.tagline}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
