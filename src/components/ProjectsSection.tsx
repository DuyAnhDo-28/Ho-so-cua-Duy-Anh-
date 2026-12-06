import { useState } from 'react';
import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  isAdmin?: boolean;
  onEditProject?: (project: ProjectItem) => void;
  onDeleteProject?: (projectId: string) => Promise<void>;
}

export function ProjectsSection({
  projects,
  onSelectProject,
  isAdmin = false,
  onEditProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleConfirmDelete = async (projectId: string) => {
    if (!onDeleteProject) return;
    setDeletingId(projectId);
    try {
      await onDeleteProject(projectId);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section id="projects" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="pb-8 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
              My project
            </h2>
          </div>
        </div>

        {/* Horizontal Stacked Project Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-7">
          {projects.map((project, index) => {
            const hasImage = Boolean(project.image && !failedImages[project.id]);
            const hasCardMetadata = Boolean(project.cardMetadata?.length);
            const isConfirming = confirmDeleteId === project.id;

            return (
              <article
                key={project.id}
                className="relative group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#A1A1AA]"
              >
                {/* Owner-only Edit / Delete controls */}
                {isAdmin && (
                  <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs border border-[#E4E4E7] rounded-lg p-1 shadow-xs">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          disabled={deletingId === project.id}
                          onClick={() => void handleConfirmDelete(project.id)}
                          className="px-2.5 py-1 text-xs font-medium text-white bg-[#DC2626] rounded-md hover:bg-[#B91C1C] disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          {deletingId === project.id ? 'Deleting...' : 'Delete'}
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === project.id}
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 text-xs font-medium text-[#52525B] hover:text-[#09090B] rounded-md transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onEditProject?.(project)}
                          aria-label={`Edit ${project.title}`}
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#52525B] hover:text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(project.id)}
                          aria-label={`Delete ${project.title}`}
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#52525B] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex-1 cursor-pointer grid grid-cols-1 md:grid-cols-12 items-stretch focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                >
                  {/* Editorial Media Frame with Fallback */}
                  <div className="relative overflow-hidden bg-[#F4F4F5] md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[300px] md:h-full border-b md:border-b-0 md:border-r border-[#E4E4E7]">
                    {hasImage ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-start justify-end p-6 bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7]">
                        <span className="font-mono tabular-nums text-xs text-[#52525B]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-1 font-editorial text-lg font-semibold text-[#09090B]">
                          {project.focus || project.categoryLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Clean Unboxed Metadata & Narrative */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 md:col-span-7">
                    <div className={isAdmin ? 'pr-16' : undefined}>
                      {hasCardMetadata && (
                        <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
                          {project.cardMetadata!.map((item, metaIdx) => (
                            <span key={item} className="inline-flex items-center gap-x-2">
                              {metaIdx > 0 && <span aria-hidden="true">·</span>}
                              <span
                                className={
                                  metaIdx === 0 ? 'font-medium text-[#1D4ED8]' : undefined
                                }
                              >
                                {item}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}

                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug text-[#09090B] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#52525B]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Footer Recognition & View Details Line */}
                    <div className="mt-6 pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs sm:text-sm font-medium text-[#09090B]">
                        {project.recognition}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-150 group-hover:text-[#1D4ED8]">
                        View details
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
