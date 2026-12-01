import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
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

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-[#E4E4E7] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#E4E4E7] bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#71717A]">
            <span className="font-mono tabular-nums text-[#09090B] font-medium">
              0{currentIndex + 1} / 0{PROJECTS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#1D4ED8] font-medium">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.period}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E4E7] text-[#09090B] transition-colors duration-150 hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-7 space-y-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B]"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#52525B]">
              {project.summary}
            </p>
          </div>

          {/* Editorial Visual Plate */}
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F4F5]">
            {!imageFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#FAFAFA] text-sm text-[#52525B]">
                {project.focus}
              </div>
            )}
          </div>

          {/* Quantified Scope & Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-[#E4E4E7]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-xs text-[#71717A]">{metric.label}</p>
                <p className="font-mono tabular-nums text-xl font-medium text-[#09090B]">
                  {metric.value}
                </p>
                <p className="text-xs text-[#52525B]">{metric.context}</p>
              </div>
            ))}
          </div>

          {/* Structured Case Study Narrative */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-[#09090B]">01. Objective</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {project.objective}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#09090B]">
                  02. Approach & Thinking
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {project.approach}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-[#09090B]">
                  03. Role & Contribution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {project.roleAndContribution}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#09090B]">
                  04. Skills Applied
                </h3>
                <p className="mt-2 text-sm text-[#1D4ED8] font-medium">
                  {project.skillsApplied.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="pt-6 border-t border-[#E4E4E7]">
            <h3 className="text-xs font-semibold text-[#09090B]">Key Takeaways</h3>
            <ul className="mt-3 space-y-2.5">
              {project.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="text-sm leading-relaxed text-[#52525B] pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#A1A1AA]"
                >
                  {takeaway}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Modal Footer Navigation */}
        {PROJECTS.length > 1 && (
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
