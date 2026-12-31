import { motion } from 'framer-motion';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/layout/CustomCursor';
import NoiseOverlay from './components/layout/NoiseOverlay';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const { displayName, stageStatus } = portfolioData.profile;

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-[#08080A] text-[#F4F4F5]">
        <CustomCursor />
        <NoiseOverlay />

        <main className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 text-center">
          {/* Subtle atmospheric radial stage glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.05] blur-[120px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <h1
              data-cursor="VIEW"
              className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#F4F4F5] sm:text-6xl md:text-7xl"
            >
              {displayName}
            </h1>

            <div className="mt-5 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2A2A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF2A2A] shadow-[0_0_12px_rgba(255,42,42,0.8)]" />
              </span>
              <p className="font-mono text-xs tracking-[0.22em] text-[#8E8E93] sm:text-sm">
                {stageStatus}
              </p>
            </div>
          </motion.div>
        </main>
      </div>
    </SmoothScroll>
  );
}
