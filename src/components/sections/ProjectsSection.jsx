import { useState, useEffect, useCallback } from 'react';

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
    chamberGlow: 'radial-gradient(circle at 55% 45%, rgba(255, 110, 64, 0.72), rgba(255, 42, 42, 0.35) 45%, rgba(10, 8, 12, 0.96) 80%)',
    beamColor: 'rgba(255, 86, 56, 0.24)',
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
    chamberGlow: 'radial-gradient(circle at 55% 45%, rgba(255, 165, 72, 0.65), rgba(255, 42, 42, 0.28) 48%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 145, 72, 0.22)',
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
    chamberGlow: 'radial-gradient(circle at 55% 45%, rgba(255, 190, 92, 0.65), rgba(255, 72, 42, 0.26) 48%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 180, 80, 0.2)',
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
    chamberGlow: 'radial-gradient(circle at 55% 45%, rgba(255, 130, 52, 0.7), rgba(255, 42, 42, 0.3) 46%, rgba(10, 8, 12, 0.96) 82%)',
    beamColor: 'rgba(255, 140, 55, 0.24)',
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

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative overflow-hidden bg-[#050507] px-6 py-24 text-[#F4F4F5] sm:px-10 md:py-28"
    >
      <style>{`
        .arch-portal {
          perspective: 1400px;
        }

        .arch-chamber {
          transform-style: preserve-3d;
        }

        .arch-door-panel {
          transform-origin: left center;
          transform: rotateY(0deg);
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s ease;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        .arch-portal:hover .arch-door-panel,
        .arch-portal:focus-visible .arch-door-panel {
          transform: rotateY(-52deg);
          box-shadow: 18px 10px 40px rgba(0, 0, 0, 0.85);
        }

        .arch-floor-beam {
          opacity: 0;
          transform: scaleX(0.65) translateY(-6px);
          transition: opacity 0.55s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal:hover .arch-floor-beam,
        .arch-portal:focus-visible .arch-floor-beam {
          opacity: 1;
          transform: scaleX(1.05) translateY(0px);
        }

        .arch-interior-preview {
          opacity: 0.25;
          transform: scale(0.95);
          transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal:hover .arch-interior-preview,
        .arch-portal:focus-visible .arch-interior-preview {
          opacity: 1;
          transform: scale(1);
        }
      `}</style>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <header className="mb-16 flex flex-col gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#FF2A2A]">
            // SELECTED WORK 2026
          </span>
          <h2
            id="selected-work-heading"
            className="max-w-2xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl md:text-6xl"
          >
            Magic happens behind the doors.
          </h2>
          <p className="mt-1 max-w-xl font-sans text-base leading-relaxed text-[#8E8E93]">
            Hover a theatre door to peek inside the chamber, or click to open the full case study.
          </p>
        </header>

        {/* 4 Physical 3D Arched Theatre Doors */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {PROJECTS.map((project) => (
            <div key={project.id} className="flex flex-col items-center">
              <button
                type="button"
                data-cursor="OPEN"
                aria-label={`Open case study for ${project.title}`}
                onClick={() => setSelectedProject(project)}
                className="arch-portal group relative w-full max-w-[270px] cursor-pointer bg-transparent p-0 text-left outline-none"
              >
                {/* Recessed Outer Wooden/Metal Arch Frame */}
                <div
                  className="arch-chamber relative h-[390px] w-full overflow-hidden p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                  style={{
                    borderTopLeftRadius: '999px',
                    borderTopRightRadius: '999px',
                    borderBottomLeftRadius: '10px',
                    borderBottomRightRadius: '10px',
                    background: `linear-gradient(180deg, rgba(255,255,255,0.12) 0%, ${project.frameColor} 18%, #09090D 100%)`,
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                  }}
                >
                  {/* Glowing Interior Chamber (behind the door) */}
                  <div
                    aria-hidden="true"
                    className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden p-5 text-center"
                    style={{
                      borderTopLeftRadius: '999px',
                      borderTopRightRadius: '999px',
                      borderBottomLeftRadius: '6px',
                      borderBottomRightRadius: '6px',
                      background: project.chamberGlow,
                      boxShadow: 'inset 0 0 40px rgba(0,0,0,0.85)',
                    }}
                  >
                    <div className="arch-interior-preview mb-6 flex flex-col items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFE600]">
                        CHAMBER {project.number}
                      </span>
                      <span className="font-display text-lg font-bold text-white">
                        {project.title}
                      </span>
                      <span className="rounded-full border border-white/25 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                        CLICK TO ENTER →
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
                    {/* Tiny Hanging Rectangular Signboard */}
                    <div className="relative flex flex-col items-center">
                      {/* Hanging wires */}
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
                        {/* Brass Doorknob */}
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

                    {/* Door Number */}
                    <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white/75">
                      NO. {project.number}
                    </span>
                  </div>
                </div>

                {/* Cast Light Beam onto the Dark Floor */}
                <div
                  aria-hidden="true"
                  className="arch-floor-beam pointer-events-none mx-auto -mt-1 h-12 w-[92%] blur-md"
                  style={{
                    background: `linear-gradient(180deg, ${project.beamColor} 0%, transparent 100%)`,
                    clipPath: 'polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)',
                  }}
                />
              </button>

              {/* Project Title & Subtitle Below Door */}
              <div className="mt-3 max-w-[260px] text-center">
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F4F4F5]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#8E8E93]">
                  {project.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cinematic Case-Study Drawer / Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#FF2A2A]/35 bg-[#0D0D12] p-6 text-[#F4F4F5] shadow-[0_25px_75px_rgba(0,0,0,0.9),0_0_40px_rgba(255,42,42,0.16)] sm:p-8"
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

            <div className="mb-4 flex flex-wrap items-center gap-2.5 pr-10 font-mono text-[11px] uppercase tracking-[0.14em]">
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
              className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
            >
              {selectedProject.title}
            </h3>

            <div className="mt-3 inline-block rounded-md border border-[#FF2A2A]/30 bg-[#FF2A2A]/10 px-3 py-1 font-mono text-xs text-red-200">
              {selectedProject.badge}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF2A2A]">
                  // PROBLEM
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{selectedProject.problem}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFE600]">
                  // SOLUTION
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{selectedProject.solution}</p>
              </div>
            </div>

            <h4 className="mb-3 mt-6 font-mono text-xs uppercase tracking-[0.16em] text-[#FF2A2A]">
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

            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-[#FF2A2A]">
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF2A2A] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,42,42,0.4)]"
              >
                GitHub Repo ↗
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.15] bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#F4F4F5] transition-colors hover:bg-white/[0.12]"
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
