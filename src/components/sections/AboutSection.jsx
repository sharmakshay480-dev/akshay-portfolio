import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';
import OrbitalCore from '../ui/OrbitalCore';

gsap.registerPlugin(ScrollTrigger);

const FLIGHT_LOG = [
  {
    code: 'LOG-01',
    title: 'B.Tech CSE (AI/DS) — Year 1, Sem 1',
    note: 'PIET, Panipat · IoT Lab Ambassador (PIET) & UrbanScholar Campus Ambassador.',
  },
  {
    code: 'LOG-02',
    title: 'GVM College Hackathon Winner',
    note: 'Sonipat · Built and shipped an applied AI + IoT prototype in a 24-hour sprint.',
  },
  {
    code: 'LOG-03',
    title: 'Haryana Ideathon 2nd Place (₹50K)',
    note: 'Awarded 2nd Place in Smart Infrastructure & Mobility for Raksha Plus.',
  },
  {
    code: 'LOG-04',
    title: 'AIC IIT Delhi Sonipat Lab Access',
    note: 'Granted hardware prototyping and field-testing collaboration for Raksha Plus.',
  },
  {
    code: 'LOG-05',
    title: 'CodeWord 2.0 Top 7 & CodeX 3.0 Top 10',
    note: 'Top 7 Finalist with Neogen Innovators & Top 10 Finalist at CodeX 3.0 Hack Arena.',
  },
  {
    code: 'LOG-06',
    title: 'SIH 2026 Top 45 (NODEVERSE Lead)',
    note: 'Led team NODEVERSE to Top 45 internal selection at Smart India Hackathon 2026.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const yearRef = useRef(null);
  const spineRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const { scrollYProgress } = useScroll({
    target: spineRef,
    offset: ['start 78%', 'end 72%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.9, rotateY: 8, rotateX: -5, z: -160, opacity: 0.25 },
        {
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 25%',
            scrub: 1.2,
          },
        }
      );

      if (yearRef.current) {
        gsap.fromTo(
          yearRef.current,
          { y: 50 },
          {
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#050507] px-5 py-20 text-[#F2EFE9] sm:px-10 md:py-36"
      style={{ perspective: '1800px' }}
    >
      {/* Subtle Floating 3D Orbital Core Behind Section */}
      <OrbitalCore className="absolute -right-16 top-10 z-0 opacity-40 sm:right-6 sm:top-16" />

      {/* Giant Glowing Background 2026 Numeral Locked in Parallax Depth */}
      <div
        ref={yearRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 z-0 -translate-x-1/2 select-none font-poster leading-none tracking-[0.02em] text-[#FF2A2A]/[0.07] will-change-transform"
        style={{
          fontSize: 'clamp(7rem, 26vw, 22rem)',
          textShadow: '0 0 90px rgba(255, 42, 42, 0.16)',
        }}
      >
        2026
      </div>

      <div
        ref={stageRef}
        className="relative z-10 mx-auto max-w-5xl will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <header className="mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF2A2A]">
            // 2026 MISSION FLIGHT LOG
          </span>
          <h2
            id="about-heading"
            className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F2EFE9] sm:text-4xl md:text-5xl"
          >
            <KineticText>2026</KineticText>{' '}
            <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
              <KineticText liquid>Flight Log.</KineticText>
            </span>
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8E8E93]">
            1st-Year, 1st-Semester B.Tech CSE (AI &amp; Data Science) student at{' '}
            <span className="text-[#F2EFE9]">PIET, Panipat</span> — building AI hardware and interactive web systems.
          </p>
        </header>

        {/* Vertical Laser Spine + Sequential Nodes */}
        <div ref={spineRef} className="relative pl-8 sm:pl-12">
          {/* Base dim track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-white/[0.08] sm:left-4"
          />

          {/* Glowing vertical laser spine filling on scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[#FF2A2A] shadow-[0_0_18px_rgba(255,42,42,0.9)] sm:left-4"
          />

          <div className="space-y-4 sm:space-y-6">
            {FLIGHT_LOG.map((entry, idx) => {
              const isOpen = hoveredIdx === idx;
              return (
                <motion.article
                  key={entry.code}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8%' }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setHoveredIdx((prev) => (prev === idx ? null : idx))}
                  data-cursor="VIEW"
                  className={`group relative cursor-pointer rounded-xl border p-5 transition-all duration-300 sm:p-6 ${
                    isOpen
                      ? 'border-[#FF2A2A]/60 bg-[#100D12]/95 shadow-[0_12px_36px_rgba(0,0,0,0.75)]'
                      : 'border-white/[0.08] bg-[#0B0B10]/85 hover:border-[#FF2A2A]/40'
                  }`}
                >
                  {/* Spine Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-[#050507] transition-all duration-300 sm:-left-[37px] ${
                      isOpen
                        ? 'scale-125 bg-[#FF2A2A] shadow-[0_0_16px_#FF2A2A]'
                        : 'bg-[#FF2A2A]/80 shadow-[0_0_10px_rgba(255,42,42,0.65)]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#FF2A2A]">
                      {entry.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                      2026
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-arch text-base font-bold uppercase leading-snug tracking-[0.03em] text-[#F2EFE9] sm:text-lg">
                    {entry.title}
                  </h3>

                  {/* Minimal Hover Expansion 1-line Note */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'mt-2.5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <p className="overflow-hidden font-sans text-sm leading-relaxed text-[#A1A1AA]">
                      {entry.note}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
