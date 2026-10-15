import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mouse } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-24 pb-0 flex flex-col justify-between overflow-hidden bg-[#F4F0EC]"
    >
      {/* Main Magazine Layout Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 w-full relative z-10 flex-1 flex flex-col justify-end">
        
        {/* Composition Container */}
        <div className="relative w-full flex flex-col items-center justify-end">
          
          {/* Top Line Headline: "I'M A" on left, "UI/UX" on right flanking his head */}
          <div className="w-full flex items-center justify-between select-none pointer-events-none z-0 absolute top-6 sm:top-10 md:top-14 px-4 sm:px-10 lg:px-16">
            <span className="font-display font-extrabold text-6xl sm:text-8xl md:text-9xl lg:text-[145px] xl:text-[175px] tracking-tight text-[#151515] leading-none whitespace-nowrap">
              I'M A
            </span>
            <span className="font-display font-extrabold text-6xl sm:text-8xl md:text-9xl lg:text-[145px] xl:text-[175px] tracking-tight text-[#151515] leading-none whitespace-nowrap">
              UI/UX
            </span>
          </div>

          {/* Orange Geometric Asterisk Behind Left Torso / Shoulder matching Reference */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] md:w-[580px] md:h-[580px] -translate-x-8 sm:-translate-x-14 translate-y-6 sm:translate-y-8">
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
          <div className="relative z-10 w-[270px] sm:w-[360px] md:w-[430px] lg:w-[480px] flex items-end justify-center pointer-events-none select-none">
            <img
              src={PERSONAL_INFO.heroPortrait}
              alt="RISHVAN A P - UI/UX Designer"
              className="w-full h-auto object-contain grayscale contrast-110 brightness-100 drop-shadow-2xl"
            />
          </div>

          {/* Colossal Bottom Word: "D E S I G N E R" Spanning Entire Width */}
          <div className="absolute inset-x-0 bottom-4 sm:bottom-6 md:bottom-8 z-20 pointer-events-none select-none flex justify-center">
            <div className="w-full max-w-[1360px] flex items-center justify-between px-2 sm:px-6">
              <span className="font-display font-extrabold text-[52px] sm:text-[90px] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wider text-[#151515] leading-none">
                DE
              </span>
              
              {/* Middle letters overlapping across shirt with crisp white outline stroke */}
              <span 
                className="font-display font-extrabold text-[52px] sm:text-[90px] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wider text-transparent leading-none"
                style={{ 
                  WebkitTextStroke: '2.5px rgba(255, 255, 255, 0.95)',
                  filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))'
                }}
              >
                SIGN
              </span>

              <span className="font-display font-extrabold text-[52px] sm:text-[90px] md:text-[130px] lg:text-[170px] xl:text-[210px] tracking-wider text-[#151515] leading-none">
                ER
              </span>
            </div>
          </div>

          {/* Circular Animated Badge Positioned Right Below Arms / Torso */}
          <div className="absolute -bottom-8 sm:-bottom-10 z-30 flex items-center justify-center">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
              
              {/* Rotating Circular Text Container */}
              <div className="absolute inset-0 animate-spin-slow">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path
                    id="circlePathHero"
                    d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                  <text className="text-[9.5px] uppercase font-display font-bold tracking-[2.8px] fill-white">
                    <textPath href="#circlePathHero">
                      • SCROLL DOWN • SCROLL DOWN •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Central Badge Core with Orange Scroll Icon */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#151515] border-2 border-[#252525] flex items-center justify-center shadow-2xl group hover:scale-110 transition-transform">
                <div className="w-8 h-8 rounded-full bg-[#FF6A00] flex items-center justify-center text-white shadow-inner">
                  <Mouse className="w-4 h-4 animate-bounce-subtle" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Seamless Transition Divider */}
      <div className="h-6 w-full" />
    </section>
  );
};
