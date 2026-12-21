import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

interface TestimonialsSectionProps {
  onOpenTestimonials: () => void;
}

export function TestimonialsSection({ onOpenTestimonials }: TestimonialsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx];

  return (
    <section
      className="bg-[#F2EEE6] text-[#171614] py-24 md:py-36 border-b border-[#171614]/12"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left selector column */}
          <div className="lg:col-span-4 space-y-6" data-reveal>
            <div>
              <p className="font-mono-hud text-[#9A7442] mb-4 flex items-center gap-3">
                <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
                Client Perspectives
              </p>
              <h2 id="testimonials-heading" className="display-section text-[#171614]">
                Built on <em className="font-editorial text-[#9A7442]">word</em> of mouth.
              </h2>
            </div>

            <div
              className="flex flex-col divide-y divide-[#171614]/12 border-t border-b border-[#171614]/12"
              role="tablist"
              aria-label="Select client testimonial"
            >
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`py-4 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors duration-200 ${
                      isActive ? 'text-[#171614]' : 'text-[#5C5851] hover:text-[#171614]'
                    }`}
                  >
                    <div>
                      <div className="text-[0.95rem] font-medium">{item.author}</div>
                      <div className="text-[0.8rem] text-[#5C5851]">{item.location}</div>
                    </div>
                    <span
                      className={`font-mono-hud ${
                        isActive ? 'text-[#9A7442]' : 'text-[#5C5851]/50'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenTestimonials}
                className="btn-pill btn-pill-outline-dark"
              >
                <span>View full testimonials page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right active quote column */}
          <div
            className="lg:col-span-8 lg:pt-8"
            data-reveal
            style={{ ['--i' as string]: 1 }}
          >
            <div className="p-8 sm:p-12 md:p-14 rounded-[12px] bg-[#FAF8F4] border border-[#171614]/10">
              <div className="font-editorial text-[3.5rem] leading-none text-[#9A7442] mb-4 select-none">
                “
              </div>
              <blockquote className="m-0">
                <p className="text-[1.25rem] sm:text-[1.45rem] md:text-[1.6rem] leading-[1.45] tracking-[-0.015em] text-[#171614] font-normal">
                  {current.quote}
                </p>
                <footer className="mt-10 pt-6 border-t border-[#171614]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-[1rem] font-semibold text-[#171614]">
                      {current.author}
                    </div>
                    <div className="text-[0.875rem] text-[#5C5851]">{current.project}</div>
                  </div>
                  <div className="font-mono-hud text-[#9A7442]">{current.location}</div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
