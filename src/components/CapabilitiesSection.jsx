import { useState } from 'react';
import { motion } from 'motion/react';
import { CORE_TOOLS } from '../data/portfolio';

function ToolGlyph({ id, highlighted }) {
  const cls = `h-4 w-4 transition-colors ${highlighted ? 'text-[#38bdf8]' : 'text-[#8a8a8a]'}`;
  const txtCls = `font-[family-name:var(--font-code)] font-bold transition-colors ${
    highlighted ? 'text-[#38bdf8]' : 'text-[#8a8a8a]'
  }`;
  switch (id) {
    case 'csharp':
      return <span className={`text-[10px] ${txtCls}`}>C#</span>;
    case 'dotnet':
      return <span className={`text-[9px] ${txtCls}`}>.NET</span>;
    case 'nextjs':
      return <span className={`text-xs ${txtCls}`}>N</span>;
    case 'typescript':
      return <span className={`text-[10px] ${txtCls}`}>TS</span>;
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
          <path d="M14.3 2L4 12.3l3.2 3.2L20.7 2H14.3zm0 9.4l-5.5 5.5 5.5 5.1h6.4l-5.5-5.1 5.5-5.5h-6.4z" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls}>
          <polygon points="4 8 11 4 20 13 13 20 4 11" />
          <path d="M11 4v16" />
        </svg>
      );
    case 'sqlserver':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'restapi':
      return <span className={`text-[9px] ${txtCls}`}>API</span>;
    case 'swagger':
      return <span className={`text-[10px] ${txtCls}`}>{'{ }'}</span>;
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h5.3a4.5 4.5 0 0 1 4.5 4.5V6.8" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
        </svg>
      );
    case 'iis':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case 'vmware':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls}>
          <rect x="3" y="3" width="10" height="10" rx="2" />
          <rect x="11" y="11" width="10" height="10" rx="2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function CapabilitiesSection({ t }) {
  const [activeLayer, setActiveLayer] = useState('backend');

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-[family-name:var(--font-code)] text-xs tracking-[0.26em] text-[#38bdf8] uppercase">
              {t.capabilities.eyebrow}
            </p>
            <h2 className="h-display mt-3 max-w-md text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-5xl md:text-6xl">
              {t.capabilities.title}
            </h2>
          </div>

          <div className="relative max-w-xs">
            <svg viewBox="0 0 180 42" aria-hidden="true" className="mb-2 h-8 w-40 opacity-45">
              <polyline
                points="6,34 44,12 88,26 126,8 172,22"
                fill="none"
                stroke="rgba(245,245,245,0.28)"
                strokeWidth="1"
              />
              <circle cx="44" cy="12" r="2" fill="#f5f5f5" opacity="0.45" />
              <circle cx="126" cy="8" r="2.8" fill="#38bdf8" />
            </svg>
            <div className="border-s border-[#38bdf8]/55 ps-4">
              <p className="text-sm leading-relaxed text-[#8a8a8a]">
                {t.capabilities.note}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 border-t border-[#f5f5f5]/10" />

        {/* Interactive 3x2 Architecture Layer Grid */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/45 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {t.capabilities.layers.map((item, idx) => {
              const isTopRow = idx < 3;
              const isRightEdge = (idx + 1) % 3 === 0;
              const isSelected = activeLayer === item.id;
              return (
                <button
                  key={item.num}
                  type="button"
                  onMouseEnter={() => setActiveLayer(item.id)}
                  onClick={() => setActiveLayer(item.id)}
                  className={`group flex cursor-pointer flex-col justify-between p-7 text-start transition-all duration-300 sm:p-8 ${
                    isSelected
                      ? 'bg-[#38bdf8]/[0.06]'
                      : 'hover:bg-[#f5f5f5]/[0.025]'
                  } ${isTopRow ? 'md:border-b md:border-[#f5f5f5]/10' : ''} ${
                    !isRightEdge ? 'md:border-e md:border-[#f5f5f5]/10' : ''
                  } border-b border-[#f5f5f5]/10 last:border-b-0 md:border-b-0`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-[family-name:var(--font-display)] text-sm font-medium tracking-[0.2em] transition-colors ${
                          isSelected
                            ? 'text-[#38bdf8]'
                            : 'text-[#8a8a8a] group-hover:text-[#38bdf8]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-all ${
                          isSelected ? 'scale-110 bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]' : 'bg-[#f5f5f5]/15'
                        }`}
                      />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#f5f5f5]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#8a8a8a]">
                      {item.desc}
                    </p>
                  </div>

                  {/* Real Projects Using This Layer */}
                  <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#f5f5f5]/8">
                    <span className="font-[family-name:var(--font-code)] text-[10px] text-[#8a8a8a]">
                      {t.capabilities.usedInLabel}
                    </span>
                    {item.projects.map((proj) => (
                      <span
                        key={proj}
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                          isSelected
                            ? 'bg-[#38bdf8]/15 text-[#38bdf8]'
                            : 'bg-white/5 text-[#f5f5f5]/75'
                        }`}
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stack Map */}
        <div className="mt-14 border-t border-[#f5f5f5]/10 pt-10">
          <p className="font-[family-name:var(--font-code)] text-xs tracking-[0.26em] text-[#8a8a8a] uppercase">
            {t.capabilities.toolsLabel}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {CORE_TOOLS.map((tool) => {
              const highlighted = activeLayer === 'all' || activeLayer === tool.layer;
              return (
                <div
                  key={tool.id}
                  onMouseEnter={() => setActiveLayer(tool.layer)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-300 ${
                    highlighted
                      ? 'border-[#38bdf8]/45 bg-[#38bdf8]/[0.06] text-[#f5f5f5] shadow-[0_0_20px_-8px_rgba(56, 189, 248,0.35)]'
                      : 'border-[#f5f5f5]/8 bg-[#111111]/40 text-[#8a8a8a] opacity-50'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      highlighted
                        ? 'border-[#38bdf8]/55 bg-[#080808]'
                        : 'border-[#f5f5f5]/10 bg-[#080808]/60'
                    }`}
                  >
                    <ToolGlyph id={tool.id} highlighted={highlighted} />
                  </span>
                  <span className="font-medium">{tool.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
