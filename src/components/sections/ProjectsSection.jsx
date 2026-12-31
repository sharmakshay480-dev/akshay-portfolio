import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 'raksha-plus',
    number: '01',
    sign: 'AI / Safety',
    title: 'Raksha Plus',
    tagline: '2nd / ~50K Ideas • Haryana Ideathon ₹50K • AIC IIT Delhi Sonipat Lab Access',
    badge: '2nd / ~50K Ideas • AIC IIT Delhi Lab Access',
    category: 'EMBEDDED AI / IOT',
    year: '2026',
    doorColor: 'linear-gradient(165deg, #2155D4 0%, #163A9A 55%, #0E266B 100%)',
    frameColor: '#12296B',
    chamberGlow:
      'radial-gradient(circle at 55% 45%, rgba(255, 110, 64, 0.78), rgba(255, 42, 42, 0.38) 45%, rgba(10, 8, 12, 0.96) 80%)',
    beamColor: 'rgba(255, 86, 56, 0.32)',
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
    number: '02',
    sign: 'Smart Retail',
    title: 'Smart Retail Trolley',
    tagline: 'AI Camera Scanning & Automated Billing',
    badge: 'RETAIL AUTOMATION • COMPUTER VISION',
    category: 'EDGE AI / RETAILTECH',
    year: '2026',
    doorColor: 'linear-gradient(165deg, #1B356B 0%, #102147 58%, #0A1530 100%)',
    frameColor: '#0E1C3D',
    chamberGlow:
      'radial-gradient(circle at 55% 45%, rgba(255, 165, 72, 0.72), rgba(255, 42, 42, 0.3) 48%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 145, 72, 0.28)',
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
    number: '03',
    sign: 'Agri-Tech',
    title: 'FarmVaani',
    tagline: 'Multi-language React/Vite Voice App',
    badge: 'AGRI-TECH • VOICE UI',
    category: 'WEB APP / ACCESSIBILITY',
    year: '2026',
    doorColor: 'linear-gradient(165deg, #437A5B 0%, #2C573F 58%, #1B3929 100%)',
    frameColor: '#234734',
    chamberGlow:
      'radial-gradient(circle at 55% 45%, rgba(255, 190, 92, 0.72), rgba(255, 72, 42, 0.28) 48%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 180, 80, 0.26)',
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
    number: '04',
    sign: 'Robotics',
    title: 'ESP32 Autonomous Rover',
    tagline: 'L298N, FlySky, IR Obstacle Avoidance',
    badge: 'ROBOTICS • TELEMETRY',
    category: 'ROBOTICS / FIRMWARE',
    year: '2025',
    doorColor: 'linear-gradient(165deg, #D19C26 0%, #A87914 58%, #73510A 100%)',
    frameColor: '#694A0B',
    chamberGlow:
      'radial-gradient(circle at 55% 45%, rgba(255, 130, 52, 0.75), rgba(255, 42, 42, 0.34) 46%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 140, 55, 0.3)',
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
  const trackRef = useRef(null);
  const doorRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeModal]);

  // GSAP Pinned 3D Orbit / Horizontal Door Stage
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const ctx = gsap.context(() => {
      const getTravelDistance = () => {
        const cards = doorRefs.current.filter(Boolean);
        if (cards.length < 2) return 0;
        const firstCenter = cards[0].offsetLeft + cards[0].offsetWidth / 2;
        const lastCenter =
          cards[cards.length - 1].offsetLeft + cards[cards.length - 1].offsetWidth / 2;
        return Math.max(0, lastCenter - firstCenter);
      };

      const updateArcTransforms = () => {
        const centerX = window.innerWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        doorRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const elCenter = rect.left + rect.width / 2;
          const dist = elCenter - centerX;
          const absDist = Math.abs(dist);

          if (absDist < closestDist) {
            closestDist = absDist;
            closestIdx = idx;
          }

          const norm = Math.max(-1.4, Math.min(1.4, dist / (window.innerWidth * 0.45)));
          const rotY = norm * -20;
          const scale = 1.04 - Math.min(0.18, Math.abs(norm) * 0.14);
          const translateY = Math.abs(norm) * 18;

          el.style.transform = `perspective(1600px) rotateY(${rotY.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        });

        setActiveIndex(closestIdx);
      };

      // Position first door centered initially
      const setInitialOffset = () => {
        const firstCard = doorRefs.current[0];
        if (!firstCard) return;
        const startOffset = window.innerWidth / 2 - (firstCard.offsetLeft + firstCard.offsetWidth / 2);
        gsap.set(track, { x: startOffset });
        updateArcTransforms();
      };

      setInitialOffset();

      gsap.to(track, {
        x: () => {
          const firstCard = doorRefs.current[0];
          const startOffset = firstCard
            ? window.innerWidth / 2 - (firstCard.offsetLeft + firstCard.offsetWidth / 2)
            : 0;
          return startOffset - getTravelDistance();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1800, getTravelDistance() * 1.45)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: updateArcTransforms,
          onRefresh: setInitialOffset,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] py-20 text-[#F4F4F5] md:py-24"
    >
      <style>{`
        .arch-portal {
          perspective: 1600px;
        }

        .arch-chamber {
          transform-style: preserve-3d;
        }

        .arch-door-panel {
          transform-origin: left center;
          transform: rotateY(0deg);
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.55s ease;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        .arch-portal.is-active .arch-door-panel,
        .arch-portal:hover .arch-door-panel,
        .arch-portal:focus-visible .arch-door-panel {
          transform: rotateY(-65deg);
          box-shadow: 24px 12px 48px rgba(0, 0, 0, 0.9);
        }

        .arch-floor-beam {
          opacity: 0;
          transform: scaleX(0.6) translateY(-6px);
          transition: opacity 0.55s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal.is-active .arch-floor-beam,
        .arch-portal:hover .arch-floor-beam,
        .arch-portal:focus-visible .arch-floor-beam {
          opacity: 1;
          transform: scaleX(1.1) translateY(0px);
        }

        .arch-interior-preview {
          opacity: 0.2;
          transform: scale(0.94);
          transition: opacity 0.5s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal.is-active .arch-interior-preview,
        .arch-portal:hover .arch-interior-preview,
        .arch-portal:focus-visible .arch-interior-preview {
          opacity: 1;
          transform: scale(1);
        }

        @keyframes modalZoomIn {
          from {
            opacity: 0;
            transform: scale(0.86);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .modal-zoom-card {
          animation: modalZoomIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Section Header */}
      <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF2A2A]">
              // SELECTED WORK 2026
            </span>
            <h2
              id="selected-work-heading"
              className="mt-2 font-poster text-4xl uppercase leading-[0.94] tracking-[0.01em] text-[#F4F4F5] sm:text-5xl md:text-6xl"
            >
              Magic happens{' '}
              <span className="font-editorial font-normal lowercase italic tracking-[-0.01em] text-[#FF2A2A]">
                behind the doors.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93]">
            <span>DOOR {PROJECTS[activeIndex]?.number} / 04</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
          </div>
        </div>
      </header>

      {/* Horizontal 3D Orbit Track */}
      <div className="relative z-10 my-auto w-full overflow-visible py-6">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-12 will-change-transform sm:gap-20 md:gap-28"
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  doorRefs.current[idx] = el;
                }}
                className="flex w-[260px] shrink-0 flex-col items-center will-change-transform sm:w-[290px]"
              >
                <button
                  type="button"
                  data-cursor="OPEN"
                  aria-label={`Open case study for ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  className={`arch-portal group relative w-full cursor-pointer bg-transparent p-0 text-left outline-none ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  {/* Recessed Outer Wooden/Metal Arch Frame */}
                  <div
                    className="arch-chamber relative h-[380px] w-full overflow-hidden p-2.5 shadow-[0_28px_65px_rgba(0,0,0,0.88)] sm:h-[410px]"
                    style={{
                      borderTopLeftRadius: '999px',
                      borderTopRightRadius: '999px',
                      borderBottomLeftRadius: '10px',
                      borderBottomRightRadius: '10px',
                      background: `linear-gradient(180deg, rgba(255,255,255,0.14) 0%, ${project.frameColor} 18%, #09090D 100%)`,
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                    }}
                  >
                    {/* Glowing Interior Chamber */}
                    <div
                      aria-hidden="true"
                      className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden p-5 text-center"
                      style={{
                        borderTopLeftRadius: '999px',
                        borderTopRightRadius: '999px',
                        borderBottomLeftRadius: '6px',
                        borderBottomRightRadius: '6px',
                        background: project.chamberGlow,
                        boxShadow: 'inset 0 0 42px rgba(0,0,0,0.85)',
                      }}
                    >
                      <div className="arch-interior-preview mb-6 flex flex-col items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFE600]">
                          CHAMBER {project.number}
                        </span>
                        <span className="font-poster text-2xl uppercase tracking-wide text-white">
                          {project.title}
                        </span>
                        <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                          ENTER →
                        </span>
                      </div>
                    </div>

                    {/* Physical 3D Swinging Arch Door Leaf */}
                    <div
                      className="arch-door-panel absolute inset-2.5 flex flex-col items-center justify-between px-4 pb-5 pt-10"
                      style={{
                        borderTopLeftRadius: '999px',
                        borderTopRightRadius: '999px',
                        borderBottomLeftRadius: '6px',
                        borderBottomRightRadius: '6px',
                        background: project.doorColor,
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                        boxShadow:
                          'inset 0 2px 10px rgba(255, 255, 255, 0.16), inset 0 -10px 25px rgba(0, 0, 0, 0.45)',
                      }}
                    >
                      {/* Hanging Rectangular Signboard */}
                      <div className="relative flex flex-col items-center">
                        <div className="flex w-14 justify-between">
                          <span className="h-3.5 w-[1px] bg-white/40" />
                          <span className="h-3.5 w-[1px] bg-white/40" />
                        </div>
                        <div className="rounded-[3px] border border-amber-200/40 bg-[#0B0B0F]/95 px-3 py-1 shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F4F5]">
                            {project.sign}
                          </span>
                        </div>
                      </div>

                      {/* Recessed Moulded Door Panels */}
                      <div className="my-auto flex w-full flex-col gap-3 px-2">
                        <div className="h-24 w-full rounded-t-full border border-white/[0.14] bg-black/15 shadow-inner" />
                        <div className="relative flex h-24 w-full items-center justify-end rounded-[4px] border border-white/[0.14] bg-black/20 px-2.5 shadow-inner">
                          <div
                            aria-hidden="true"
                            className="h-4 w-4 rounded-full border border-amber-200/60 shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
                            style={{
                              background:
                                'radial-gradient(circle at 35% 30%, #FFF3B0 0%, #D4AF37 55%, #7A5C12 100%)',
                            }}
                          />
                        </div>
                      </div>

                      <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white/75">
                        NO. {project.number}
                      </span>
                    </div>
                  </div>

                  {/* Cast Light Beam onto the Dark Floor */}
                  <div
                    aria-hidden="true"
                    className="arch-floor-beam pointer-events-none mx-auto -mt-1 h-14 w-[95%] blur-md"
                    style={{
                      background: `linear-gradient(180deg, ${project.beamColor} 0%, transparent 100%)`,
                      clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
                    }}
                  />
                </button>

                {/* Project Title & Subtitle Below Door */}
                <div className="mt-2 max-w-[260px] text-center">
                  <h3 className="font-poster text-xl uppercase tracking-wide text-[#F4F4F5]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#8E8E93]">
                    {project.tagline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Stage Scroll Hint */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93] sm:px-10">
        <span>SCROLL TO ORBIT DOORS</span>
        <span>CLICK ANY CHAMBER TO INSPECT</span>
      </div>

      {/* Cinematic Zoom-Through Case-Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={closeModal}
        >
          <div
            className="modal-zoom-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#FF2A2A]/35 bg-[#0D0D12] p-6 text-[#F4F4F5] shadow-[0_25px_75px_rgba(0,0,0,0.92),0_0_45px_rgba(255,42,42,0.18)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              data-cursor="OPEN"
              aria-label="Close case study"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.06] text-[#F4F4F5] transition-colors hover:border-[#FF2A2A] hover:bg-[#FF2A2A]/20"
            >
              ✕
            </button>

            <div className="mb-4 flex flex-wrap items-center gap-2.5 pr-10 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-bold text-[#FF2A2A]">DOOR {selectedProject.number}</span>
              <span className="rounded-full border border-white/[0.12] px-2.5 py-0.5 text-[#8E8E93]">
                {selectedProject.category}
              </span>
              <span className="rounded-full border border-white/[0.12] px-2.5 py-0.5 text-[#8E8E93]">
                {selectedProject.year}
              </span>
            </div>

            <h3
              id="case-modal-title"
              className="font-poster text-4xl uppercase tracking-wide text-white sm:text-5xl"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-1 font-editorial text-xl italic text-[#F4F4F5]/80">
              {selectedProject.tagline}
            </p>

            <div className="mt-3 inline-block rounded-md border border-[#FF2A2A]/30 bg-[#FF2A2A]/10 px-3 py-1 font-mono text-xs text-red-200">
              {selectedProject.badge}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2A2A]">
                  // PROBLEM
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{selectedProject.problem}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFE600]">
                  // SOLUTION
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{selectedProject.solution}</p>
              </div>
            </div>

            <h4 className="mb-3 mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#FF2A2A]">
              // Architecture &amp; Impact
            </h4>
            <ul className="mb-6 space-y-2">
              {selectedProject.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                  <span className="mt-0.5 font-mono text-xs font-bold text-[#FF2A2A]">&gt;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#FF2A2A]">
              // Tech Stack
            </h4>
            <div className="mb-7 flex flex-wrap gap-2">
              {selectedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.12] bg-white/[0.05] px-3 py-1 font-mono text-xs text-[#E4E4E7]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF2A2A] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,42,42,0.4)]"
              >
                GitHub Repo ↗
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.15] bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F5] transition-colors hover:bg-white/[0.12]"
              >
                Live / Demo ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
