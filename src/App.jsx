import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { PROJECTS, TRANSLATIONS } from './data/portfolio';
import HeroCanvas from './components/HeroCanvas';
import ScrollPaperPlane from './components/ScrollPaperPlane';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import AboutSection from './components/AboutSection';
import CtaAndIdeaSection from './components/CtaAndIdeaSection';
import ContactFooter from './components/ContactFooter';
import CaseStudyView from './components/CaseStudyView';
import IntroLoader from './components/IntroLoader';

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeSection, setActiveSection] = useState('work');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  // Lenis inertial smooth scrolling (respecting reduced-motion)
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

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);

      if (activeCaseStudy) return;

      const sections = ['contact', 'about', 'skills', 'work'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection('');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCaseStudy]);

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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-[#f5f5f5]">
        <IntroLoader />

        {/* Subtle Full-Viewport Film Grain Overlay */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.035]"
        />

        {/* Interactive 3D Three.js Scene */}
        <HeroCanvas isRtl={isRtl} />

        {/* Scroll-Reactive Paper Plane & Contrail Layer */}
        {!activeCaseStudy && <ScrollPaperPlane />}

        {/* Floating Navigation Bar */}
        <Navbar
          lang={lang}
          onLangChange={setLang}
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          t={t}
          onResetCaseStudy={() => setActiveCaseStudy(null)}
        />

        {activeCaseStudy ? (
          <CaseStudyView
            project={activeCaseStudy}
            lang={lang}
            t={t}
            onBack={() => {
              setActiveCaseStudy(null);
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  const el = document.getElementById('work');
                  if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
                });
              });
            }}
            onPrevProject={() => cycleCaseStudy(-1)}
            onNextProject={() => cycleCaseStudy(1)}
          />
        ) : (
          <main>
            <HeroSection t={t} />
            <div aria-hidden="true" className="h-16 sm:h-28" />
            <WorkSection
              lang={lang}
              t={t}
              onOpenCaseStudy={openCaseStudy}
            />
            <CapabilitiesSection t={t} />
            <AboutSection t={t} />
            <CtaAndIdeaSection t={t} />
          </main>
        )}

        <ContactFooter lang={lang} t={t} />
      </div>
    </MotionConfig>
  );
}
