import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const SECRET_PROJECTS = [
  {
    id: 'raksha-proto',
    code: 'LAB-01 // AUTOMOTIVE AI',
    title: 'Raksha Plus Prototype',
    badge: '2ND / ~50K IDEAS',
    summary:
      'Early bench rig combining Raspberry Pi 4B EAR drowsiness vision with ESP-NOW V2V dense-fog beacons.',
    specs: ['Raspberry Pi 4B', 'ESP32 V2V', 'OpenCV EAR', 'GPS + Telegram SOS'],
    notes:
      'Tested in simulated zero-visibility fog conditions; validated at AIC IIT Delhi Sonipat for real-time driver fatigue alerts and multi-hop V2V warning latency under 25ms.',
  },
  {
    id: 'retail-trolley',
    code: 'LAB-02 // EDGE VISION',
    title: 'Smart Retail Trolley',
    badge: 'CHECKOUT LAB',
    summary:
      'Overhead camera SKU recognition paired with HX711 load-cell verification and indoor aisle routing.',
    specs: ['YOLOv8 Edge', 'HX711 Load Cell', 'WebSockets', 'Indoor Nav'],
    notes:
      'Eliminates supermarket billing queues by cross-checking camera detections against basket weight deltas and pushing live UPI totals to the handle display.',
  },
  {
    id: 'esp32-rover',
    code: 'LAB-03 // ROBOTICS',
    title: 'ESP32 Autonomous Rover',
    badge: 'DUAL-MODE',
    summary:
      'Rugged L298N differential-drive chassis with 6-channel FlySky RC override and IR obstacle evasion.',
    specs: ['ESP32', 'L298N H-Bridge', 'FlySky FS-i6', 'IR Sensor Array'],
    notes:
      'Uses hardware interrupt pulse-width reading to switch seamlessly between manual RF piloting and autonomous obstacle-avoidance routines.',
  },
  {
    id: 'hackathon-builds',
    code: 'LAB-04 // SPRINT ARCHIVE',
    title: 'Hackathon Builds',
    badge: 'MULTI-WINNER',
    summary:
      'Rapid 24-hour hardware-to-cloud prototypes built across Bennett University, GVM College, CodeWord 2.0 & CodeX 3.0.',
    specs: ['Bennett Winner', 'GVM Winner', 'CodeWord Top 7', 'CodeX Top 10'],
    notes:
      'A collection of rapid-fire builds shipping working IoT telemetry, voice-first agri-tech UIs, and full-stack dashboards under 24-hour deadlines.',
  },
];

function OrbitalCard({ project, isFront, onSelect }) {
  const glareRef = useRef(null);

  const handleMouseMove = (e) => {
    const glare = glareRef.current;
    if (!glare) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glare.style.opacity = '1';
    glare.style.background = `radial-gradient(circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(255,255,255,0.2) 0%, rgba(255,42,42,0.08) 38%, transparent 72%)`;
  };

  const handleMouseLeave = () => {
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  return (
    <button
      type="button"
      data-cursor="OPEN"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex h-[320px] w-[280px] flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left backdrop-blur-md transition-all duration-500 sm:h-[340px] sm:w-[320px] ${
        isFront
          ? 'border-[#FF2A2A]/70 bg-[#100D12]/95 shadow-[0_28px_70px_rgba(0,0,0,0.92),0_0_45px_rgba(255,42,42,0.22)]'
          : 'border-white/[0.1] bg-[#0B0B10]/80 opacity-70 hover:opacity-95'
      }`}
    >
      {/* Glossy Glare Sweep */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200"
      />

      {/* Crimson Rim Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2A2A]/70 to-transparent"
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FF2A2A]">
            {project.code}
          </span>
          <span className="rounded border border-[#FF2A2A]/35 bg-[#FF2A2A]/12 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-red-200">
            {project.badge}
          </span>
        </div>

        <h3 className="font-arch text-lg font-bold uppercase leading-snug tracking-[0.04em] text-white sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-3 font-sans text-sm leading-relaxed text-[#A1A1AA]">
          {project.summary}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
        <span>{isFront ? 'CLICK TO EXPAND' : 'ROTATE TO FRONT'}</span>
        <span className="text-[#FF2A2A]">INSPECT →</span>
      </div>
    </button>
  );
}

export default function LabSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.86, rotateY: -10, rotateX: 8, z: -220, opacity: 0.2 },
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

  const angleStep = 360 / SECRET_PROJECTS.length;
  const radius = 330;

  const handleCardSelect = (idx, project) => {
    if (idx === activeIndex) {
      setExpandedProject(project);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="lab"
      ref={sectionRef}
      aria-labelledby="lab-heading"
      className="relative overflow-hidden bg-[#050507] px-6 py-28 text-[#F4F4F5] sm:px-10 md:py-36"
      style={{ perspective: '1800px' }}
    >
      {/* Volumetric Crimson Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.1] blur-[150px]"
      />

      <div
        ref={stageRef}
        className="relative z-10 mx-auto max-w-6xl will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF2A2A]">
              // SECRET PROJECTS • 3D ORBITAL STAGE
            </span>
            <h2
              id="lab-heading"
              className="mt-2 font-arch text-2xl font-bold uppercase tracking-[0.04em] text-white sm:text-4xl md:text-5xl"
            >
              <KineticText>My Secret</KineticText>{' '}
              <span className="font-editorial font-normal lowercase italic tracking-normal text-[#FF2A2A]">
                <KineticText liquid>Projects.</KineticText>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + SECRET_PROJECTS.length) % SECRET_PROJECTS.length)
              }
              aria-label="Previous secret project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111115] font-mono text-sm text-[#F4F4F5] transition-colors hover:border-[#FF2A2A]"
            >
              ←
            </button>
            <span className="font-hud text-xs font-bold tracking-[0.2em] text-[#8E8E93]">
              0{activeIndex + 1} / 0{SECRET_PROJECTS.length}
            </span>
            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => setActiveIndex((prev) => (prev + 1) % SECRET_PROJECTS.length)}
              aria-label="Next secret project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111115] font-mono text-sm text-[#F4F4F5] transition-colors hover:border-[#FF2A2A]"
            >
              →
            </button>
          </div>
        </div>

        {/* 3D Cylindrical Ring / Orbital Stage */}
        <div
          className="relative mx-auto flex h-[380px] w-full items-center justify-center sm:h-[420px]"
          style={{ perspective: '1600px' }}
        >
          <div
            className="relative flex h-[340px] w-[320px] items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${-activeIndex * angleStep}deg)`,
            }}
          >
            {SECRET_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <OrbitalCard
                  project={project}
                  isFront={idx === activeIndex}
                  onSelect={() => handleCardSelect(idx, project)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Distraction-Free Expanded Showcase View */}
        <AnimatePresence>
          {expandedProject && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#FF2A2A]/40 bg-[#0D0D12]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF2A2A]">
                    {expandedProject.code} // {expandedProject.badge}
                  </span>
                  <h3 className="mt-2 font-arch text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
                    {expandedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => setExpandedProject(null)}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F5] hover:border-[#FF2A2A]"
                >
                  CLOSE ✕
                </button>
              </div>

              <p className="mt-4 font-sans text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {expandedProject.notes}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {expandedProject.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#E4E4E7]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
