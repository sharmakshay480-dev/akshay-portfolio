import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 'raksha-plus',
    chapter: 'CH. 01',
    number: '01',
    sign: 'AI / AUTOMOTIVE SAFETY',
    title: 'Raksha Plus',
    tagline:
      'AI Automotive Safety, DMS & V2V Fog Alerts (ESP32 + Raspberry Pi 4B) • 2nd / ~50K Ideas, AIC IIT Delhi Lab Access',
    badge: '2nd / ~50K Ideas • Haryana Ideathon ₹50K • AIC IIT Delhi Sonipat Lab Access',
    category: 'EMBEDDED AI / IOT',
    year: '2026',
    accent: '#FF3B1F',
    accentSoft: 'rgba(255, 59, 31, 0.28)',
    accentGlow: 'rgba(255, 59, 31, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(255, 72, 36, 0.65), rgba(140, 18, 12, 0.36) 50%, rgba(6, 6, 9, 0.98) 85%)',
    problem:
      'Highway drivers face severe blind-spot and drowsiness risks during dense North Indian winter fog where visibility drops below 10 meters and cellular networks fail.',
    solution:
      'Built an edge-AI Driver Monitoring System on Raspberry Pi 4B paired with low-latency ESP32 V2V dense-fog beacons and automated GPS/Telegram SOS dispatch.',
    highlights: [
      'Real-time drowsiness, distraction, and eye-aspect-ratio (EAR) detection on Raspberry Pi 4B',
      'ESP32 V2V wireless beacon network for zero-visibility dense-fog collision warnings',
      'Automated GPS coordinate logging and instant Telegram SOS alerts on impact or critical fatigue',
      'Awarded 2nd place out of ~50,000 ideas (₹50K prize) with AIC IIT Delhi Sonipat Lab Access',
    ],
    specs: [
      { label: 'NODE', value: 'RPi 4B + ESP32' },
      { label: 'LINK', value: 'ESP-NOW V2V' },
      { label: 'DISPATCH', value: 'GPS + Telegram' },
    ],
    techStack: [
      'ESP32',
      'Raspberry Pi 4B',
      'OpenCV',
      'Python',
      'C++',
      'V2V ESP-NOW',
      'GPS Neo-6M',
      'Telegram Bot API',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'smart-retail-trolley',
    chapter: 'CH. 02',
    number: '02',
    sign: 'COMPUTER VISION & IOT',
    title: 'Smart Retail Trolley',
    tagline: 'AI Camera Scanning, Automated Billing & Indoor Navigation',
    badge: 'RETAIL AUTOMATION • COMPUTER VISION',
    category: 'EDGE AI / RETAILTECH',
    year: '2026',
    accent: '#FFB020',
    accentSoft: 'rgba(255, 176, 32, 0.28)',
    accentGlow: 'rgba(255, 176, 32, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(255, 176, 32, 0.62), rgba(145, 78, 12, 0.34) 50%, rgba(6, 6, 9, 0.98) 85%)',
    problem:
      'Long supermarket checkout queues and manual barcode bottlenecks frustrate shoppers and increase cart abandonment during peak hours.',
    solution:
      'Engineered an AI-camera equipped shopping trolley with live multi-SKU recognition, weight-sensor cross-verification, UPI instant billing, and indoor aisle navigation.',
    highlights: [
      'AI camera pipeline for instant multi-SKU item scanning as products enter the basket',
      'Automated real-time billing summary with UPI/QR instant checkout readiness',
      'Indoor aisle navigation & store-map routing to locate discounted or out-of-sight items',
      'Load-cell cross-verification to prevent missed scans and shrinkage',
    ],
    specs: [
      { label: 'VISION', value: 'YOLOv8 Edge' },
      { label: 'VERIFY', value: 'HX711 Load Cell' },
      { label: 'CHECKOUT', value: 'Live UPI / QR' },
    ],
    techStack: [
      'Python',
      'YOLOv8 / Edge Vision',
      'ESP32',
      'React',
      'WebSockets',
      'Load Cell HX711',
      'Indoor Mapping',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'farmvaani',
    chapter: 'CH. 03',
    number: '03',
    sign: 'AGRI-TECH VOICE AI',
    title: 'FarmVaani',
    tagline: 'Multi-language React/Vite Agri-Tech Voice App',
    badge: 'AGRI-TECH • VOICE UI',
    category: 'WEB APP / ACCESSIBILITY',
    year: '2026',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.28)',
    accentGlow: 'rgba(16, 185, 129, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.6), rgba(8, 86, 62, 0.34) 50%, rgba(6, 6, 9, 0.98) 85%)',
    problem:
      'Farmers often struggle with text-heavy English agri-portals when checking live mandi prices and crop advisories on low-end mobile devices.',
    solution:
      'Designed a lightweight, voice-first multilingual React + Vite web app with regional speech interaction and live mandi crop pricing built for outdoor readability.',
    highlights: [
      'Multilingual UI with regional voice-to-query and spoken responses via Web Speech API',
      'Real-time crop pricing & mandi rate comparison across nearby agricultural markets',
      'Lightweight React/Vite bundle optimized for low-bandwidth rural networks',
      'High-contrast typography tailored for outdoor sunlight readability',
    ],
    specs: [
      { label: 'STACK', value: 'React + Vite' },
      { label: 'INTERFACE', value: 'Web Speech API' },
      { label: 'DATA', value: 'Live Mandi Rates' },
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Web Speech API',
      'i18n',
      'REST APIs',
      'PWA',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
  {
    id: 'esp32-autonomous-rover',
    chapter: 'CH. 04',
    number: '04',
    sign: 'ROBOTICS & HARDWARE',
    title: 'ESP32 Autonomous Rover',
    tagline: 'L298N, FlySky Receiver & IR Obstacle Avoidance',
    badge: 'ROBOTICS • TELEMETRY',
    category: 'ROBOTICS / FIRMWARE',
    year: '2025',
    accent: '#06B6D4',
    accentSoft: 'rgba(6, 182, 212, 0.28)',
    accentGlow: 'rgba(6, 182, 212, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(6, 182, 212, 0.62), rgba(10, 74, 110, 0.36) 50%, rgba(6, 6, 9, 0.98) 85%)',
    problem:
      'Field testing autonomous navigation algorithms requires a reliable hardware testbed that can switch instantly between manual RC override and sensor-driven evasion.',
    solution:
      'Built a dual-mode ESP32 rover integrating an L298N motor driver, 6-channel FlySky RC receiver interrupts, and an IR obstacle-avoidance sensor suite.',
    highlights: [
      'Precision dual H-bridge DC motor control via L298N driver with PWM speed ramping',
      '6-channel FlySky FS-i6 RC receiver integration using hardware interrupt pulse reading',
      'Multi-array IR obstacle avoidance with real-time evasive steering routines',
      'Modular sensor suite bay for ultrasonic, IMU, and telemetry expansion',
    ],
    specs: [
      { label: 'MCU', value: 'ESP32 Dual-Core' },
      { label: 'DRIVE', value: 'L298N + PWM' },
      { label: 'CONTROL', value: 'FlySky 6-Ch + IR' },
    ],
    techStack: [
      'ESP32',
      'C++ / Arduino',
      'L298N',
      'FlySky Receiver',
      'IR Sensor Array',
      'PWM Control',
    ],
    githubUrl: 'https://github.com/sharmakshay480-dev',
    liveUrl: 'https://github.com/sharmakshay480-dev',
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const stageRoomRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const dragOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const baseScrollXRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isExitingChamber, setIsExitingChamber] = useState(false);

  const closeChamber = useCallback(() => {
    setIsExitingChamber(true);
    setTimeout(() => {
      setSelectedProject(null);
      setIsExitingChamber(false);
    }, 280);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeChamber();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeChamber]);

  // Curved 3D Ribbon / Cylinder Transform Calculator
  const updateRibbonTransforms = useCallback(() => {
    const centerX = window.innerWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const elCenter = rect.left + rect.width / 2;
      const dist = elCenter - centerX;
      const absDist = Math.abs(dist);

      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }

      const norm = Math.max(-1.5, Math.min(1.5, dist / (window.innerWidth * 0.42)));
      const rotY = norm * 28;
      const translateZ = (1 - Math.min(1.3, Math.abs(norm))) * 85 - Math.abs(norm) * 75;
      const waveY = Math.sin(norm * Math.PI * 0.65) * 26 + Math.abs(norm) * 16;
      const scale = 1.04 - Math.min(0.22, Math.abs(norm) * 0.14);
      const opacity = 1 - Math.min(0.45, Math.abs(norm) * 0.28);
      const blurPx = Math.max(0, (Math.abs(norm) - 0.35) * 3.5);

      el.style.transform = `perspective(1400px) translate3d(0, ${waveY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);
      el.style.filter = blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
    });

    setActiveIndex(closestIdx);
  }, []);

  // GSAP ScrollTrigger Pinned Curved 3D Ribbon
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const ctx = gsap.context(() => {
      const getTravelDistance = () => {
        const cards = cardRefs.current.filter(Boolean);
        if (cards.length < 2) return 0;
        const firstCenter = cards[0].offsetLeft + cards[0].offsetWidth / 2;
        const lastCenter =
          cards[cards.length - 1].offsetLeft + cards[cards.length - 1].offsetWidth / 2;
        return Math.max(0, lastCenter - firstCenter);
      };

      const setInitialOffset = () => {
        const firstCard = cardRefs.current[0];
        if (!firstCard) return;
        const startOffset =
          window.innerWidth / 2 - (firstCard.offsetLeft + firstCard.offsetWidth / 2);
        baseScrollXRef.current = startOffset;
        gsap.set(track, { x: startOffset + dragOffsetRef.current });
        updateRibbonTransforms();
      };

      setInitialOffset();

      // Walk-in 3D camera rotation as user approaches Projects room
      gsap.fromTo(
        stageRoomRef.current,
        { scale: 0.85, rotateY: 18, rotateX: -12, z: -340, opacity: 0 },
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

      gsap.to(track, {
        x: () => {
          const firstCard = cardRefs.current[0];
          const startOffset = firstCard
            ? window.innerWidth / 2 - (firstCard.offsetLeft + firstCard.offsetWidth / 2)
            : 0;
          return startOffset - getTravelDistance();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1700, getTravelDistance() * 1.4)}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            dragOffsetRef.current = 0;
            updateRibbonTransforms();
          },
          onRefresh: setInitialOffset,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [updateRibbonTransforms]);

  // Optional horizontal drag support on the ribbon
  const handlePointerDown = (e) => {
    if (e.target instanceof Element && e.target.closest('button')) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const delta = (e.clientX - dragStartXRef.current) * 0.65;
    dragStartXRef.current = e.clientX;
    dragOffsetRef.current = Math.max(-240, Math.min(240, dragOffsetRef.current + delta));
    const currentX = Number(gsap.getProperty(trackRef.current, 'x')) || 0;
    gsap.set(trackRef.current, { x: currentX + delta });
    updateRibbonTransforms();
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] py-20 text-[#F4F4F5] md:py-24"
    >
      <style>{`
        @keyframes warpChamberIn {
          0% {
            opacity: 0;
            transform: scale(0.84);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes warpRingExpand {
          0% {
            opacity: 0.9;
            transform: scale(0.25);
          }
          100% {
            opacity: 0;
            transform: scale(2.4);
          }
        }

        @keyframes runwayStreak {
          0% {
            opacity: 0.95;
            transform: scaleX(0.15);
          }
          100% {
            opacity: 0;
            transform: scaleX(1.6);
          }
        }

        .warp-chamber-in {
          animation: warpChamberIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .warp-chamber-out {
          opacity: 0;
          transform: scale(0.92);
          transition: opacity 0.26s ease, transform 0.26s ease;
        }

        .warp-ring {
          animation: warpRingExpand 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .warp-streak {
          animation: runwayStreak 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Section Header */}
      <div
        ref={stageRoomRef}
        className="relative z-10 flex flex-1 flex-col justify-between will-change-transform"
        style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      >
      <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FF2A2A]">
              // LANDING PAGES / SELECTED WORK
            </span>
            <h2
              id="selected-work-heading"
              className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F4F4F5] sm:text-4xl md:text-5xl"
            >
              <KineticText>Flagship</KineticText>{' '}
              <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
                <KineticText liquid>Builds.</KineticText>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 font-hud text-xs font-bold uppercase tracking-[0.22em] text-[#8E8E93]">
            <span>{PROJECTS[activeIndex]?.chapter}</span>
            <span className="text-white/25">/</span>
            <span>04</span>
            <span
              className="h-2 w-2 rounded-full transition-colors"
              style={{
                backgroundColor: PROJECTS[activeIndex]?.accent || '#FF2A2A',
                boxShadow: `0 0 12px ${PROJECTS[activeIndex]?.accent || '#FF2A2A'}`,
              }}
            />
          </div>
        </div>
      </header>

      {/* Curved 3D Ribbon / Cylinder Carousel */}
      <div
        className="relative z-10 my-auto w-full cursor-grab overflow-visible py-8 active:cursor-grabbing"
        style={{ perspective: '1400px' }}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center gap-10 will-change-transform sm:gap-16 md:gap-20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="w-[290px] shrink-0 will-change-transform sm:w-[360px] md:w-[400px]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <button
                  type="button"
                  data-cursor="OPEN"
                  aria-label={`Open case study for ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#0A0A0F] p-6 text-left transition-transform duration-300 hover:scale-[1.03] sm:h-[430px] sm:p-7"
                  style={{
                    borderColor: isActive ? project.accent : 'rgba(255, 255, 255, 0.12)',
                    boxShadow: isActive
                      ? `0 25px 70px rgba(0, 0, 0, 0.9), 0 0 38px ${project.accentSoft}`
                      : '0 20px 55px rgba(0, 0, 0, 0.85)',
                  }}
                >
                  {/* Chamber Radial Glow + Faint Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: project.chamberGradient }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(to right, ${project.accentSoft} 1px, transparent 1px),
                        linear-gradient(to bottom, ${project.accentSoft} 1px, transparent 1px)
                      `,
                      backgroundSize: '32px 32px',
                    }}
                  />

                  {/* Top Row: Chapter + Number */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className="font-hud text-xs font-bold tracking-[0.26em]"
                      style={{ color: project.accent }}
                    >
                      {project.chapter}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4E4E7]">
                      {project.year}
                    </span>
                  </div>

                  {/* Center: Bold Syncopate Title + Tagline */}
                  <div className="relative z-10 my-auto">
                    <span
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
                      style={{ color: project.accent }}
                    >
                      {project.sign}
                    </span>

                    <h3
                      className="mt-2 font-arch text-xl font-bold uppercase leading-[1.12] tracking-[0.04em] text-white sm:text-2xl"
                      style={{ textShadow: `0 0 28px ${project.accentSoft}` }}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#D4D4D8]/85">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Bottom Row: Tech Preview + Enter Cue */}
                  <div className="relative z-10 flex items-center justify-between border-t border-white/[0.12] pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                      {project.techStack.slice(0, 3).join(' · ')}
                    </span>
                    <span
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: project.accent }}
                    >
                      OPEN →
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8E8E93] sm:px-10">
        <span>SCROLL OR DRAG RIBBON</span>
        <span>CLICK ANY CARD TO INSPECT</span>
      </div>
      </div>

      {/* Full-Screen Exhibition Chamber Modal */}
      {selectedProject && (
        <div
          className={`fixed inset-0 z-[9500] overflow-y-auto bg-[#050507] text-[#F4F4F5] ${
            isExitingChamber ? 'warp-chamber-out' : 'warp-chamber-in'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chamber-title"
        >
          {/* Expanding Geometric Arch Rings + Runway Light Streak */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
          >
            <div
              className="warp-ring h-[420px] w-[300px] rounded-t-full border-2"
              style={{ borderColor: selectedProject.accent }}
            />
            <div
              className="warp-streak absolute h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${selectedProject.accent}, #FFFFFF, ${selectedProject.accent}, transparent)`,
                boxShadow: `0 0 30px ${selectedProject.accentGlow}`,
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, ${selectedProject.accentSoft} 1px, transparent 1px),
                linear-gradient(to bottom, ${selectedProject.accentSoft} 1px, transparent 1px)
              `,
              backgroundSize: '64px 64px',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-1/2 top-0 z-0 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-[150px]"
            style={{ backgroundColor: selectedProject.accentSoft }}
          />

          <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 md:py-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: selectedProject.accent,
                    boxShadow: `0 0 12px ${selectedProject.accent}`,
                  }}
                />
                <span className="text-[#8E8E93]">
                  // CHAPTER {selectedProject.number} • ARCHIVE {selectedProject.year}
                </span>
              </div>

              <button
                type="button"
                data-cursor="OPEN"
                onClick={closeChamber}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#111115] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F4F5] transition-all hover:border-white hover:bg-white hover:text-black"
              >
                ← EXIT CHAMBER
              </button>
            </div>

            <div className="my-auto py-10">
              <span
                className="font-hud text-xs font-bold uppercase tracking-[0.26em]"
                style={{ color: selectedProject.accent }}
              >
                {selectedProject.category} // {selectedProject.sign}
              </span>

              <h3
                id="chamber-title"
                className="mt-3 font-arch font-bold uppercase leading-[1.04] tracking-[0.04em] text-white"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                  textShadow: `0 0 40px ${selectedProject.accentSoft}`,
                }}
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 font-editorial text-2xl italic text-[#F4F4F5]/85 sm:text-3xl">
                {selectedProject.tagline}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div
                    className="relative overflow-hidden rounded-2xl border bg-[#0B0B10]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                    style={{ borderColor: selectedProject.accentSoft }}
                  >
                    <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
                      <span>CHAMBER TELEMETRY</span>
                      <span style={{ color: selectedProject.accent }}>ACTIVE // 2026</span>
                    </div>

                    <div
                      className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.08]"
                      style={{ background: selectedProject.chamberGradient }}
                    >
                      <div
                        className="h-36 w-28 rounded-t-full border-2 opacity-75"
                        style={{
                          borderColor: selectedProject.accent,
                          boxShadow: `0 0 30px ${selectedProject.accentSoft}`,
                        }}
                      />
                      <span className="mt-3 font-hud text-xs font-bold tracking-[0.28em] text-white">
                        {selectedProject.chapter}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                      {selectedProject.specs.map((spec) => (
                        <div key={spec.label}>
                          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8E8E93]">
                            {spec.label}
                          </p>
                          <p className="mt-1 font-hud text-xs font-bold text-[#F4F4F5]">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/[0.08] bg-[#111115]/90 p-5">
                        <p
                          className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: selectedProject.accent }}
                        >
                          // PROBLEM
                        </p>
                        <p className="font-sans text-sm leading-relaxed text-[#A1A1AA]">
                          {selectedProject.problem}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/[0.08] bg-[#111115]/90 p-5">
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFE600]">
                          // SOLUTION
                        </p>
                        <p className="font-sans text-sm leading-relaxed text-[#A1A1AA]">
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>

                    <h4
                      className="mb-3 mt-7 font-mono text-xs uppercase tracking-[0.22em]"
                      style={{ color: selectedProject.accent }}
                    >
                      // ARCHITECTURE &amp; RECOGNITION
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#E4E4E7]">
                          <span
                            className="mt-0.5 font-mono text-xs font-bold"
                            style={{ color: selectedProject.accent }}
                          >
                            &gt;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h4
                      className="mb-3 mt-7 font-mono text-xs uppercase tracking-[0.22em]"
                      style={{ color: selectedProject.accent }}
                    >
                      // TECH STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4 border-t border-white/[0.08] pt-6">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
                      style={{
                        backgroundColor: selectedProject.accent,
                        boxShadow: `0 0 28px ${selectedProject.accentSoft}`,
                      }}
                    >
                      GitHub Repo ↗
                    </a>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-[#111115] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F4F4F5] transition-colors hover:border-white hover:bg-white/[0.1]"
                    >
                      Live / Demo ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#8E8E93]">
              <span>AKSHAY SHARMA // EXHIBITION HALL</span>
              <span>PRESS ESC TO EXIT</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
