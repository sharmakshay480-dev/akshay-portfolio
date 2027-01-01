import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from '../layout/SmoothScroll';

export default function ChromaticText({
  children,
  className = '',
  scrollReactive = false,
}) {
  const [glitching, setGlitching] = useState(false);
  const timerRef = useRef(null);
  const cooldownRef = useRef(0);
  const lenis = useLenis();

  const triggerPulse = useCallback(() => {
    const now = Date.now();
    if (now < cooldownRef.current) return;
    cooldownRef.current = now + 260;

    if (timerRef.current) clearTimeout(timerRef.current);
    setGlitching(true);
    timerRef.current = setTimeout(() => {
      setGlitching(false);
    }, 150);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Optional high-speed scroll spike trigger
  useEffect(() => {
    if (!scrollReactive) return undefined;

    if (lenis) {
      const onScroll = ({ velocity }) => {
        if (Math.abs(velocity || 0) > 22) {
          triggerPulse();
        }
      };
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }

    let lastY = window.scrollY;
    const onNativeScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (dy > 48) {
        triggerPulse();
      }
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => window.removeEventListener('scroll', onNativeScroll);
  }, [scrollReactive, lenis, triggerPulse]);

  return (
    <span
      onMouseEnter={triggerPulse}
      className={`chromatic-wrap relative inline-block ${glitching ? 'is-glitching' : ''} ${className}`}
    >
      <style>{`
        @keyframes rgbSplitRed {
          0% { transform: translate3d(0, 0, 0); opacity: 0; }
          35% { transform: translate3d(-4px, -1px, 0); opacity: 0.9; }
          70% { transform: translate3d(3px, 1px, 0); opacity: 0.75; }
          100% { transform: translate3d(0, 0, 0); opacity: 0; }
        }
        @keyframes rgbSplitCyan {
          0% { transform: translate3d(0, 0, 0); opacity: 0; }
          35% { transform: translate3d(4px, 1px, 0); opacity: 0.9; }
          70% { transform: translate3d(-3px, -1px, 0); opacity: 0.75; }
          100% { transform: translate3d(0, 0, 0); opacity: 0; }
        }
        .chromatic-wrap.is-glitching .chromatic-r {
          animation: rgbSplitRed 150ms steps(2) forwards;
        }
        .chromatic-wrap.is-glitching .chromatic-c {
          animation: rgbSplitCyan 150ms steps(2) forwards;
        }
      `}</style>

      {/* Base Crisp Layer */}
      <span className="relative z-10 inline-block">{children}</span>

      {/* #FF2A2A Red Channel Offset */}
      <span
        aria-hidden="true"
        className="chromatic-r pointer-events-none absolute inset-0 z-0 select-none text-[#FF2A2A] opacity-0 mix-blend-screen"
      >
        {children}
      </span>

      {/* #00F0FF Cyan Channel Offset */}
      <span
        aria-hidden="true"
        className="chromatic-c pointer-events-none absolute inset-0 z-0 select-none text-[#00F0FF] opacity-0 mix-blend-screen"
      >
        {children}
      </span>
    </span>
  );
}
