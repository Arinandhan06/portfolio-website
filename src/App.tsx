import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollBeats } from './components/ScrollBeats';
import { BackgroundFrames } from './components/BackgroundFrames';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only initialize lenis when not loading
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    
    return () => lenis.destroy();
  }, [isLoading]);

  return (
    <>
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Navbar />
        {/* We mount background immediately so it loads, but keep it hidden/un-interacted with while preloader is active via opacity */}
        <BackgroundFrames scrollProgress={scrollProgress} />
        <ScrollBeats setScrollProgress={setScrollProgress} />
      </div>
    </>
  );
}

export default App;
