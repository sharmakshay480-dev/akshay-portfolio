import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';

const BLADE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function octagonPoints(cx, cy, r) {
  return BLADE_ANGLES.map((deg) => {
    const rad = ((deg + 22.5) * Math.PI) / 180;
    return `${(cx + Math.cos(rad) * r).toFixed(2)},${(cy + Math.sin(rad) * r).toFixed(2)}`;
  }).join(' ');
}

export default function IrisTransition({ triggerKey = 0, mode = 'open', onComplete }) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef(null);
  const polyRef = useRef(null);
  const laserRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!triggerKey) return undefined;
    setActive(true);

    const state = { radius: mode === 'open' ? 2 : 92 };
    const targetRadius = mode === 'open' ? 92 : 2;

    const ctx = gsap.context(() => {
      const updatePolygon = () => {
        const pts = octagonPoints(50, 50, state.radius);
        if (polyRef.current) polyRef.current.setAttribute('points', pts);
        if (laserRef.current) laserRef.current.setAttribute('points', pts);
      };

      updatePolygon();

      const tl = gsap.timeline({
        onComplete: () => {
          setActive(false);
          onComplete?.();
        },
      });

      // Micro camera-shake (±3px)
      tl.fromTo(
        rootRef.current,
        { x: -3, y: 2 },
        {
          x: 3,
          y: -2,
          duration: 0.08,
          repeat: 3,
          yoyo: true,
          ease: 'power1.inOut',
          clearProps: 'x,y',
        },
        0
      ).to(
        state,
        {
          radius: targetRadius,
          duration: 0.55,
          ease: 'expo.inOut',
          onUpdate: updatePolygon,
        },
        0
      );
    }, rootRef);

    return () => ctx.revert();
  }, [triggerKey, mode, onComplete]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9800] overflow-hidden"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <mask id={`iris-mask-${uid}`}>
            <rect x="0" y="0" width="100" height="100" fill="white" />
            <polygon ref={polyRef} points={octagonPoints(50, 50, 2)} fill="black" />
          </mask>
        </defs>

        {/* 8-Blade Mechanical Obsidian Shutter */}
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          fill="#050507"
          mask={`url(#iris-mask-${uid})`}
        />

        {/* Crimson Laser Edge Glow */}
        <polygon
          ref={laserRef}
          points={octagonPoints(50, 50, 2)}
          fill="none"
          stroke="#FF2A2A"
          strokeWidth="0.45"
          style={{ filter: 'drop-shadow(0 0 6px #FF2A2A)' }}
        />
      </svg>
    </div>
  );
}
