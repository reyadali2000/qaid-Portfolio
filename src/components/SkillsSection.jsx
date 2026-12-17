import { SKILL_ROWS, UI_COPY } from '../data/portfolio';
import { usePortfolio } from './PortfolioContext';
import { TechIcon } from './TechIcons';

export function SkillsSection() {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].skills;

  return (
    <section id="skills" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto mb-10 max-w-6xl px-4 text-center sm:px-6">
        <h2 className="mb-3 text-3xl font-bold text-primary sm:text-4xl">
          {copy.heading}
        </h2>
        <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      {/* 3-Row Infinite Marquee */}
      <div className="space-y-4 overflow-hidden">
        {SKILL_ROWS.map((row, rowIndex) => {
          const isReverse = rowIndex === 1;
          const items = [...row, ...row];
          return (
            <div
              key={rowIndex}
              className="marquee-container relative overflow-hidden py-1"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div className={isReverse ? 'marquee-track-reverse' : 'marquee-track'}>
                {items.map((skill, idx) => (
                  <div
                    key={`${skill.id}-${idx}`}
                    className="mx-2 flex min-w-[146px] items-center gap-3 rounded-2xl border border-border bg-card/80 px-4 py-3 backdrop-blur-sm transition-colors hover:border-primary/60"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70"
                      style={{ backgroundColor: 'var(--muted)' }}
                    >
                      <TechIcon id={skill.id} accent={skill.accent} className="h-6 w-6" />
                    </div>
                    <span className="whitespace-nowrap text-xs font-semibold text-foreground sm:text-sm">
                      {locale === 'ar' ? skill.nameAr : skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
