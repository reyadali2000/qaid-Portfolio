import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Magnetic from './Magnetic';

export default function HeroSection({ t }) {
  const [termIdx, setTermIdx] = useState(0);
  const terms = t.hero.rotatingTerms || [];

  useEffect(() => {
    if (terms.length <= 1) return;
    const interval = setInterval(() => {
      setTermIdx((prev) => (prev + 1) % terms.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [terms.length]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      aria-label="Intro"
      className="relative z-10 flex min-h-screen flex-col justify-between px-6 pt-24 pb-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
            <span className="font-[family-name:var(--font-code)] text-xs font-medium tracking-[0.26em] text-[#8a8a8a] uppercase">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          {/* Staggered Kinetic Display Headline */}
          <h1 className="font-[family-name:var(--font-arabic)] text-[min(11vw,3.9rem)] leading-[1.18] font-bold text-[#f5f5f5] sm:text-[min(7.5vw,4.35rem)]">
            {[
              { text: t.hero.line1, muted: false, delay: 0.12 },
              { text: t.hero.line2, muted: false, delay: 0.2 },
              { text: t.hero.line3, muted: true, dot: true, delay: 0.28 },
            ].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: line.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${line.muted ? 'text-[#8a8a8a]' : ''}`}
                >
                  {line.text}
                  {line.dot && <span className="text-[#38bdf8]">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Rotating Specialty Pill */}
          {terms.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm"
            >
              <span className="font-[family-name:var(--font-code)] text-[#8a8a8a]">
                {t.hero.rotatingPrefix}
              </span>
              <div className="relative inline-flex h-7 items-center overflow-hidden rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/[0.07] px-3.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={terms[termIdx]}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="font-[family-name:var(--font-code)] text-xs font-semibold text-[#38bdf8]"
                  >
                    {terms[termIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Subheadline with vertical accent hairline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-4 border-s border-[#38bdf8]/55 ps-4 sm:ps-5"
          >
            <p className="max-w-lg text-base leading-relaxed text-[#f5f5f5]/85 sm:text-lg">
              {t.hero.subhead}
            </p>
          </motion.div>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-6 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3.5 text-sm font-semibold text-[#080808] shadow-[0_0_28px_-8px_rgba(56, 189, 248,0.55)] transition-transform duration-200 hover:scale-[1.04]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex cursor-pointer items-center rounded-full border border-[#f5f5f5]/20 bg-[#111111]/45 px-6 py-3.5 text-sm font-medium text-[#f5f5f5] backdrop-blur-sm transition-colors duration-200 hover:border-[#f5f5f5]/55 hover:bg-[#111111]/80"
              >
                {t.hero.ctaSecondary}
              </button>
            </Magnetic>
          </motion.div>

          {/* Meta Line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="mt-6 font-[family-name:var(--font-code)] text-[11px] tracking-[0.22em] text-[#8a8a8a] uppercase"
          >
            {t.hero.meta}
          </motion.p>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mx-auto flex w-full max-w-6xl justify-center pt-4"
      >
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('work');
          }}
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.28em] text-[#8a8a8a] uppercase transition-colors hover:text-[#38bdf8]"
        >
          <span>{t.hero.scroll}</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
