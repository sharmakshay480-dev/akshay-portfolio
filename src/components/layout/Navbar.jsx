import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import PerspectiveText from '../ui/PerspectiveText';
import KineticText from '../ui/KineticText';
import { useLenis } from '../layout/SmoothScroll';
import { isSfxEnabled, playTick, subscribeSfx, toggleSfx } from '../../utils/soundFx';
import { triggerShockwave } from '../ui/ShockwaveLayer';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const magneticRef = useRef(null);
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());
  const lenis = useLenis();

  useEffect(() => subscribeSfx(setSfxOn), []);

  const handleNavClick = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      triggerShockwave(e.clientX, e.clientY);
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMagneticMove = (e) => {
    const el = magneticRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (magneticRef.current) {
      magneticRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-[8000] mx-auto max-w-5xl px-4 sm:top-6 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#111115]/80 px-3.5 py-2 backdrop-blur-md sm:px-7 sm:py-2.5"
      >
        {/* Left: Brand */}
        <a
          href="#top"
          onMouseEnter={playTick}
          onClick={(e) => {
            e.preventDefault();
            if (lenis) {
              lenis.scrollTo(0, { duration: 1.2 });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          data-cursor="VIEW"
          className="whitespace-nowrap font-display text-base font-extrabold tracking-[-0.03em] text-[#F2EFE9] sm:text-lg"
        >
          <KineticText waveHeight={-3}>AKSHAY</KineticText>
          <span className="text-[#FF2A2A]">.</span>
        </a>

        {/* Center: Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onMouseEnter={playTick}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor="OPEN"
                className="font-mono text-xs tracking-[0.14em] text-[#F2EFE9]/85 transition-colors hover:text-[#F2EFE9]"
              >
                <PerspectiveText label={item.label} cursorLabel="OPEN" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right: SFX Equalizer Toggle + Magnetic CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleSfx}
            data-cursor="OPEN"
            aria-pressed={sfxOn}
            aria-label="Toggle sound effects"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors sm:gap-2 sm:px-3 sm:tracking-[0.16em] ${
              sfxOn
                ? 'border-[#FF2A2A]/60 bg-[#FF2A2A]/15 text-[#F2EFE9]'
                : 'border-white/[0.1] bg-transparent text-[#8E8E93] hover:text-[#F2EFE9]'
            }`}
          >
            {/* Equalizer-wave bars */}
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              <span
                className={`w-[2px] rounded-full transition-all duration-200 ${
                  sfxOn ? 'h-3 animate-pulse bg-[#FF2A2A]' : 'h-1 bg-[#8E8E93]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-200 ${
                  sfxOn ? 'h-2 animate-pulse bg-[#FF2A2A]' : 'h-1.5 bg-[#8E8E93]'
                }`}
              />
              <span
                className={`w-[2px] rounded-full transition-all duration-200 ${
                  sfxOn ? 'h-2.5 animate-pulse bg-[#FF2A2A]' : 'h-1 bg-[#8E8E93]'
                }`}
              />
            </span>
            <span className="hidden sm:inline">AUDIO: </span>
            <span>{sfxOn ? 'ON' : 'OFF'}</span>
          </button>

          <a
            ref={magneticRef}
            href="#contact"
            onMouseEnter={playTick}
            onClick={(e) => handleNavClick(e, '#contact')}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            data-cursor="OPEN"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#08080A]/90 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#F2EFE9] transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white hover:shadow-[0_0_25px_rgba(255,42,42,0.4)] sm:px-4 sm:text-[11px] sm:tracking-[0.14em]"
          >
            <KineticText waveHeight={-3}>Let&apos;s Talk</KineticText>
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
