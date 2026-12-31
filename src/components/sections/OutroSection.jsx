import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../layout/SmoothScroll';
import { portfolioData } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function MagneticButton({ href, label, external = false, children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="OPEN"
      className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#111115]/90 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F5] transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white hover:shadow-[0_0_28px_rgba(255,42,42,0.4)]"
    >
      {children}
      <span>{label}</span>
    </a>
  );
}

export default function OutroSection() {
  const footerRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const thankYouRef = useRef(null);
  const portraitRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const lenis = useLenis();

  const emailUrl =
    portfolioData.socials.find((s) => s.id === 'email')?.url ||
    'mailto:sharmakshay480@gmail.com';
  const githubUrl =
    portfolioData.socials.find((s) => s.id === 'github')?.url ||
    'https://github.com/sharmakshay480-dev';
  const linkedinUrl =
    portfolioData.socials.find((s) => s.id === 'linkedin')?.url ||
    'https://www.linkedin.com/in/akshay-sharma-7366843a5?utm_source=share_via&utm_content=profile&utm_medium=member_android';

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 85%',
          end: 'center center',
          scrub: 1.1,
        },
      });

      tl.fromTo(
        leftCurtainRef.current,
        { xPercent: -70 },
        { xPercent: 0, ease: 'power2.out' },
        0
      )
        .fromTo(
          rightCurtainRef.current,
          { xPercent: 70 },
          { xPercent: 0, ease: 'power2.out' },
          0
        )
        .fromTo(
          thankYouRef.current,
          { y: 90, scale: 0.85, opacity: 0.1 },
          { y: 0, scale: 1, opacity: 1, ease: 'power3.out' },
          0.08
        )
        .fromTo(
          portraitRef.current,
          { y: 65, scale: 0.9, opacity: 0.2 },
          { y: 0, scale: 1.04, opacity: 1, ease: 'power3.out' },
          0.14
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      aria-labelledby="outro-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050507] px-6 pb-10 pt-28 text-[#F4F4F5] sm:px-10 md:pt-36"
    >
      {/* Left Layered Crimson Stage Curtain */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 will-change-transform sm:w-32 md:w-48"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4B060B 0px, #8F0D16 14px, #320307 28px, #A8101A 42px, #240205 56px)',
          maskImage: 'linear-gradient(to right, rgba(0,0,0,0.96) 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.96) 55%, transparent 100%)',
          boxShadow: '24px 0 60px rgba(0,0,0,0.9)',
        }}
      />

      {/* Right Layered Crimson Stage Curtain */}
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 will-change-transform sm:w-32 md:w-48"
        style={{
          background:
            'repeating-linear-gradient(90deg, #240205 0px, #A8101A 14px, #320307 28px, #8F0D16 42px, #4B060B 56px)',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.96) 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.96) 55%, transparent 100%)',
          boxShadow: '-24px 0 60px rgba(0,0,0,0.9)',
        }}
      />

      {/* Overhead Spotlight Cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#FF2A2A]/[0.14] blur-[140px]"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF2A2A]">
          // FINALE // CURTAIN CALL
        </span>

        <h2
          id="outro-heading"
          className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl"
        >
          That&apos;s{' '}
          <span className="font-editorial font-normal italic tracking-[-0.01em] text-[#F4F4F5]">
            a wrap.
          </span>{' '}
          Lights, please.
        </h2>

        {/* Massive Edge-to-Edge THANK YOU + Foreground /me-outro.png */}
        <div className="relative mt-10 flex w-full flex-col items-center justify-center sm:mt-14">
          <p
            ref={thankYouRef}
            aria-hidden="true"
            className="w-full select-none font-poster uppercase leading-[0.82] tracking-[0.01em] text-[#FF2A2A] will-change-transform"
            style={{
              fontSize: 'clamp(5rem, 22vw, 18rem)',
              textShadow: '0 0 70px rgba(255, 42, 42, 0.38)',
            }}
          >
            THANK YOU
          </p>

          <div
            ref={portraitRef}
            className="relative z-20 -mt-[16vw] flex justify-center will-change-transform sm:-mt-32 md:-mt-40"
          >
            {!imgFailed ? (
              <div className="relative h-[46vw] max-h-[420px] min-h-[220px] w-auto">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 bottom-4 top-12 rounded-full bg-[#FF2A2A]/25 blur-[55px]"
                />
                <img
                  src="/me-outro.png"
                  alt="Akshay Sharma"
                  onError={() => setImgFailed(true)}
                  className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.9)]"
                />
              </div>
            ) : (
              <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full border border-white/20 bg-[#111115] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <span className="font-poster text-4xl text-white">AS.</span>
                <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#FF2A2A]">
                  AKSHAY SHARMA
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Bottom Dock */}
        <div className="relative z-30 mt-10 flex w-full flex-col items-center justify-between gap-6 border-t border-white/[0.08] pt-8 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href={emailUrl} label="Email">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </MagneticButton>

            <MagneticButton href={githubUrl} label="GitHub" external>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </MagneticButton>

            <MagneticButton href={linkedinUrl} label="LinkedIn" external>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </MagneticButton>
          </div>

          <span className="font-mono text-xs text-[#8E8E93]">
            © {new Date().getFullYear()} Akshay Sharma
          </span>

          <button
            type="button"
            data-cursor="TOP"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F5] transition-all hover:-translate-y-0.5 hover:border-[#FF2A2A] hover:text-white"
          >
            Back to the top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
