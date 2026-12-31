import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '../layout/SmoothScroll';
import { portfolioData } from '../../data/portfolioData';

export default function IntroOverlay({ onLifted }) {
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
    if (isLifting || isDone) return;
    setIsLifting(true);
    onLifted?.();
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
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          animate={isLifting ? { y: '-100%' } : { y: '0%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => {
            if (isLifting) {
              setIsDone(true);
            }
          }}
          onClick={triggerLift}
          role="button"
          tabIndex={0}
          aria-label="Lift intro curtain"
          data-cursor="OPEN"
          className="fixed inset-0 z-[9000] flex cursor-pointer select-none flex-col justify-between bg-[#08080A] px-6 py-8 text-[#F4F4F5] md:px-12 md:py-10"
        >
          {/* Subtle atmospheric radial stage light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.06] blur-[130px]"
          />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
            <span>{portfolioData.profile.displayName}</span>
            <span>STAGE // 01</span>
          </div>

          {/* Center prompt */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="mb-5 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2A2A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF2A2A] shadow-[0_0_14px_rgba(255,42,42,0.85)]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8E8E93]">
                CURTAIN READY
              </span>
            </div>

            <p className="font-mono text-xs font-medium uppercase tracking-[0.32em] text-[#F4F4F5] sm:text-sm">
              CLICK / SCROLL TO LIFT
            </p>

            <div className="mt-6 h-10 w-[1px] overflow-hidden bg-white/[0.1]">
              <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1/2 w-full bg-[#FF2A2A]"
              />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93]">
            <span>EMBEDDED AI · FULL-STACK</span>
            <span>SONIPAT, IN</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
