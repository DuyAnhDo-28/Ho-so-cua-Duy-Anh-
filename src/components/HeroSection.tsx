import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CORE_SKILLS, PROFILE, type CoreSkill } from '../data/portfolioData';
import { useTransparentPortrait } from '../utils/portraitCutout';

const BUBBLE_MOTION: Record<
  CoreSkill['position'],
  {
    desktopPos: string;
    x: number[];
    y: number[];
    duration: number;
    delay: number;
  }
> = {
  'top-left': {
    desktopPos: 'md:top-[35%] md:left-0 lg:top-[36%] lg:left-4 xl:left-8',
    x: [0, 8, -5, 0],
    y: [0, -10, 5, 0],
    duration: 7.2,
    delay: 0,
  },
  'bottom-left': {
    desktopPos: 'md:bottom-6 md:left-8 lg:bottom-8 lg:left-20 xl:left-24',
    x: [0, -7, 9, 0],
    y: [0, 9, -7, 0],
    duration: 8.4,
    delay: 0.9,
  },
  'top-right': {
    desktopPos: 'md:top-[35%] md:right-0 lg:top-[36%] lg:right-4 xl:right-8',
    x: [0, -9, 6, 0],
    y: [0, -9, 7, 0],
    duration: 7.8,
    delay: 0.45,
  },
  'bottom-right': {
    desktopPos: 'md:bottom-6 md:right-8 lg:bottom-8 lg:right-20 xl:right-24',
    x: [0, 8, -8, 0],
    y: [0, 10, -6, 0],
    duration: 8.8,
    delay: 1.35,
  },
};

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);
  const [expandedBubbleId, setExpandedBubbleId] = useState<CoreSkill['id'] | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const cutoutPortraitSrc = useTransparentPortrait(PROFILE.portraitSrc);

  const handleBubbleToggle = (id: CoreSkill['id']) => {
    setExpandedBubbleId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="gioi-thieu"
      className="bg-white border-b border-[#E4E4E7] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* Editorial Magazine Cover Stage */}
        <div className="relative flex flex-col items-center md:min-h-[575px] lg:min-h-[625px] justify-end">
          {/* Background Cover Typography Layer: Kicker + Cursive Blue "Uncovering" + Giant Black "Consumer Insights." */}
          <div className="relative md:absolute md:inset-x-0 md:top-2 lg:top-4 z-10 flex flex-col items-center select-none pointer-events-none">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#52525B] text-center mb-6 sm:mb-8 md:mb-9">
              Marketing Research &amp; Consumer Insights
            </p>

            <div className="relative inline-block text-[clamp(1.9rem,6.7vw,5.95rem)] leading-[0.94]">
              {/* Cursive Cobalt Blue "Uncovering" overlapping top-left of "Consumer" with crisp white stroke separation */}
              <span
                aria-hidden="true"
                className="hero-script-knockout absolute -top-[0.46em] -left-[0.06em] sm:-top-[0.48em] sm:-left-[0.12em] z-20 -rotate-[6deg] text-[0.52em] font-bold leading-none text-[#1D4ED8] whitespace-nowrap"
              >
                Uncovering
              </span>

              <h1 className="relative z-10 font-sans font-extrabold tracking-[-0.048em] text-[#09090B] whitespace-nowrap">
                <span className="sr-only">Uncovering </span>Consumer Insights<span>.</span>
              </h1>
            </div>
          </div>

          {/* Center Foreground Portrait: Cutout Overlapping in Front of "Consumer Insights." */}
          <div className="relative z-20 mt-[3px] sm:-mt-[5px] md:mt-[111px] lg:mt-[127px] w-full max-w-[250px] sm:max-w-[290px] md:max-w-[330px] lg:max-w-[370px] mx-auto">
            {!portraitError ? (
              <div className="relative">
                <img
                  src={cutoutPortraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-contain object-bottom mx-auto select-none"
                />
                {/* Soft bottom dissolve into the clean white editorial baseline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
                />
              </div>
            ) : (
              <div className="w-full h-[380px] rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col items-center justify-center px-6 text-center">
                <span className="font-editorial text-3xl font-semibold text-[#09090B]">
                  D.A.
                </span>
                <span className="mt-2 text-xs text-[#52525B]">{PROFILE.fullName}</span>
              </div>
            )}
          </div>

          {/* 4 Floating Research Capability Circles — Orbiting Symmetrically Around Portrait */}
          <div className="mt-6 w-full max-w-md mx-auto grid grid-cols-2 gap-3.5 sm:gap-4 md:mt-0 md:max-w-none md:block md:absolute md:inset-0 md:pointer-events-none">
            {CORE_SKILLS.map((skill) => {
              const cfg = BUBBLE_MOTION[skill.position];
              const isExpanded = expandedBubbleId === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          x: cfg.x,
                          y: cfg.y,
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: cfg.duration,
                          delay: cfg.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className={`flex justify-center md:absolute md:z-30 md:pointer-events-auto ${cfg.desktopPos}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => handleBubbleToggle(skill.id)}
                    aria-expanded={isExpanded}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative w-40 h-40 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-full border-[1.5px] flex flex-col items-center justify-center text-center px-4 sm:px-5 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                      isExpanded
                        ? 'border-[#1D4ED8]/70 bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE]/70 shadow-[0_12px_30px_rgba(29,78,216,0.14)]'
                        : 'border-[#CBD5E1] bg-gradient-to-br from-white/95 via-[#FAFAFA]/95 to-[#EFF6FF]/65 backdrop-blur-xs shadow-[0_10px_28px_rgba(9,9,11,0.06)] hover:border-[#64748B] hover:shadow-[0_14px_32px_rgba(9,9,11,0.1)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 rounded-full bg-white/90 blur-[2px]"
                    />

                    <span className="relative font-mono tabular-nums text-[11px] font-medium text-[#1D4ED8]">
                      {skill.index}
                    </span>

                    <h2 className="relative mt-0.5 font-editorial text-[14px] sm:text-[15px] lg:text-[17px] font-semibold leading-tight tracking-tight text-[#09090B] group-hover:text-[#1D4ED8] transition-colors duration-150">
                      {skill.name}
                    </h2>

                    {isExpanded ? (
                      <p className="relative mt-1.5 text-[11px] leading-snug text-[#27272A] line-clamp-3">
                        {skill.shortSummary}
                      </p>
                    ) : (
                      <p className="relative mt-1 text-[11px] sm:text-xs leading-snug text-[#52525B]">
                        {skill.subtitle}
                      </p>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Positioning Statement & Dual CTAs Directly Below Portrait Fade-Out */}
        <div className="mt-5 sm:mt-4 flex flex-col items-center text-center">
          <p className="max-w-4xl text-sm sm:text-[15px] leading-relaxed text-[#3F3F46]">
            Marketing undergraduate at FPT University specializing in quantitative consumer
            behavior, data scraping, and evidence-based market research.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Explore Case Studies
            </a>
            <a
              href="#reading-notes"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#09090B] bg-white border border-[#CBD5E1] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#09090B] hover:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Reading Notes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
