import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { UI_COPY } from '../data/portfolio';
import { usePortfolio } from './PortfolioContext';
import ProjectMockup from './ProjectMockup';
import GalleryModal from './GalleryModal';

export default function CaseStudyView({
  project,
  onBack,
  onPrevProject,
  onNextProject,
}) {
  const { locale } = usePortfolio();
  const [galleryIdx, setGalleryIdx] = useState(null);
  const cs = project.caseStudy;
  const labels = UI_COPY[locale].caseStudyModal;

  return (
    <motion.main
      key={project.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-screen px-4 pt-10 pb-24 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-16">
        {/* Top Back Pill */}
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{labels.back}</span>
          </button>
        </div>

        {/* 01 / OVERVIEW */}
        <section className="space-y-8 border-b border-border pb-12">
          <p className="font-mono text-xs tracking-[0.22em] text-primary uppercase">
            {labels.sections.overview}
          </p>
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
                {project.title[locale]}
                <span className="text-primary">.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.summary[locale]}
              </p>
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>{labels.livePreview}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setGalleryIdx(0)}
              className="h-56 w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border shadow-xl transition-colors hover:border-primary"
            >
              <ProjectMockup
                image={project.previews[0].image}
                label={project.previews[0].label[locale]}
              />
            </button>
          </div>
        </section>

        {/* 02 / CHALLENGE */}
        <section className="grid gap-6 border-b border-border pb-12 md:grid-cols-[220px_1fr]">
          <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {labels.sections.challenge}
          </h2>
          <p className="text-lg leading-relaxed text-foreground">{cs.challenge[locale]}</p>
        </section>

        {/* 03 / WORKFLOW */}
        <section className="space-y-6 border-b border-border pb-12">
          <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {labels.sections.idea}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cs.ideaSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-border bg-card/80 p-5"
              >
                <div className="font-mono text-xs font-bold text-primary">
                  {step.num}
                </div>
                <div className="mt-2 text-lg font-semibold text-foreground">
                  {step[locale]}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / ARCHITECTURE BY ROLE */}
        <section className="space-y-6 border-b border-border pb-12">
          <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {labels.sections.experience}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {cs.experiences.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-card/80 p-6"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <h3 className="text-lg font-bold text-foreground">
                    {exp.role[locale]}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 / KEY FEATURES */}
        <section className="space-y-6 border-b border-border pb-12">
          <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {labels.sections.features}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cs.features.map((feat) => (
              <div
                key={feat.num}
                className="rounded-2xl border border-border bg-card/80 p-5"
              >
                <div className="font-mono text-xs font-bold text-primary">
                  {feat.num}
                </div>
                <h3 className="mt-2 text-base font-bold text-foreground">
                  {feat.title[locale]}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{feat.desc[locale]}</p>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              {labels.alsoIncluded}
            </p>
            <div className="flex flex-wrap gap-2">
              {cs.alsoIncluded[locale].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted px-3.5 py-1.5 text-xs text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / ENGINEERING FOCUS & 07 / TECH STACK */}
        <section className="grid gap-10 border-b border-border pb-12 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {labels.sections.design}
            </h2>
            <div className="flex flex-wrap gap-2">
              {cs.designPills[locale].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-primary/40 px-4 py-1.5 text-xs font-semibold text-primary"
                  style={{ backgroundColor: 'var(--primary-soft)' }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {labels.sections.build}
            </h2>
            <div className="space-y-2.5">
              {cs.stack.map((row) => (
                <div
                  key={row.area.en}
                  className="flex items-center justify-between rounded-xl border border-border bg-card/80 px-4 py-2.5 text-xs"
                >
                  <span className="font-semibold text-foreground">{row.area[locale]}</span>
                  <span className="text-muted-foreground">{row.items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 / OUTCOME */}
        <section className="grid gap-6 border-b border-border pb-12 md:grid-cols-[220px_1fr]">
          <h2 className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
            {labels.sections.outcome}
          </h2>
          <p className="text-lg leading-relaxed text-foreground">{cs.outcome[locale]}</p>
        </section>

        {/* 09 / SYSTEM SCREENSHOTS */}
        {project.gallery?.length > 0 && (
          <section className="space-y-6 border-b border-border pb-12">
            <h2 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {labels.sections.gallery}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.gallery.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  className="group relative h-52 cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary"
                >
                  <img
                    src={src}
                    alt={`${project.title[locale]} screen ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Next / Previous Project Navigation */}
        <section className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onPrevProject}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-5 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{labels.prevProject}</span>
          </button>

          <button
            type="button"
            onClick={onNextProject}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>{labels.nextProject}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </section>
      </div>

      {galleryIdx !== null && (
        <GalleryModal
          project={project}
          initialIndex={galleryIdx}
          lang={locale}
          onClose={() => setGalleryIdx(null)}
        />
      )}
    </motion.main>
  );
}
