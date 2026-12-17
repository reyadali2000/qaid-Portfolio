import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import Magnetic from './Magnetic';

export default function Navbar({
  lang,
  onLangChange,
  activeSection,
  scrollProgress,
  t,
  onResetCaseStudy,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'work', label: t.nav.work },
    { id: 'skills', label: t.nav.skills },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onResetCaseStudy) onResetCaseStudy();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 20);
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] bg-transparent">
        <div
          className="h-full bg-[#38bdf8] shadow-[0_0_12px_rgba(56, 189, 248,0.75)] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>

      {/* Floating Pill Header */}
      <header className="fixed top-4 right-0 left-0 z-40 px-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-[#f5f5f5]/10 bg-[#111111]/65 px-4 backdrop-blur-md transition-all duration-300 sm:px-6 has-[a:hover]:border-[#38bdf8]/40 has-[a:hover]:shadow-[0_0_34px_-6px_rgba(56, 189, 248,0.45)]"
        >
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              if (onResetCaseStudy) onResetCaseStudy();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-[#f5f5f5] transition-opacity hover:opacity-85 sm:text-lg"
          >
            {PROFILE.brandPrefix}
            <span className="text-[#38bdf8]">/</span>
            {PROFILE.brandSuffix}
          </a>

          {/* Center Nav Links */}
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 text-xs font-medium tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#38bdf8]'
                      : 'text-[#8a8a8a] hover:text-[#f5f5f5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#38bdf8]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Controls: EN | AR Toggle + Let's Talk CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-full border border-[#f5f5f5]/10 bg-[#080808]/75 p-1"
            >
              {['en', 'ar'].map((code) => {
                const selected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLangChange(code)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-all ${
                      selected
                        ? 'bg-[#38bdf8] text-[#080808]'
                        : 'text-[#8a8a8a] hover:text-[#f5f5f5]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <Magnetic strength={0.22} className="hidden sm:inline-block">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#38bdf8] px-4 py-2 text-xs font-semibold text-[#080808] transition-transform duration-200 hover:scale-[1.04] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span>{t.nav.letsTalk}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </a>
            </Magnetic>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5f5f5]/15 bg-[#080808]/80 text-[#f5f5f5] transition-colors hover:border-[#38bdf8] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-3 max-w-6xl rounded-2xl border border-[#f5f5f5]/15 bg-[#111111]/95 p-5 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-3">
                {navLinks.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold tracking-wider ${
                      activeSection === item.id
                        ? 'bg-[#38bdf8]/12 text-[#38bdf8]'
                        : 'text-[#f5f5f5] hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60 rtl:-scale-x-100" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
