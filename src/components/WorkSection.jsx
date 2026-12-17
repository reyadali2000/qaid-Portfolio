import { useRef, useState } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolio';
import ProjectMockup from './ProjectMockup';
import GalleryModal from './GalleryModal';

function FolderCard({
  project,
  index,
  isOpen,
  onToggle,
  lang,
  onOpenCaseStudy,
  onOpenGallery,
  caseStudyLabel,
  galleryLabel,
  cursorLabel,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const count = project.previews.length;

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const getCardStyle = (idx) => {
    const mid = (count - 1) / 2;
    const offset = idx - mid;

    if (!isOpen) {
      return {
        transform: `translateX(${offset * 10}px) translateY(${Math.abs(offset) * 5}px) rotate(${offset * 3}deg) scale(${0.95 - Math.abs(offset) * 0.03})`,
        zIndex: 10 + idx,
      };
    }

    return {
      transform: `translateX(${offset * 50}px) translateY(${-86 - (1 - Math.abs(offset)) * 18}px) rotate(${offset * 9}deg) scale(1.03)`,
      zIndex: 20 + idx,
    };
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="flex flex-col items-start"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 90ms ease-out',
        }}
        className="relative mt-10 w-full"
      >
        {/* Stacked Preview Cards */}
        <div
          className={`absolute inset-x-4 top-5 bottom-16 flex items-center justify-center ${
            isOpen ? 'z-20' : 'pointer-events-none z-10'
          }`}
        >
          {project.previews.map((preview, idx) => (
            <button
              key={preview.id}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              data-cursor={isOpen ? 'view' : undefined}
              data-cursor-label={cursorLabel}
              aria-label={`${project.title[lang]} — ${preview.label[lang]}`}
              onClick={() => {
                if (isOpen) {
                  const galleryIdx = project.gallery?.indexOf(preview.image) ?? 0;
                  onOpenGallery(project, Math.max(0, galleryIdx));
                }
              }}
              style={getCardStyle(idx)}
              className={`gf-card-item group/preview absolute h-40 w-[86%] overflow-hidden rounded-xl border border-white/15 shadow-[0_14px_32px_rgba(0,0,0,0.65)] ${
                isOpen ? 'cursor-zoom-in hover:border-[#38bdf8]/80' : 'pointer-events-none'
              }`}
            >
              <div className="h-full w-full transition-transform duration-500 group-hover/preview:scale-105">
                <ProjectMockup image={preview.image} label={preview.label[lang]} />
              </div>
            </button>
          ))}
        </div>

        {/* Folder Toggle Button */}
        <button
          type="button"
          aria-expanded={isOpen}
          data-cursor="view"
          data-cursor-label={isOpen ? 'CLOSE' : cursorLabel}
          onClick={onToggle}
          className="group relative h-64 w-full cursor-pointer text-start focus:outline-none sm:h-[268px]"
        >
          <svg
            viewBox="0 0 380 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M 18 32 L 138 32 C 154 32 162 8 180 8 L 360 8 C 371 8 378 15 378 26 L 378 240 C 378 251 371 258 360 258 L 20 258 C 9 258 2 251 2 240 L 2 50 C 2 39 9 32 18 32 Z"
              fill="rgba(22, 22, 25, 0.88)"
              stroke={isOpen ? 'rgba(56, 189, 248, 0.65)' : 'rgba(245, 245, 245, 0.14)'}
              strokeWidth="1.25"
            />
          </svg>

          {/* Front Frosted Glass Flap with Pointer Spotlight */}
          <div
            className={`gf-flap absolute right-0 bottom-0 left-0 z-30 flex h-[58%] flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 ${
              isOpen
                ? 'border-[#38bdf8]/70 shadow-[0_0_32px_-8px_rgba(56, 189, 248,0.45)]'
                : 'border-[#f5f5f5]/15 group-hover:border-[#f5f5f5]/35'
            }`}
          >
            {/* Dynamic cursor spotlight inside flap */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(56, 189, 248,0.12), transparent 70%)`,
              }}
            />

            <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            <div className="relative flex items-center justify-between gap-2">
              <span className="font-[family-name:var(--font-code)] text-[10px] tracking-[0.18em] text-[#8a8a8a]">
                0{index + 1} · {project.year}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition-all ${
                  isOpen
                    ? 'border-[#38bdf8] bg-[#38bdf8] text-[#080808]'
                    : 'border-[#f5f5f5]/15 text-[#8a8a8a] group-hover:border-[#f5f5f5]/40 group-hover:text-[#f5f5f5]'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </div>

            <div className="relative">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#f5f5f5] sm:text-2xl">
                {project.title[lang]}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#8a8a8a]">
                {project.category[lang]}
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Tech Tags */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {project.tech?.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[#f5f5f5]/10 bg-[#111111]/60 px-2 py-0.5 font-[family-name:var(--font-code)] text-[10px] text-[#8a8a8a]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action Pills Row */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        {project.hasCaseStudy && (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38bdf8]/45 bg-[#111111]/70 px-4 py-2 text-xs font-medium text-[#38bdf8] transition-all hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#080808]"
          >
            <span>{caseStudyLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </button>
        )}

        {project.gallery?.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenGallery(project, 0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/70 px-3.5 py-2 text-xs font-medium text-[#f5f5f5]/85 transition-colors hover:border-[#38bdf8]/55 hover:text-[#38bdf8]"
          >
            <Images className="h-3.5 w-3.5" />
            <span>
              {galleryLabel} ({project.gallery.length})
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function WorkSection({ lang, t, onOpenCaseStudy }) {
  const [openId, setOpenId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [galleryState, setGalleryState] = useState(null);

  const visibleProjects = PROJECTS.filter((p) =>
    activeFilter === 'all' ? true : p.filterKeys?.includes(activeFilter)
  );

  const toggleFolder = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      className="relative z-10 scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-[family-name:var(--font-code)] text-xs tracking-[0.26em] text-[#38bdf8] uppercase">
              {t.work.eyebrow}
            </p>
            <h2 className="h-display mt-3 max-w-md text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-5xl md:text-6xl">
              {t.work.title}
            </h2>
          </div>

          <div className="max-w-xs border-s border-[#38bdf8]/55 ps-4">
            <p className="text-sm leading-relaxed text-[#8a8a8a]">{t.work.note}</p>
          </div>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {t.work.filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setOpenId(null);
                }}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-[#080808]'
                    : 'border border-[#f5f5f5]/12 bg-[#111111]/60 text-[#8a8a8a] hover:border-[#f5f5f5]/35 hover:text-[#f5f5f5]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#38bdf8]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Folder Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <FolderCard
                key={project.id}
                index={idx}
                project={project}
                lang={lang}
                isOpen={openId === project.id}
                onToggle={() => toggleFolder(project.id)}
                onOpenCaseStudy={onOpenCaseStudy}
                onOpenGallery={(proj, i) => setGalleryState({ project: proj, index: i })}
                caseStudyLabel={t.work.caseStudyCta}
                galleryLabel={t.work.galleryCta}
                cursorLabel={t.work.cursorView}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {galleryState && (
        <GalleryModal
          project={galleryState.project}
          initialIndex={galleryState.index}
          lang={lang}
          onClose={() => setGalleryState(null)}
        />
      )}
    </section>
  );
}
