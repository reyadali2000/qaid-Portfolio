import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryModal({ project, initialIndex = 0, lang, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const images = project.gallery || [];

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex, project]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [images.length, onClose]);

  if (!images.length) return null;

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {project.title[lang]}
            </h3>
            <p className="text-xs text-muted-foreground">
              {project.category[lang]} · {index + 1} / {images.length}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close gallery"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-hidden bg-background/95 p-4 sm:min-h-[460px]">
          <img
            src={images[index]}
            alt={`${project.title[lang]} screenshot ${index + 1}`}
            className="max-h-[62vh] w-auto max-w-full rounded-xl border border-border object-contain shadow-xl"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={prev}
                className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-card/90 text-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={next}
                className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-card/90 text-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Strip */}
        <div className="flex gap-2.5 overflow-x-auto border-t border-border bg-card px-5 py-3">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(idx)}
              className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                idx === index
                  ? 'border-primary ring-2 ring-primary/40'
                  : 'border-border opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt={`Thumbnail ${idx + 1}`}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
