import { useState } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/layout/CustomCursor';
import NoiseOverlay from './components/layout/NoiseOverlay';
import SpatialStage from './components/layout/SpatialStage';
import Navbar from './components/layout/Navbar';
import StageLoader from './components/ui/StageLoader';
import CuteBot from './components/ui/CuteBot';
import ClickBurst from './components/ui/ClickBurst';
import IntroOverlay from './components/sections/IntroOverlay';
import HeroSection from './components/sections/HeroSection';
import ToolsGravitySection from './components/sections/ToolsGravitySection';
import StatementSection from './components/sections/StatementSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ImpactSection from './components/sections/ImpactSection';
import LabSection from './components/sections/LabSection';
import AboutSection from './components/sections/AboutSection';
import OutroSection from './components/sections/OutroSection';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [curtainLifted, setCurtainLifted] = useState(false);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#050507] text-[#F4F4F5]">
        <CustomCursor />
        <NoiseOverlay />
        <SpatialStage />
        <ClickBurst />

        {!preloaderDone && <StageLoader onComplete={() => setPreloaderDone(true)} />}
        <IntroOverlay onLifted={() => setCurtainLifted(true)} />
        <Navbar />

        <main>
          <HeroSection revealed={curtainLifted} />
          <ToolsGravitySection />
          <StatementSection />
          <ProjectsSection />
          <ImpactSection />
          <LabSection />
          <AboutSection />
        </main>

        <OutroSection />
        <CuteBot />
      </div>
    </SmoothScroll>
  );
}
