import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUp } from 'lucide-react';
import { useLenis } from '../layout/SmoothScroll';

export default function GoTop({ className = '' }) {
  const buttonRef = useRef(null);
  const ballRef = useRef(null);
  const entryPosRef = useRef({ relX: 50, relY: 100 });
  const lenis = useLenis();

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.4,
        force: true,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lenis]);

  const handleMouseEnter = useCallback((e) => {
    const button = buttonRef.current;
    const ball = ballRef.current;
    if (!button || !ball) return;

    const rect = button.getBoundingClientRect();
    const isTop = e.clientY < rect.top + rect.height / 2;
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = isTop ? 0 : 100;

    entryPosRef.current = { relX, relY };

    gsap.killTweensOf(ball);
    gsap.set(ball, { top: `${relY}%`, left: `${relX}%`, scale: 0 });
    gsap.to(ball, {
      top: '50%',
      left: '50%',
      scale: 2.6,
      duration: 0.55,
      ease: 'power3.out',
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const ball = ballRef.current;
    if (!ball) return;

    const { relX, relY } = entryPosRef.current;
    gsap.killTweensOf(ball);
    gsap.to(ball, {
      top: `${relY}%`,
      left: `${relX}%`,
      scale: 0,
      duration: 0.5,
      ease: 'power3.inOut',
    });
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Scroll to top"
      data-cursor="TOP"
      onClick={scrollToTop}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/[0.08] bg-[#111115] text-[#F4F4F5] transition-colors duration-300 hover:border-[#FF2A2A]/60 ${className}`}
    >
      <span
        ref={ballRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#FF2A2A]"
      />
      <ArrowUp className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-white" />
    </button>
  );
}
