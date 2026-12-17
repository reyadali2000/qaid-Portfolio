import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { PROJECTS } from './data/portfolio';
import { PortfolioProvider } from './components/PortfolioContext';
import { CosmicBackground } from './components/CosmicBackground';
import { ScrollProgressBar, ScrollReveal } from './components/LiveEffects';
import ScrollPaperPlane from './components/ScrollPaperPlane';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { WorkSection } from './components/WorkSection';
import CaseStudyView from './components/CaseStudyView';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function PortfolioShell() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openCaseStudy = (project) => {
    setActiveCaseStudy(project);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const cycleCaseStudy = (delta) => {
    if (!activeCaseStudy) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeCaseStudy.id);
    const nextIdx = (idx + delta + PROJECTS.length) % PROJECTS.length;
    setActiveCaseStudy(PROJECTS[nextIdx]);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="relative min-h-screen">
      <ScrollProgressBar />
      <CosmicBackground />
      {!activeCaseStudy && <ScrollPaperPlane />}
      <Navbar onResetCaseStudy={() => setActiveCaseStudy(null)} />

      {activeCaseStudy ? (
        <CaseStudyView
          project={activeCaseStudy}
          onBack={() => {
            setActiveCaseStudy(null);
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                const el = document.getElementById('projects');
                if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
              });
            });
          }}
          onPrevProject={() => cycleCaseStudy(-1)}
          onNextProject={() => cycleCaseStudy(1)}
        />
      ) : (
        <main>
          <HeroSection />
          <ScrollReveal>
            <SkillsSection />
          </ScrollReveal>
          <ScrollReveal delay={60}>
            <ExperienceSection />
          </ScrollReveal>
          <ScrollReveal delay={60}>
            <WorkSection onOpenCaseStudy={openCaseStudy} />
          </ScrollReveal>
          <ScrollReveal delay={60}>
            <ContactSection />
          </ScrollReveal>
        </main>
      )}

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </MotionConfig>
  );
}
