import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export const AmbientEffects: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.35;
    let cx = mx;
    let cy = my;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mx - 260}px, ${my - 260}px, 0)`;
      }
    };

    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      const animateCursor = () => {
        cx += (mx - cx) * 0.16;
        cy += (my - cy) * 0.16;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${cx - 16}px, ${cy - 16}px, 0)`;
        }
        rafId = requestAnimationFrame(animateCursor);
      };
      rafId = requestAnimationFrame(animateCursor);
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = width < 768 ? 14 : 28;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.35 + 0.12,
      color: i % 3 === 0 ? '114, 156, 255' : '182, 154, 255',
    }));

    let animId = 0;
    const draw = () => {
      if (document.visibilityState === 'visible') {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Cursor-responsive ambient light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="desktop-only-ambient"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(145, 107, 255, 0.12) 0%, rgba(114, 156, 255, 0.05) 40%, transparent 72%)',
          pointerEvents: 'none',
          zIndex: 1,
          willChange: 'transform',
        }}
      />

      {/* Subtle non-blocking cursor ring */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="desktop-only-ambient"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '1px solid rgba(182, 154, 255, 0.42)',
          boxShadow: '0 0 18px rgba(145, 107, 255, 0.25)',
          pointerEvents: 'none',
          zIndex: 2500,
          willChange: 'transform',
        }}
      />

      <style>{`
        .desktop-only-ambient { display: none; }
        @media (pointer: fine) and (min-width: 1024px) {
          .desktop-only-ambient { display: block; }
        }
      `}</style>
    </>
  );
};
