import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_CHAPTERS = [
  {
    year: '2026',
    role: 'Haryana Ideathon 2nd Place · AIC IIT Delhi Lab Access',
    detail:
      'Awarded 2nd Place (₹50K Prize) for Raksha Plus in Smart Infrastructure & Mobility, and granted hardware prototyping & testing access at AIC IIT Delhi (Sonipat Campus). Selected Top 45 in SIH 2026 Internal.',
    tags: ['Raksha Plus', '₹50K Prize', 'AIC IIT Delhi'],
  },
  {
    year: '2025',
    role: 'IoT Lab Ambassador (PIET) · Multi-Hackathon Winner',
    detail:
      'Leading hardware prototyping initiatives as IoT Lab Ambassador at PIET and outreach as Campus Ambassador at UrbanScholar. Won Bennett University Ideathon & GVM College Hackathon; Top 7 at CodeWord 2.0 and Top 10 at CodeX 3.0.',
    tags: ['PIET IoT Lab', 'UrbanScholar', 'Hackathon Wins'],
  },
  {
    year: '2024',
    role: 'B.Tech CSE (AI & Data Science) — PIET Panipat',
    detail:
      'Started engineering journey bridging embedded microcontrollers (ESP32, Raspberry Pi 4B) with applied computer vision and interactive React/Vite web systems.',
    tags: ['AI & Data Science', 'Embedded Systems', 'Full-Stack'],
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const yearRefs = useRef([]);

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

      // Parallax on giant background year numerals (2024, 2025, 2026)
      yearRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 40 + idx * 10 },
          {
            y: -45 - idx * 10,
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
            // TIMELINE &amp; BIO
          </span>
          <h2
            id="about-heading"
            className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F2EFE9] sm:text-4xl md:text-5xl"
          >
            <KineticText>Let&apos;s Go</KineticText>{' '}
            <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
              <KineticText liquid>Back in Time.</KineticText>
            </span>
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#8E8E93]">
            I&apos;m <span className="text-[#F2EFE9]">Akshay Sharma</span> — B.Tech CSE (AI &amp; Data Science) student at PIET Panipat, IoT Lab Ambassador, and UrbanScholar Campus Ambassador building AI hardware and interactive web systems.
          </p>
        </header>

        {/* Parallax Year Chapters (2026, 2025, 2024) */}
        <div className="space-y-12 sm:space-y-16">
          {TIMELINE_CHAPTERS.map((item, idx) => (
            <article
              key={item.year}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B10]/90 p-7 sm:p-10"
            >
              {/* Giant Low-Opacity Parallax Year Numeral */}
              <div
                ref={(el) => {
                  yearRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 select-none font-poster leading-none tracking-[0.02em] text-[#F2EFE9]/[0.05] will-change-transform sm:right-6"
                style={{ fontSize: 'clamp(5.5rem, 16vw, 12.5rem)' }}
              >
                {item.year}
              </div>

              <div className="relative z-10 max-w-3xl">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#FF2A2A] shadow-[0_0_10px_#FF2A2A]" />
                  <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A]">
                    {item.year}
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
