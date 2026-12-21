import { useEffect, useRef, useState } from 'react';
import { PROCESS_STAGES } from '../data/content';
import { asset } from '../lib/assets';
import { clamp, drive, range, scrollToTarget } from '../lib/scroll';

export function ProcessPath() {
  const stageRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let current = -1;
    const WINDOW: [number, number] = [0.05, 0.92];

    return drive(stage, (p) => {
      // Only drive pinned stage progression on desktop where the split is sticky
      if (window.innerWidth < 1024) return;

      const progress = range(p, WINDOW[0], WINDOW[1]);
      const active = clamp(
        Math.floor(progress * PROCESS_STAGES.length),
        0,
        PROCESS_STAGES.length - 1,
      );

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${Math.max(0.08, progress)})`;
      }

      if (active !== current) {
        current = active;
        setActiveIndex(active);
      }
    });
  }, []);

  const jumpToStage = (index: number) => {
    setActiveIndex(index);
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) return;

    const top = stage.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    const targetProgress = 0.08 + (index / PROCESS_STAGES.length) * 0.84 + 0.04;
    scrollToTarget(top + scrollable * targetProgress);
  };

  return (
    <section
      id="process"
      ref={stageRef}
      className="stage bg-[#F2EEE6] text-[#171614] border-y border-[#171614]/12 lg:h-[290svh]"
      aria-labelledby="process-heading"
    >
      {/* Desktop Sticky Editorial Split */}
      <div className="hidden lg:flex stage__pin items-center pt-[74px]">
        <div className="container-arch w-full grid grid-cols-12 gap-12 xl:gap-16 items-center">
          {/* Left Column: Heading + Interactive Vertical Rail Stepper */}
          <div className="col-span-5 flex flex-col justify-center">
            <p className="font-mono-hud text-[#9A7442] mb-3.5 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
              Organic Design &amp; Build Process
            </p>
            <h2 id="process-heading" className="display-section text-[#171614]">
              Four stages, from first <em className="font-editorial text-[#9A7442]">sketch</em> to
              handover.
            </h2>

            {/* Vertical Progress Rail + Steps */}
            <div className="relative mt-9 pl-7">
              {/* Hairline rail background + live bronze fill */}
              <div
                className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#171614]/12 overflow-hidden rounded-full"
                aria-hidden="true"
              >
                <div
                  ref={railFillRef}
                  className="w-full h-full bg-[#9A7442] origin-top"
                  style={{ transform: 'scaleY(0.1)' }}
                />
              </div>

              <ol className="space-y-2 list-none m-0 p-0">
                {PROCESS_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <li key={stage.number} className="border-b border-[#171614]/10 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => jumpToStage(idx)}
                        aria-expanded={isActive}
                        className="w-full text-left py-4 cursor-pointer group focus-visible:outline-[#9A7442]"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-3.5">
                            <span
                              className={`font-mono text-[0.78rem] tabular-nums transition-colors duration-200 ${
                                isActive
                                  ? 'text-[#9A7442] font-medium'
                                  : isPast
                                    ? 'text-[#171614]/70'
                                    : 'text-[#5C5851]/60'
                              }`}
                            >
                              {stage.number}
                            </span>
                            <h3
                              className={`text-[1.15rem] tracking-[-0.02em] transition-colors duration-200 ${
                                isActive
                                  ? 'text-[#171614] font-medium'
                                  : 'text-[#5C5851] font-normal group-hover:text-[#171614]'
                              }`}
                            >
                              {stage.title}
                            </h3>
                          </div>
                        </div>

                        {isActive && (
                          <div className="mt-3 pl-8 space-y-2.5" aria-live="polite">
                            <p className="text-[0.9rem] font-medium text-[#9A7442]">
                              {stage.subtitle}
                            </p>
                            <p className="text-[0.925rem] leading-[1.6] text-[#3F3C37]">
                              {stage.body}
                            </p>
                            <div className="pt-1.5">
                              <span className="inline-block font-mono-hud text-[#171614] bg-[#E7E1D5] px-2.5 py-1 rounded-[4px]">
                                {stage.metric}
                              </span>
                            </div>
                          </div>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right Column: Real Architectural Photography Gallery Frame */}
          <div className="col-span-7">
            <div className="relative aspect-[4/3] w-full max-h-[70svh] overflow-hidden rounded-[8px] bg-[#111210] border border-[#171614]/12">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={stage.number}
                    src={asset(stage.image)}
                    alt={stage.imageCaption}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                );
              })}

              {/* Subtle bottom gradient for clean caption legibility */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111210]/85 via-[#111210]/40 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Caption + Stage Counter */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-6 text-[#F4F0E8]">
                <div>
                  <div className="font-mono-hud text-[#C8A46E] mb-1">
                    {PROCESS_STAGES[activeIndex].code}
                  </div>
                  <p className="text-[0.875rem] text-[#F4F0E8]/90 leading-snug">
                    {PROCESS_STAGES[activeIndex].imageCaption}
                  </p>
                </div>
                <div className="font-mono-hud text-[#F4F0E8]/80 shrink-0">
                  {PROCESS_STAGES[activeIndex].number} / 04
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Editorial Sequence (No Cramped Pinning) */}
      <div className="lg:hidden py-20 container-arch">
        <div className="pb-10 border-b border-[#171614]/12">
          <p className="font-mono-hud text-[#9A7442] mb-4 flex items-center gap-3">
            <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
            Organic Design &amp; Build Process
          </p>
          <h2 className="display-section text-[#171614]">
            Four stages, from first <em className="font-editorial text-[#9A7442]">sketch</em> to
            handover.
          </h2>
        </div>

        <ol className="mt-10 space-y-12 list-none m-0 p-0">
          {PROCESS_STAGES.map((stage) => (
            <li
              key={stage.number}
              className="space-y-4 pb-10 border-b border-[#171614]/12 last:border-b-0 last:pb-0"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#E7E1D5]">
                <img
                  src={asset(stage.image)}
                  alt={stage.imageCaption}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3 left-3 font-mono-hud px-2.5 py-1 rounded-[4px] bg-[#111210]/80 text-[#F4F0E8]">
                  {stage.number} / 04
                </span>
              </div>

              <div className="space-y-2">
                <div className="font-mono-hud text-[#9A7442]">{stage.code}</div>
                <h3 className="text-[1.4rem] font-normal tracking-[-0.02em] text-[#171614]">
                  {stage.title}
                </h3>
                <p className="text-[0.95rem] font-medium text-[#9A7442]">{stage.subtitle}</p>
                <p className="text-[0.95rem] leading-[1.6] text-[#3F3C37]">{stage.body}</p>
                <div className="pt-2">
                  <span className="inline-block font-mono-hud text-[#171614] bg-[#E7E1D5] px-2.5 py-1 rounded-[4px]">
                    {stage.metric}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
