import { useEffect, useState } from 'react';
import { useLenis } from '../layout/SmoothScroll';
import { playTick } from '../../utils/soundFx';
import { triggerWormholeJump } from './WormholeOverlay';
import { triggerShockwave } from './ShockwaveLayer';

const ROOM_NODES = [
  { id: 'top', label: '01 HERO' },
  { id: 'statement', label: '02 STAGE' },
  { id: 'work', label: '03 DOORS' },
  { id: 'lab', label: '04 LAB' },
  { id: 'stack', label: '05 STACK' },
  { id: 'about', label: '06 LOG' },
  { id: 'contact', label: '07 END' },
];

export default function DepthNav() {
  const [depthPercent, setDepthPercent] = useState(0);
  const [activeId, setActiveId] = useState('top');
  const lenis = useLenis();

  useEffect(() => {
    const updateDepth = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setDepthPercent(Math.round(progress * 100));

      const probeY = window.innerHeight * 0.42;
      let currentActive = 'top';
      for (let i = 0; i < ROOM_NODES.length; i += 1) {
        const el = document.getElementById(ROOM_NODES[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentActive = ROOM_NODES[i].id;
        }
      }
      setActiveId(currentActive);
    };

    updateDepth();
    window.addEventListener('scroll', updateDepth, { passive: true });
    window.addEventListener('resize', updateDepth, { passive: true });

    if (lenis) {
      lenis.on('scroll', updateDepth);
    }

    return () => {
      window.removeEventListener('scroll', updateDepth);
      window.removeEventListener('resize', updateDepth);
      if (lenis) lenis.off('scroll', updateDepth);
    };
  }, [lenis]);

  const handleWarp = (id, event) => {
    playTick();
    triggerShockwave(event?.clientX, event?.clientY);
    triggerWormholeJump();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Spatial depth navigation"
      className="fixed right-3 top-1/2 z-40 flex -translate-y-1/2 flex-col items-end gap-3 sm:right-5"
    >
      {/* Live Z-DEPTH Percentage */}
      <div className="mb-1 rounded-full border border-white/[0.08] bg-[#08080C]/80 px-2.5 py-1 font-mono text-[9px] font-medium tabular-nums tracking-[0.2em] text-[#8E8E93] backdrop-blur-md">
        Z-DEPTH <span className="text-[#F2EFE9]">{String(depthPercent).padStart(3, '0')}%</span>
      </div>

      {/* Glowing Diamond / Line Nodes */}
      <nav className="flex flex-col items-end gap-2.5">
        {ROOM_NODES.map((node) => {
          const isActive = activeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={playTick}
              onClick={(e) => handleWarp(node.id, e)}
              data-cursor="OPEN"
              aria-label={`Jump to ${node.label}`}
              className="group flex items-center gap-2.5 bg-transparent py-0.5 text-right outline-none"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.2em] transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 text-[#F2EFE9] opacity-100'
                    : 'translate-x-1 text-[#8E8E93] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {node.label}
              </span>

              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 rotate-45 bg-[#FF2A2A] shadow-[0_0_12px_#FF2A2A]'
                    : 'h-[2px] w-3 bg-white/25 group-hover:w-4 group-hover:bg-[#FF2A2A]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
