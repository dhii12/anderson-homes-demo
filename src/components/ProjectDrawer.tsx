import { useEffect, useState } from 'react';
import { ArrowRight, Award, MapPin, X } from 'lucide-react';
import type { Project } from '../data/content';
import { asset } from '../lib/assets';
import { pauseScroll } from '../lib/scroll';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
  onEnquireProject: (project: Project) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onEnquireProject,
}: ProjectDrawerProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    pauseScroll(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      pauseScroll(false);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentImg = project.gallery[activePhotoIndex] || project.coverImage;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111210]/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Monograph Panel */}
      <div className="relative z-10 w-full max-w-2xl h-full bg-[#FAF8F4] text-[#171614] overflow-y-auto shadow-2xl border-l border-[#171614]/10 flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#171614]/10">
          <div className="font-mono-hud text-[#9A7442]">
            Residence Dossier · {project.code} / {project.suburb}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#171614]/15 flex items-center justify-center text-[#171614] hover:bg-[#171614] hover:text-[#F4F0E8] cursor-pointer transition-colors duration-200"
            aria-label="Close residence dossier"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-8 flex-1">
          {/* Primary Photo & Thumbnail Selector */}
          <div className="space-y-3">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#E7E1D5]">
              <img
                src={asset(currentImg)}
                alt={`${project.title} — Photograph ${activePhotoIndex + 1}`}
                className="h-full w-full object-cover"
              />
            </div>

            {project.gallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {project.gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative w-20 h-14 shrink-0 overflow-hidden rounded-[4px] border-2 cursor-pointer transition-opacity duration-200 ${
                      idx === activePhotoIndex
                        ? 'border-[#9A7442] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`View photograph ${idx + 1} of ${project.title}`}
                  >
                    <img
                      src={asset(src)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Metadata Grid */}
          <div>
            <div className="flex items-center gap-2 font-mono-hud text-[#5C5851] mb-2">
              <MapPin className="w-3.5 h-3.5 text-[#9A7442]" />
              <span>
                {project.suburb}, Victoria · {project.region}
              </span>
            </div>
            <h2
              id="drawer-project-title"
              className="text-[2rem] sm:text-[2.35rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#171614]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-[1rem] text-[#9A7442] font-medium">{project.scope}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#171614]/12 text-[0.875rem]">
              <div>
                <div className="font-mono-hud text-[#5C5851] mb-1">Architect / Design</div>
                <div className="font-medium text-[#171614]">{project.architect}</div>
              </div>
              <div>
                <div className="font-mono-hud text-[#5C5851] mb-1">Category</div>
                <div className="font-medium text-[#171614]">{project.tags.join(' · ')}</div>
              </div>
            </div>
          </div>

          {/* Award Highlight if applicable */}
          {project.award && (
            <div className="flex items-start gap-3.5 p-4 rounded-[8px] bg-[#F2EEE6] border border-[#9A7442]/30">
              <Award className="w-5 h-5 text-[#9A7442] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono-hud text-[#9A7442] mb-1">Industry Recognition</div>
                <p className="text-[0.9rem] text-[#171614] font-medium leading-snug">
                  {project.award}
                </p>
              </div>
            </div>
          )}

          {/* Narrative Summary */}
          <div>
            <h3 className="font-mono-hud text-[#5C5851] mb-3">Architectural Brief &amp; Delivery</h3>
            <p className="text-[1rem] leading-[1.65] text-[#3F3C37]">{project.summary}</p>
          </div>

          {/* Key Build Highlights */}
          <div>
            <h3 className="font-mono-hud text-[#5C5851] mb-3">Craft &amp; Specification Notes</h3>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.9375rem] text-[#171614] leading-snug"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#9A7442] shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 px-6 sm:px-8 py-5 bg-[#F2EEE6] border-t border-[#171614]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[0.875rem] text-[#5C5851]">
            Planning a residence in {project.suburb} or nearby?
          </div>
          <button
            type="button"
            onClick={() => onEnquireProject(project)}
            className="btn-pill btn-pill-dark shrink-0"
          >
            <span>Discuss a similar build</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
