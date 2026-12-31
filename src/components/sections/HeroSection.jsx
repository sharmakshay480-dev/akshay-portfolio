import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ revealed = true }) {
  const sectionRef = useRef(null);
  const stageFadeRef = useRef(null);
  const spotlightSweepRef = useRef(null);
  const spotlightMouseRef = useRef(null);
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
          end: '+=115%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      tl.to(
        bgTextScrollRef.current,
        {
          scale: 1.82,
          yPercent: -8,
          opacity: 0.25,
          ease: 'none',
        },
        0
      )
        .fromTo(
          portraitScrollRef.current,
          { scale: 1, rotateY: -6, z: 0 },
          { scale: 1.18, rotateY: 6, yPercent: -4, ease: 'none' },
          0
        )
        .fromTo(
          spotlightSweepRef.current,
          { xPercent: -14, opacity: 0.9 },
          { xPercent: 18, opacity: 0.4, ease: 'none' },
          0
        )
        .to(
          stageFadeRef.current,
          {
            opacity: 0,
            ease: 'power1.in',
          },
          0.72
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse-move inverse parallax & spotlight tracking
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const target = { x: 0, y: 0, clientX: 50, clientY: 22 };
    const current = { x: 0, y: 0, clientX: 50, clientY: 22 };
    let rafId = null;

    const onMouseMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
      target.clientX = (e.clientX / window.innerWidth) * 100;
      target.clientY = Math.min(45, Math.max(8, (e.clientY / window.innerHeight) * 40));
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      current.clientX += (target.clientX - current.clientX) * 0.06;
      current.clientY += (target.clientY - current.clientY) * 0.06;

      if (spotlightMouseRef.current) {
        spotlightMouseRef.current.style.background = `
          radial-gradient(
            ellipse 55% 65% at ${current.clientX}% ${current.clientY}%,
            rgba(255, 42, 42, 0.36) 0%,
            rgba(255, 42, 42, 0.14) 36%,
            rgba(5, 5, 7, 0) 74%
          )
        `;
      }

      if (bgTextMouseRef.current) {
        bgTextMouseRef.current.style.transform = `translate3d(${current.x * -16}px, ${current.y * -10}px, 0)`;
      }

      if (floorReflectionRef.current) {
        floorReflectionRef.current.style.transform = `translate3d(${current.x * -16}px, 0, 0) scaleY(-1)`;
      }

      if (portraitMouseRef.current) {
        portraitMouseRef.current.style.transform = `translate3d(${current.x * 24}px, ${current.y * 14}px, 0)`;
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
        className="relative flex flex-1 flex-col justify-between"
        style={{ perspective: '1200px' }}
      >
        {/* Overhead Volumetric Crimson Spotlight (scroll sweep + cursor track) */}
        <div
          ref={spotlightSweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-24 inset-y-0 z-0 will-change-transform"
        >
          <div
            ref={spotlightMouseRef}
            className="h-full w-full"
            style={{
              background: `
                radial-gradient(
                  ellipse 55% 65% at 50% 22%,
                  rgba(255, 42, 42, 0.36) 0%,
                  rgba(255, 42, 42, 0.14) 36%,
                  rgba(5, 5, 7, 0) 74%
                )
              `,
            }}
          />
        </div>

        {/* Top-Left Quiet Floating Micro-Metadata */}
        <div className="relative z-30 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">
          <span className="flex items-center gap-2.5 text-[#F4F4F5]/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
            HELLO, I&apos;M AKSHAY SHARMA
          </span>
          <span className="hidden sm:inline">STAGE // ACT 01</span>
        </div>

        {/* Center Stage: Edge-to-Edge Anton PORTFOLIO + Overlapping 3D Portrait */}
        <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center pt-8 md:pt-12">
          <div ref={bgTextScrollRef} className="w-full will-change-transform">
            <div
              ref={bgTextMouseRef}
              aria-hidden="true"
              className="pointer-events-none relative z-10 w-full select-none text-center will-change-transform"
            >
              <h2
                className="font-poster uppercase leading-[0.84] tracking-[0.01em] text-transparent"
                style={{
                  fontSize: 'clamp(4.5rem, 19.5vw, 17.5rem)',
                  backgroundImage:
                    'linear-gradient(180deg, #FF4D4D 0%, #FF2A2A 52%, rgba(255, 42, 42, 0.16) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextStroke: '1px rgba(255, 95, 95, 0.42)',
                  filter: 'drop-shadow(0 0 60px rgba(255, 42, 42, 0.42))',
                }}
              >
                PORTFOLIO
              </h2>
            </div>
          </div>

          {/* Foreground Portrait Cutout */}
          <div
            ref={portraitScrollRef}
            className="relative z-20 -mt-[22vw] will-change-transform sm:-mt-[20vw] md:-mt-[17.5vw]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              ref={portraitMouseRef}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="VIEW"
              className="flex items-end justify-center will-change-transform"
            >
              {!imgError ? (
                <div className="relative h-[54vw] max-h-[540px] min-h-[290px] w-auto">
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
                  <span className="font-poster text-6xl tracking-wide text-[#F4F4F5]">
                    AS<span className="text-[#FF2A2A]">.</span>
                  </span>
                  <div className="w-full border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                    AI · EMBEDDED · WEB
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Glossy Reflective Mirror Stage Floor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 overflow-hidden sm:h-52"
        >
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2A2A]/45 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 42, 42, 0.09) 0%, rgba(12, 10, 14, 0.85) 38%, #050507 100%)',
            }}
          />
          <div
            ref={floorReflectionRef}
            className="relative -top-2 w-full select-none text-center opacity-25 blur-[6px] will-change-transform"
            style={{
              transform: 'scaleY(-1)',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 75%)',
            }}
          >
            <span
              className="font-poster uppercase leading-[0.84] tracking-[0.01em] text-[#FF2A2A]"
              style={{ fontSize: 'clamp(4.5rem, 19.5vw, 17.5rem)' }}
            >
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
            SCROLL TO ZOOM ↓
          </span>
        </div>
      </div>
    </section>
  );
}
