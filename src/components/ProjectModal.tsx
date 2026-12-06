import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  projects: ProjectItem[];
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  projects,
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = Math.max(
    0,
    projects.findIndex((item) => item.id === project.id)
  );
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const headerTags =
    project.cardMetadata && project.cardMetadata.length > 0
      ? project.cardMetadata
      : [project.categoryLabel, project.period, project.focus].filter(Boolean);

  const hasImage = Boolean(project.image && !imageFailed);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#E4E4E7] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#E4E4E7] bg-white shrink-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
            {headerTags.map((tag, idx) => (
              <span key={`${tag}-${idx}`} className="inline-flex items-center gap-x-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span className={idx === 0 ? 'text-[#1D4ED8] font-medium' : undefined}>
                  {tag}
                </span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E4E7] text-[#09090B] shrink-0 transition-colors duration-150 hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-7 sm:py-8 space-y-8">
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-[#09090B]"
            >
              {project.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#52525B]">
              {project.summary}
            </p>
            <p className="pt-1 text-xs sm:text-sm font-medium text-[#1D4ED8]">
              {project.recognition}
            </p>
          </div>

          {/* Editorial Visual Plate */}
          {hasImage && (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F4F5]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* 4 Clear Structured Case Study Sections */}
          <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
            {project.sections.map((section) => (
              <div
                key={section.index}
                className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-start"
              >
                <div className="md:col-span-4 flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs font-medium text-[#1D4ED8]">
                    {section.index}
                  </span>
                  <h3 className="text-sm font-semibold text-[#09090B]">
                    {section.heading}
                  </h3>
                </div>
                <p className="md:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#374151]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Modal Footer Navigation (when multiple projects exist) */}
        {projects.length > 1 && (
          <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-t border-[#E4E4E7] bg-[#FAFAFA] shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] hover:text-[#09090B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous project</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#09090B] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <span>Next project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
