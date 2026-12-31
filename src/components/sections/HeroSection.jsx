import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ revealed = true }) {
  const sectionRef = useRef(null);
  const stageFadeRef = useRef(null);
  const beamRef = useRef(null);
  const bgTextScrollRef = useRef(null);
  const bgTextMouseRef = useRef(null);
  const portraitScrollRef = useRef(null);
  const portraitMouseRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  // GSAP ScrollTrigger Pinned 3D Camera Motion
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=115%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      tl.to(
        bgTextScrollRef.current,
        {
          scale: 1.78,
          z: -160,
          rotateX: 4,
          yPercent: -6,
          opacity: 0.22,
          ease: 'none',
        },
        0
      )
        .fromTo(
          portraitScrollRef.current,
          { scale: 1, rotateY: -5, rotateX: 2, z: 0 },
          { scale: 1.18, rotateY: 5, rotateX: -2, z: 90, yPercent: -4, ease: 'none' },
          0
        )
        .to(
          beamRef.current,
          {
            opacity: 0.25,
            ease: 'none',
          },
          0
        )
        .to(
          stageFadeRef.current,
          {
            scale: 1.25,
            rotateY: -18,
            rotateX: 12,
            z: 160,
            opacity: 0,
            ease: 'power1.in',
          },
          0.65
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle Mouse Parallax
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = null;

    const onMouseMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (bgTextMouseRef.current) {
        bgTextMouseRef.current.style.transform = `translate3d(${current.x * -14}px, ${current.y * -9}px, 0)`;
      }

      if (portraitMouseRef.current) {
        portraitMouseRef.current.style.transform = `translate3d(${current.x * 20}px, ${current.y * 12}px, 0)`;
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
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] px-6 pb-8 pt-24 sm:px-10 md:px-14"
    >
      <div
        ref={stageFadeRef}
        className="relative flex flex-1 flex-col justify-between will-change-transform"
        style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
      >
        {/* Dramatic Diagonal Volumetric Spotlight Beam from Top-Left Corner */}
        <div
          ref={beamRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute -left-[18%] -top-[22%] h-[145%] w-[85%] origin-top-left -rotate-[28deg] blur-2xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 42, 42, 0.22) 38%, rgba(255, 42, 42, 0.05) 70%, transparent 100%)',
              clipPath: 'polygon(0% 0%, 24% 0%, 100% 100%, 4% 100%)',
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.12] blur-[130px]"
          />
        </div>

        {/* Top Micro-Metadata */}
        <div className="relative z-30 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-[#8E8E93]">
          <span className="flex items-center gap-2.5 whitespace-nowrap text-[#F4F4F5]/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
            AKSHAY SHARMA
          </span>
          <span className="hidden whitespace-nowrap sm:inline">PIET · EMBEDDED AI</span>
        </div>

        {/* Center Stage: Edge-to-Edge EXPLORE MY PORTFOLIO + Centered /me.png */}
        <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center pt-6 md:pt-10">
          <div ref={bgTextScrollRef} className="w-full will-change-transform">
            <div
              ref={bgTextMouseRef}
              className="relative z-10 flex w-full select-none flex-col items-center text-center will-change-transform"
            >
              <span
                className="pointer-events-auto whitespace-nowrap font-arch font-bold uppercase leading-[0.95] tracking-[0.14em] text-[#F4F4F5]/85"
                style={{ fontSize: 'clamp(1rem, 3.4vw, 3rem)' }}
              >
                <KineticText waveHeight={-6}>EXPLORE MY</KineticText>
              </span>
              <h1
                className="pointer-events-auto mt-1 whitespace-nowrap font-poster uppercase leading-[0.84] tracking-[-0.02em] text-transparent"
                style={{
                  fontSize: 'clamp(3.2rem, 16vw, 14.5rem)',
                  backgroundImage:
                    'linear-gradient(180deg, #FF5757 0%, #FF2A2A 46%, rgba(255, 42, 42, 0.22) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextStroke: '1.5px rgba(255, 85, 85, 0.6)',
                  filter: 'drop-shadow(0 0 55px rgba(255, 42, 42, 0.42))',
                }}
              >
                <KineticText liquid waveHeight={-10}>PORTFOLIO</KineticText>
              </h1>
            </div>
          </div>

          {/* Centered Cutout Portrait /me.png in front */}
          <div
            ref={portraitScrollRef}
            className="relative z-20 -mt-[21vw] will-change-transform sm:-mt-[19vw] md:-mt-[16.5vw]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              ref={portraitMouseRef}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="VIEW"
              className="flex items-end justify-center will-change-transform"
            >
              {!imgError ? (
                <div className="relative h-[52vw] max-h-[520px] min-h-[280px] w-auto">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 bottom-4 top-16 rounded-full bg-[#FF2A2A]/22 blur-[65px]"
                  />
                  <img
                    src="/me.png"
                    alt="Akshay Sharma"
                    onError={() => setImgError(true)}
                    className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_28px_55px_rgba(0,0,0,0.92)]"
                  />
                </div>
              ) : (
                <div className="relative flex h-[280px] w-[220px] flex-col items-center justify-center rounded-2xl border border-white/[0.1] bg-[#111115]/90 p-5">
                  <span className="font-poster text-6xl text-[#F4F4F5]">
                    AS<span className="text-[#FF2A2A]">.</span>
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Kinetic Tagline Below */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 mt-5 text-center font-sans text-base font-medium tracking-wide text-[#F4F4F5]/90 sm:text-lg md:text-xl"
          >
            I build practical systems with{' '}
            <span className="font-editorial text-xl italic text-[#FF2A2A] sm:text-2xl">
              AI &amp; hardware.
            </span>
          </motion.p>
        </div>

        {/* Bottom Cue */}
        <div className="relative z-30 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93]">
          <span>B.TECH CSE (AI &amp; DS) • IOT LAB AMBASSADOR</span>
          <span>SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}
