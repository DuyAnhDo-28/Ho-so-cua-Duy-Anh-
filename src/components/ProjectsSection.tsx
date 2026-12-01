import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="du-an" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
              My project
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E4E4E7] rounded-lg self-start lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#52525B] hover:text-[#09090B] hover:bg-[#FAFAFA]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial 2-Column Project Gallery */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const hasImageError = Boolean(failedImages[project.id]);
            const leadMetric = project.metrics[0];

            return (
              <article
                key={project.id}
                className="group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#A1A1AA]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                >
                  {/* 4:3 Editorial Media Frame with Fallback */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F5] border-b border-[#E4E4E7]">
                    {!hasImageError ? (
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
                          0{index + 1}
                        </span>
                        <span className="mt-1 font-editorial text-lg font-semibold text-[#09090B]">
                          {project.focus}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Clean Unboxed Metadata & Narrative */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
                      <span className="font-medium text-[#1D4ED8]">
                        {project.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.focus}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-xl sm:text-2xl font-semibold leading-snug text-[#09090B] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] flex-1">
                      {project.summary}
                    </p>

                    {/* Footer Proof Line */}
                    <div className="mt-6 pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-4">
                      <div className="text-xs text-[#52525B]">
                        <span className="font-mono tabular-nums font-medium text-[#09090B]">
                          {leadMetric.value}
                        </span>{' '}
                        <span>{leadMetric.label.toLowerCase()}</span>
                      </div>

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

        {/* Empty State Guard */}
        {filteredProjects.length === 0 && (
          <div className="mt-10 py-12 text-center border border-[#E4E4E7] rounded-2xl bg-white">
            <p className="text-sm text-[#52525B]">
              No projects found in this category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
