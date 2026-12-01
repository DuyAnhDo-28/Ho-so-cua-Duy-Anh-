import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CORE_SKILLS, PROFILE, type CoreSkill } from '../data/portfolioData';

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
    desktopPos: 'md:top-6 md:left-2 lg:top-8 lg:left-10 xl:left-14',
    x: [0, 10, -6, 0],
    y: [0, -14, 6, 0],
    duration: 7.2,
    delay: 0,
  },
  'bottom-left': {
    desktopPos: 'md:bottom-8 md:left-6 lg:bottom-10 lg:left-20 xl:left-24',
    x: [0, -8, 12, 0],
    y: [0, 12, -10, 0],
    duration: 8.4,
    delay: 0.9,
  },
  'top-right': {
    desktopPos: 'md:top-8 md:right-2 lg:top-10 lg:right-10 xl:right-14',
    x: [0, -12, 7, 0],
    y: [0, -12, 10, 0],
    duration: 7.8,
    delay: 0.45,
  },
  'bottom-right': {
    desktopPos: 'md:bottom-6 md:right-6 lg:bottom-8 lg:right-20 xl:right-24',
    x: [0, 9, -10, 0],
    y: [0, 14, -8, 0],
    duration: 8.8,
    delay: 1.35,
  },
};

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);
  const [expandedBubbleId, setExpandedBubbleId] = useState<CoreSkill['id'] | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleBubbleToggle = (id: CoreSkill['id']) => {
    setExpandedBubbleId((current) => (current === id ? null : id));
  };

  return (
    <section id="gioi-thieu" className="bg-white border-b border-[#E4E4E7] overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14 sm:pb-18">
        {/* Centered Editorial Name Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-editorial text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.12] font-semibold tracking-tight text-[#09090B]">
            {PROFILE.fullName}
          </h1>
        </div>

        {/* Centerpiece Stage: Portrait in Center with 4 Floating Skill Bubbles Around */}
        <div className="relative mt-8 sm:mt-10 md:min-h-[520px] lg:min-h-[560px] flex flex-col items-center justify-center">
          {/* Subtle Concentric Orbital Hairline Rings (Desktop/Tablet) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[430px] h-[430px] lg:w-[510px] lg:h-[510px] rounded-full border border-dashed border-[#E4E4E7]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[460px] rounded-full border border-[#E4E4E7]/65"
          />

          {/* Center Portrait */}
          <div className="relative z-10 w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[340px] mx-auto">
            {!portraitError ? (
              <div className="relative overflow-hidden">
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-[350px] sm:h-[410px] lg:h-[465px] object-contain object-bottom mx-auto select-none"
                />
                {/* Soft white bottom dissolve into baseline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
                />
              </div>
            ) : (
              <div className="w-full h-[380px] rounded-full border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col items-center justify-center px-6 text-center">
                <span className="font-editorial text-3xl font-semibold text-[#09090B]">
                  D.A.
                </span>
                <span className="mt-2 text-xs text-[#52525B]">{PROFILE.fullName}</span>
              </div>
            )}
            <div className="h-px w-48 mx-auto bg-[#E4E4E7]" />
          </div>

          {/* 4 Floating Skill Bubbles — Surrounding on Tablet/Desktop, 2x2 Floating Grid on Mobile */}
          <div className="mt-8 w-full max-w-md mx-auto grid grid-cols-2 gap-4 sm:gap-5 md:mt-0 md:max-w-none md:block md:absolute md:inset-0 md:pointer-events-none">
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
                  className={`flex justify-center md:absolute md:z-20 md:pointer-events-auto ${cfg.desktopPos}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => handleBubbleToggle(skill.id)}
                    aria-expanded={isExpanded}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative w-40 h-40 sm:w-44 sm:h-44 lg:w-48 lg:h-48 xl:w-52 xl:h-52 rounded-full border flex flex-col items-center justify-center text-center px-4 sm:px-5 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                      isExpanded
                        ? 'border-[#1D4ED8]/60 bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE]/70 shadow-[0_14px_34px_rgba(29,78,216,0.14)]'
                        : 'border-[#E4E4E7] bg-gradient-to-br from-white via-[#FAFAFA] to-[#EFF6FF]/60 shadow-[0_10px_30px_rgba(9,9,11,0.06)] hover:border-[#1D4ED8]/45 hover:shadow-[0_14px_34px_rgba(29,78,216,0.11)]'
                    }`}
                  >
                    {/* Delicate specular highlight arc giving an authentic glass-bubble depth */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-16 h-6 rounded-full bg-white/85 blur-[2px]"
                    />

                    <span className="relative font-mono tabular-nums text-[11px] font-medium text-[#1D4ED8]">
                      {skill.index}
                    </span>

                    <h3 className="relative mt-1 font-editorial text-base sm:text-lg lg:text-xl font-semibold leading-tight tracking-tight text-[#09090B] group-hover:text-[#1D4ED8] transition-colors duration-150">
                      {skill.name}
                    </h3>

                    {isExpanded ? (
                      <p className="relative mt-2 text-[11px] sm:text-xs leading-snug text-[#27272A] line-clamp-3">
                        {skill.shortSummary}
                      </p>
                    ) : (
                      <p className="relative mt-1.5 text-xs text-[#52525B]">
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
