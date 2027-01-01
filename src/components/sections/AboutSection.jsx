import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const SPRINT_2026 = [
  {
    numeral: '01',
    phase: '2026 // STATEWIDE',
    role: 'Haryana Ideathon 2026 — 2nd Place (₹50,000 Prize)',
    detail:
      'Awarded 2nd Place for Raksha Plus in Smart Infrastructure & Mobility, followed by prototyping & testing access at AIC IIT Delhi (Sonipat Campus).',
    tags: ['Raksha Plus', '₹50,000 Prize', 'AIC IIT Delhi Sonipat'],
  },
  {
    numeral: '02',
    phase: '2026 // PODIUM',
    role: 'GVM College Hackathon Winner (Sonipat)',
    detail:
      'Built and shipped an applied AI + IoT hardware-to-cloud prototype during an intensive 24-hour sprint.',
    tags: ['1st Place', 'Sonipat', '24H Sprint'],
  },
  {
    numeral: '03',
    phase: '2026 // HACK ARENAS',
    role: 'SIH 2026 Top 45 · CodeWord 2.0 Top 7 · CodeX 3.0 Top 10',
    detail:
      'Led team NODEVERSE to Top 45 internal selection at Smart India Hackathon 2026, placed Top 7 Finalist at CodeWord 2.0 (Neogen Innovators), and Top 10 Finalist at CodeX 3.0 Hack Arena.',
    tags: ['Team Leader · NODEVERSE', 'Neogen Innovators', 'CodeX 3.0'],
  },
  {
    numeral: '04',
    phase: '2026 // CAMPUS & LABS',
    role: '1st-Year B.Tech CSE (AI & DS) · IoT Lab & UrbanScholar Ambassador',
    detail:
      '1st-Year, 1st-Semester B.Tech CSE (AI & Data Science) student at PIET, Panipat — serving as IoT Lab Ambassador (PIET) and Campus Ambassador at UrbanScholar.',
    tags: ['PIET Panipat', 'IoT Lab Ambassador', 'UrbanScholar'],
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const numeralRefs = useRef([]);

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

      // Parallax on giant background milestone numerals
      numeralRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 36 + idx * 8 },
          {
            y: -42 - idx * 8,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#050507] px-6 py-28 text-[#F2EFE9] sm:px-10 md:py-36"
      style={{ perspective: '1800px' }}
    >
      <div
        ref={stageRef}
        className="mx-auto max-w-6xl will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <header className="mb-16">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF2A2A]">
            // 2026 SPRINT • TIMELINE &amp; BIO
          </span>
          <h2
            id="about-heading"
            className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F2EFE9] sm:text-4xl md:text-5xl"
          >
            <KineticText>2026</KineticText>{' '}
            <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
              <KineticText liquid>Sprint.</KineticText>
            </span>
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8E8E93]">
            I&apos;m <span className="text-[#F2EFE9]">Akshay Sharma</span> — a 1st-Year, 1st-Semester B.Tech CSE (AI &amp; Data Science) student at <span className="text-[#F2EFE9]">PIET, Panipat</span>, IoT Lab Ambassador (PIET), and UrbanScholar Campus Ambassador.
          </p>
        </header>

        {/* 2026 Milestone-by-Milestone Parallax Cards */}
        <div className="space-y-10 sm:space-y-14">
          {SPRINT_2026.map((item, idx) => (
            <article
              key={item.numeral}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B10]/90 p-7 sm:p-10"
            >
              {/* Giant Low-Opacity Parallax Numeral */}
              <div
                ref={(el) => {
                  numeralRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 select-none font-poster leading-none tracking-[0.02em] text-[#F2EFE9]/[0.05] will-change-transform sm:right-6"
                style={{ fontSize: 'clamp(5.5rem, 16vw, 12.5rem)' }}
              >
                {item.numeral}
              </div>

              <div className="relative z-10 max-w-3xl">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
                  <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A]">
                    {item.phase}
                  </span>
                </div>

                <h3 className="font-arch text-lg font-bold uppercase leading-snug tracking-[0.03em] text-white sm:text-2xl">
                  {item.role}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {item.detail}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#F2EFE9]/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
