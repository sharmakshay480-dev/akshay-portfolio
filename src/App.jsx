import { useCallback, useEffect, useRef, useState } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import { playPortalWhoosh } from './utils/soundFx';
import CyberCursor from './components/ui/CyberCursor';
import CursorSpotlight from './components/ui/CursorSpotlight';
import NoiseOverlay from './components/ui/NoiseOverlay';
import SpatialRoom from './components/ui/SpatialRoom';
import WarpParticles from './components/ui/WarpParticles';
import Navbar from './components/layout/Navbar';
import StageLoader from './components/ui/StageLoader';
import IrisTransition from './components/ui/IrisTransition';
import WormholeOverlay from './components/ui/WormholeOverlay';
import ShockwaveLayer from './components/ui/ShockwaveLayer';
import FluffyPet from './components/ui/FluffyPet';
import ClickBurst from './components/ui/ClickBurst';
import VelocitySkew from './components/ui/VelocitySkew';
import DepthNav from './components/ui/DepthNav';
import KineticRibbon from './components/ui/KineticRibbon';
import IntroOverlay from './components/sections/IntroOverlay';
import HeroSection from './components/sections/HeroSection';
import StatementSection from './components/sections/StatementSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ToolsGravitySection from './components/sections/ToolsGravitySection';
import LabSection from './components/sections/LabSection';
import AboutSection from './components/sections/AboutSection';
import OutroSection from './components/sections/OutroSection';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [curtainLifted, setCurtainLifted] = useState(false);
  const [irisTrigger, setIrisTrigger] = useState(0);
  const [warpActive, setWarpActive] = useState(false);
  const warpTimerRef = useRef(null);
  const spaceHoldRef = useRef(null);

  const engageHyperJump = useCallback(() => {
    if (warpTimerRef.current) clearTimeout(warpTimerRef.current);
    setWarpActive(true);
    playPortalWhoosh();
    window.dispatchEvent(new CustomEvent('hyperjump:engage'));
    warpTimerRef.current = setTimeout(() => {
      setWarpActive(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (!curtainLifted) return undefined;

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Shift' && !e.repeat) {
        engageHyperJump();
      } else if (e.code === 'Space' && !e.repeat) {
        spaceHoldRef.current = setTimeout(() => {
          engageHyperJump();
        }, 280);
      }
    };

    const onKeyUp = (e) => {
      if (e.code === 'Space' && spaceHoldRef.current) {
        clearTimeout(spaceHoldRef.current);
        spaceHoldRef.current = null;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      if (spaceHoldRef.current) clearTimeout(spaceHoldRef.current);
    };
  }, [curtainLifted, engageHyperJump]);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    setIrisTrigger((k) => k + 1);
  }, []);

  const handleCurtainLifted = useCallback(() => {
    setCurtainLifted(true);
    setIrisTrigger((k) => k + 1);
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050507] text-[#F2EFE9]">
        <CyberCursor />
        <CursorSpotlight />
        <NoiseOverlay />
        <ClickBurst />
        <ShockwaveLayer />
        <WormholeOverlay />
        <IrisTransition triggerKey={irisTrigger} mode="open" />

        {!preloaderDone && <StageLoader onComplete={handlePreloaderComplete} />}
        <IntroOverlay onLifted={handleCurtainLifted} />
        <Navbar />
        <DepthNav />
        <WarpParticles />
        <SpatialRoom />

        <main>
          <HeroSection revealed={curtainLifted} />
          <VelocitySkew>
            <StatementSection />
          </VelocitySkew>
          <ProjectsSection />
          <KineticRibbon
            text="AI HARDWARE • IOT SYSTEMS • 3D WEB • PROTOTYPES •"
            angle={-2}
            accent
          />
          <ToolsGravitySection />
          <LabSection />
          <KineticRibbon
            text="BUILD FAST • BREAK RULES • SHIP REAL •"
            angle={1.5}
          />
          <VelocitySkew>
            <AboutSection />
          </VelocitySkew>
        </main>

        <OutroSection />
        <FluffyPet />

        {/* Hyper-Jump Crimson Room Flare */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-[9700] transition-opacity duration-300 ${
            warpActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255,42,42,0.14) 0%, rgba(255,42,42,0.05) 45%, transparent 80%)',
          }}
        />

        {/* WARP DRIVE ENGAGED Toast */}
        {warpActive && (
          <div className="pointer-events-none fixed bottom-6 left-1/2 z-[9850] -translate-x-1/2 rounded-full border border-[#FF2A2A]/70 bg-[#0A0A0E]/90 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#F2EFE9] shadow-[0_0_28px_rgba(255,42,42,0.45)] backdrop-blur-md">
            WARP DRIVE ENGAGED
          </div>
        )}

        {/* Subtle Tiny WARP Pill (double-tap / double-click) */}
        <button
          type="button"
          onDoubleClick={engageHyperJump}
          data-cursor="OPEN"
          title="Press Shift or double-tap for Hyper-Jump"
          className="fixed bottom-5 left-5 z-40 rounded-full border border-white/[0.1] bg-[#08080C]/80 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8E8E93] backdrop-blur-md transition-colors hover:border-[#FF2A2A]/60 hover:text-[#F2EFE9]"
        >
          WARP
        </button>
      </div>
    </SmoothScroll>
  );
}
