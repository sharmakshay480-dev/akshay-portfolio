import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';
import HoloTiltFrame from '../ui/HoloTiltFrame';

gsap.registerPlugin(ScrollTrigger);

const LAB_CARDS = [
  {
    id: 'haryana-ideathon',
    code: 'ARCHIVE-01 // STATEWIDE',
    title: 'Haryana Ideathon 2026',
    badge: '2ND PLACE · ₹50K',
    summary:
      'Awarded 2nd Place (₹50K Prize) in Smart Infrastructure & Mobility for Raksha Plus.',
    specs: ['RAKSHA PLUS', '₹50K PRIZE', 'SMART MOBILITY'],
    notes:
      'Built an edge-AI Driver Monitoring System on Raspberry Pi 4B paired with ESP32 V2V dense-fog alerts and automated GPS/Telegram emergency dispatch.',
  },
  {
    id: 'aic-iitd',
    code: 'ARCHIVE-02 // INCUBATION',
    title: 'AIC IIT Delhi Sonipat',
    badge: 'LAB ACCESS',
    summary:
      'Hardware prototyping and validation collaboration at Atal Incubation Centre, IIT Delhi Sonipat.',
    specs: ['PROTOTYPING', 'FIELD TESTING', 'HARDWARE R&D'],
    notes:
      'Granted lab access and mentorship to test V2V dense-fog beacon range and edge computer vision latency on embedded hardware.',
  },
  {
    id: 'gvm-hackathon',
    code: 'ARCHIVE-03 // PODIUM',
    title: 'GVM College Hackathon',
    badge: 'WINNER · SONIPAT',
    summary:
      'Winner at GVM College Hackathon (Sonipat), shipping a full-stack + IoT prototype in a 24-hour sprint.',
    specs: ['GVM COLLEGE', 'SONIPAT', '24H SPRINT'],
    notes:
      'Built and pitched a working AI + IoT hardware-to-cloud prototype under tight 24-hour sprint deadlines.',
  },
  {
    id: 'codeword-codex',
    code: 'ARCHIVE-04 // ARENA',
    title: 'SIH, CodeWord 2.0 & CodeX 3.0',
    badge: 'TOP 45 · TOP 7 · TOP 10',
    summary:
      'SIH 2026 Top 45 Internal (Team Leader, NODEVERSE), CodeWord 2.0 Top 7 (Neogen Innovators) & CodeX 3.0 Top 10.',
    specs: ['SIH TOP 45', 'CODEWORD TOP 7', 'CODEX TOP 10'],
    notes:
      'Led team NODEVERSE in SIH 2026 Internal, competed with Neogen Innovators in CodeWord 2.0, and placed Top 10 at CodeX 3.0 Hack Arena.',
  },
  {
    id: 'bench-notes',
    code: 'ARCHIVE-05 // BENCH LOGS',
    title: 'ESP32 & Pi 4B Notes',
    badge: 'R&D',
    summary:
      'ESP-NOW V2V packet hopping, L298N rover motor control, and FlySky RC interrupt telemetry.',
    specs: ['ESP32', 'RASPBERRY PI 4B', 'OPENCV / YOLOV8'],
    notes:
      'Ongoing hardware bench experiments before they graduate into full flagship builds.',
  },
];

const TAPE_TEXT =
  'TOP SECRET // LAB ARCHIVE // TOP SECRET // LAB ARCHIVE // TOP SECRET // LAB ARCHIVE // ';

function MatrixRainCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01011001';
    const fontSize = 15;
    let columns = 0;
    let drops = [];
    let rafId = null;
    let lastTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = 1;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(w / fontSize);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -30));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (timestamp) => {
      if (timestamp - lastTime > 42) {
        lastTime = timestamp;
        ctx.fillStyle = 'rgba(5, 5, 7, 0.14)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i += 1) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle = drops[i] % 7 === 0 ? '#B7FFCA' : '#00FF41';
          ctx.fillText(text, x, y);

          if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 1;
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-60" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 3px)',
        }}
      />
    </div>
  );
}

export default function LabSection() {
  const sectionRef = useRef(null);
  const cylinderRef = useRef(null);
  const [matrixMode, setMatrixMode] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [unlockedId, setUnlockedId] = useState(null);
  const [activeCylinderIdx, setActiveCylinderIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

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

  const angleStep = 38;
  const radius = isMobile ? 215 : 295;

  useEffect(() => {
    const section = sectionRef.current;
    const cylinder = cylinderRef.current;
    if (!section || !cylinder) return undefined;

    const totalRotation = (LAB_CARDS.length - 1) * angleStep;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cylinder,
        { rotateX: 0 },
        {
          rotateX: totalRotation,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=1850',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.round(self.progress * (LAB_CARDS.length - 1));
              setActiveCylinderIdx(idx);
            },
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const accentColor = matrixMode ? '#00FF41' : '#EAB308';

  return (
    <section
      id="lab"
      ref={sectionRef}
      aria-labelledby="lab-heading"
      className={`relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050507] px-6 py-20 text-[#F2EFE9] sm:px-10 ${
        isSectionVisible ? '' : 'pause-offscreen'
      }`}
    >
      <style>{`
        @keyframes cautionScrollLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes cautionScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .tape-track-left {
          animation: cautionScrollLeft 24s linear infinite;
        }
        .tape-track-right {
          animation: cautionScrollRight 28s linear infinite;
        }
      `}</style>

      {/* Live Matrix Rain Canvas */}
      <MatrixRainCanvas active={matrixMode && isSectionVisible} />

      {/* Top & Bottom Diagonal Scrolling Caution Tape Bands */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div
          className="absolute left-[-8%] top-8 w-[116%] -rotate-2 overflow-hidden border-y-2 border-[#050507] bg-[#EAB308] py-1.5 text-[#050507] shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.34 }}
        >
          <div className="tape-track-left flex w-max whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.22em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-[-8%] w-[116%] rotate-2 overflow-hidden border-y-2 border-[#050507] bg-[#EAB308] py-1.5 text-[#050507] shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.3 }}
        >
          <div className="tape-track-right flex w-max whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.22em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>
      </div>

      {/* Header + Matrix Mode Toggle */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 pt-6">
        <div>
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
              matrixMode ? 'text-[#00FF41]' : 'text-[#EAB308]'
            }`}
          >
            // TOP SECRET • LAB ARCHIVE
          </span>

          <h2
            id="lab-heading"
            className="mt-2 font-arch text-2xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#F2EFE9] sm:text-4xl md:text-5xl"
          >
            <KineticText>My Secret</KineticText>{' '}
            <span className="font-editorial font-normal lowercase italic tracking-normal text-[#EAB308]">
              <KineticText liquid>Projects.</KineticText>
            </span>
          </h2>
        </div>

        <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#8E8E93]">
            0{activeCylinderIdx + 1} / 0{LAB_CARDS.length}
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={matrixMode}
            data-cursor="OPEN"
            onClick={() => setMatrixMode((prev) => !prev)}
            className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 sm:py-2.5 ${
              matrixMode
                ? 'border-[#00FF41]/70 bg-[#00FF41]/15 text-[#00FF41] shadow-[0_0_28px_rgba(0,255,65,0.28)]'
                : 'border-[#EAB308]/40 bg-[#0C0C10]/90 text-[#EAB308] hover:border-[#EAB308]'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                matrixMode
                  ? 'bg-[#00FF41] shadow-[0_0_10px_#00FF41]'
                  : 'bg-[#EAB308] shadow-[0_0_8px_#EAB308]'
              }`}
            />
            <span>MATRIX MODE: {matrixMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* 3D Cylindrical Rotating Wheel/Drum */}
      <div
        className="relative z-20 mx-auto my-auto flex h-[380px] w-full max-w-2xl items-center justify-center sm:h-[420px]"
        style={{ perspective: '1600px' }}
      >
        <div
          ref={cylinderRef}
          className="relative h-[250px] w-full will-change-transform sm:h-[270px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {LAB_CARDS.map((card, idx) => {
            const isActive = idx === activeCylinderIdx;
            const isUnlocked = unlockedId === card.id;
            const cardAngle = -idx * angleStep;

            return (
              <div
                key={card.id}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `rotateX(${cardAngle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <div
                  className="zero-g-float h-full w-[82vw] max-w-[310px] md:w-full md:max-w-xl"
                  style={{ animationDelay: `${idx * 0.6}s` }}
                >
                  <HoloTiltFrame
                    accent={accentColor}
                    className="h-full w-full rounded-2xl"
                  >
                  <button
                    type="button"
                    data-cursor="OPEN"
                    aria-expanded={isUnlocked}
                    onClick={() =>
                      setUnlockedId((prev) => (prev === card.id ? null : card.id))
                    }
                    className={`flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-[transform,opacity,border-color] duration-300 sm:p-7 ${
                      matrixMode
                        ? 'border-[#00FF41]/55 bg-[#061108]/95 shadow-[0_0_34px_rgba(0,255,65,0.2)]'
                        : isActive
                          ? 'border-[#EAB308]/70 bg-[#0E0E13]/96 shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_36px_rgba(234,179,8,0.14)]'
                          : 'border-white/[0.1] bg-[#0A0A0E]/92 opacity-75'
                    }`}
                  >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[10px] font-medium tracking-[0.18em]"
                        style={{ color: accentColor }}
                      >
                        {card.code}
                      </span>
                      <span
                        className="rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em]"
                        style={{
                          color: accentColor,
                          backgroundColor: matrixMode
                            ? 'rgba(0,255,65,0.12)'
                            : 'rgba(234,179,8,0.12)',
                          border: `1px solid ${
                            matrixMode ? 'rgba(0,255,65,0.35)' : 'rgba(234,179,8,0.32)'
                          }`,
                        }}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-arch text-base font-bold uppercase leading-snug tracking-[0.04em] text-white sm:text-lg">
                      {card.title}
                    </h3>

                    {!isUnlocked ? (
                      <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#A1A1AA]">
                        {card.summary}
                      </p>
                    ) : (
                      <div className="mt-2.5 space-y-2">
                        <p className="font-sans text-xs leading-relaxed text-[#E4E4E7] sm:text-sm">
                          {card.notes}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {card.specs.map((spec) => (
                            <span
                              key={spec}
                              className="rounded border border-white/15 bg-black/45 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#D4D4D8]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
                    <span>{isUnlocked ? 'CLICK TO CLOSE' : 'CLICK TO INSPECT'}</span>
                    <span style={{ color: accentColor }}>
                      {isUnlocked ? 'OPENED' : 'VIEW →'}
                    </span>
                  </div>
                </button>
                  </HoloTiltFrame>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
        <span>SCROLL TO ROTATE 3D CYLINDER</span>
        <span>CLICK CARD FOR DETAILS</span>
      </div>
    </section>
  );
}
