import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';
import ChromaticText from '../ui/ChromaticText';
import IrisTransition from '../ui/IrisTransition';
import HoloTiltFrame from '../ui/HoloTiltFrame';
import OrbitalCore from '../ui/OrbitalCore';
import { triggerShockwave } from '../ui/ShockwaveLayer';
import { playPortalWhoosh, playTick } from '../../utils/soundFx';
import { triggerWormholeJump } from '../ui/WormholeOverlay';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 'raksha-plus',
    chapter: 'CH. 01',
    number: '01',
    sign: 'AI / AUTOMOTIVE SAFETY',
    title: 'Raksha Plus',
    tagline: 'AI Automotive Safety, DMS & V2V Fog Alerts',
    badge: '2nd Place • Haryana Ideathon ₹50K • AIC IIT Delhi Sonipat Lab Access',
    category: 'EMBEDDED AI / IOT',
    year: '2026',
    accent: '#FF2A2A',
    accentSoft: 'rgba(255, 42, 42, 0.28)',
    accentGlow: 'rgba(255, 42, 42, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(255, 42, 42, 0.68), rgba(120, 12, 16, 0.38) 50%, rgba(5, 5, 7, 0.98) 85%)',
    beamColor: 'rgba(255, 42, 42, 0.36)',
    problem:
      'Highway drivers face severe blind-spot and drowsiness risks during dense winter fog where visibility drops below 10 meters and cellular networks fail.',
    solution:
      'Built an edge-AI Driver Monitoring System on Raspberry Pi 4B paired with low-latency ESP32 V2V dense-fog beacons and automated GPS/Telegram SOS dispatch.',
    highlights: [
      'Real-time drowsiness, distraction, and eye-aspect-ratio (EAR) detection on Raspberry Pi 4B',
      'ESP32 V2V wireless beacon network for zero-visibility dense-fog collision warnings',
      'Automated GPS coordinate logging and instant Telegram SOS alerts on impact or critical fatigue',
      '2nd Place at Haryana Ideathon (₹50K Prize) with AIC IIT Delhi Sonipat Lab Access',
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
    tagline: 'Computer Vision Scanning & Auto Billing',
    badge: 'RETAIL AUTOMATION • COMPUTER VISION',
    category: 'EDGE AI / RETAILTECH',
    year: '2026',
    accent: '#D9A441',
    accentSoft: 'rgba(217, 164, 65, 0.28)',
    accentGlow: 'rgba(217, 164, 65, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(217, 164, 65, 0.65), rgba(120, 78, 16, 0.36) 50%, rgba(5, 5, 7, 0.98) 85%)',
    beamColor: 'rgba(217, 164, 65, 0.34)',
    problem:
      'Long supermarket checkout queues and manual barcode bottlenecks frustrate shoppers and increase cart abandonment during peak hours.',
    solution:
      'Engineered an AI-camera equipped shopping trolley with live multi-SKU recognition, weight-sensor cross-verification, UPI instant billing, and indoor aisle navigation.',
    highlights: [
      'AI camera pipeline for instant multi-SKU item scanning as products enter the basket',
      'Automated real-time billing summary with UPI/QR instant checkout readiness',
      'Indoor aisle navigation & store-map routing to locate items across aisles',
      'Load-cell cross-verification to prevent missed scans',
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
    tagline: 'Multi-language Agri-Tech Voice Web App',
    badge: 'AGRI-TECH • VOICE UI',
    category: 'WEB APP / ACCESSIBILITY',
    year: '2026',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.28)',
    accentGlow: 'rgba(16, 185, 129, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.62), rgba(8, 86, 62, 0.34) 50%, rgba(5, 5, 7, 0.98) 85%)',
    beamColor: 'rgba(16, 185, 129, 0.32)',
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
    tagline: 'Robotics, L298N & IR Obstacle Avoidance',
    badge: 'ROBOTICS • TELEMETRY',
    category: 'ROBOTICS / FIRMWARE',
    year: '2026',
    accent: '#06B6D4',
    accentSoft: 'rgba(6, 182, 212, 0.28)',
    accentGlow: 'rgba(6, 182, 212, 0.55)',
    chamberGradient:
      'radial-gradient(circle at 50% 42%, rgba(6, 182, 212, 0.65), rgba(10, 74, 110, 0.38) 50%, rgba(5, 5, 7, 0.98) 85%)',
    beamColor: 'rgba(6, 182, 212, 0.34)',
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
  const orbitalParallaxRef = useRef(null);
  const trackRef = useRef(null);
  const doorRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [swungId, setSwungId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);
  const [isExitingChamber, setIsExitingChamber] = useState(false);
  const [chamberIris, setChamberIris] = useState({ key: 0, mode: 'open' });

  const openChamber = useCallback((project, event) => {
    playPortalWhoosh();
    triggerShockwave(event?.clientX, event?.clientY);
    triggerWormholeJump();
    setSelectedProject(project);
    setChamberIris((prev) => ({ key: prev.key + 1, mode: 'open' }));
  }, []);

  const handleDoorActivate = useCallback(
    (project, event) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSwungId(project.id);
        setTimeout(() => {
          setSwungId(null);
          openChamber(project, event);
        }, 260);
        return;
      }
      openChamber(project, event);
    },
    [openChamber]
  );

  const closeChamber = useCallback(() => {
    playPortalWhoosh();
    setIsExitingChamber(true);
    setChamberIris((prev) => ({ key: prev.key + 1, mode: 'close' }));
    setTimeout(() => {
      setSelectedProject(null);
      setIsExitingChamber(false);
    }, 320);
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

  // GSAP Pinned 3D Orbit (Desktop >= 768px) + Native Snap-Swipe Carousel (Mobile < 768px)
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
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
          const opacity = 1 - Math.min(0.42, Math.abs(norm) * 0.25);

          el.style.transform = `perspective(1800px) rotateY(${rotY.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(2);
        });

        setActiveIndex(closestIdx);
      };

      const setInitialOffset = () => {
        const firstCard = doorRefs.current[0];
        if (!firstCard) return;
        const startOffset = window.innerWidth / 2 - (firstCard.offsetLeft + firstCard.offsetWidth / 2);
        gsap.set(track, { x: startOffset });
        updateArcTransforms();
      };

      setInitialOffset();

      // Deepened Walk-in 3D camera Z-axis push as user approaches Stage 3
      gsap.fromTo(
        stageRoomRef.current,
        { scale: 0.72, rotateY: 18, rotateX: -12, z: -520, opacity: 0 },
        {
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 96%',
            end: 'top top',
            scrub: 1.2,
          },
        }
      );

      // Distinct parallax glide for the Orbital Core / Spaceship layer
      if (orbitalParallaxRef.current) {
        gsap.fromTo(
          orbitalParallaxRef.current,
          { scale: 0.68, xPercent: 18, yPercent: 14, rotateZ: -12, opacity: 0.15 },
          {
            scale: 1.06,
            xPercent: 0,
            yPercent: -6,
            rotateZ: 10,
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      }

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
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: updateArcTransforms,
          onRefresh: setInitialOffset,
        },
      });
    });

    // Reset inline transforms on mobile resize
    mm.add('(max-width: 767px)', () => {
      gsap.set(track, { clearProps: 'transform' });
      doorRefs.current.forEach((el) => {
        if (el) {
          el.style.transform = '';
          el.style.opacity = '';
        }
      });
    });

    return () => mm.revert();
  }, []);

  const handleMobileCarouselScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || window.innerWidth >= 768) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    doorRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const diff = Math.abs(elCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className={`relative flex min-h-[115vh] w-full flex-col justify-between overflow-hidden bg-[#050507] py-24 text-[#F2EFE9] md:py-32 ${
        isSectionVisible ? '' : 'pause-offscreen'
      }`}
    >
      {/* Prominent 3D Orbital Core / Spaceship Silhouette in Stage 3 */}
      <div
        ref={orbitalParallaxRef}
        className="pointer-events-none absolute -right-12 top-12 z-0 will-change-transform sm:right-10 sm:top-16"
      >
        <OrbitalCore />
      </div>
      <style>{`
        .arch-portal {
          perspective: 1400px;
        }

        .arch-chamber {
          transform-style: preserve-3d;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .arch-door-panel {
          transform-origin: left center;
          transform: rotateY(0deg);
          transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform;
        }

        .arch-portal.is-active .arch-door-panel,
        .arch-portal:hover .arch-door-panel,
        .arch-portal:focus-visible .arch-door-panel {
          transform: rotateY(-65deg);
        }

        .arch-portal.is-swung .arch-door-panel {
          transform: rotateY(-45deg);
        }

        .arch-floor-beam {
          opacity: 0;
          transform: scaleX(0.6) translateY(-6px);
          transition: opacity 0.55s ease, transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal.is-active .arch-floor-beam,
        .arch-portal:hover .arch-floor-beam,
        .arch-portal:focus-visible .arch-floor-beam {
          opacity: 1;
          transform: scaleX(1.15) translateY(0px);
        }

        .arch-interior-preview {
          opacity: 0.25;
          transform: translateZ(-20px) scale(0.92);
          transition: opacity 0.5s ease, transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .arch-portal.is-active .arch-interior-preview,
        .arch-portal:hover .arch-interior-preview,
        .arch-portal:focus-visible .arch-interior-preview {
          opacity: 1;
          transform: translateZ(0px) scale(1);
        }

        /* Z-Axis Warp-Zoom Transition */
        @keyframes warpChamberIn {
          0% {
            opacity: 0;
            transform: scale(0.82);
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

      <div
        ref={stageRoomRef}
        className="relative z-10 flex flex-1 flex-col justify-between will-change-transform"
        style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
      >
        {/* Section Header */}
        <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF2A2A]">
                // ARCHITECTURAL PORTALS • ARCHIVE 2026
              </span>
              <h2
                id="selected-work-heading"
                className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F2EFE9] sm:text-4xl md:text-5xl"
              >
                <KineticText>Selected</KineticText>{' '}
                <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
                  <KineticText liquid>Portals.</KineticText>
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#8E8E93]">
              <span>{PROJECTS[activeIndex]?.chapter}</span>
              <span className="text-white/25">/</span>
              <span>04</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: PROJECTS[activeIndex]?.accent || '#FF2A2A',
                  boxShadow: `0 0 10px ${PROJECTS[activeIndex]?.accent || '#FF2A2A'}`,
                }}
              />
            </div>
          </div>
        </header>

        {/* Horizontal 3D Orbit Doors (Desktop) / Snap-Swipe Carousel (Mobile) */}
        <div className="relative z-10 my-auto w-full overflow-visible py-6">
          <div
            ref={trackRef}
            onScroll={handleMobileCarouselScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 will-change-transform md:w-max md:snap-none md:items-center md:gap-28 md:overflow-visible md:px-0 md:pb-0"
            style={{ scrollbarWidth: 'none' }}
          >
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              const isSwung = swungId === project.id;
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    doorRefs.current[idx] = el;
                  }}
                  className="flex w-[78vw] max-w-[305px] shrink-0 snap-center flex-col items-center will-change-transform md:w-[295px] md:max-w-none md:snap-align-none"
                >
                  {/* Chapter Plate Above Door */}
                  <div className="mb-3 flex items-center gap-2.5">
                    <span
                      className="font-mono text-[11px] font-medium tracking-[0.24em]"
                      style={{ color: isActive ? project.accent : '#8E8E93' }}
                    >
                      <ChromaticText>{project.chapter}</ChromaticText>
                    </span>
                    <span className="h-[1px] w-6 bg-white/15" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
                      {project.year}
                    </span>
                  </div>

                  <button
                    type="button"
                    data-cursor="OPEN"
                    aria-label={`Enter chamber for ${project.title}`}
                    onMouseEnter={playTick}
                    onClick={(e) => handleDoorActivate(project, e)}
                    style={{ animationDelay: `${idx * 0.65}s` }}
                    className={`arch-portal zero-g-float group relative w-full cursor-pointer bg-transparent p-0 text-left outline-none ${
                      isActive ? 'is-active' : ''
                    } ${isSwung ? 'is-swung' : ''}`}
                  >
                    {/* Recessed Obsidian/Metallic Arch Frame with LED Perimeter Trim */}
                    <div
                      className="arch-chamber relative h-[380px] w-full overflow-hidden p-3 shadow-[0_30px_70px_rgba(0,0,0,0.92)] sm:h-[415px]"
                      style={{
                        borderTopLeftRadius: '999px',
                        borderTopRightRadius: '999px',
                        borderBottomLeftRadius: '10px',
                        borderBottomRightRadius: '10px',
                        background:
                          'linear-gradient(160deg, #1E1E26 0%, #101015 48%, #07070A 100%)',
                        border: `1px solid ${isActive ? project.accent : 'rgba(255, 255, 255, 0.14)'}`,
                        boxShadow: isActive
                          ? `0 0 36px ${project.accentSoft}, inset 0 0 18px ${project.accentSoft}`
                          : '0 28px 65px rgba(0,0,0,0.88)',
                      }}
                    >
                      {/* Glowing Inner LED Trim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1.5"
                        style={{
                          borderTopLeftRadius: '999px',
                          borderTopRightRadius: '999px',
                          borderBottomLeftRadius: '8px',
                          borderBottomRightRadius: '8px',
                          border: `1px solid ${project.accent}`,
                          opacity: isActive ? 0.65 : 0.22,
                        }}
                      />

                      {/* Glowing 3D Chamber Preview Behind Door */}
                      <div
                        aria-hidden="true"
                        className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden p-5 text-center"
                        style={{
                          borderTopLeftRadius: '999px',
                          borderTopRightRadius: '999px',
                          borderBottomLeftRadius: '6px',
                          borderBottomRightRadius: '6px',
                          background: project.chamberGradient,
                          boxShadow: 'inset 0 0 48px rgba(0,0,0,0.9)',
                        }}
                      >
                        <div
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            backgroundImage: `
                              linear-gradient(to right, ${project.accentSoft} 1px, transparent 1px),
                              linear-gradient(to bottom, ${project.accentSoft} 1px, transparent 1px)
                            `,
                            backgroundSize: '26px 26px',
                          }}
                        />

                        <div className="arch-interior-preview relative z-10 mb-7 flex flex-col items-center gap-2.5">
                          <span
                            className="font-mono text-[10px] uppercase tracking-[0.22em]"
                            style={{ color: project.accent }}
                          >
                            {project.sign}
                          </span>
                          <span
                            className="font-arch text-base font-bold uppercase leading-tight tracking-[0.06em] text-white"
                            style={{ textShadow: `0 0 22px ${project.accentGlow}` }}
                          >
                            {project.title}
                          </span>
                          <span
                            className="mt-1 rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white"
                            style={{
                              borderColor: project.accent,
                              backgroundColor: 'rgba(5, 5, 7, 0.72)',
                            }}
                          >
                            ENTER →
                          </span>
                        </div>
                      </div>

                      {/* Heavy Brushed-Obsidian Door Leaf */}
                      <div
                        className="arch-door-panel absolute inset-3 flex flex-col items-center justify-between px-4 pb-5 pt-10"
                        style={{
                          borderTopLeftRadius: '999px',
                          borderTopRightRadius: '999px',
                          borderBottomLeftRadius: '6px',
                          borderBottomRightRadius: '6px',
                          background:
                            'linear-gradient(155deg, #1A1A22 0%, #111116 55%, #09090D 100%)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          boxShadow:
                            'inset 0 2px 12px rgba(255, 255, 255, 0.08), inset 0 -14px 28px rgba(0, 0, 0, 0.65)',
                        }}
                      >
                        <div className="relative flex flex-col items-center">
                          <div className="flex w-16 justify-between">
                            <span className="h-3 w-[1px] bg-white/30" />
                            <span className="h-3 w-[1px] bg-white/30" />
                          </div>
                          <div
                            className="rounded-[3px] border bg-[#07070A] px-3 py-1 shadow-[0_6px_16px_rgba(0,0,0,0.8)]"
                            style={{ borderColor: project.accentSoft }}
                          >
                            <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#F2EFE9]">
                              {project.sign}
                            </span>
                          </div>
                        </div>

                        <div className="my-auto flex w-full flex-col gap-3 px-2">
                          <div className="h-24 w-full rounded-t-full border border-white/[0.1] bg-black/30 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]" />
                          <div className="relative flex h-24 w-full items-center justify-end rounded-[4px] border border-white/[0.1] bg-black/35 px-2.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]">
                            <div
                              aria-hidden="true"
                              className="h-12 w-1.5 rounded-full border border-white/25 shadow-[0_0_12px_rgba(0,0,0,0.9)]"
                              style={{
                                background: `linear-gradient(180deg, #F2EFE9 0%, ${project.accent} 50%, #52525B 100%)`,
                              }}
                            />
                          </div>
                        </div>

                        <span className="font-mono text-[10px] font-medium tracking-[0.24em] text-white/55">
                          {project.chapter}
                        </span>
                      </div>
                    </div>

                    {/* Volumetric Colored Light Spill */}
                    <div
                      aria-hidden="true"
                      className="arch-floor-beam pointer-events-none mx-auto -mt-1 h-16 w-[98%] blur-md"
                      style={{
                        background: `linear-gradient(180deg, ${project.beamColor} 0%, transparent 100%)`,
                        clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
                      }}
                    />
                  </button>

                  <div className="mt-2 max-w-[270px] text-center">
                    <h3 className="font-arch text-sm font-bold uppercase tracking-[0.06em] text-[#F2EFE9]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-[#8E8E93]">
                      {project.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Dot Indicators + SWIPE • CH. 01 / 04 */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 md:hidden">
          <div className="flex items-center gap-2.5">
            {PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Jump to ${project.title}`}
                  onClick={() => {
                    const el = doorRefs.current[idx];
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[#FF2A2A]' : 'w-2 bg-white/25'
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
            SWIPE • {PROJECTS[activeIndex]?.chapter} / 04
          </span>
        </div>

        {/* Bottom Hint (Desktop) */}
        <div className="relative z-20 mx-auto hidden w-full max-w-6xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93] sm:px-10 md:flex">
          <span>SCROLL TO ORBIT PORTALS</span>
          <span>CLICK DOOR TO ENTER CHAMBER</span>
        </div>
      </div>

      {/* Mechanical Iris Shutter for Project Chambers */}
      <IrisTransition triggerKey={chamberIris.key} mode={chamberIris.mode} />

      {/* Full-Screen Dark Exhibition Chamber View */}
      {selectedProject && (
        <div
          className={`fixed inset-0 z-[9500] overflow-y-auto bg-[#050507] text-[#F2EFE9] ${
            isExitingChamber ? 'warp-chamber-out' : 'warp-chamber-in'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chamber-title"
        >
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

          {/* Thumb-Friendly Sticky Mobile Exit Pill */}
          <div className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 md:hidden">
            <button
              type="button"
              onClick={closeChamber}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0C0C10]/95 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F2EFE9] shadow-[0_12px_36px_rgba(0,0,0,0.85)]"
            >
              ← EXIT
            </button>
          </div>

          <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 pb-24 pt-8 sm:px-10 md:py-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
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
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0C0C10] px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#F2EFE9] transition-all hover:border-white hover:bg-white hover:text-black"
              >
                ← EXIT CHAMBER
              </button>
            </div>

            <div className="my-auto py-10">
              <span
                className="font-mono text-xs font-medium uppercase tracking-[0.24em]"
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

              <p className="mt-3 font-editorial text-2xl italic text-[#F2EFE9]/85 sm:text-3xl">
                {selectedProject.tagline}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <HoloTiltFrame
                    accent={selectedProject.accent}
                    className="relative overflow-hidden rounded-2xl border bg-[#0A0A0E]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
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
                      <span className="mt-3 font-mono text-xs font-medium tracking-[0.26em] text-white">
                        {selectedProject.chapter}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                      {selectedProject.specs.map((spec) => (
                        <div key={spec.label}>
                          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8E8E93]">
                            {spec.label}
                          </p>
                          <p className="mt-1 font-mono text-xs font-medium text-[#F2EFE9]">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </HoloTiltFrame>
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/[0.08] bg-[#0C0C10]/90 p-5">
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

                      <div className="rounded-xl border border-white/[0.08] bg-[#0C0C10]/90 p-5">
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D9A441]">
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
                          className="rounded-md border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-[#F2EFE9]"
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
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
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
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-[#0C0C10] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] transition-colors hover:border-white hover:bg-white/[0.1]"
                    >
                      Live / Demo ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
              <span>AKSHAY SHARMA // EXHIBITION HALL</span>
              <span>PRESS ESC TO EXIT</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
