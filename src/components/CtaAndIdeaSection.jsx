import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function CtaAndIdeaSection({ t }) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Full-Bleed High-Contrast Neon Lime CTA Banner */}
      <section
        id="cta"
        className="bg-grid-accent relative z-20 overflow-hidden bg-[#38bdf8] px-6 py-24 text-[#080808] sm:px-10 sm:py-32 lg:px-16"
      >
        {/* Giant Watermark Diagonal Arrow */}
        <svg
          viewBox="0 0 200 200"
          aria-hidden="true"
          className="pointer-events-none absolute right-2 -bottom-8 h-64 w-64 text-[#080808]/[0.08] sm:right-10 sm:h-80 sm:w-80 rtl:right-auto rtl:left-4 rtl:-scale-x-100"
        >
          <path
            d="M35 165 L160 40 M70 40 L160 40 L160 130"
            fill="none"
            stroke="currentColor"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative mx-auto max-w-6xl">
          <div className="flex items-center gap-2.5 font-[family-name:var(--font-code)] text-xs font-semibold tracking-[0.22em] text-[#080808]/80 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#080808]" />
            <span>{t.cta.eyebrow}</span>
          </div>

          <h2 className="h-display mt-6 text-5xl font-bold tracking-tight text-[#080808] uppercase sm:text-7xl lg:text-8xl">
            <span className="block">{t.cta.line1}</span>
            <span className="block">
              {t.cta.line2}
              <span className="text-[#0369a1]">.</span>
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-base leading-relaxed font-medium text-[#080808]/80 sm:text-lg">
            {t.cta.subtitle}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#080808] px-7 py-4 text-sm font-semibold text-[#f5f5f5] shadow-xl transition-transform duration-200 hover:scale-[1.04]"
            >
              <span>{t.cta.button}</span>
              <ArrowUpRight className="h-4 w-4 text-[#38bdf8] rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </section>

      {/* Scroll-Reveal Interstitial: Have an idea? */}
      <section className="bg-grid-dark relative z-20 flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 py-28">
        {/* Soft Radial Lime Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#38bdf8]/[0.08] blur-[110px]"
        />

        <div className="relative flex flex-col items-center text-center" dir="ltr">
          <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#f5f5f5] sm:text-6xl">
            {t.idea.white}
          </p>

          <div className="relative mt-1 inline-flex items-end">
            <span className="idea-glow font-[family-name:var(--font-display)] text-6xl leading-none font-bold tracking-tight text-[#38bdf8] sm:text-8xl">
              {t.idea.accent}
            </span>

            {/* Glowing underline + squiggly SVG wire + lightbulb */}
            <svg
              viewBox="0 0 360 150"
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-6 h-36 w-[132%] overflow-visible sm:-right-20 sm:-bottom-7 sm:h-44"
            >
              <defs>
                <filter id="limeGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Horizontal glowing underline + curved wire to bulb */}
              <path
                d="M 10 132 L 260 132 C 292 132 292 110 278 96 C 266 84 282 70 296 58"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#limeGlow)"
              />
              {/* Lightbulb */}
              <g transform="translate(274, 6)">
                <path
                  d="M22 4 C11 4 4 12 4 22 C4 29 9 34 13 38 C15 40 15 43 15 46 L29 46 C29 43 29 40 31 38 C35 34 40 29 40 22 C40 12 33 4 22 4 Z"
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  filter="url(#limeGlow)"
                />
                <circle cx="22" cy="21" r="7" fill="#e0f2fe" opacity="0.9" />
                <rect x="16" y="47" width="12" height="3" rx="1.5" fill="#9fb4d8" />
                <rect x="17" y="51" width="10" height="3" rx="1.5" fill="#8a8a8a" />
              </g>
            </svg>
          </div>
        </div>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToContact();
          }}
          aria-label="Scroll to contact"
          className="mt-20 inline-flex flex-col items-center gap-1 text-[#8a8a8a] transition-colors hover:text-[#38bdf8]"
        >
          <span className="h-7 w-px bg-current opacity-40" />
          <ArrowDown className="h-4 w-4" />
        </a>
      </section>
    </>
  );
}
