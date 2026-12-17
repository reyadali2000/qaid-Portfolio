import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  CheckCircle2,
  Github,
  Layers,
  MessageCircle,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_ROWS, UI_COPY } from '../data/portfolio';
import { AnimatedCounter, SpotlightCard } from './LiveEffects';
import { usePortfolio } from './PortfolioContext';

const TERMINAL_STEPS = [
  '> compiling ASP.NET Core 8 + SQL Server APIs...',
  '> hydrating Next.js + TypeScript dashboard...',
  '> syncing Flutter + Firebase mobile client...',
  '✔ 6 systems live & production-ready | Status: AVAILABLE',
];

export function HeroSection() {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].hero;
  const isRtl = locale === 'ar';

  const displayName = isRtl ? PROFILE.nameAr : PROFILE.nameEn;
  const roleLabel = isRtl ? PROFILE.roleAr : PROFILE.roleEn;

  const [isRunning, setIsRunning] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    if (visibleLines >= TERMINAL_STEPS.length) {
      setIsRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 340);
    return () => window.clearTimeout(timer);
  }, [isRunning, visibleLines]);

  const handleRunInspect = () => {
    setVisibleLines(1);
    setIsRunning(true);
  };

  const handleResetInspect = () => {
    setIsRunning(false);
    setVisibleLines(0);
  };

  const totalSkills = SKILL_ROWS.reduce((acc, row) => acc + row.length, 0);

  const stats = [
    {
      target: PROJECTS.length,
      suffix: '',
      label: isRtl ? 'أنظمة ومشاريع منجزة' : 'Delivered Systems',
    },
    {
      target: 3,
      suffix: '+',
      label: isRtl ? 'سنوات خبرة هندسية' : 'Years Experience',
    },
    {
      target: totalSkills,
      suffix: '+',
      label: isRtl ? 'تقنية وأداة متقنة' : 'Core Technologies',
    },
    {
      target: 3,
      suffix: '',
      label: isRtl ? 'منصات (ويب · جوال · API)' : 'Platforms (Web · Mobile · API)',
    },
  ];

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 md:pt-20 md:pb-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left / Primary Column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>{copy.available}</span>
          </div>

          <h1
            className={`-mx-3 mb-2 bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text px-3 pt-1 pb-4 text-5xl leading-[1.55] font-normal text-transparent sm:text-6xl sm:leading-[1.5] lg:text-7xl lg:leading-[1.45]`}
            style={{
              fontFamily: isRtl ? '"Aref Ruqaa", serif' : '"Pacifico", cursive',
              overflowWrap: 'break-word',
            }}
          >
            {displayName}
          </h1>

          <div className="mb-4 flex flex-col items-start gap-1 text-base font-bold text-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 sm:text-lg">
            <span>{roleLabel}</span>
            <span className="hidden text-primary sm:inline">|</span>
            <span className="font-mono text-sm font-medium text-muted-foreground sm:text-base">
              {PROFILE.specialization}
            </span>
          </div>

          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <Layers className="h-4 w-4" />
              <span>{copy.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Github className="h-4 w-4" />
              <span>{copy.secondaryCta}</span>
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{copy.contactCta}</span>
            </a>
          </div>
        </div>

        {/* Right / Interactive Developer Code Card */}
        <div className="relative min-w-0 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-60 blur-2xl"
            style={{
              background:
                'radial-gradient(circle at 60% 40%, var(--primary-glow), transparent 70%)',
            }}
          />
          <div
            dir="ltr"
            className="overflow-hidden rounded-2xl border border-border/90 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundColor: 'var(--code-bg)' }}
          >
            {/* Card Header with Live Run Button */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/90" />
                <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/90" />
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-primary" />
                developer.ts
              </span>

              {visibleLines > 0 ? (
                <button
                  type="button"
                  onClick={handleResetInspect}
                  aria-label="Reset terminal output"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRunInspect}
                  aria-label="Run developer profile diagnostics"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-primary/40 bg-primary/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>Run</span>
                </button>
              )}
            </div>

            {/* Syntax-highlighted Code Content */}
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
              <code>
                <span className="text-slate-500">{copy.codeComment}</span>
                {'\n'}
                <span className="text-sky-400">const</span>{' '}
                <span className="text-amber-300">developer</span>{' '}
                <span className="text-slate-400">=</span>{' '}
                <span className="text-slate-300">{'{'}</span>
                {'\n  '}
                <span className="text-indigo-300">name</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-emerald-400">
                  &quot;{isRtl ? PROFILE.nameAr : PROFILE.fullNameEn}&quot;
                </span>
                ,{'\n  '}
                <span className="text-indigo-300">role</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-emerald-400">
                  &quot;{isRtl ? 'مطور متكامل' : 'Full-Stack Developer'}&quot;
                </span>
                ,{'\n  '}
                <span className="text-indigo-300">backend</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-slate-300">[</span>
                <span className="text-emerald-400">&quot;ASP.NET Core&quot;</span>
                <span className="text-slate-400">,</span>{' '}
                <span className="text-emerald-400">&quot;SQL Server&quot;</span>
                <span className="text-slate-300">]</span>,{'\n  '}
                <span className="text-indigo-300">frontend</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-slate-300">[</span>
                <span className="text-emerald-400">&quot;Next.js&quot;</span>
                <span className="text-slate-400">,</span>{' '}
                <span className="text-emerald-400">&quot;TypeScript&quot;</span>
                <span className="text-slate-300">]</span>,{'\n  '}
                <span className="text-indigo-300">mobile</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-slate-300">[</span>
                <span className="text-emerald-400">&quot;Flutter&quot;</span>
                <span className="text-slate-400">,</span>{' '}
                <span className="text-emerald-400">&quot;Firebase&quot;</span>
                <span className="text-slate-300">]</span>,{'\n  '}
                <span className="text-indigo-300">architecture</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-emerald-400">&quot;Multi-Tenant SaaS&quot;</span>,
                {'\n  '}
                <span className="text-indigo-300">available</span>
                <span className="text-slate-400">:</span>{' '}
                <span className="text-orange-400">true</span>
                {'\n'}
                <span className="text-slate-300">{'}'}</span>;
                <span className="terminal-cursor ms-1 inline-block h-3.5 w-1.5 align-middle bg-primary" />
              </code>
            </pre>

            {/* Live Simulated Terminal Output */}
            {visibleLines > 0 && (
              <div className="border-t border-white/10 bg-black/45 px-5 py-3.5 font-mono text-[11px] leading-relaxed">
                {TERMINAL_STEPS.slice(0, visibleLines).map((line, idx) => {
                  const isSuccess = idx === TERMINAL_STEPS.length - 1;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-2 ${
                        isSuccess ? 'mt-1 font-semibold text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {isSuccess && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                      <span>{line}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live Engineering Impact Strip */}
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <SpotlightCard key={stat.label} className="p-4 sm:p-5">
            <p className="font-mono text-2xl font-extrabold text-primary sm:text-3xl">
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">
              {stat.label}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
