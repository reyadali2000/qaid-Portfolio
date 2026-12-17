import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import ProjectMockup from './ProjectMockup';
import GalleryModal from './GalleryModal';

export default function CaseStudyView({
  project,
  lang,
  t,
  onBack,
  onPrevProject,
  onNextProject,
}) {
  const [galleryIdx, setGalleryIdx] = useState(null);
  const cs = project.caseStudy;
  const labels = t.caseStudyModal;

  return (
    <motion.main
      key={project.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 min-h-screen px-6 pt-28 pb-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl space-y-20">
        {/* Top Back Pill */}
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/75 px-4 py-2 text-xs font-medium text-[#f5f5f5] backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:text-[#38bdf8]"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{labels.back}</span>
          </button>
        </div>

        {/* 01 / OVERVIEW */}
        <section className="space-y-8 border-b border-[#f5f5f5]/10 pb-14">
          <p className="font-[family-name:var(--font-code)] text-xs tracking-[0.25em] text-[#38bdf8] uppercase">
            {labels.sections.overview}
          </p>
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h1 className="h-display text-4xl font-bold text-[#f5f5f5] sm:text-6xl">
                {project.title[lang]}
                <span className="text-[#38bdf8]">.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#8a8a8a] sm:text-lg">
                {project.summary[lang]}
              </p>
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-semibold text-[#080808] transition-transform hover:scale-[1.04]"
              >
                <span>{labels.livePreview}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </a>
            </div>
            <button
              type="button"
              data-cursor="view"
              data-cursor-label="ZOOM"
              onClick={() => setGalleryIdx(0)}
              className="h-56 w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#f5f5f5]/15 shadow-2xl transition-colors hover:border-[#38bdf8]/60"
            >
              <ProjectMockup
                image={project.previews[0].image}
                label={project.previews[0].label[lang]}
              />
            </button>
          </div>
        </section>

        {/* 02 / CHALLENGE */}
        <section className="grid gap-6 border-b border-[#f5f5f5]/10 pb-14 md:grid-cols-[220px_1fr]">
          <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
            {labels.sections.challenge}
          </h2>
          <p className="text-lg leading-relaxed text-[#f5f5f5]/90">{cs.challenge[lang]}</p>
        </section>

        {/* 03 / WORKFLOW */}
        <section className="space-y-6 border-b border-[#f5f5f5]/10 pb-14">
          <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
            {labels.sections.idea}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cs.ideaSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/60 p-5"
              >
                <div className="font-[family-name:var(--font-code)] text-xs text-[#38bdf8]">
                  {step.num}
                </div>
                <div className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5f5f5]">
                  {step[lang]}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / ARCHITECTURE BY ROLE */}
        <section className="space-y-6 border-b border-[#f5f5f5]/10 pb-14">
          <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
            {labels.sections.experience}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {cs.experiences.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/60 p-6"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f5f5f5]">
                    {exp.role[lang]}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#8a8a8a]">{exp.desc[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 / KEY FEATURES */}
        <section className="space-y-6 border-b border-[#f5f5f5]/10 pb-14">
          <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
            {labels.sections.features}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cs.features.map((feat) => (
              <div
                key={feat.num}
                className="rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/60 p-5"
              >
                <div className="font-[family-name:var(--font-code)] text-xs text-[#38bdf8]">
                  {feat.num}
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#f5f5f5]">
                  {feat.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-[#8a8a8a]">{feat.desc[lang]}</p>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <p className="mb-3 font-[family-name:var(--font-code)] text-[11px] tracking-[0.2em] text-[#8a8a8a] uppercase">
              {labels.alsoIncluded}
            </p>
            <div className="flex flex-wrap gap-2">
              {cs.alsoIncluded[lang].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#f5f5f5]/10 bg-[#111111]/70 px-3.5 py-1.5 text-xs text-[#f5f5f5]/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / ENGINEERING FOCUS & 07 / TECH STACK */}
        <section className="grid gap-10 border-b border-[#f5f5f5]/10 pb-14 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
              {labels.sections.design}
            </h2>
            <div className="flex flex-wrap gap-2">
              {cs.designPills[lang].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-4 py-1.5 text-xs font-medium text-[#38bdf8]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
              {labels.sections.build}
            </h2>
            <div className="space-y-2.5">
              {cs.stack.map((row) => (
                <div
                  key={row.area.en}
                  className="flex items-center justify-between rounded-xl border border-[#f5f5f5]/10 bg-[#111111]/60 px-4 py-2.5 text-xs"
                >
                  <span className="font-semibold text-[#f5f5f5]">{row.area[lang]}</span>
                  <span className="text-[#8a8a8a]">{row.items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 / OUTCOME */}
        <section className="grid gap-6 border-b border-[#f5f5f5]/10 pb-14 md:grid-cols-[220px_1fr]">
          <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#38bdf8] uppercase">
            {labels.sections.outcome}
          </h2>
          <p className="text-lg leading-relaxed text-[#f5f5f5]">{cs.outcome[lang]}</p>
        </section>

        {/* 09 / SYSTEM SCREENSHOTS */}
        {project.gallery?.length > 0 && (
          <section className="space-y-6 border-b border-[#f5f5f5]/10 pb-14">
            <h2 className="font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
              {labels.sections.gallery}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.gallery.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  data-cursor="view"
                  data-cursor-label="ZOOM"
                  onClick={() => setGalleryIdx(idx)}
                  className="group relative h-52 cursor-zoom-in overflow-hidden rounded-2xl border border-[#f5f5f5]/12 bg-[#111111] transition-colors hover:border-[#38bdf8]/60"
                >
                  <img
                    src={src}
                    alt={`${project.title[lang]} screen ${idx + 1}`}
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
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/70 px-5 py-3 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{labels.prevProject}</span>
          </button>

          <button
            type="button"
            onClick={onNextProject}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#38bdf8] px-6 py-3 text-xs font-semibold text-[#080808] transition-transform hover:scale-[1.04]"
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
          lang={lang}
          onClose={() => setGalleryIdx(null)}
        />
      )}
    </motion.main>
  );
}
