import { useRef, useState } from 'react';

export default function HoloTiltFrame({
  children,
  accent = '#FF2A2A',
  className = '',
  style,
  maxTilt = 10,
}) {
  const frameRef = useRef(null);
  const glareRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const el = frameRef.current;
    const glare = glareRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotY = (x - 0.5) * maxTilt * 2;
    const rotX = (0.5 - y) * maxTilt * 2;

    el.style.transition = 'transform 80ms ease-out';
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    if (glare) {
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 35%, transparent 70%)`;
    }
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (frameRef.current) {
      frameRef.current.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
      frameRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const bracketColor = hovered ? accent : 'rgba(255, 255, 255, 0.25)';

  return (
    <div
      ref={frameRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d', ...style }}
    >
      {/* Moving Diagonal Holographic Specular Glare */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-200"
      />

      {/* 4 Razor-Thin Animated Corner Bracket HUD Reticles */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-2 top-2 z-30 h-3 w-3 border-l border-t transition-all duration-300 ${
          hovered ? 'translate-x-1 translate-y-1' : 'translate-x-0 translate-y-0'
        }`}
        style={{ borderColor: bracketColor }}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-2 top-2 z-30 h-3 w-3 border-r border-t transition-all duration-300 ${
          hovered ? '-translate-x-1 translate-y-1' : 'translate-x-0 translate-y-0'
        }`}
        style={{ borderColor: bracketColor }}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 z-30 h-3 w-3 border-b border-l transition-all duration-300 ${
          hovered ? 'translate-x-1 -translate-y-1' : 'translate-x-0 translate-y-0'
        }`}
        style={{ borderColor: bracketColor }}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 z-30 h-3 w-3 border-b border-r transition-all duration-300 ${
          hovered ? '-translate-x-1 -translate-y-1' : 'translate-x-0 translate-y-0'
        }`}
        style={{ borderColor: bracketColor }}
      />

      {children}
    </div>
  );
}
