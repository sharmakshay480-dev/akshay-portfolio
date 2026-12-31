import { useState } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/layout/CustomCursor';
import NoiseOverlay from './components/layout/NoiseOverlay';
import Navbar from './components/layout/Navbar';
import IntroOverlay from './components/sections/IntroOverlay';
import HeroSection from './components/sections/HeroSection';
import StatementSection from './components/sections/StatementSection';
import ProjectsSection from './components/sections/ProjectsSection';
import LabSection from './components/sections/LabSection';
import AboutSection from './components/sections/AboutSection';
import OutroSection from './components/sections/OutroSection';

export default function App() {
  const [curtainLifted, setCurtainLifted] = useState(false);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#050507] text-[#F4F4F5]">
        <CustomCursor />
        <NoiseOverlay />

        <IntroOverlay onLifted={() => setCurtainLifted(true)} />
        <Navbar />

        <main>
          <HeroSection revealed={curtainLifted} />
          <StatementSection />
          <ProjectsSection />
          <LabSection />
          <AboutSection />
        </main>

        <OutroSection />
      </div>
    </SmoothScroll>
  );
}
