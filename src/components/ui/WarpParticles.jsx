import { useEffect, useRef } from 'react';
import { useLenis } from '../layout/SmoothScroll';

const getStarCount = () =>
  typeof window !== 'undefined' && window.innerWidth < 768 ? 45 : 75;

export default function WarpParticles() {
  const canvasRef = useRef(null);
  const lenis = useLenis();
  const velocityRef = useRef(0);
  const overdriveUntilRef = useRef(0);

  // Listen for 2-second Hyper-Jump overdrive events
  useEffect(() => {
    const onEngage = () => {
      overdriveUntilRef.current = Date.now() + 2000;
    };
    window.addEventListener('hyperjump:engage', onEngage);
    return () => window.removeEventListener('hyperjump:engage', onEngage);
  }, []);

  // Track Lenis velocity + fallback window scroll delta
  useEffect(() => {
    if (lenis) {
      const onScroll = ({ velocity }) => {
        velocityRef.current = Math.abs(velocity || 0);
      };
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }

    let lastY = window.scrollY;
    const onNativeScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      velocityRef.current = Math.min(45, dy * 0.65);
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => window.removeEventListener('scroll', onNativeScroll);
  }, [lenis]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    const depth = 1000;

    const resize = () => {
      const dpr = 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
    };
    resize();
    window.addEventListener('resize', resize);

    const starCount = getStarCount();
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * depth + 1,
      pz: depth,
      isCrimson: i % 4 === 0,
      baseAlpha: 0.35 + Math.random() * 0.3,
    }));

    let smoothedVel = 0;
    let rafId = null;
    let lastDraw = 0;

    const tick = (now = 0) => {
      rafId = requestAnimationFrame(tick);
      if (now - lastDraw < 32) return;
      lastDraw = now;

      const inOverdrive = Date.now() < overdriveUntilRef.current;
      if (inOverdrive) {
        velocityRef.current = Math.max(velocityRef.current, 42);
      }

      smoothedVel += (velocityRef.current - smoothedVel) * (inOverdrive ? 0.22 : 0.12);
      velocityRef.current *= 0.92;

      const speed = 1.6 + Math.min(42, smoothedVel * 0.95);
      const streakFactor = Math.min(1, smoothedVel / 18);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;

        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width * 1.8;
          s.y = (Math.random() - 0.5) * height * 1.8;
          s.z = depth;
          s.pz = depth;
        }

        const k = 320 / s.z;
        const sx = cx + s.x * k;
        const sy = cy + s.y * k;

        const pk = 320 / Math.min(depth, s.pz + streakFactor * 42);
        const px = cx + s.x * pk;
        const py = cy + s.y * pk;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        const depthFade = 1 - s.z / depth;
        const alpha = Math.min(0.65, Math.max(0.35, s.baseAlpha * (0.55 + depthFade * 0.6)));
        const radius = Math.max(0.7, depthFade * 2.1);

        if (streakFactor > 0.08) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = s.isCrimson
            ? `rgba(255, 42, 42, ${alpha.toFixed(2)})`
            : `rgba(242, 239, 233, ${alpha.toFixed(2)})`;
          ctx.lineWidth = radius;
          ctx.lineCap = 'round';
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fillStyle = s.isCrimson
            ? `rgba(255, 42, 42, ${alpha.toFixed(2)})`
            : `rgba(242, 239, 233, ${alpha.toFixed(2)})`;
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
