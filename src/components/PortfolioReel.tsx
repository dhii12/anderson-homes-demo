import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '../data/content';
import { asset } from '../lib/assets';
import { clamp, drive, range } from '../lib/scroll';

interface PortfolioReelProps {
  onSelectProject: (project: Project) => void;
}

const FEATURED_REEL = PROJECTS.filter((p) => p.reelFeatured);

export function PortfolioReel({ onSelectProject }: PortfolioReelProps) {
  const stageRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const suburbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const trackWrap = trackWrapRef.current;
    const track = trackRef.current;
    if (!stage || !track || !trackWrap) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastNearest = -1;

    return drive(stage, (p) => {
      const vw = window.innerWidth;
      const wrapRect = trackWrap.getBoundingClientRect();
      const k = range(p, 0.04, 0.96);

      // Travel cleanly inside the right track viewport without ever pushing the left column
      const visibleWidth = wrapRect.width || vw;
      const travel = Math.max(0, track.scrollWidth - visibleWidth + 48);
      track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

      // Focus line sits near the left-center of the visible track viewport
      const focusX = vw >= 1024 ? wrapRect.left + visibleWidth * 0.36 : vw * 0.45;

      // Read all bounding rects first before writing styles (Scrolltide engine.md rule)
      const rects = cardRefs.current.map((card) => (card ? card.getBoundingClientRect() : null));

      let nearest = 0;
      let best = Infinity;

      rects.forEach((r, i) => {
        if (!r) return;
        const card = cardRefs.current[i];
        const img = imgRefs.current[i];
        const off = (r.left + r.width / 2 - focusX) / Math.max(1, visibleWidth);
        const dist = Math.abs(off);
        const a = clamp(dist * 1.15);

        if (card) {
          card.style.opacity = String(1 - a * 0.42);
          card.style.transform = reduced ? 'none' : `scale(${1 - a * 0.05})`;
        }

        if (img) {
          img.style.transform = reduced
            ? 'scale(1.02)'
            : `translate3d(${off * -38}px, 0, 0) scale(1.14)`;
        }

        if (dist < best) {
          best = dist;
          nearest = i;
        }
      });

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${k})`;
      }

      if (nearest !== lastNearest) {
        lastNearest = nearest;
        if (counterRef.current) {
          counterRef.current.textContent = String(nearest + 1).padStart(2, '0');
        }
        if (suburbRef.current && FEATURED_REEL[nearest]) {
          suburbRef.current.textContent = `${FEATURED_REEL[nearest].suburb} · ${FEATURED_REEL[nearest].region}`;
        }
      }
    });
  }, []);

  return (
    <section
      id="residences"
      ref={stageRef}
      className="stage bg-[#111210] text-[#F4F0E8]"
      style={{ height: '380svh' }}
      aria-labelledby="reel-title"
    >
      <div className="stage__pin flex flex-col justify-center lg:flex-row lg:items-center pt-[74px] lg:pt-0">
        {/* Left editorial column — fixed anchor on desktop */}
        <div className="relative flex-none w-full lg:w-[34vw] xl:w-[32vw] px-5 sm:px-8 lg:pl-[clamp(1.75rem,4.5vw,4rem)] lg:pr-10 z-20 bg-[#111210]">
          <p className="font-mono-hud text-[#C8A46E] mb-4 flex items-center gap-3">
            <span className="inline-block w-6 h-[1px] bg-[#C8A46E]" aria-hidden="true" />
            Signature Residences
          </p>
          <h2 id="reel-title" className="display-section text-[#F4F0E8]">
            Six landmark <em className="font-editorial text-[#C8A46E]">builds</em>, in detail.
          </h2>
          <p className="mt-4 text-[0.95rem] leading-[1.6] text-[#A39D93] max-w-[36ch]">
            From three-level Kew basements to five-acre Flinders farmhouses. Select any residence to inspect its architectural dossier.
          </p>

          {/* Live progress bar and index counter */}
          <div className="mt-7 lg:mt-10 pt-5 border-t border-white/12 space-y-2.5">
            <div className="flex items-center gap-4 font-mono-hud text-[#F4F0E8]" aria-hidden="true">
              <span>
                <span ref={counterRef} className="text-[#C8A46E]">
                  01
                </span>{' '}
                / {String(FEATURED_REEL.length).padStart(2, '0')}
              </span>
              <span className="relative inline-block flex-1 max-w-[10rem] h-[1px] bg-white/15 overflow-hidden">
                <span
                  ref={barRef}
                  className="absolute inset-0 bg-[#C8A46E] origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </span>
            </div>
            <p className="font-mono-hud text-[#A39D93] min-h-[1.25em]">
              <span ref={suburbRef}>
                {FEATURED_REEL[0].suburb} · {FEATURED_REEL[0].region}
              </span>
            </p>
          </div>
        </div>

        {/* Horizontal scroll-driven filmstrip of real residences */}
        <div
          ref={trackWrapRef}
          className="relative flex-1 min-w-0 overflow-hidden mt-7 lg:mt-0 pl-5 sm:pl-8 lg:pl-6 pr-6 lg:pr-12"
        >
          <ol
            ref={trackRef}
            className="flex items-stretch gap-5 sm:gap-7 list-none m-0 p-0 w-max will-change-transform"
          >
            {FEATURED_REEL.map((project, index) => (
              <li
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="flex-none w-[78vw] sm:w-[54vw] md:w-[42vw] lg:w-[27vw] xl:w-[25vw] origin-bottom will-change-transform"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-[#C8A46E]"
                >
                  <figure className="m-0">
                    <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-[6px] bg-[#1A1B18] border border-white/10">
                      <img
                        ref={(el) => {
                          imgRefs.current[index] = el;
                        }}
                        src={asset(project.coverImage)}
                        alt={`${project.title} in ${project.suburb} — ${project.scope}`}
                        className="h-full w-full object-cover will-change-transform"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#111210]/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                        aria-hidden="true"
                      />
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="font-mono-hud px-2.5 py-1 rounded-[4px] bg-[#111210]/75 text-[#F4F0E8] border border-white/15 backdrop-blur-sm">
                          {project.code} · {project.suburb}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#111210]/75 border border-white/15 text-[#F4F0E8] flex items-center justify-center group-hover:bg-[#C8A46E] group-hover:text-[#111210] group-hover:border-[#C8A46E] transition-colors duration-200">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <figcaption className="mt-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[1.125rem] font-medium tracking-[-0.02em] text-[#F4F0E8] group-hover:text-[#C8A46E] transition-colors duration-200">
                          {project.title}
                        </h3>
                      </div>
                      <p className="text-[0.8125rem] text-[#A39D93] truncate">
                        {project.architect}
                      </p>
                    </figcaption>
                  </figure>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
