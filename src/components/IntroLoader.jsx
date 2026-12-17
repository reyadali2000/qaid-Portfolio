import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export default function IntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 750;
    let raf = 0;

    const frame = (now) => {
      const pct = Math.min(1, (now - start) / duration);
      setProgress(Math.round(pct * 100));
      if (pct < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 120);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#080808] px-6"
        >
          <div className="w-full max-w-xs space-y-5 text-center">
            <div className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-widest text-[#f5f5f5]">
              {PROFILE.brandPrefix}
              <span className="text-[#38bdf8]">/</span>
              {PROFILE.brandSuffix}
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#f5f5f5]/10">
              <div
                className="h-full bg-[#38bdf8] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-[family-name:var(--font-code)] text-[10px] tracking-[0.22em] text-[#8a8a8a] uppercase">
              <span>INITIALIZING EXPERIENCE</span>
              <span className="tabular-nums text-[#38bdf8]">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
