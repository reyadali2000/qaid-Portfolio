import { useRef, useState } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, UI_COPY } from '../data/portfolio';
import { usePortfolio } from './PortfolioContext';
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
              aria-label={`${project.title[lang]} — ${preview.label[lang]}`}
              onClick={() => {
                if (isOpen) {
                  const galleryIdx = project.gallery?.indexOf(preview.image) ?? 0;
                  onOpenGallery(project, Math.max(0, galleryIdx));
                }
              }}
              style={getCardStyle(idx)}
              className={`gf-card-item group/preview absolute h-40 w-[86%] overflow-hidden rounded-xl border border-border shadow-[0_14px_32px_rgba(0,0,0,0.45)] ${
                isOpen ? 'cursor-zoom-in hover:border-primary' : 'pointer-events-none'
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
              style={{
                fill: 'var(--folder-back)',
                stroke: isOpen ? 'var(--primary)' : 'var(--border)',
              }}
              strokeWidth="1.25"
            />
          </svg>

          {/* Front Frosted Glass Flap */}
          <div
            className={`gf-flap absolute right-0 bottom-0 left-0 z-30 flex h-[58%] flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 ${
              isOpen
                ? 'border-primary shadow-[0_0_28px_-8px_var(--primary-glow)]'
                : 'border-border group-hover:border-primary/50'
            }`}
          >
            {/* Dynamic cursor spotlight inside flap */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, var(--primary-soft), transparent 70%)`,
              }}
            />

            <div className="relative flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                0{index + 1} · {project.year}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition-all ${
                  isOpen
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground group-hover:border-primary group-hover:text-primary'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </div>

            <div className="relative">
              <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {project.title[lang]}
              </h3>
              <p className="mt-1 text-xs font-medium text-muted-foreground">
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
            className="rounded-md border border-border bg-card/75 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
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
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/45 bg-card/80 px-4 py-2 text-xs font-semibold text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{caseStudyLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </button>
        )}

        {project.gallery?.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenGallery(project, 0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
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

export function WorkSection({ onOpenCaseStudy }) {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].work;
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
      id="projects"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="mb-2 block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl font-bold text-primary sm:text-4xl">
            {copy.title}
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.note}
        </p>
      </div>

      {/* Interactive Category Filter Tabs */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {copy.filters.map((filter) => {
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
                  ? 'text-primary-foreground'
                  : 'border border-border bg-card/75 text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Folder Grid (Preserved 3x2 Real-Screenshots Exhibition) */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <FolderCard
              key={project.id}
              index={idx}
              project={project}
              lang={locale}
              isOpen={openId === project.id}
              onToggle={() => toggleFolder(project.id)}
              onOpenCaseStudy={onOpenCaseStudy}
              onOpenGallery={(proj, i) => setGalleryState({ project: proj, index: i })}
              caseStudyLabel={copy.caseStudyCta}
              galleryLabel={copy.galleryCta}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {galleryState && (
        <GalleryModal
          project={galleryState.project}
          initialIndex={galleryState.index}
          lang={locale}
          onClose={() => setGalleryState(null)}
        />
      )}
    </section>
  );
}
