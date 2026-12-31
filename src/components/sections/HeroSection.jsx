import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ revealed = true }) {
  const spotlightRef = useRef(null);
  const bgTextRef = useRef(null);
  const floorReflectionRef = useRef(null);
  const portraitRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const target = { x: 0, y: 0, clientX: 50, clientY: 22 };
    const current = { x: 0, y: 0, clientX: 50, clientY: 22 };
    let rafId = null;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.x = nx;
      target.y = ny;
      target.clientX = (e.clientX / window.innerWidth) * 100;
      target.clientY = Math.min(45, Math.max(8, (e.clientY / window.innerHeight) * 40));
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      current.clientX += (target.clientX - current.clientX) * 0.06;
      current.clientY += (target.clientY - current.clientY) * 0.06;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `
          radial-gradient(
            ellipse 55% 65% at ${current.clientX}% ${current.clientY}%,
            rgba(255, 42, 42, 0.34) 0%,
            rgba(255, 42, 42, 0.14) 34%,
            rgba(5, 5, 7, 0) 74%
          )
        `;
      }

      if (bgTextRef.current) {
        bgTextRef.current.style.transform = `translate3d(${current.x * -16}px, ${current.y * -10}px, 0)`;
      }

      if (floorReflectionRef.current) {
        floorReflectionRef.current.style.transform = `translate3d(${current.x * -16}px, 0, 0) scaleY(-1)`;
      }

      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${current.x * 24}px, ${current.y * 14}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] px-6 pb-8 pt-24 sm:px-10 md:px-14"
    >
      {/* Overhead Volumetric Crimson Spotlight (cursor-tracked) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700"
        style={{
          background: `
            radial-gradient(
              ellipse 55% 65% at 50% 22%,
              rgba(255, 42, 42, 0.34) 0%,
              rgba(255, 42, 42, 0.14) 34%,
              rgba(5, 5, 7, 0) 74%
            )
          `,
        }}
      />

      {/* Top-Left Quiet Floating Micro-Metadata */}
      <div className="relative z-30 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
        <span className="flex items-center gap-2.5 text-[#F4F4F5]/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
          HELLO, I&apos;M AKSHAY SHARMA
        </span>
        <span className="hidden sm:inline">STAGE // ACT 01</span>
      </div>

      {/* Center Stage: Edge-to-Edge Crimson PORTFOLIO + Foreground Overlapping Portrait */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center pt-10 md:pt-14">
        {/* Giant Edge-to-Edge Background Typography */}
        <div
          ref={bgTextRef}
          aria-hidden="true"
          className="pointer-events-none relative z-10 w-full select-none text-center will-change-transform"
        >
          <h2
            className="font-display text-[15.2vw] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(180deg, #FF4D4D 0%, #FF2A2A 48%, rgba(255, 42, 42, 0.18) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextStroke: '1px rgba(255, 90, 90, 0.45)',
              filter: 'drop-shadow(0 0 55px rgba(255, 42, 42, 0.4))',
            }}
          >
            PORTFOLIO
          </h2>
        </div>

        {/* Foreground Portrait Cutout overlapping the top edge of PORTFOLIO */}
        <motion.div
          ref={portraitRef}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          data-cursor="VIEW"
          className="relative z-20 -mt-[21vw] flex items-end justify-center will-change-transform sm:-mt-[19.5vw] md:-mt-[18vw]"
        >
          {!imgError ? (
            <div className="relative h-[54vw] max-h-[540px] min-h-[290px] w-auto">
              {/* Crimson backlight halo behind shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-4 top-16 rounded-full bg-[#FF2A2A]/25 blur-[65px]"
              />
              <img
                src="/me.png"
                alt="Akshay Sharma"
                onError={() => setImgError(true)}
                className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_28px_55px_rgba(0,0,0,0.92)]"
              />
            </div>
          ) : (
            <div className="relative flex h-[300px] w-[230px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111115]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
                <span>ID // AS-01</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
              </div>
              <span className="font-display text-6xl font-extrabold tracking-tighter text-[#F4F4F5]">
                AS<span className="text-[#FF2A2A]">.</span>
              </span>
              <div className="w-full border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                AI · EMBEDDED · WEB
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Glossy Reflective Mirror Stage Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 overflow-hidden sm:h-52"
      >
        {/* Horizon specular sheen */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2A2A]/40 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 42, 42, 0.09) 0%, rgba(12, 10, 14, 0.85) 38%, #050507 100%)',
          }}
        />
        {/* Faded flipped PORTFOLIO reflection bleeding onto the floor */}
        <div
          ref={floorReflectionRef}
          className="relative -top-2 w-full select-none text-center opacity-25 blur-[6px] will-change-transform"
          style={{
            transform: 'scaleY(-1)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
          }}
        >
          <span className="font-display text-[15.2vw] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-[#FF2A2A]">
            PORTFOLIO
          </span>
        </div>
      </div>

      {/* Bottom-Left Quiet Floating Micro-Metadata */}
      <div className="relative z-30 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] tracking-[0.08em] text-[#8E8E93]">
          AI Hardware &amp; Interactive Web Builder • B.Tech CSE (AI/DS) • IoT Lab Ambassador
        </p>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93]">
          SCROLL TO EXPLORE ↓
        </span>
      </div>
    </section>
  );
}
