import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="gioi-thieu" className="bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Left Column: Clean Rectangular Academic Portrait */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="w-full max-w-[340px] sm:max-w-[360px] md:max-w-none overflow-hidden bg-[#FAFAFA] border border-[#E4E4E7]">
              {!portraitError ? (
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              ) : (
                <div className="w-full aspect-[4/5] flex flex-col items-center justify-center px-6 text-center bg-[#FAFAFA]">
                  <span className="font-editorial text-3xl font-semibold text-[#09090B]">
                    D.A.
                  </span>
                  <span className="mt-2 text-xs text-[#52525B]">{PROFILE.fullName}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Minimalist Academic Bio & Affiliation */}
          <div className="md:col-span-7 space-y-6 text-[#18181B]">
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
              {PROFILE.fullName}
            </h1>

            <div className="space-y-2.5 text-[15px] sm:text-base leading-relaxed text-[#27272A]">
              <p className="font-medium text-[#09090B]">
                Bachelor of Digital Marketing
              </p>
              <p>FPT University</p>
              <p>Hoa Lac Hi-tech Park</p>
              <p>Km29, Thang Long Boulevard</p>
              <p>Thach Hoa, Thach That, Hanoi, Vietnam</p>
            </div>

            <div className="pt-1 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#27272A] max-w-[60ch]">
              <p>
                I am an undergraduate student majoring in Digital Marketing at{' '}
                <span className="text-[#09090B] font-medium">FPT University</span>,
                focusing on Marketing Research, Consumer Insights, and quantitative
                consumer behavior.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
