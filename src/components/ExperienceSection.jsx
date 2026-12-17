import { Award, Briefcase, GraduationCap, Languages } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, UI_COPY } from '../data/portfolio';
import { SpotlightCard } from './LiveEffects';
import { usePortfolio } from './PortfolioContext';

export function ExperienceSection() {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].experience;

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="mb-12 max-w-2xl">
        <span className="mb-2 block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {copy.eyebrow}
        </span>
        <h2 className="mb-3 text-3xl font-bold text-primary sm:text-4xl">
          {copy.heading}
        </h2>
        <p className="text-sm text-muted-foreground sm:text-base">{copy.subtitle}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Work Experience Timeline */}
        <div className="space-y-5 lg:col-span-7">
          {EXPERIENCES.map((exp) => (
            <SpotlightCard key={exp.id} className="p-6">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary"
                    style={{ backgroundColor: 'var(--primary-soft)' }}
                  >
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {locale === 'ar' ? exp.roleAr : exp.role}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      {locale === 'ar' ? exp.companyAr : exp.company}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              <ul className="mb-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {(locale === 'ar' ? exp.bulletsAr : exp.bullets).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border/80 bg-muted/70 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Education, Certifications & Languages */}
        <div className="space-y-5 lg:col-span-5">
          {/* Education */}
          <SpotlightCard className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-primary"
                style={{ backgroundColor: 'var(--primary-soft)' }}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{copy.educationTitle}</h3>
            </div>
            <p className="mb-1 font-semibold text-foreground">{copy.degree}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span className="font-medium text-primary">{copy.university}</span>
              <span className="font-mono text-xs">{copy.eduPeriod}</span>
            </div>
          </SpotlightCard>

          {/* Certifications */}
          <SpotlightCard className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-primary"
                style={{ backgroundColor: 'var(--primary-soft)' }}
              >
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{copy.certsTitle}</h3>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={idx}
                  className="flex items-start justify-between gap-3 border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {locale === 'ar' ? cert.titleAr : cert.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {cert.provider}
                      {cert.period ? ` (${cert.period})` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Languages */}
          <SpotlightCard className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-primary"
                style={{ backgroundColor: 'var(--primary-soft)' }}
              >
                <Languages className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{copy.languagesTitle}</h3>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {copy.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-border/80 bg-muted/60 p-3 text-center"
                >
                  <p className="text-sm font-bold text-foreground">{lang.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{lang.level}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
