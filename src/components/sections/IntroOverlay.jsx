import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLenis } from '../layout/SmoothScroll';

export default function IntroOverlay({ onLifted }) {
  const curtainRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const touchStartY = useRef(null);
  const lenis = useLenis();

  // Lock scroll while intro is active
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

  // Cursor-tracking pupils
  useEffect(() => {
    if (isDone) return undefined;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = null;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.x = Math.max(-1, Math.min(1, nx)) * 18;
      target.y = Math.max(-1, Math.min(1, ny)) * 11;
    };

    const tick = () => {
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

  // Occasional subtle natural blink
  useEffect(() => {
    if (isDone) return undefined;

    let timeoutId = null;
    const scheduleBlink = () => {
      const delay = 2800 + Math.random() * 2400;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 160);
      }, delay);
    };

    scheduleBlink();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isDone]);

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
      topHalfRef.current,
      {
        yPercent: -100,
        duration: 0.95,
        ease: 'expo.inOut',
      },
      0
    ).to(
      bottomHalfRef.current,
      {
        yPercent: 100,
        duration: 0.95,
        ease: 'expo.inOut',
      },
      0
    );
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

  if (isDone) return null;

  return (
    <div
      ref={curtainRef}
      onClick={triggerLift}
      role="button"
      tabIndex={0}
      aria-label="Enter portfolio"
      data-cursor="OPEN"
      className="fixed inset-0 z-[9000] cursor-pointer select-none overflow-hidden"
    >
      {/* Top Split Panel */}
      <div
        ref={topHalfRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#050507] will-change-transform"
      />

      {/* Bottom Split Panel */}
      <div
        ref={bottomHalfRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050507] will-change-transform"
      />

      {/* Center Watching Eyes */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center transition-opacity duration-300 ${
          isLifting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-6 sm:gap-10">
          {[leftPupilRef, rightPupilRef].map((pupilRef, idx) => (
            <div
              key={idx}
              className="relative flex h-20 w-32 items-center justify-center overflow-hidden rounded-[50%] border border-white/15 bg-[#F4F4F5] shadow-[0_0_45px_rgba(255,42,42,0.16)] sm:h-24 sm:w-36"
              style={{
                transform: isBlinking ? 'scaleY(0.06)' : 'scaleY(1)',
                transition: 'transform 110ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {/* Subtle inner eyelid shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[50%] shadow-[inset_0_8px_18px_rgba(0,0,0,0.35)]"
              />

              {/* Iris + Pupil */}
              <div
                ref={pupilRef}
                className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#09090D] will-change-transform sm:h-12 sm:w-12"
              >
                {/* Crimson iris ring */}
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.85)]">
                  <div className="h-3 w-3 rounded-full bg-[#050507]" />
                </div>
                {/* Specular catchlight */}
                <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-white/90" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Mono Cue */}
        <p className="absolute bottom-10 font-mono text-[11px] uppercase tracking-[0.28em] text-[#8E8E93]">
          CLICK / SCROLL TO ENTER
        </p>
      </div>
    </div>
  );
}
