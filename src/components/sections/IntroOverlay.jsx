import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useLenis } from '../layout/SmoothScroll';
import { playPortalWhoosh, startAmbientAudio } from '../../utils/soundFx';
import { triggerShockwave } from '../ui/ShockwaveLayer';

export default function IntroOverlay({ onLifted }) {
  const curtainRef = useRef(null);
  const wordmarkRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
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

  // Smooth cursor-tracking pupils (with gentle idle gaze on touch/mobile)
  useEffect(() => {
    if (isDone) return undefined;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = null;
    let lastMouseTime = 0;

    const onMouseMove = (e) => {
      lastMouseTime = performance.now();
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.x = Math.max(-1, Math.min(1, nx)) * 12;
      target.y = Math.max(-1, Math.min(1, ny)) * 7;
    };

    const tick = (now = 0) => {
      // Gentle idle gaze drift when no recent mouse movement (mobile / idle)
      if (now - lastMouseTime > 1600) {
        const t = now * 0.0012;
        target.x = Math.sin(t * 0.9) * 6.5;
        target.y = Math.cos(t * 0.65) * 3;
      }

      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      const transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = transform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = transform;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDone]);

  // Natural occasional blink
  useEffect(() => {
    if (isDone) return undefined;

    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2800 + Math.random() * 2500;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };

    scheduleBlink();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isDone]);

  const triggerLift = useCallback((event) => {
    if (isLifting || isDone || !curtainRef.current) return;
    setIsLifting(true);
    startAmbientAudio();
    playPortalWhoosh();
    triggerShockwave(event?.clientX, event?.clientY);
    onLifted?.();

    gsap.to(curtainRef.current, {
      yPercent: -100,
      duration: 1.1,
      ease: 'expo.inOut',
      onComplete: () => {
        setIsDone(true);
      },
    });
  }, [isLifting, isDone, onLifted]);

  useEffect(() => {
    if (isLifting || isDone) return undefined;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > 4) triggerLift();
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      if (Math.abs(touchStartY.current - currentY) > 12) triggerLift();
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

  const handleWordmarkMove = (e) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) scale(1.02)`;
  };

  const handleWordmarkLeave = () => {
    if (wordmarkRef.current) {
      wordmarkRef.current.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  if (isDone) return null;

  return (
    <div
      ref={curtainRef}
      onClick={triggerLift}
      role="button"
      tabIndex={0}
      aria-label="Lift stage curtain"
      data-cursor="OPEN"
      className="fixed inset-0 z-[9000] flex cursor-pointer select-none flex-col items-center justify-between overflow-hidden bg-[#050507] px-6 py-10 text-[#F2EFE9] will-change-transform md:px-12"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 16.66%)',
      }}
    >
      <style>{`
        @keyframes crimsonShimmer {
          0%, 100% { opacity: 0.92; }
          50% { opacity: 1; }
        }
        .wordmark-shimmer {
          animation: crimsonShimmer 3.2s ease-in-out infinite;
          text-shadow: 0 0 28px rgba(255, 42, 42, 0.42);
        }
      `}</style>

      {/* Top Stamp */}
      <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
        <span>BACKSTAGE // 01</span>
        <span>EXHIBITION HALL</span>
      </div>

      {/* Center Watching Eyes + Bespoke Mixed-Typography AKSHAY SHARMA */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Stylized Watching Eyes */}
        <div className="mb-10 flex items-center gap-5 sm:gap-7">
          <div
            className="relative flex h-12 w-20 items-center justify-center overflow-hidden rounded-[50%] border border-white/15 bg-[#F2EFE9] shadow-[0_0_28px_rgba(255,42,42,0.16)] sm:h-14 sm:w-24"
            style={{
              transform: isBlinking ? 'scaleY(0.06)' : 'scaleY(1)',
              transition: 'transform 105ms ease',
            }}
          >
            <div
              ref={leftPupilRef}
              className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#050507] will-change-transform sm:h-8 sm:w-8"
            >
              <div className="h-3.5 w-3.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-white" />
            </div>
          </div>

          <div
            className="relative flex h-12 w-20 items-center justify-center overflow-hidden rounded-[50%] border border-white/15 bg-[#F2EFE9] shadow-[0_0_28px_rgba(255,42,42,0.16)] sm:h-14 sm:w-24"
            style={{
              transform: isBlinking ? 'scaleY(0.06)' : 'scaleY(1)',
              transition: 'transform 105ms ease',
            }}
          >
            <div
              ref={rightPupilRef}
              className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#050507] will-change-transform sm:h-8 sm:w-8"
            >
              <div className="h-3.5 w-3.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-white" />
            </div>
          </div>
        </div>

        <span className="mb-4 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.34em] text-[#8E8E93] sm:text-xs">
          THE ARCHIVE OF
        </span>

        {/* Cohesive Luxury Poster Wordmark */}
        <div className="specular-sweep-host px-3 py-2">
          <div aria-hidden="true" className="specular-sweep-beam z-20" />
          <h1
            ref={wordmarkRef}
            onMouseMove={handleWordmarkMove}
            onMouseLeave={handleWordmarkLeave}
            className="wordmark-shimmer relative z-10 flex flex-nowrap items-baseline justify-center whitespace-nowrap font-poster uppercase leading-[0.86] tracking-[-0.02em] text-[#F2EFE9] transition-transform duration-200 ease-out will-change-transform"
            style={{
              fontSize: 'clamp(2.25rem, 10.6vw, 9.5rem)',
              transformStyle: 'preserve-3d',
            }}
          >
            <span className="inline-flex items-baseline" style={{ transformStyle: 'preserve-3d' }}>
              <motion.span
                initial={{ opacity: 0, z: -180, rotateX: 25, scale: 0.92 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block text-[1.28em] font-bold will-change-transform"
              >
                A
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -90, rotateX: 14, scale: 0.96 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block will-change-transform"
              >
                KS
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -180, rotateX: 25, scale: 0.92 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block text-[1.12em] will-change-transform"
              >
                H
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -90, rotateX: 14, scale: 0.96 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="mr-[0.22em] inline-block will-change-transform"
              >
                AY
              </motion.span>
            </span>
            <span className="inline-flex items-baseline" style={{ transformStyle: 'preserve-3d' }}>
              <motion.span
                initial={{ opacity: 0, z: -180, rotateX: 25, scale: 0.92 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block text-[1.28em] font-bold will-change-transform"
              >
                S
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -90, rotateX: 14, scale: 0.96 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block will-change-transform"
              >
                HA
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -180, rotateX: 25, scale: 0.92 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block text-[1.1em] will-change-transform"
              >
                R
              </motion.span>
              <motion.span
                initial={{ opacity: 0, z: -90, rotateX: 14, scale: 0.96 }}
                animate={{ opacity: 1, z: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="inline-block will-change-transform"
              >
                MA
              </motion.span>
            </span>
          </h1>
        </div>
      </div>

      {/* Right-Edge Interactive Cue (Desktop) */}
      <div className="pointer-events-none fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 md:block md:right-9">
        <div className="flex animate-bounce items-center gap-2 rounded-full border border-white/15 bg-[#0C0C10]/95 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2EFE9]">
          <span className="text-[#FF2A2A]">↑</span>
          <span>LIFT STAGE</span>
        </div>
      </div>

      {/* Bottom Cue */}
      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex animate-bounce items-center gap-2 rounded-full border border-[#FF2A2A]/45 bg-[#0C0C10]/95 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2EFE9] md:hidden">
          <span>TAP TO ENTER</span>
          <span className="text-[#FF2A2A]">↑</span>
        </div>

        <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93] sm:text-[11px] sm:tracking-[0.22em]">
          <span>CLICK OR SCROLL TO ENTER</span>
          <span>ACT 01</span>
        </div>
      </div>
    </div>
  );
}
