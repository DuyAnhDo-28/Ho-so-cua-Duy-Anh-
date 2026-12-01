import { EDUCATION_ITEMS } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section id="hanh-trinh" className="bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Editorial Section Header */}
        <div className="pb-8 border-b border-[#E5E7EB]">
          <p className="text-xs font-medium text-[#6B7280]">Academic Background</p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
            Education
          </h2>
        </div>

        {/* 40% / 60% Editorial Grid Rows */}
        <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
          {EDUCATION_ITEMS.map((item) => (
            <article
              key={item.id}
              className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-6 md:gap-12 items-start"
            >
              {/* Left Column (40%) */}
              <div className="space-y-1.5">
                <h3 className="font-editorial text-2xl sm:text-[28px] font-bold leading-snug tracking-tight text-[#09090B]">
                  {item.school}
                </h3>

                {item.degree && (
                  <p className="text-base font-medium text-[#1D4ED8]">
                    {item.degree}
                  </p>
                )}

                <p className="pt-0.5 text-xs sm:text-sm text-[#6B7280] tabular-nums">
                  {item.periodAndLocation}
                </p>
              </div>

              {/* Right Column (60%) */}
              <div className="space-y-4">
                {item.highlightTitle && (
                  <h4 className="text-[15px] sm:text-base font-semibold leading-snug text-[#09090B]">
                    {item.highlightTitle}
                  </h4>
                )}

                <p className="text-[15px] sm:text-base leading-relaxed text-[#374151]">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] text-xs font-medium text-[#374151] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
