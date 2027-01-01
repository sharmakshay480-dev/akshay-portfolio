import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../layout/SmoothScroll';
import { portfolioData } from '../../data/portfolioData';
import KineticText from '../ui/KineticText';
import ChromaticText from '../ui/ChromaticText';
import PortraitEmbers from '../ui/PortraitEmbers';

gsap.registerPlugin(ScrollTrigger);

export default function OutroSection() {
  const footerRef = useRef(null);
  const stageRef = useRef(null);
  const talkBtnRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [talkPressed, setTalkPressed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const footer = footerRef.current;
    const stage = stageRef.current;
    if (!footer || !stage) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.9, rotateX: 8, z: -200, opacity: 0.25 },
        {
          scale: 1,
          rotateX: 0,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            end: 'top 30%',
            scrub: 1.2,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const rawEmail = 'sharmakshay480@gmail.com';
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(rawEmail)}`;
  const mailtoUrl =
    portfolioData.socials.find((s) => s.id === 'email')?.url ||
    `mailto:${rawEmail}`;
  const githubUrl =
    portfolioData.socials.find((s) => s.id === 'github')?.url ||
    'https://github.com/sharmakshay480-dev';
  const linkedinUrl =
    portfolioData.socials.find((s) => s.id === 'linkedin')?.url ||
    'https://www.linkedin.com/in/akshay-sharma-7366843a5?utm_source=share_via&utm_content=profile&utm_medium=member_android';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(rawEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  const handleMagneticMove = (e) => {
    const el = talkBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (talkBtnRef.current) {
      talkBtnRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050507] px-5 pb-12 pt-20 text-[#F2EFE9] sm:px-10 md:pt-32"
      style={{ perspective: '1800px' }}
    >
      <div
        ref={stageRef}
        className="relative z-10 mx-auto max-w-6xl will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* High-Contrast Crimson & Obsidian Cinema Finale */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Vertical Glowing #FF2A2A Architectural Slab + /me-outro.png */}
          <div className="relative flex items-end justify-center lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 h-[88%] w-56 -translate-x-1/2 rounded-t-2xl bg-[#FF2A2A] shadow-[0_0_90px_rgba(255,42,42,0.45)] sm:w-64"
            >
              <div
                className="h-full w-full opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(#050507 1.2px, transparent 1.2px)',
                  backgroundSize: '8px 8px',
                }}
              />
            </div>

            {!imgFailed ? (
              <div className="relative z-10 h-[300px] w-auto max-w-[82vw] sm:h-[420px]">
                <PortraitEmbers className="z-20" />
                <img
                  src="/me-outro.png"
                  alt="Akshay Sharma"
                  onError={() => setImgFailed(true)}
                  className="relative z-20 mx-auto h-full w-auto object-contain object-bottom opacity-100 grayscale contrast-125"
                />
              </div>
            ) : (
              <div className="relative z-10 flex h-80 w-56 flex-col items-center justify-center rounded-t-2xl border border-white/20 bg-[#0A0A0E]/90">
                <span className="font-poster text-7xl text-[#F2EFE9]">AS.</span>
                <span className="mt-2 font-mono text-[10px] tracking-[0.22em] text-[#FF2A2A]">
                  AKSHAY SHARMA
                </span>
              </div>
            )}
          </div>

          {/* Right: Single-Line THANK YOU + Magnetic LET'S TALK */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF2A2A]">
              // FINALE // CURTAIN CALL
            </span>

            <h2
              id="outro-heading"
              className="mt-4 whitespace-nowrap font-poster uppercase leading-[0.86] tracking-[0.02em] text-[#F2EFE9]"
              style={{
                fontSize: 'clamp(2.85rem, 11.2vw, 8.8rem)',
                textShadow: '0 0 55px rgba(255, 42, 42, 0.28)',
              }}
            >
              <ChromaticText>
                <KineticText liquid waveHeight={-10}>
                  THANK YOU
                </KineticText>
              </ChromaticText>
            </h2>

            <p className="mt-4 max-w-lg font-editorial text-2xl italic text-[#F2EFE9]/85 sm:text-3xl">
              That&apos;s a wrap. Let&apos;s build something real.
            </p>

            {/* Magnetic LET'S TALK (Direct Gmail) + Copy Email + Mailto Fallback */}
            <div className="mt-8 flex w-full flex-col items-center gap-3.5 lg:w-auto lg:items-start">
              <div className="flex w-full flex-wrap items-center justify-center gap-3 lg:w-auto lg:justify-start">
                <motion.a
                  ref={talkBtnRef}
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleMagneticMove}
                  onMouseLeave={handleMagneticLeave}
                  onClick={() => {
                    setTalkPressed(true);
                    setTimeout(() => setTalkPressed(false), 500);
                  }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  data-cursor="OPEN"
                  className={`inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 font-arch text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 sm:w-auto ${
                    talkPressed
                      ? 'bg-[#F2EFE9] text-[#050507] shadow-[0_0_40px_rgba(242,239,233,0.65)]'
                      : 'bg-[#FF2A2A] text-white shadow-[0_0_32px_rgba(255,42,42,0.45)] hover:rounded-xl hover:shadow-[0_0_48px_rgba(255,42,42,0.75)]'
                  }`}
                >
                  <KineticText waveHeight={-3}>LET&apos;S TALK (GMAIL)</KineticText>
                  <span>↗</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="OPEN"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-[#0C0C10] px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors hover:border-[#FF2A2A] hover:text-white sm:w-auto"
                >
                  <span>{copiedEmail ? 'COPIED ✓' : 'COPY EMAIL'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#8E8E93] lg:justify-start">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2EFE9]/85 underline decoration-[#FF2A2A]/60 underline-offset-4 transition-colors hover:text-white"
                >
                  {rawEmail}
                </a>
                <span className="text-white/20">•</span>
                <a
                  href={mailtoUrl}
                  className="transition-colors hover:text-[#F2EFE9]"
                >
                  Open Mail App ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Space-Cinema End-Credits Micro-Row */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
              BUILT BY
            </span>
            <p className="mt-1 font-sans text-sm font-medium text-[#F2EFE9]">
              Akshay Sharma
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
              YEAR
            </span>
            <p className="mt-1 font-sans text-sm font-medium text-[#F2EFE9]">
              2026 • Sem 1
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
              STACK
            </span>
            <p className="mt-1 font-sans text-sm font-medium text-[#F2EFE9]">
              React • GSAP • Matter.js
            </p>
          </div>
        </div>

        {/* Clean Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="rounded-full border border-white/[0.12] bg-[#0C0C10] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition-all hover:-translate-y-0.5 hover:border-[#FF2A2A]"
            >
              sharmakshay480@gmail.com
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="rounded-full border border-white/[0.12] bg-[#0C0C10] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition-all hover:-translate-y-0.5 hover:border-[#FF2A2A]"
            >
              GitHub ↗
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="rounded-full border border-white/[0.12] bg-[#0C0C10] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition-all hover:-translate-y-0.5 hover:border-[#FF2A2A]"
            >
              LinkedIn ↗
            </a>
          </div>

          <button
            type="button"
            data-cursor="TOP"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0C0C10] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F2EFE9] transition-all hover:-translate-y-0.5 hover:border-[#FF2A2A] hover:text-white"
          >
            ↑ BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
