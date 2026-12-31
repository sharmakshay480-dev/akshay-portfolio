import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import AppearByWords from '../ui/AppearByWords';

const HERO_METRICS = [
  '01 // 2nd / ~50K Ideas — Haryana Ideathon (₹50K)',
  '02 // Prototyping Access — AIC IIT Delhi (Sonipat)',
  '03 // Multi-Hackathon Winner & Builder',
];

export default function HeroSection({ revealed = true }) {
  const sectionRef = useRef(null);
  const bgTextRef = useRef(null);
  const portraitRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = null;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.x = nx;
      target.y = ny;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (bgTextRef.current) {
        bgTextRef.current.style.transform = `translate3d(${current.x * -18}px, ${current.y * -12}px, 0)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${current.x * 22}px, ${current.y * 16}px, 0)`;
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
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#08080A] px-6 pb-8 pt-28 sm:px-10 md:px-14"
    >
      {/* Atmospheric crimson stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.09] blur-[140px]"
      />

      {/* Top micro metadata */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
        <span>B.TECH CSE (AI &amp; DS) · PIET</span>
        <span className="hidden sm:inline">IOT LAB AMBASSADOR</span>
      </div>

      {/* Center Stage: Giant Background Typography + Parallax Portrait */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-10">
        {/* Background Giant Display Word */}
        <div
          ref={bgTextRef}
          aria-hidden="true"
          className="pointer-events-none select-none text-center will-change-transform"
        >
          <h1
            className="font-display text-[15vw] font-extrabold uppercase leading-[0.85] tracking-[-0.04em] text-transparent sm:text-[13.5vw] lg:text-[11.5rem]"
            style={{
              WebkitTextStroke: '1.5px rgba(244, 244, 245, 0.22)',
              textShadow: '0 0 60px rgba(255, 42, 42, 0.22)',
            }}
          >
            PORTFOLIO
          </h1>
        </div>

        {/* Centered Cutout Portrait / Graceful Fallback */}
        <motion.div
          ref={portraitRef}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          data-cursor="VIEW"
          className="relative -mt-[7vw] flex items-center justify-center will-change-transform sm:-mt-16"
        >
          {!imgError ? (
            <div className="relative h-[280px] w-[220px] sm:h-[340px] sm:w-[270px] md:h-[380px] md:w-[300px]">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-0 top-8 rounded-t-full bg-gradient-to-t from-[#FF2A2A]/20 via-transparent to-transparent blur-2xl"
              />
              <img
                src="/me.png"
                alt="Akshay Sharma portrait"
                onError={() => setImgError(true)}
                className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
              />
            </div>
          ) : (
            <div className="relative flex h-[260px] w-[210px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-md sm:h-[310px] sm:w-[250px]">
              <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
                <span>ID // AS-01</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
              </div>

              <div className="flex flex-col items-center">
                <span className="font-display text-5xl font-extrabold tracking-tighter text-[#F4F4F5]/90 sm:text-6xl">
                  AS<span className="text-[#FF2A2A]">.</span>
                </span>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93]">
                  PORTRAIT SLOT
                </span>
              </div>

              <div className="w-full border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                AI · EMBEDDED · WEB
              </div>
            </div>
          )}
        </motion.div>

        {/* Quiet Foreground Intro */}
        <div className="relative z-20 mt-6 max-w-2xl text-center">
          <p className="font-sans text-base font-normal leading-relaxed text-[#F4F4F5]/90 sm:text-lg md:text-xl">
            <AppearByWords delay={0.2} stagger={0.03}>
              Hi, I&apos;m Akshay Sharma. I build AI hardware &amp; interactive software that actually work in the real world.
            </AppearByWords>
          </p>
        </div>
      </div>

      {/* Bottom Metric Ticks */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 md:grid-cols-3 md:gap-6"
      >
        {HERO_METRICS.map((metric) => (
          <div
            key={metric}
            className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[#8E8E93]"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#FF2A2A]" />
            <span>{metric}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
