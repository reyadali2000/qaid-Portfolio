import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import Magnetic from './Magnetic';

export default function AboutSection({ t }) {
  const [expandedRoleIdx, setExpandedRoleIdx] = useState(0);

  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow & Display Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-[family-name:var(--font-code)] text-xs tracking-[0.26em] text-[#38bdf8] uppercase">
            {t.about.eyebrow}
          </p>

          <h2 className="h-display mt-3 text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-5xl md:text-6xl">
            <span className="block">{t.about.titleLine1}</span>
            <span className="block">
              {t.about.titleLine2}
              <span className="text-[#38bdf8]">.</span>
            </span>
          </h2>

          <p className="mt-10 font-[family-name:var(--font-code)] text-xs tracking-[0.22em] text-[#8a8a8a] uppercase">
            {t.about.tag}
          </p>

          <p className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-2xl leading-snug font-semibold text-[#f5f5f5] sm:text-3xl">
            {t.about.lead}
          </p>
        </motion.div>

        {/* 2-Column Editorial Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p className="max-w-md font-[family-name:var(--font-display)] text-xl leading-snug font-semibold text-[#f5f5f5]">
              {t.about.intro}
            </p>

            {/* Availability Pill + GitHub */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/[0.08] px-4 py-1.5 text-xs font-medium text-[#38bdf8]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#38bdf8]" />
                <span>{t.about.badge}</span>
              </div>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/70 px-4 py-1.5 text-xs font-medium text-[#f5f5f5] transition-colors hover:border-[#38bdf8]/55 hover:text-[#38bdf8]"
                >
                  <span>{PROFILE.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </a>
              </Magnetic>
            </div>

            {/* Education Line */}
            <p className="mt-5 text-sm text-[#8a8a8a]">
              <span className="font-medium text-[#f5f5f5]">{t.about.locationLabel}</span>{' '}
              {t.about.locationValue}
            </p>

            {/* 3-Column KPI Stats Box */}
            <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/50 backdrop-blur-sm">
              {t.about.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-5 sm:p-6 ${
                    idx < t.about.stats.length - 1 ? 'border-e border-[#f5f5f5]/10' : ''
                  }`}
                >
                  <div className="font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums text-[#f5f5f5] sm:text-4xl">
                    {stat.num}
                    <span className="text-[#38bdf8]">.</span>
                  </div>
                  <div className="mt-2 font-[family-name:var(--font-code)] text-[10px] leading-tight tracking-[0.18em] text-[#8a8a8a] uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="space-y-6 text-base leading-relaxed text-[#8a8a8a]"
          >
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>

            {/* Interactive Expandable Career Journey */}
            <div className="rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/50 p-5">
              <p className="mb-3 font-[family-name:var(--font-code)] text-[10px] tracking-[0.22em] text-[#38bdf8] uppercase">
                {t.about.experienceTitle}
              </p>
              <div className="space-y-2">
                {t.about.experiences.map((exp, idx) => {
                  const isOpen = expandedRoleIdx === idx;
                  return (
                    <div
                      key={exp.company}
                      className="rounded-xl border border-[#f5f5f5]/8 bg-[#080808]/55 transition-colors"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedRoleIdx(isOpen ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-start"
                      >
                        <div>
                          <span className="text-sm font-semibold text-[#f5f5f5]">{exp.role}</span>
                          <span className="text-xs text-[#8a8a8a]"> · {exp.company}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-[family-name:var(--font-code)] text-[11px] text-[#8a8a8a]">
                            {exp.period}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#8a8a8a] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#38bdf8]' : ''
                            }`}
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && exp.highlights && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden border-t border-[#f5f5f5]/8 px-4 py-3 space-y-1.5"
                          >
                            {exp.highlights.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#8a8a8a]"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2x2 Strength Bullet Grid */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-3 pt-1 sm:grid-cols-2">
              {t.about.strengths.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium text-[#f5f5f5]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p className="font-[family-name:var(--font-code)] text-[11px] text-[#8a8a8a]">
              {t.about.languagesLine}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
