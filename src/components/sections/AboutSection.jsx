import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_MILESTONES = [
  {
    year: '2026',
    title: 'Haryana Ideathon 2026 — 2nd / ~50,000 Ideas',
    badge: '₹50,000 PRIZE',
    detail:
      'Awarded 2nd position statewide in Smart Infrastructure & Mobility for Raksha Plus — an edge-AI automotive safety and V2V dense-fog alert system.',
  },
  {
    year: '2026',
    title: 'AIC IIT Delhi (Sonipat Campus) Lab Access',
    badge: 'PROTOTYPING',
    detail:
      'Selected for hardware prototyping and testing collaboration at Atal Incubation Centre, IIT Delhi Sonipat for Raksha Plus.',
  },
  {
    year: '2026',
    title: 'Smart India Hackathon (SIH) Internal — Top 45',
    badge: 'NATIONAL TRACK',
    detail:
      'Shortlisted among top internal engineering teams for applied AI and hardware-software systems.',
  },
  {
    year: '2025',
    title: 'Multi-Hackathon Wins & Finalist Finishes',
    badge: 'PODIUM TRACK',
    detail:
      'Winner at Bennett University Ideathon & GVM College Hackathon; Top 7 at CodeWord 2.0 and Top 10 at CodeX 3.0.',
  },
  {
    year: '2025',
    title: 'Leadership — PIET IoT Lab & UrbanScholar',
    badge: 'AMBASSADOR',
    detail:
      'Leading hardware prototyping initiatives as IoT Lab Ambassador at PIET Panipat and student outreach as Campus Ambassador at UrbanScholar.',
  },
];

const SKILLS = [
  'Python',
  'ESP32',
  'Raspberry Pi 4B',
  'OpenCV',
  'YOLOv8',
  'React',
  'Vite',
  'Tailwind',
  'GSAP',
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.9, rotateY: 10, rotateX: -6, z: -180, opacity: 0.25 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#050507] px-6 py-28 text-[#F4F4F5] sm:px-10 md:py-36"
      style={{ perspective: '1800px' }}
    >
      <div
        ref={stageRef}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-16 will-change-transform lg:grid-cols-12 lg:gap-12"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#FF2A2A]">
              // TIMELINE &amp; BIO
            </span>

            <div
              className="mt-3 font-poster leading-[0.86] tracking-[0.01em] text-[#F4F4F5]"
              style={{ fontSize: 'clamp(4.5rem, 11vw, 9.5rem)' }}
            >
              2026
            </div>

            <h2
              id="about-heading"
              className="mt-3 font-editorial text-3xl italic tracking-[-0.01em] text-[#F4F4F5]/90 sm:text-4xl"
            >
              <KineticText>Let&apos;s go back in time.</KineticText>
            </h2>

            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-[#8E8E93]">
              I&apos;m <span className="text-[#F4F4F5]">Akshay Sharma</span> — a B.Tech CSE (AI &amp; Data
              Science) student at <span className="text-[#F4F4F5]">PIET Panipat</span>, IoT Lab
              Ambassador, and UrbanScholar Campus Ambassador building AI hardware and interactive
              web systems from silicon to pixels.
            </p>

            {/* Floating Skill Pills */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E8E93]">
                // CORE STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3.6 + (idx % 3) * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.18,
                    }}
                    className="rounded-full border border-white/[0.1] bg-[#111115] px-3.5 py-1.5 font-mono text-xs text-[#E4E4E7] transition-colors hover:border-[#FF2A2A] hover:text-white"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Scrolling Vertical Glowing Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
          {/* Base muted track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-white/[0.08] sm:left-4"
          />

          {/* Scroll-linked crimson glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[#FF2A2A] shadow-[0_0_18px_rgba(255,42,42,0.85)] sm:left-4"
          />

          <div className="space-y-14">
            {TIMELINE_MILESTONES.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-b border-white/[0.06] pb-10 last:border-b-0 last:pb-0"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-[#050507] bg-[#FF2A2A] shadow-[0_0_14px_rgba(255,42,42,0.9)] sm:-left-[37px]"
                />

                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#FF2A2A]">
                    {item.year}
                  </span>
                  <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#8E8E93] sm:text-base">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
