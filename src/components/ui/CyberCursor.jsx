import { useEffect, useRef, useState } from 'react';

export default function CyberCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [shockwave, setShockwave] = useState({ key: 0, x: 0, y: 0 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    let rafId = null;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target instanceof Element ? e.target : null;
      const labeled = target?.closest('[data-cursor]');
      const label = labeled?.getAttribute('data-cursor') || '';
      const interactive = Boolean(
        labeled || target?.closest('a, button, [role="button"], input, textarea, select')
      );

      setCursorLabel(label);
      setIsHovering(interactive);
    };

    const onPointerDown = (e) => {
      setIsClicked(true);
      setShockwave((prev) => ({ key: prev.key + 1, x: e.clientX, y: e.clientY }));
      setTimeout(() => setIsClicked(false), 160);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      setCursorLabel('');
      setIsHovering(false);
    };

    const animateRing = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x.toFixed(2)}px, ${ring.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] hidden md:block transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <style>{`
        @keyframes reticleShock {
          0% {
            transform: translate(-50%, -50%) scale(0.4);
            opacity: 0.9;
          }
          100% {
            transform: translate(-50%, -50%) scale(2.2);
            opacity: 0;
          }
        }
        .reticle-shockwave {
          animation: reticleShock 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Glowing Crimson Center Dot (6px) */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#FF2A2A] shadow-[0_0_12px_rgba(255,42,42,0.9)] transition-[width,height,opacity] duration-150 ${
          hasLabel ? 'h-0 w-0 opacity-0' : isClicked ? 'h-1 w-1 opacity-100' : 'h-[6px] w-[6px] opacity-100'
        }`}
      />

      {/* Delayed Outer Segmented Ring (36px) -> Glass Lens on Hover */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,transform] duration-200 ease-out ${
          hasLabel
            ? 'h-16 w-16 border border-white/60 bg-white/15 mix-blend-difference backdrop-blur-sm'
            : isHovering
              ? 'h-12 w-12 border border-[#FF2A2A] bg-[#FF2A2A]/10 mix-blend-difference'
              : 'h-9 w-9 border border-dashed border-white/40 bg-transparent'
        } ${isClicked ? 'scale-75' : 'scale-100'}`}
      >
        {hasLabel && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Micro Shockwave Ring on Click */}
      {shockwave.key > 0 && (
        <span
          key={shockwave.key}
          style={{ left: shockwave.x, top: shockwave.y }}
          className="reticle-shockwave fixed h-9 w-9 rounded-full border border-[#FF2A2A]"
        />
      )}
    </div>
  );
}
