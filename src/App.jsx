import { useState } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/layout/CustomCursor';
import NoiseOverlay from './components/ui/NoiseOverlay';
import SpatialRoom from './components/ui/SpatialRoom';
import Navbar from './components/layout/Navbar';
import StageLoader from './components/ui/StageLoader';
import FluffyPet from './components/ui/FluffyPet';
import ClickBurst from './components/ui/ClickBurst';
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

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#050507] text-[#F2EFE9]">
        <CustomCursor />
        <NoiseOverlay />
        <ClickBurst />

        {!preloaderDone && <StageLoader onComplete={() => setPreloaderDone(true)} />}
        <IntroOverlay onLifted={() => setCurtainLifted(true)} />
        <Navbar />
        <SpatialRoom />

        <main>
          <HeroSection revealed={curtainLifted} />
          <StatementSection />
          <ProjectsSection />
          <ToolsGravitySection />
          <LabSection />
          <AboutSection />
        </main>

        <OutroSection />
        <FluffyPet />
      </div>
    </SmoothScroll>
  );
}
