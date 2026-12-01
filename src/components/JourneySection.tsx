import { EDUCATION } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section id="hanh-trinh" className="bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#52525B]">Academic Background</p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
            Education
          </h2>
        </div>

        <div className="mt-10 border-t border-b border-[#E4E4E7]">
          <div className="py-8">
            <div className="space-y-1.5">
              <p className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B]">
                {EDUCATION.school}
              </p>
              <p className="text-base font-medium text-[#1D4ED8]">
                {EDUCATION.major}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
