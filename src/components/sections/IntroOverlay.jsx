import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLenis } from '../layout/SmoothScroll';

export default function IntroOverlay({ onLifted }) {
  const curtainRef = useRef(null);
  const shadowSweepRef = useRef(null);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const touchStartY = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!isDone) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDone, lenis]);

  const triggerLift = useCallback(() => {
    if (isLifting || isDone || !curtainRef.current) return;
    setIsLifting(true);
    onLifted?.();

    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
      },
    });

    tl.to(
      shadowSweepRef.current,
      {
        opacity: 0.9,
        scaleY: 1.4,
        duration: 0.45,
        ease: 'power2.out',
      },
      0
    ).to(
      curtainRef.current,
      {
        yPercent: -100,
        duration: 1.1,
        ease: 'expo.inOut',
      },
      0
    );
  }, [isLifting, isDone, onLifted]);

  useEffect(() => {
    if (isLifting || isDone) return;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > 4) {
        triggerLift();
      }
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      if (Math.abs(touchStartY.current - currentY) > 12) {
        triggerLift();
      }
    };

    const handleKeyDown = (e) => {
      if (['Space', 'Enter', 'ArrowDown', 'PageDown'].includes(e.code)) {
        e.preventDefault();
        triggerLift();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLifting, isDone, triggerLift]);

  if (isDone) return null;

  return (
    <div
      ref={curtainRef}
      onClick={triggerLift}
      role="button"
      tabIndex={0}
      aria-label="Lift backstage curtain"
      data-cursor="OPEN"
      className="fixed inset-0 z-[9000] flex cursor-pointer select-none flex-col justify-between overflow-hidden bg-[#0E0C0A] px-6 py-8 text-[#E7E2DA] will-change-transform md:px-12 md:py-10"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 45%, rgba(255, 240, 220, 0.04) 0%, rgba(5, 5, 7, 0.72) 82%),
          repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.028) 0px,
            rgba(255, 255, 255, 0.028) 1px,
            transparent 1px,
            transparent 14.28%
          ),
          repeating-linear-gradient(
            0deg,
            rgba(255, 245, 230, 0.014) 0px,
            rgba(255, 245, 230, 0.014) 1px,
            transparent 1px,
            transparent 4px
          )
        `,
      }}
    >
      {/* Subtle top & bottom wooden crate / batten framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3 border-b border-white/[0.06] bg-black/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 border-t border-white/[0.06] bg-black/50"
      />

      {/* Top backstage stamp */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8982]">
        <span>BACKDROP // REAR RIGGING</span>
        <span>CRATE-01 // PIET LAB</span>
      </div>

      {/* Center Stamped Typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
        <span className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.38em] text-[#9E978E] sm:text-sm">
          THE BACK OF
        </span>

        <h1
          className="font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#ECE6DC]/90 sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            textShadow: '0 2px 0 rgba(0, 0, 0, 0.85), 0 0 40px rgba(0, 0, 0, 0.5)',
          }}
        >
          AKSHAY SHARMA
        </h1>

        <p className="mt-5 font-mono text-xs tracking-[0.08em] text-[#8E8982] sm:text-sm">
          // If anything breaks, blame the ESP32.
        </p>
      </div>

      {/* Right-edge Interactive Pull Tab */}
      <div className="pointer-events-none fixed right-4 top-1/2 z-20 -translate-y-1/2 sm:right-8">
        <div className="flex animate-bounce items-center gap-2 rounded-full border border-white/[0.14] bg-[#161311]/90 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4F4F5] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <span className="text-[#FF2A2A]">↑</span>
          <span>LIFT HERE</span>
        </div>
      </div>

      {/* Bottom backstage stamp */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8982]">
        <span>HANDLE WITH CARE</span>
        <span>CLICK OR SCROLL UP</span>
      </div>

      {/* Bottom shadow sweep when yanked upward */}
      <div
        ref={shadowSweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-16 h-24 origin-bottom bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 blur-xl"
      />
    </div>
  );
}
