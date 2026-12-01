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
    desktopPos: 'md:top-[36%] md:left-2 lg:top-[38%] lg:left-6 xl:left-10',
    x: [0, 8, -5, 0],
    y: [0, -11, 5, 0],
    duration: 7.2,
    delay: 0,
  },
  'bottom-left': {
    desktopPos: 'md:bottom-10 md:left-10 lg:bottom-10 lg:left-24 xl:left-28',
    x: [0, -7, 10, 0],
    y: [0, 10, -8, 0],
    duration: 8.4,
    delay: 0.9,
  },
  'top-right': {
    desktopPos: 'md:top-[36%] md:right-2 lg:top-[38%] lg:right-6 xl:right-10',
    x: [0, -10, 6, 0],
    y: [0, -10, 8, 0],
    duration: 7.8,
    delay: 0.45,
  },
  'bottom-right': {
    desktopPos: 'md:bottom-10 md:right-10 lg:bottom-10 lg:right-24 xl:right-28',
    x: [0, 8, -9, 0],
    y: [0, 11, -7, 0],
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
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10">
        {/* Editorial Magazine Cover Stage */}
        <div className="relative flex flex-col items-center md:min-h-[560px] lg:min-h-[610px] justify-end">
          {/* Background Cover Typography Layer: MARKETING STUDENT + Handwritten "My" + Giant Black "Portfolio." */}
          <div className="relative md:absolute md:inset-x-0 md:top-2 lg:top-4 z-10 flex flex-col items-center select-none pointer-events-none">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#52525B] md:-translate-x-16 lg:-translate-x-24 mb-1 sm:mb-2">
              Marketing Student
            </p>

            <div className="relative inline-flex items-baseline justify-center">
              {/* Calligraphic Handwritten "My" overlapping top-left of the bold P */}
              <svg
                viewBox="0 0 180 120"
                fill="none"
                aria-hidden="true"
                className="w-[74px] sm:w-[108px] md:w-[138px] lg:w-[168px] h-auto absolute -left-8 sm:-left-12 md:-left-16 lg:-left-20 top-1/2 -translate-y-[44%] -rotate-12 z-20 overflow-visible"
              >
                {/* Crisp white halo stroke so handwritten script reads cleanly where it crosses the black P */}
                <path
                  d="M16 94 C26 62, 42 22, 52 16 C48 42, 42 66, 40 76 C52 54, 72 24, 86 14 C80 42, 72 72, 74 84 C76 92, 86 80, 96 64 M102 58 C96 72, 95 82, 102 82 C110 82, 120 68, 128 54 C121 72, 114 96, 104 108 C96 116, 86 114, 92 104 C100 92, 128 76, 152 62"
                  stroke="#FFFFFF"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 94 C26 62, 42 22, 52 16 C48 42, 42 66, 40 76 C52 54, 72 24, 86 14 C80 42, 72 72, 74 84 C76 92, 86 80, 96 64 M102 58 C96 72, 95 82, 102 82 C110 82, 120 68, 128 54 C121 72, 114 96, 104 108 C96 116, 86 114, 92 104 C100 92, 128 76, 152 62"
                  stroke="#1D4ED8"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <h1 className="font-sans font-extrabold text-[clamp(3.75rem,13.5vw,10.5rem)] leading-[0.88] tracking-[-0.055em] text-[#09090B]">
                Portfolio<span className="text-[#09090B]">.</span>
              </h1>
            </div>
          </div>

          {/* Center Foreground Portrait: Cutout Overlapping the Giant "Portfolio." Behind */}
          <div className="relative z-20 -mt-5 sm:-mt-8 md:mt-24 lg:mt-28 w-full max-w-[250px] sm:max-w-[290px] md:max-w-[330px] lg:max-w-[370px] mx-auto">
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

          {/* 4 Floating Skill Bubbles — Orbiting Cleanly Around Portrait Below "Portfolio." */}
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
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative w-36 h-36 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full border flex flex-col items-center justify-center text-center px-3.5 sm:px-4 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                      isExpanded
                        ? 'border-[#1D4ED8]/60 bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE]/70 shadow-[0_12px_30px_rgba(29,78,216,0.14)]'
                        : 'border-[#E4E4E7] bg-gradient-to-br from-white/95 via-[#FAFAFA]/95 to-[#EFF6FF]/65 backdrop-blur-xs shadow-[0_10px_28px_rgba(9,9,11,0.06)] hover:border-[#09090B]/40 hover:shadow-[0_14px_32px_rgba(9,9,11,0.09)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 rounded-full bg-white/90 blur-[2px]"
                    />

                    <span className="relative font-mono tabular-nums text-[11px] font-medium text-[#1D4ED8]">
                      {skill.index}
                    </span>

                    <h2 className="relative mt-0.5 font-editorial text-[15px] sm:text-base lg:text-lg font-semibold leading-tight tracking-tight text-[#09090B] group-hover:text-[#1D4ED8] transition-colors duration-150">
                      {skill.name}
                    </h2>

                    {isExpanded ? (
                      <p className="relative mt-1.5 text-[11px] leading-snug text-[#27272A] line-clamp-3">
                        {skill.shortSummary}
                      </p>
                    ) : (
                      <p className="relative mt-1 text-[11px] sm:text-xs text-[#52525B]">
                        {skill.subtitle}
                      </p>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
