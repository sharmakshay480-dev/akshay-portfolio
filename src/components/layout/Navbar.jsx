import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import PerspectiveText from '../ui/PerspectiveText';
import KineticText from '../ui/KineticText';
import { useLenis } from '../layout/SmoothScroll';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Contact', href: '#contact' },
];

function formatSonipatTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function Navbar() {
  const [timeIST, setTimeIST] = useState(() => formatSonipatTime());
  const magneticRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeIST(formatSonipatTime());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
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
      className="fixed inset-x-0 top-4 z-[8000] mx-auto max-w-6xl px-4 sm:top-6 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-white/[0.08] bg-[#111115]/75 px-4 py-2.5 backdrop-blur-xl sm:px-6"
      >
        {/* Left: Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            lenis ? lenis.scrollTo(0, { duration: 1.2 }) : window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          data-cursor="VIEW"
          className="font-display text-base font-extrabold tracking-[-0.03em] text-[#F4F4F5] sm:text-lg"
        >
          <KineticText waveHeight={-3}>AKSHAY</KineticText>
          <span className="text-[#FF2A2A]">.</span>
        </a>

        {/* Center: Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor="OPEN"
                className="font-mono text-xs tracking-[0.14em] text-[#F4F4F5]/85 transition-colors hover:text-[#F4F4F5]"
              >
                <PerspectiveText label={item.label} cursorLabel="OPEN" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Live Time + Magnetic CTA */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
            <span>SONIPAT, IN • {timeIST} IST</span>
          </div>

          <a
            ref={magneticRef}
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            data-cursor="OPEN"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#08080A]/90 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F4F5] transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white hover:shadow-[0_0_25px_rgba(255,42,42,0.4)]"
          >
            <KineticText waveHeight={-3}>Let&apos;s Talk</KineticText>
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
