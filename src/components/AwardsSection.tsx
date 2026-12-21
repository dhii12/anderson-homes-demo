import { useState } from 'react';
import { AWARDS } from '../data/content';

type AwardFilter = 'All' | 'Winner' | 'Finalist';

export function AwardsSection() {
  const [filter, setFilter] = useState<AwardFilter>('All');

  const items =
    filter === 'All'
      ? AWARDS
      : AWARDS.filter((item) =>
          filter === 'Winner' ? item.status === 'Winner' : item.status !== 'Winner',
        );

  return (
    <section
      id="recognition"
      className="bg-[#E7E1D5] text-[#171614] py-24 md:py-32 border-b border-[#171614]/12"
      aria-labelledby="awards-heading"
    >
      <div className="container-arch">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#171614]/15">
          <div data-reveal>
            <p className="font-mono-hud text-[#9A7442] mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
              Industry Recognition · 2015–2021
            </p>
            <h2 id="awards-heading" className="display-section text-[#171614]">
              Year-on-year <em className="font-editorial text-[#9A7442]">honours</em> from HIA
              &amp; Master Builders.
            </h2>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Filter awards">
            {(['All', 'Winner', 'Finalist'] as AwardFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-[0.8125rem] font-medium border cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'bg-[#171614] text-[#F4F0E8] border-[#171614]'
                      : 'bg-transparent text-[#5C5851] border-[#171614]/18 hover:border-[#171614]/50 hover:text-[#171614]'
                  }`}
                >
                  {tab === 'Finalist' ? 'Finalist & Nominee' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Tabular Honours Ledger */}
        <div className="divide-y divide-[#171614]/12">
          {items.map((award, idx) => (
            <div
              key={`${award.year}-${award.title}-${idx}`}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-[0.9375rem] font-medium tabular-nums text-[#171614]">
                  {award.year}
                </span>
                <span
                  className={`font-mono-hud px-2 py-0.5 rounded-[3px] ${
                    award.status === 'Winner'
                      ? 'bg-[#9A7442]/16 text-[#7D5B2E]'
                      : 'bg-[#171614]/8 text-[#5C5851]'
                  }`}
                >
                  {award.status}
                </span>
              </div>

              <div className="md:col-span-3 text-[0.875rem] font-medium text-[#5C5851]">
                {award.body}
              </div>

              <div className="md:col-span-5 text-[1rem] font-medium text-[#171614]">
                {award.title}
              </div>

              <div className="md:col-span-2 md:text-right text-[0.8125rem] text-[#5C5851]">
                {award.project || 'Victoria'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
