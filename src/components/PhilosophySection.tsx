import { ArrowRight } from 'lucide-react';
import { PHILOSOPHY } from '../data/content';

interface PhilosophySectionProps {
  onOpenServices: () => void;
}

export function PhilosophySection({ onOpenServices }: PhilosophySectionProps) {
  return (
    <section
      id="practice"
      className="relative bg-[#F2EEE6] text-[#171614] py-24 md:py-36 border-b border-[#171614]/10"
      aria-labelledby="practice-heading"
    >
      <div className="container-arch">
        {/* Top Eyebrow + Display Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-16 md:pb-24 border-b border-[#171614]/12">
          <div className="lg:col-span-7" data-reveal>
            <p className="font-mono-hud text-[#9A7442] mb-5 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
              {PHILOSOPHY.eyebrow}
            </p>
            <h2 id="practice-heading" className="display-section text-[#171614]">
              {PHILOSOPHY.headlineLead}{' '}
              <em className="font-editorial text-[#9A7442]">{PHILOSOPHY.headlineAccent}</em>{' '}
              {PHILOSOPHY.headlineTail}
            </h2>
          </div>

          <div className="lg:col-span-5" data-reveal style={{ ['--i' as string]: 1 }}>
            <blockquote className="border-l border-[#9A7442] pl-6">
              <p className="text-[1.125rem] md:text-[1.25rem] leading-[1.45] text-[#171614] font-normal">
                “{PHILOSOPHY.quote}”
              </p>
              <footer className="mt-4 font-mono-hud text-[#5C5851]">
                {PHILOSOPHY.quoteAuthor}
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Two-column Editorial Story + Architectural Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-14 md:pt-20">
          <div className="lg:col-span-5 space-y-6 max-w-[54ch]" data-reveal>
            {PHILOSOPHY.body.map((paragraph, i) => (
              <p key={i} className="text-[1.03rem] leading-[1.65] text-[#3F3C37]">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#171614]/10">
              <div>
                <p className="font-mono-hud text-[#9A7442] mb-2">Inner Melbourne</p>
                <p className="text-[0.875rem] leading-relaxed text-[#5C5851]">
                  {PHILOSOPHY.serviceAreas.melbourne.join(', ')}
                </p>
              </div>
              <div>
                <p className="font-mono-hud text-[#9A7442] mb-2">Mornington Peninsula</p>
                <p className="text-[0.875rem] leading-relaxed text-[#5C5851]">
                  {PHILOSOPHY.serviceAreas.peninsula.join(', ')}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenServices}
                className="btn-pill btn-pill-outline-dark"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            {/* Key Metrics — crisp tabular grid with architectural hairlines */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10" data-reveal style={{ ['--i' as string]: 1 }}>
              {PHILOSOPHY.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-t border-[#171614]/15 pt-5"
                >
                  <div className="text-[2.5rem] md:text-[3.25rem] font-light tracking-[-0.04em] leading-none text-[#171614] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-2.5 text-[0.875rem] text-[#5C5851] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Collaborating Architects Strip */}
            <div
              className="border-t border-[#171614]/12 pt-8"
              data-reveal
              style={{ ['--i' as string]: 2 }}
            >
              <p className="font-mono-hud text-[#5C5851] mb-4">
                Built in collaboration with leading Melbourne architects
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.9375rem] text-[#171614]">
                {PHILOSOPHY.architects.map((arch) => (
                  <li key={arch} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[#9A7442]" aria-hidden="true" />
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
