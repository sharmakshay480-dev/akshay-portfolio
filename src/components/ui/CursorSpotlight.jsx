import { useEffect, useRef, useState } from 'react';

export default function CursorSpotlight() {
  const lightRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let rafId = null;

    const tick = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.14;
      current.y += dy * 0.14;

      if (lightRef.current) {
        lightRef.current.style.background = `radial-gradient(480px circle at ${current.x.toFixed(1)}px ${current.y.toFixed(1)}px, rgba(255, 220, 210, 0.085) 0%, rgba(255, 42, 42, 0.04) 38%, rgba(5, 5, 7, 0) 72%)`;
      }

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={lightRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9985]"
    />
  );
}
