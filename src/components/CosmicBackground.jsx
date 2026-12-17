import { useEffect, useRef } from 'react';
import { usePortfolio } from './PortfolioContext';

export function CosmicBackground() {
  const { theme } = usePortfolio();
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nodes = [];
    const buildNodes = () => {
      nodes.length = 0;
      const count = width < 768 ? 34 : 64;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: Math.random() * 1.6 + 0.7,
          alpha: Math.random() * 0.45 + 0.2,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const pointer = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = 0;
    let tick = 0;

    const drawFrame = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const isLight = themeRef.current === 'light';
      const dotRgb = isLight ? '6, 148, 219' : '255, 255, 255';
      const accentRgb = isLight ? '6, 148, 219' : '217, 119, 36';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 10 && dist < 170) {
              n.x += (dx / dist) * 0.14;
              n.y += (dy / dist) * 0.14;
            }
          }
        }

        const twinkle = prefersReducedMotion
          ? n.alpha
          : n.alpha * (0.72 + 0.28 * Math.sin(tick + n.pulsePhase));

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${twinkle.toFixed(3)})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            const lineAlpha = (1 - dist / 125) * (isLight ? 0.11 : 0.08);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${dotRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (pointer.active && !prefersReducedMotion) {
          const dxp = pointer.x - n.x;
          const dyp = pointer.y - n.y;
          const pDist = Math.hypot(dxp, dyp);
          if (pDist < 170) {
            const pAlpha = (1 - pDist / 170) * 0.24;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top volumetric light beam */}
      <div
        className="absolute -top-44 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--beam-color) 0%, var(--beam-secondary) 55%, transparent 80%)',
        }}
      />

      {/* Subtle diagonal light rays */}
      <div
        className="absolute top-0 left-1/2 h-[65vh] w-[90vw] max-w-5xl -translate-x-1/2 opacity-60"
        style={{
          background:
            'conic-gradient(from 180deg at 50% -10%, transparent 155deg, var(--beam-secondary) 172deg, var(--beam-color) 180deg, var(--beam-secondary) 188deg, transparent 205deg)',
          maskImage: 'linear-gradient(to bottom, black 20%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 95%)',
        }}
      />

      {/* Interactive 60fps Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
