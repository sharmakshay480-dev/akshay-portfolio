import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KineticText from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const DOSSIERS = [
  {
    id: 'bennett-win',
    code: 'VAULT-01 // IDEATHON',
    title: 'Bennett University Ideathon',
    badge: 'WINNER',
    summary: 'Applied AI & hardware-software system architecture.',
    specs: ['TRACK: AI + IoT', 'STATUS: 1ST PODIUM', 'YEAR: 2025'],
    notes:
      'Designed and pitched a real-time embedded AI solution under strict sprint constraints, winning top honors.',
  },
  {
    id: 'gvm-win',
    code: 'VAULT-02 // SPRINT',
    title: 'GVM College Hackathon',
    badge: 'WINNER',
    summary: '24-hour rapid full-stack + IoT telemetry prototype.',
    specs: ['SPRINT: 24 HOURS', 'STATUS: 1ST PODIUM', 'YEAR: 2025'],
    notes:
      'Built an end-to-end hardware-to-cloud dashboard delivering live sensor alerts and low-latency monitoring.',
  },
  {
    id: 'codeword-2',
    code: 'VAULT-03 // ARENA',
    title: 'CodeWord 2.0',
    badge: 'TOP 7',
    summary: 'Product execution and rapid engineering sprint.',
    specs: ['RANK: TOP 7', 'FOCUS: FULL-STACK', 'YEAR: 2025'],
    notes:
      'Ranked among the top 7 teams out of dozens of competing engineering squads for speed and technical depth.',
  },
  {
    id: 'codex-3',
    code: 'VAULT-04 // ARENA',
    title: 'CodeX 3.0',
    badge: 'TOP 10',
    summary: 'Competitive algorithmic & product build.',
    specs: ['RANK: TOP 10', 'FOCUS: SYSTEMS', 'YEAR: 2025'],
    notes:
      'Placed in the top 10 for resilient architecture, clean UX, and live demo execution.',
  },
  {
    id: 'esp32-rover',
    code: 'VAULT-05 // HARDWARE',
    title: 'ESP32 Autonomous Rover',
    badge: 'R&D BUILD',
    summary: 'L298N, FlySky 6-Ch RC & IR obstacle avoidance.',
    specs: ['MCU: ESP32', 'DRIVE: L298N PWM', 'RC: FLYSKY + IR'],
    notes:
      'Dual-mode robotic testbed switching seamlessly between manual RF piloting and autonomous IR evasion.',
  },
];

const TAPE_TEXT =
  'TOP SECRET // CLASSIFIED LAB VAULT // TOP SECRET // CLASSIFIED LAB VAULT // TOP SECRET // ';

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
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      columns = Math.ceil(canvas.width / fontSize);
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

function HolographicDossierCard({ dossier, matrixMode, unlocked, onToggle }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotY = (x - 0.5) * 22;
    const rotX = (0.5 - y) * 22;

    card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;

    if (glare) {
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 40%, transparent 72%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const accentColor = matrixMode ? '#00FF41' : '#FFE600';

  return (
    <button
      ref={cardRef}
      type="button"
      data-cursor="OPEN"
      aria-expanded={unlocked}
      onClick={onToggle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex min-h-[270px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform ${
        matrixMode
          ? 'border-[#00FF41]/40 bg-[#061108]/85 hover:border-[#00FF41] hover:shadow-[0_0_32px_rgba(0,255,65,0.22)]'
          : unlocked
            ? 'border-[#FFE600]/80 bg-[#121218]/95 shadow-[0_0_36px_rgba(255,230,0,0.16)]'
            : 'border-white/[0.12] bg-[#0D0D13]/90 hover:border-[#FFE600]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
      }`}
    >
      {/* Moving Glossy Glare Sweep */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200"
      />

      {/* Holographic Header */}
      <div className="relative z-10 w-full">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className="font-mono text-[10px] font-semibold tracking-[0.18em]"
            style={{ color: accentColor }}
          >
            {dossier.code}
          </span>
          <span
            className="rounded px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em]"
            style={{
              color: accentColor,
              backgroundColor: matrixMode ? 'rgba(0,255,65,0.12)' : 'rgba(255,230,0,0.12)',
              border: `1px solid ${matrixMode ? 'rgba(0,255,65,0.35)' : 'rgba(255,230,0,0.32)'}`,
            }}
          >
            {dossier.badge}
          </span>
        </div>

        <h3 className="font-arch text-base font-bold uppercase leading-snug tracking-[0.04em] text-white sm:text-lg">
          {dossier.title}
        </h3>

        {!unlocked ? (
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#A1A1AA]">
            {dossier.summary}
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            <p
              className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: accentColor }}
            >
              [ACCESS GRANTED // DECRYPTED]
            </p>
            <p className="font-sans text-xs leading-relaxed text-[#E4E4E7] sm:text-sm">
              {dossier.notes}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {dossier.specs.map((spec) => (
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

      {/* Footer Cue */}
      <div className="relative z-10 mt-5 flex w-full items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E93]">
        <span>{unlocked ? 'CLICK TO LOCK' : 'CLICK TO UNLOCK'}</span>
        <span style={{ color: accentColor }}>{unlocked ? 'UNLOCKED' : 'ENCRYPTED →'}</span>
      </div>
    </button>
  );
}

export default function LabSection() {
  const sectionRef = useRef(null);
  const vaultRoomRef = useRef(null);
  const [matrixMode, setMatrixMode] = useState(false);
  const [unlockedId, setUnlockedId] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const vaultRoom = vaultRoomRef.current;
    if (!section || !vaultRoom) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        vaultRoom,
        { scale: 0.72, z: -400, opacity: 0 },
        {
          scale: 1,
          z: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 20%',
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lab"
      ref={sectionRef}
      aria-labelledby="lab-heading"
      className="relative overflow-hidden bg-[#050507] px-6 py-28 text-[#F4F4F5] sm:px-10 md:py-36"
      style={{ perspective: '1200px' }}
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
      <MatrixRainCanvas active={matrixMode} />

      {/* Vault Spotlight Radar / Perspective Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-72 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 50% 100%, ${matrixMode ? 'rgba(0,255,65,0.22)' : 'rgba(255,230,0,0.16)'} 0%, transparent 70%),
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 44px 44px, 44px 44px',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
        }}
      />

      {/* Caution Tape Bands */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div
          className="absolute left-[-5%] top-8 w-[110%] overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.28 }}
        >
          <div className="tape-track-left flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-[-5%] w-[110%] overflow-hidden border-y-2 border-black bg-[#FFE600] py-1.5 text-black shadow-lg"
          style={{ opacity: matrixMode ? 0.16 : 0.24 }}
        >
          <div className="tape-track-right flex w-max whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.2em]">
            <span>{TAPE_TEXT}</span>
            <span>{TAPE_TEXT}</span>
          </div>
        </div>
      </div>

      {/* Vault Content */}
      <div
        ref={vaultRoomRef}
        className="relative z-20 mx-auto max-w-6xl will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="mb-14 flex flex-col items-center text-center">
          <span
            className={`mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.24em] ${
              matrixMode ? 'text-[#00FF41]' : 'text-[#FFE600]'
            }`}
          >
            // CLASSIFIED VAULT // LAB ARCHIVE
          </span>

          <h2
            id="lab-heading"
            className="font-poster text-5xl uppercase leading-[0.9] tracking-[0.02em] text-white sm:text-6xl md:text-7xl"
          >
            <KineticText>My</KineticText>{' '}
            <span className="font-editorial font-normal lowercase italic text-[#FFE600]">
              <KineticText liquid>secret</KineticText>
            </span>{' '}
            <KineticText>projects.</KineticText>
          </h2>

          <p className="mt-4 max-w-xl font-sans text-base text-[#8E8E93]">
            Hover any holographic dossier to inspect in 3D, or click to decrypt the specs.
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={matrixMode}
            data-cursor="OPEN"
            onClick={() => setMatrixMode((prev) => !prev)}
            className={`mt-6 inline-flex items-center gap-3 rounded-full border px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
              matrixMode
                ? 'border-[#00FF41]/70 bg-[#00FF41]/15 text-[#00FF41] shadow-[0_0_28px_rgba(0,255,65,0.28)]'
                : 'border-[#FFE600]/40 bg-[#111115]/90 text-[#FFE600] hover:border-[#FFE600]'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                matrixMode
                  ? 'bg-[#00FF41] shadow-[0_0_10px_#00FF41]'
                  : 'bg-[#FFE600] shadow-[0_0_8px_#FFE600]'
              }`}
            />
            <span>MATRIX MODE: {matrixMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* 5 Floating 3D Holographic Dossier Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOSSIERS.map((dossier) => (
            <HolographicDossierCard
              key={dossier.id}
              dossier={dossier}
              matrixMode={matrixMode}
              unlocked={unlockedId === dossier.id}
              onToggle={() =>
                setUnlockedId((prev) => (prev === dossier.id ? null : dossier.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
