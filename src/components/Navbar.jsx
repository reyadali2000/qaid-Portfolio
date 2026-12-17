import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolio';
import { usePortfolio } from './PortfolioContext';

const SECTION_IDS = ['home', 'skills', 'experience', 'projects', 'contact'];

export function Navbar({ onResetCaseStudy }) {
  const { locale, theme, toggleLocale, toggleTheme } = usePortfolio();
  const copy = UI_COPY[locale].nav;
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'home', label: copy.home },
    { id: 'skills', label: copy.skills },
    { id: 'experience', label: copy.experience },
    { id: 'projects', label: copy.projects },
    { id: 'contact', label: copy.contact },
  ];

  const brandName = locale === 'ar' ? PROFILE.nameAr : PROFILE.nameEn;
  const brandRole = locale === 'ar' ? PROFILE.roleAr : PROFILE.roleEn;

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onResetCaseStudy) onResetCaseStudy();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 20);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-3 rounded-xl py-1 transition-opacity hover:opacity-90"
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm font-bold text-primary shadow-sm"
            style={{ backgroundColor: 'var(--primary-soft)' }}
          >
            {PROFILE.initials}
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-foreground sm:text-base">
              {brandName}
            </span>
            <span className="block text-xs text-muted-foreground">{brandRole}</span>
          </div>
        </a>

        {/* Desktop Glassmorphic Center Nav */}
        <nav
          aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}
          className="hidden items-center gap-1 rounded-full border border-border/80 bg-card/70 p-1 backdrop-blur-md lg:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-muted text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? locale === 'ar'
                  ? 'تفعيل الوضع الفاتح'
                  : 'Switch to light mode'
                : locale === 'ar'
                  ? 'تفعيل الوضع الداكن'
                  : 'Switch to dark mode'
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <span>{copy.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={locale === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card/80 text-foreground lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label={locale === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="border-t border-border/70 bg-card/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
