import { useState } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CyberCursor from './components/ui/CyberCursor';
import NoiseOverlay from './components/ui/NoiseOverlay';
import SpatialRoom from './components/ui/SpatialRoom';
import WarpParticles from './components/ui/WarpParticles';
import Navbar from './components/layout/Navbar';
import StageLoader from './components/ui/StageLoader';
import IrisTransition from './components/ui/IrisTransition';
import WormholeOverlay from './components/ui/WormholeOverlay';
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

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#050507] text-[#F2EFE9]">
        <CyberCursor />
        <NoiseOverlay />
        <ClickBurst />
        <WormholeOverlay />
        <IrisTransition triggerKey={irisTrigger} mode="open" />

        {!preloaderDone && <StageLoader onComplete={() => setPreloaderDone(true)} />}
        <IntroOverlay
          onLifted={() => {
            setCurtainLifted(true);
            setIrisTrigger((k) => k + 1);
          }}
        />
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
      </div>
    </SmoothScroll>
  );
}
