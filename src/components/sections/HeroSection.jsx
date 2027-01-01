import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';
import ChromaticText from '../ui/ChromaticText';
import PortraitEmbers from '../ui/PortraitEmbers';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ revealed = true }) {
  const sectionRef = useRef(null);
  const stageFadeRef = useRef(null);
  const beamRef = useRef(null);
  const bgTextScrollRef = useRef(null);
  const bgTextMouseRef = useRef(null);
  const floorReflectionRef = useRef(null);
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
          end: '+=110%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      tl.to(
        bgTextScrollRef.current,
        {
          scale: 1.75,
          z: 180,
          opacity: 0.15,
          ease: 'none',
        },
        0
      )
        .fromTo(
          portraitScrollRef.current,
          { scale: 1, rotateY: -4, z: 0 },
          { scale: 1.16, rotateY: 4, z: 90, yPercent: -5, ease: 'none' },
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
            scale: 1.18,
            rotateY: -10,
            opacity: 0,
            ease: 'power1.in',
          },
          0.68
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
        bgTextMouseRef.current.style.transform = `translate3d(${current.x * -14}px, ${current.y * -8}px, 0)`;
      }

      if (floorReflectionRef.current) {
        floorReflectionRef.current.style.transform = `translate3d(${current.x * -14}px, 0, 0) scaleY(-1)`;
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
      >
        {/* Diagonal Volumetric Spotlight Beam from Top-Left */}
        <div
          ref={beamRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute -left-[18%] -top-[22%] h-[145%] w-[85%] origin-top-left -rotate-[28deg]"
            style={{
              background:
                'radial-gradient(ellipse 65% 85% at 50% 45%, rgba(255, 42, 42, 0.16) 0%, rgba(242, 239, 233, 0.08) 32%, transparent 72%)',
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,42,42,0.14) 0%, rgba(255,42,42,0.04) 45%, transparent 72%)',
            }}
          />
        </div>

        {/* Top Micro-Metadata */}
        <div className="relative z-30 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
          <span className="flex items-center gap-2.5 whitespace-nowrap text-[#F2EFE9]/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
            AKSHAY SHARMA
          </span>
          <span className="hidden whitespace-nowrap sm:inline">ACT 01 // STAGE</span>
        </div>

        {/* Center Stage: Edge-to-Edge PORTFOLIO + Foreground /me.png */}
        <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center pt-6 md:pt-10">
          <div ref={bgTextScrollRef} className="w-full will-change-transform">
            <div
              ref={bgTextMouseRef}
              className="specular-sweep-host relative z-10 flex w-full select-none flex-col items-center px-2 py-2 text-center will-change-transform"
            >
              <div aria-hidden="true" className="specular-sweep-beam z-20" />
              <motion.h1
                initial={{ opacity: 0, z: -180, rotateX: 25, scale: 0.92 }}
                animate={
                  revealed
                    ? { opacity: 1, z: 0, rotateX: 0, scale: 1 }
                    : { opacity: 0, z: -180, rotateX: 25, scale: 0.92 }
                }
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto whitespace-nowrap font-poster uppercase leading-[0.84] tracking-[-0.01em] text-transparent will-change-transform"
                style={{
                  transformPerspective: 1200,
                  fontSize: 'clamp(3.2rem, 15vw, 13.5rem)',
                  backgroundImage:
                    'linear-gradient(180deg, rgba(255, 65, 65, 0.72) 0%, rgba(255, 42, 42, 0.35) 55%, rgba(255, 42, 42, 0.08) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextStroke: '1.5px rgba(255, 65, 65, 0.72)',
                  textShadow: '0 0 42px rgba(255, 42, 42, 0.35)',
                }}
              >
                <ChromaticText scrollReactive>
                  <KineticText liquid waveHeight={-10}>PORTFOLIO</KineticText>
                </ChromaticText>
              </motion.h1>
            </div>
          </div>

          {/* Foreground Cutout Portrait /me.png */}
          <div
            ref={portraitScrollRef}
            className="relative z-20 -mt-[19vw] opacity-100 will-change-transform sm:-mt-[17vw] md:-mt-[14.5vw]"
          >
            <motion.div
              ref={portraitMouseRef}
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="VIEW"
              className="flex items-end justify-center will-change-transform"
            >
              {!imgError ? (
                <div className="relative h-[58vw] max-h-[520px] min-h-[260px] w-auto max-w-[88vw]">
                  <div
                    aria-hidden="true"
                    className="portrait-aura-glow pointer-events-none absolute inset-x-4 bottom-2 top-10 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,42,42,0.28) 0%, rgba(255,42,42,0.08) 55%, transparent 75%)',
                    }}
                  />
                  <PortraitEmbers className="z-20" />
                  <img
                    src="/me.png"
                    alt="Akshay Sharma"
                    onError={() => setImgError(true)}
                    className="relative z-20 h-full w-auto object-contain object-bottom opacity-100"
                  />
                </div>
              ) : (
                <div className="relative flex h-[280px] w-[220px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0C0C10]/90 p-5">
                  <span className="font-poster text-6xl text-[#F2EFE9]">
                    AS<span className="text-[#FF2A2A]">.</span>
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Reflective Mirror Floor Glow along Bottom Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 overflow-hidden sm:h-48"
        >
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2A2A]/45 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 42, 42, 0.08) 0%, rgba(10, 8, 12, 0.88) 42%, #050507 100%)',
            }}
          />
          <div
            ref={floorReflectionRef}
            className="relative -top-2 w-full select-none text-center opacity-22 blur-[6px] will-change-transform"
            style={{
              transform: 'scaleY(-1)',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
            }}
          >
            <span
              className="whitespace-nowrap font-poster uppercase leading-[0.84] tracking-[-0.01em] text-[#FF2A2A]"
              style={{ fontSize: 'clamp(3.2rem, 15vw, 13.5rem)' }}
            >
              PORTFOLIO
            </span>
          </div>
        </div>

        {/* Quiet Confident Micro-Copy */}
        <div className="relative z-30 flex flex-col items-start justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-[11px] tracking-[0.12em] text-[#8E8E93] sm:flex-row sm:items-center">
          <p className="text-[#F2EFE9]/80">
            AI Hardware &amp; Interactive Web Builder • B.Tech CSE (AI/DS) • IoT Lab Ambassador
          </p>
          <span className="uppercase tracking-[0.22em]">SCROLL ↓</span>
        </div>
      </div>
    </section>
  );
}
