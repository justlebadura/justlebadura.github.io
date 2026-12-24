import { useEffect, useRef, useState } from 'react';
import { useVisitor, VISITOR_PROFILES } from '../context/VisitorContext';

const RAMP = ' .:-=+*#%@';

function drawHandSilhouette(ctx, side, w, h, progress) {
  ctx.save();
  // Converge from outer edges toward center as progress goes 0 -> 1
  const travel = (1 - progress) * w * 0.14;
  if (side === 'left') {
    ctx.translate(-travel, 0);
  } else {
    ctx.translate(w + travel, 0);
    ctx.scale(-1, 1);
  }

  const cy = h * 0.48;
  const scale = Math.min(w / 1280, h / 740) * 1.05;
  ctx.translate(w * 0.04, cy);
  ctx.scale(scale, scale);

  // Soft volumetric gradient for realistic ASCII shading
  const grad = ctx.createLinearGradient(0, -140, 480, 120);
  grad.addColorStop(0, '#1a1a1a');
  grad.addColorStop(0.35, '#6e6e6e');
  grad.addColorStop(0.75, '#d8d8d8');
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;

  // Forearm & wrist
  ctx.beginPath();
  ctx.moveTo(-120, -48);
  ctx.quadraticCurveTo(90, -56, 220, -42);
  ctx.quadraticCurveTo(300, -34, 345, -18);
  // Index finger reaching out
  ctx.quadraticCurveTo(420, -18, 495, -6);
  ctx.quadraticCurveTo(512, 0, 495, 8);
  ctx.quadraticCurveTo(420, 12, 352, 16);
  // Middle / ring / pinky curl
  ctx.quadraticCurveTo(392, 24, 412, 36);
  ctx.quadraticCurveTo(418, 46, 398, 50);
  ctx.quadraticCurveTo(356, 46, 326, 46);
  ctx.quadraticCurveTo(362, 58, 374, 72);
  ctx.quadraticCurveTo(376, 82, 355, 82);
  ctx.quadraticCurveTo(318, 74, 290, 72);
  // Palm & thumb
  ctx.quadraticCurveTo(235, 84, 155, 68);
  ctx.quadraticCurveTo(50, 56, -120, 62);
  ctx.closePath();
  ctx.fill();

  // Subtle thumb silhouette above/below wrist
  ctx.beginPath();
  ctx.moveTo(235, -36);
  ctx.quadraticCurveTo(295, -68, 348, -58);
  ctx.quadraticCurveTo(362, -52, 346, -40);
  ctx.quadraticCurveTo(305, -32, 265, -20);
  ctx.closePath();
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
    const duration = 1550;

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
      drawHandSilhouette(offCtx, 'left', w, h, eased);
      drawHandSilhouette(offCtx, 'right', w, h, eased);

      const imgData = offCtx.getImageData(0, 0, w, h).data;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Soft radial spark between fingertips
      const glow = ctx.createRadialGradient(w / 2, h * 0.48, 2, w / 2, h * 0.48, 110);
      glow.addColorStop(0, `rgba(255, 255, 255, ${0.14 * eased})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const cellW = 8;
      const cellH = 13;
      ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textBaseline = 'top';

      for (let y = 0; y < h; y += cellH) {
        for (let x = 0; x < w; x += cellW) {
          const idx = (y * w + x) * 4;
          const lum = imgData[idx]; // grayscale R channel
          if (lum > 14) {
            const charIdx = Math.min(
              RAMP.length - 1,
              Math.floor((lum / 255) * (RAMP.length - 1))
            );
            const ch = RAMP[charIdx];
            if (ch !== ' ') {
              const alpha = 0.2 + (lum / 255) * 0.78;
              ctx.fillStyle = `rgba(236, 236, 236, ${alpha.toFixed(2)})`;
              ctx.fillText(ch, x, y);
            }
          }
        }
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
