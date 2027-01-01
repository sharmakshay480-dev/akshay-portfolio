import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ChromaticText from '../ui/ChromaticText';

gsap.registerPlugin(ScrollTrigger);

export default function StatementSection() {
  const sectionRef = useRef(null);
  const roomRef = useRef(null);
  const introRef = useRef(null);
  const zoomGroupRef = useRef(null);
  const badWordRef = useRef(null);
  const ideasWordRef = useRef(null);
  const reflectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      // Approach 3D camera rotation into Chapter 2
      gsap.fromTo(
        roomRef.current,
        { scale: 0.85, rotateY: 18, rotateX: -12, z: -260, opacity: 0.2 },
        {
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top top',
            scrub: 1.2,
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=75%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      tl.to(
        introRef.current,
        {
          opacity: 0,
          y: -28,
          duration: 0.35,
          ease: 'power2.out',
        },
        0
      )
        .to(
          reflectionRef.current,
          {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          0
        )
        .to(
          badWordRef.current,
          {
            x: '-8vw',
            ease: 'none',
          },
          0.1
        )
        .to(
          ideasWordRef.current,
          {
            x: '8vw',
            ease: 'none',
          },
          0.1
        )
        .fromTo(
          zoomGroupRef.current,
          { scale: 1, z: 0, rotateX: 4, opacity: 1 },
          {
            scale: 3.5,
            z: 220,
            rotateX: -3,
            opacity: 0,
            ease: 'power2.in',
          },
          0.15
        )
        .to(
          roomRef.current,
          {
            rotateY: -16,
            rotateX: 10,
            scale: 1.2,
            ease: 'power1.in',
          },
          0.55
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      aria-label="Creative statement"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-center"
      style={{ perspective: '1600px' }}
    >
      {/* Lightweight GPU Deep-Space Nebula Bridge (zero blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 45% at 50% 35%, rgba(255, 42, 42, 0.12) 0%, rgba(13, 14, 31, 0.45) 45%, transparent 78%),
            radial-gradient(ellipse 75% 50% at 50% 85%, rgba(13, 14, 31, 0.55) 0%, transparent 75%)
          `,
        }}
      />

      {/* Faint Receding Perspective Grid + Horizon Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42vh] opacity-25"
        style={{
          transform: 'perspective(850px) rotateX(70deg)',
          transformOrigin: 'bottom center',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 42, 42, 0.18) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, black 15%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 15%, transparent 72%)',
        }}
      />

      {/* Crisp Static Star Dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-60">
        <span className="absolute left-[14%] top-[22%] h-1 w-1 rounded-full bg-[#F2EFE9]/70" />
        <span className="absolute left-[28%] top-[72%] h-1.5 w-1.5 rounded-full bg-[#FF2A2A]/75" />
        <span className="absolute left-[76%] top-[26%] h-1 w-1 rounded-full bg-[#F2EFE9]/65" />
        <span className="absolute left-[84%] top-[68%] h-1.5 w-1.5 rounded-full bg-[#FF2A2A]/65" />
        <span className="absolute left-[46%] top-[16%] h-1 w-1 rounded-full bg-[#F2EFE9]/50" />
      </div>

      <div
        ref={roomRef}
        className="relative z-10 flex w-full flex-col items-center will-change-transform"
        style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
      >
        <p
          ref={introRef}
          className="mb-6 font-mono text-xs uppercase tracking-[0.26em] text-[#8E8E93] sm:text-sm"
        >
          Every build starts as a bad idea.
        </p>

        {/* Zoom-Through Display Typography */}
        <div
          ref={zoomGroupRef}
          className="flex flex-wrap items-baseline justify-center gap-x-4 will-change-transform sm:gap-x-8"
        >
          <span
            ref={badWordRef}
            className="inline-block font-poster uppercase leading-[0.84] tracking-[0.01em] text-[#FF2A2A] will-change-transform"
            style={{
              fontSize: 'clamp(5rem, 19vw, 16rem)',
              textShadow: '0 0 65px rgba(255, 42, 42, 0.45)',
            }}
          >
            <ChromaticText scrollReactive>BAD</ChromaticText>
          </span>
          <span
            ref={ideasWordRef}
            className="inline-block font-editorial italic leading-[0.86] tracking-[-0.02em] text-[#F2EFE9] will-change-transform"
            style={{
              fontSize: 'clamp(4.5rem, 16vw, 13.5rem)',
              textShadow: '0 0 42px rgba(242, 239, 233, 0.28)',
            }}
          >
            ideas
          </span>
        </div>

        {/* Wet Theatre Floor Specular Horizon + CSS-Mirrored Reflection */}
        <div
          ref={reflectionRef}
          className="relative mt-2 w-full max-w-5xl select-none"
          aria-hidden="true"
        >
          <div className="mx-auto h-[1px] w-4/5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div
            className="pointer-events-none mx-auto h-24 w-full"
            style={{
              transform: 'scaleY(-1)',
              opacity: 0.28,
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 78%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 78%)',
            }}
          >
            <div className="flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-8">
              <span
                className="font-poster uppercase leading-[0.84] tracking-[0.01em] text-[#FF2A2A]"
                style={{ fontSize: 'clamp(5rem, 19vw, 16rem)' }}
              >
                BAD
              </span>
              <span
                className="font-editorial italic leading-[0.86] tracking-[-0.02em] text-[#F2EFE9]"
                style={{ fontSize: 'clamp(4.5rem, 16vw, 13.5rem)' }}
              >
                ideas
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Glowing Vertical Scroll Indicator -> CH. 01 */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
        <div
          className="h-9 w-[1px]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,42,42,0) 0%, #FF2A2A 65%, #F2EFE9 100%)',
          }}
        />
        <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93]">
          SCROLL TO ENTER CH. 01 ↓
        </span>
      </div>
    </section>
  );
}
