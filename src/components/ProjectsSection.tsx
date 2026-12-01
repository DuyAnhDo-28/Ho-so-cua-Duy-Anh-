import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isSingle = PROJECTS.length === 1;

  return (
    <section id="du-an" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="pb-8 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
              My project
            </h2>
          </div>
        </div>

        {/* Project Gallery */}
        <div
          className={`mt-10 grid gap-7 ${
            isSingle ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {PROJECTS.map((project, index) => {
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
                  className={`text-left flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8] ${
                    isSingle
                      ? 'grid grid-cols-1 md:grid-cols-12 items-stretch'
                      : 'flex flex-col'
                  }`}
                >
                  {/* Editorial Media Frame with Fallback */}
                  <div
                    className={`relative overflow-hidden bg-[#F4F4F5] ${
                      isSingle
                        ? 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full border-b md:border-b-0 md:border-r border-[#E4E4E7]'
                        : 'aspect-[4/3] w-full border-b border-[#E4E4E7]'
                    }`}
                  >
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
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between flex-1 ${
                      isSingle ? 'md:col-span-7' : ''
                    }`}
                  >
                    <div>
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

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#52525B]">
                        {project.summary}
                      </p>
                    </div>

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
      </div>
    </section>
  );
}
