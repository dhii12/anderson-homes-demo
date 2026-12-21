import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/content';
import { asset } from '../lib/assets';
import { scrollToTarget } from '../lib/scroll';

interface SelectedWorksProps {
  onSelectProject: (project: Project) => void;
}

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All',
  'Custom Homes',
  'Renovations & Extensions',
  'Mornington Peninsula',
];

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeFilter));

  return (
    <section
      id="archive"
      className="bg-[#F2EEE6] text-[#171614] py-24 md:py-32"
      aria-labelledby="archive-heading"
    >
      <div className="container-arch">
        {/* Header & Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#171614]/12">
          <div data-reveal>
            <p className="font-mono-hud text-[#9A7442] mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
              Selected Portfolio Archive
            </p>
            <h2 id="archive-heading" className="display-section text-[#171614]">
              Residences across <em className="font-editorial text-[#9A7442]">Melbourne</em> &amp;
              the coast.
            </h2>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Filter residences by category"
            data-reveal
            style={{ ['--i' as string]: 1 }}
          >
            {FILTERS.map((filter) => {
              const count =
                filter === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.tags.includes(filter)).length;
              const isSelected = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-[0.8125rem] font-medium border cursor-pointer transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#171614] text-[#F4F0E8] border-[#171614]'
                      : 'bg-transparent text-[#5C5851] border-[#171614]/15 hover:border-[#171614]/45 hover:text-[#171614]'
                  }`}
                >
                  {filter}{' '}
                  <span
                    className={`ml-1 font-mono text-[0.7rem] ${
                      isSelected ? 'text-[#C8A46E]' : 'text-[#5C5851]/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Grid — balanced lead spread + closing commission card on All */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filtered.map((project, idx) => {
            const isLead = activeFilter === 'All' && idx === 0;
            return (
              <article
                key={project.id}
                data-reveal
                style={{ ['--i' as string]: idx % 3 }}
                className={`group ${isLead ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden rounded-[6px] bg-[#E7E1D5] ${
                      isLead ? 'aspect-[16/9] lg:aspect-[16/9.15]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={asset(project.coverImage)}
                      alt={`${project.title} in ${project.suburb} — ${project.scope}`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                    {project.award && (
                      <span className="absolute bottom-3 left-3 font-mono-hud px-2.5 py-1 rounded-[4px] bg-[#111210]/82 text-[#F4F0E8] backdrop-blur-sm">
                        Awarded
                      </span>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#171614]/12">
                    <div className="flex items-center justify-between gap-2 font-mono-hud text-[#5C5851]">
                      <span>
                        {project.code} · {project.suburb}
                      </span>
                      <span className="text-[#9A7442]">{project.category}</span>
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h3 className="text-[1.2rem] font-medium tracking-[-0.02em] text-[#171614] group-hover:text-[#9A7442] transition-colors duration-200">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#5C5851] group-hover:text-[#9A7442] transition-colors duration-200" />
                    </div>

                    <p className="mt-1.5 text-[0.875rem] text-[#5C5851] line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-[0.78rem] text-[#5C5851]/85 font-mono">
                      Architect: {project.architect}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}

          {activeFilter === 'All' && (
            <div
              data-reveal
              className="rounded-[8px] bg-[#111210] text-[#F4F0E8] p-8 flex flex-col justify-between min-h-[320px] border border-white/10"
            >
              <div>
                <p className="font-mono-hud text-[#C8A46E] mb-4">Next Commission</p>
                <h3 className="text-[1.65rem] font-normal tracking-[-0.025em] leading-[1.12]">
                  Planning a bespoke residence or heritage{' '}
                  <em className="font-editorial text-[#C8A46E]">restoration</em>?
                </h3>
                <p className="mt-4 text-[0.9rem] leading-[1.6] text-[#A39D93]">
                  Share your architectural plans for an itemised tender, or engage Laurie early on
                  site feasibility across Inner Melbourne and the Mornington Peninsula.
                </p>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => scrollToTarget('#contact')}
                  className="btn-pill btn-pill-light"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
