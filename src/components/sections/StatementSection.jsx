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
          end: '+=130%',
          pin: true,
          scrub: 1.2,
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
      {/* Subtle overhead ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.1] blur-[140px]"
      />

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
            className="pointer-events-none mx-auto h-24 w-full blur-[5px]"
            style={{
              transform: 'scaleY(-1)',
              opacity: 0.34,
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
    </section>
  );
}
