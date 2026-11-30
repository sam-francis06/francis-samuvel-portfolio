import { useCallback, useMemo, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Profiles from './components/Profiles';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { initialProjects } from './data/projects';
import { initialCertificates } from './data/certifications';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();
  const mainRef = useRef<HTMLDivElement | null>(null);

  const skipPreloader = useMemo(() => {
    if (reducedMotion) return true;
    if (typeof window === 'undefined') return true;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  }, [reducedMotion]);

  const [preloaderDone, setPreloaderDone] = useState(skipPreloader);
  const projects = initialProjects;
  const certificates = initialCertificates;

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <div
      ref={mainRef}
      data-app-ready={preloaderDone ? 'true' : 'false'}
      className="relative min-h-screen bg-[#000000] text-[#A09B99]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#A09B99] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#000000]"
      >
        Skip to main content
      </a>

      <div className="noise-overlay fixed inset-0 z-30 opacity-45" aria-hidden="true" />

      <Preloader skip={skipPreloader} onComplete={handlePreloaderComplete} />
      <SmoothScroll disabled={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />
      <Navbar />

      <main id="main-content">
        <Hero reducedMotion={reducedMotion} />
        <About />
        <Projects
          projects={projects}
          reducedMotion={reducedMotion}
        />
        <TechStack />
        <Profiles />
        <Certifications certificates={certificates} />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
