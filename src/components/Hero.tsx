import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mouse } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[auto] md:min-h-[92vh] pt-24 pb-10 md:pt-24 md:pb-0 flex flex-col justify-between overflow-x-clip bg-[#F4F0EC]"
    >
      {/* Main Magazine Layout Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 w-full relative z-10 flex-1 flex flex-col justify-center md:justify-end">

        {/* Mobile-only Top Headline: sits above portrait in normal flow to prevent overlap */}
        <div className="flex md:hidden items-center justify-between w-full px-1 mb-2 select-none pointer-events-none">
          <span className="font-display font-extrabold text-[clamp(44px,13.5vw,68px)] tracking-tight text-[#151515] leading-none whitespace-nowrap">
            I'M A
          </span>
          <span className="font-display font-extrabold text-[clamp(44px,13.5vw,68px)] tracking-tight text-[#151515] leading-none whitespace-nowrap">
            UI/UX
          </span>
        </div>

        {/* Composition Container */}
        <div className="relative w-full flex flex-col items-center justify-end">

          {/* Desktop Top Line Headline: "I'M A" on left, "UI/UX" on right flanking his head */}
          <div className="hidden md:flex w-full items-center justify-between select-none pointer-events-none z-0 absolute top-14 px-10 lg:px-16">
            <span className="font-display font-extrabold text-9xl lg:text-[145px] xl:text-[175px] tracking-tight text-[#151515] leading-none whitespace-nowrap">
              I'M A
            </span>
            <span className="font-display font-extrabold text-9xl lg:text-[145px] xl:text-[175px] tracking-tight text-[#151515] leading-none whitespace-nowrap">
              UI/UX
            </span>
          </div>

          {/* Portrait + Asterisk + DESIGNER Stage (keeps bottom word anchored to portrait on both mobile & desktop) */}
          <div className="relative w-full flex flex-col items-center justify-end">

            {/* Orange Geometric Asterisk Behind Left Torso / Shoulder */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <div className="w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] md:w-[580px] md:h-[580px] -translate-x-4 sm:-translate-x-10 md:-translate-x-14 translate-y-2 md:translate-y-8">
                <svg
                  className="w-full h-full text-[#FF6A00] drop-shadow-xl"
                  viewBox="0 0 200 200"
                  fill="currentColor"
                >
                  {/* 8-Point Asterisk Cross Rotated 22.5 deg to avoid protruding over head */}
                  <g transform="translate(100, 100) rotate(22.5)">
                    <rect x="-18" y="-95" width="36" height="190" rx="18" fill="#FF6A00" />
                    <rect x="-95" y="-18" width="190" height="36" rx="18" fill="#FF6A00" />
                    <rect x="-18" y="-95" width="36" height="190" rx="18" transform="rotate(45)" fill="#FF6A00" />
                    <rect x="-95" y="-18" width="190" height="36" rx="18" transform="rotate(45)" fill="#FF6A00" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Centerpiece: Rishvan's Grayscale Cutout Standing with Arms Crossed */}
            <div className="relative z-10 w-[260px] sm:w-[340px] md:w-[430px] lg:w-[480px] flex items-end justify-center pointer-events-none select-none">
              <img
                src={PERSONAL_INFO.heroPortrait}
                alt="RISHVAN A P - UI/UX Designer"
                className="w-full h-auto object-contain grayscale contrast-110 brightness-100 drop-shadow-2xl"
              />
            </div>

            {/* Colossal Bottom Word: "D E S I G N E R" */}
            <div className="absolute inset-x-0 bottom-2 sm:bottom-5 md:bottom-8 z-20 pointer-events-none select-none flex justify-center">
              <div className="w-full max-w-[1360px] flex items-center justify-center gap-2 sm:gap-4 md:justify-between px-2 sm:px-6">
                <span className="font-display font-extrabold text-[clamp(48px,15vw,84px)] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wide md:tracking-wider text-[#151515] leading-none">
                  DE
                </span>

                {/* Middle letters overlapping across shirt with crisp white outline stroke */}
                <span className="font-display font-extrabold text-[clamp(48px,15vw,84px)] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wide md:tracking-wider text-transparent leading-none hero-outline-text">
                  SIGN
                </span>

                <span className="font-display font-extrabold text-[clamp(48px,15vw,84px)] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wide md:tracking-wider text-[#151515] leading-none">
                  ER
                </span>
              </div>
            </div>

          </div>

          {/* Circular Animated Badge: stacked cleanly below on mobile, floating at bottom on desktop */}
          <div className="relative mt-6 md:mt-0 md:absolute md:-bottom-12 z-30 flex items-center justify-center">
            <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">

              {/* Rotating Circular Text Container */}
              <div className="absolute inset-0 animate-spin-slow">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path
                    id="circlePathHero"
                    d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                  <text className="text-[9.5px] uppercase font-display font-bold tracking-[2.8px] fill-[#151515] md:fill-white">
                    <textPath href="#circlePathHero">
                      • SCROLL DOWN • SCROLL DOWN •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Central Badge Core with Orange Scroll Icon */}
              <a
                href="#about"
                aria-label="Scroll to About section"
                className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#151515] border-2 border-[#252525] flex items-center justify-center shadow-2xl group hover:scale-110 transition-transform"
              >
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#FF6A00] flex items-center justify-center text-white shadow-inner">
                  <Mouse className="w-4 h-4 animate-bounce-subtle" />
                </div>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Extra bottom room on desktop so floating scroll badge is never clipped */}
      <div className="hidden md:block h-14 w-full" />
    </section>
  );
};
