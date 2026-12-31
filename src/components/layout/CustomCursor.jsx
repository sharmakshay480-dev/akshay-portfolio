import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();

    finePointer.addEventListener('change', updateEnabled);
    return () => finePointer.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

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
      const cursorTarget = target?.closest('[data-cursor]');
      const label = cursorTarget?.getAttribute('data-cursor') || '';
      setCursorLabel(label);

      const interactive = Boolean(
        cursorTarget || target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setIsHoveringInteractive(interactive);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      setCursorLabel('');
      setIsHoveringInteractive(false);
    };

    const animateRing = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Center magnetic dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#FF2A2A] transition-[width,height,opacity] duration-200 ease-out ${
          hasLabel ? 'h-0 w-0 opacity-0' : 'h-2 w-2 opacity-100'
        }`}
      />

      {/* Trailing ring / expanded label badge */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-out ${
          hasLabel
            ? 'h-16 w-16 border-[#FF2A2A] bg-[#FF2A2A]/90 text-white shadow-[0_0_40px_rgba(255,42,42,0.35)]'
            : isHoveringInteractive
              ? 'h-11 w-11 border-[#FF2A2A]/80 bg-[#FF2A2A]/10'
              : 'h-8 w-8 border-white/30 bg-transparent'
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-white">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
